// 橘宝快逃 CHASE — rendering, input, UI and the main loop.
import {
  TICK,
  SEG,
  LANE_W,
  ROAD_HALF,
  STUMBLE,
  baseSpeed,
  createGame,
  step,
  input,
  score,
  botThink,
  hash32,
  clamp,
} from './logic.js?v=e479e855bf';
import { buildArt, drawCatFace, BIOMES } from './art.js?v=6edf2b2dbb';
import { Sound } from './audio.js?v=f1cb36e2e4';

const params = new URLSearchParams(location.search);
const BOT = params.get('bot') === '1';
const SEED = params.has('seed') ? Number(params.get('seed')) >>> 0 : null;

const $ = (id) => document.getElementById(id);
const canvas = $('c');
const ctx = canvas.getContext('2d', { alpha: false, desynchronized: true });
const art = buildArt();
const sound = new Sound();

const store = {
  get(k, d) {
    try {
      const v = localStorage.getItem(k);
      return v == null ? d : v;
    } catch (e) {
      return d;
    }
  },
  set(k, v) {
    try {
      localStorage.setItem(k, String(v));
    } catch (e) {}
  },
};

// ------------------------------------------------------------ layout
const CAM_DIST = 4.6;
const NEAR = 0.35;
const BIOME_LEN = 1500;
const MAXN = 170;
let DRAW = params.get('q') === 'low' ? 100 : 150;
let renderScale = params.get('q') === 'low' ? 0.7 : 1;
let W = 0;
let H = 0;
let dpr = 1;
let horizonY = 0;
let groundY = 0;
let pxPerM = 0;
let D = 0;
let camH = 0;
let skyGrads = [];
let vignette = null;

function resize() {
  const cssW = Math.max(1, window.innerWidth);
  const cssH = Math.max(1, window.innerHeight);
  dpr = Math.min(window.devicePixelRatio || 1, 2) * renderScale;
  W = Math.round(cssW * dpr);
  H = Math.round(cssH * dpr);
  canvas.width = W;
  canvas.height = H;
  const portrait = cssH > cssW;
  horizonY = H * (portrait ? 0.34 : 0.37);
  groundY = H * (portrait ? 0.8 : 0.82);
  const lanePx = Math.min(W * 0.26, H * 0.21);
  pxPerM = lanePx / LANE_W;
  D = pxPerM * CAM_DIST;
  camH = (groundY - horizonY) / pxPerM;
  skyGrads = BIOMES.map((b) => {
    const gr = ctx.createLinearGradient(0, 0, 0, horizonY + H * 0.1);
    gr.addColorStop(0, b.skyTop);
    gr.addColorStop(1, b.skyBot);
    return gr;
  });
  vignette = ctx.createRadialGradient(W / 2, H * 0.55, Math.min(W, H) * 0.25, W / 2, H * 0.55, Math.max(W, H) * 0.75);
  vignette.addColorStop(0, 'rgba(255,0,40,0)');
  vignette.addColorStop(1, 'rgba(255,0,40,0.55)');
  ctx.imageSmoothingQuality = 'low';
}

// ------------------------------------------------------------ colours (with fog)
const FOGN = 14;
function hex(c) {
  const n = parseInt(c.slice(1, 7), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}
function mix(a, b, t) {
  const A = hex(a);
  const B = hex(b);
  return `rgb(${Math.round(A[0] + (B[0] - A[0]) * t)},${Math.round(A[1] + (B[1] - A[1]) * t)},${Math.round(A[2] + (B[2] - A[2]) * t)})`;
}
const PAL = BIOMES.map((b) => {
  const keys = {
    grass0: b.grass[0],
    grass1: b.grass[1],
    walk0: b.walk[0],
    walk1: b.walk[1],
    curb0: b.curb[0],
    curb1: b.curb[1],
    road0: b.road[0],
    road1: b.road[1],
    line: b.line,
  };
  const out = {};
  for (const k in keys) {
    out[k] = [];
    for (let f = 0; f < FOGN; f++) out[k].push(mix(keys[k], b.fog, Math.pow(f / (FOGN - 1), 1.15) * 0.92));
  }
  return out;
});
const biomeOfZ = (z) => Math.floor(Math.max(0, z) / BIOME_LEN) % BIOMES.length;

// ------------------------------------------------------------ state
let mode = 'title'; // title | play | dying | over | pause
let game = createGame({ demo: true, seed: 7 });
let acc = 0;
let last = 0;
let running = false;
let hitstop = 0;
let dieT = 0;
let best = Number(store.get('chase.best', 0)) || 0;
let tutDone = store.get('chase.tut', '0') === '1';
let demoT = 0;
const cam = { x: 0, y: 0, init: false, shake: 0, fov: 1, flash: 0, flashC: '#fff', sky: 0 };
const stars = Array.from({ length: 70 }, (_, i) => [((hash32(i) % 1000) / 1000) * 1, ((hash32(i + 99) % 1000) / 1000) * 0.9]);

// particles (screen space, device px)
const PN = 180;
const parts = Array.from({ length: PN }, () => ({ on: false, x: 0, y: 0, vx: 0, vy: 0, g: 0, life: 0, max: 1, s: 1, c: '#fff' }));
let partI = 0;
function emit(x, y, vx, vy, life, s, c, g = 0) {
  const p = parts[partI];
  partI = (partI + 1) % PN;
  p.on = true;
  p.x = x;
  p.y = y;
  p.vx = vx;
  p.vy = vy;
  p.life = life;
  p.max = life;
  p.s = s;
  p.c = c;
  p.g = g;
}
const texts = [];
function floatText(text, color, big = false) {
  if (texts.length > 5) texts.shift();
  texts.push({ text, color, t: 0, big, x: 0.5 + (Math.random() - 0.5) * 0.12 });
}

// ------------------------------------------------------------ projection buffers
const ez = new Float64Array(MAXN + 2);
const ex = new Float64Array(MAXN + 2); // road centre offset (world) from curves
const ewy = new Float64Array(MAXN + 2); // world ground height
const esx = new Float64Array(MAXN + 2);
const esy = new Float64Array(MAXN + 2);
const es = new Float64Array(MAXN + 2);
const eclip = new Float64Array(MAXN + 2);
const evis = new Uint8Array(MAXN + 2);
const bucketsO = Array.from({ length: MAXN + 2 }, () => []);
const bucketsP = Array.from({ length: MAXN + 2 }, () => []);

let camZ = 0;
let Dk = 0;
let N = DRAW;

function quad(x1, y1, w1, x2, y2, w2, col) {
  ctx.fillStyle = col;
  ctx.beginPath();
  ctx.moveTo(x1 - w1, y1);
  ctx.lineTo(x2 - w2, y2);
  ctx.lineTo(x2 + w2, y2);
  ctx.lineTo(x1 + w1, y1);
  ctx.closePath();
  ctx.fill();
}

function curveXAt(z) {
  // linear interpolation of the road centre offset between projected edges
  if (z <= ez[0]) return ex[0];
  let k = z < ez[1] ? 1 : Math.floor(z / SEG) - Math.floor(camZ / SEG) + 1;
  if (k < 1) k = 1;
  if (k > N) return ex[N];
  const t = (z - ez[k - 1]) / (ez[k] - ez[k - 1] || 1);
  return ex[k - 1] + (ex[k] - ex[k - 1]) * t;
}

function segOf(z) {
  if (z < ez[1]) return 1;
  return Math.floor(z / SEG) - Math.floor(camZ / SEG) + 1;
}

function drawSprite(img, wx, wy, z, ww, wh, clipY, alpha = 1) {
  const cz = z - camZ;
  if (cz < NEAR) return;
  const s = Dk / cz;
  const sx = W / 2 + (wx - cam.x) * s;
  const sy = horizonY + (cam.y - wy) * s;
  const w = ww * s;
  const h = wh * s;
  if (sx + w / 2 < 0 || sx - w / 2 > W || sy - h > H || w < 0.6) return;
  let dh = h;
  let sh = img.height;
  if (sy > clipY) {
    const cut = sy - clipY;
    if (cut >= h) return;
    dh = h - cut;
    sh = (img.height * dh) / h;
  }
  const fade = cz > N * SEG - 70 ? clamp((N * SEG - cz) / 70, 0, 1) : 1;
  const a = alpha * fade;
  if (a <= 0.02) return;
  if (a < 1) ctx.globalAlpha = a;
  ctx.drawImage(img, 0, 0, img.width, sh, sx - w / 2, sy - h, w, dh);
  if (a < 1) ctx.globalAlpha = 1;
}

// ------------------------------------------------------------ render
function render(alpha, dt) {
  const g = game;
  const tr = g.track;
  const pz = g.pz + (g.z - g.pz) * alpha;
  const px = g.px + (g.x - g.px) * alpha;
  const py = g.py + (g.y - g.py) * alpha;
  camZ = pz - CAM_DIST;
  const gyP = tr.groundAt(pz);
  const kY = 1 - Math.exp(-dt * 9);
  if (!cam.init) {
    cam.init = true;
    cam.y = gyP + camH;
    cam.x = px * 0.55;
  }
  cam.y += (gyP + camH + py * 0.25 - cam.y) * kY;
  cam.x += (px * 0.55 - cam.x) * (1 - Math.exp(-dt * 8));
  const fovT = g.boostT > 0 ? 0.86 : 1 - clamp((g.speed - 30) / 80, 0, 0.1);
  cam.fov += (fovT - cam.fov) * (1 - Math.exp(-dt * 4));
  Dk = D * cam.fov;
  N = Math.min(DRAW, MAXN);

  // shake
  let sx0 = 0;
  let sy0 = 0;
  if (cam.shake > 0) {
    const m = cam.shake * cam.shake * 26 * dpr;
    sx0 = (Math.random() - 0.5) * m;
    sy0 = (Math.random() - 0.5) * m;
    cam.shake = Math.max(0, cam.shake - dt * 1.6);
  }
  ctx.setTransform(1, 0, 0, 1, sx0, sy0);

  // ---- sky
  const bf = pz / BIOME_LEN;
  const b0 = biomeOfZ(pz);
  const b1 = (b0 + 1) % BIOMES.length;
  const blend = clamp((bf - Math.floor(bf) - 0.955) / 0.045, 0, 1);
  cam.sky += tr.curveAt(Math.floor(pz / SEG)) * g.speed * dt * 160 * dpr;
  drawSky(b0, 1);
  if (blend > 0) drawSky(b1, blend);

  // ---- project road edges near -> far
  const base = Math.floor(camZ / SEG);
  let x = 0;
  let dx = 0;
  let zPrev = camZ + NEAR;
  let maxY = H + 40;
  ez[0] = zPrev;
  ex[0] = 0;
  ewy[0] = tr.groundAt(zPrev);
  for (let k = 0; k <= N; k++) {
    if (k > 0) {
      let z = (base + k) * SEG;
      if (z <= zPrev) z = zPrev + 0.01;
      const len = (z - zPrev) / SEG;
      const c = tr.curveAt(base + k - 1);
      x += dx * len + 0.5 * c * len * len;
      dx += c * len;
      ez[k] = z;
      ex[k] = x;
      ewy[k] = tr.yAt(base + k);
      zPrev = z;
    }
    const cz = ez[k] - camZ;
    const s = Dk / cz;
    es[k] = s;
    esx[k] = W / 2 + (ex[k] - cam.x) * s;
    esy[k] = horizonY + (cam.y - ewy[k]) * s;
    if (k > 0) {
      eclip[k] = maxY;
      evis[k] = esy[k] < esy[k - 1] && esy[k] < maxY ? 1 : 0;
      if (esy[k] < maxY) maxY = esy[k];
    }
  }

  // ---- road far -> near
  for (let k = N; k >= 1; k--) {
    if (!evis[k]) continue;
    const i = base + k - 1;
    const P = PAL[biomeOfZ(i * SEG)];
    const band = ((i / 3) | 0) & 1;
    const cz = ez[k] - camZ;
    const f = Math.min(FOGN - 1, Math.round(clamp((cz - 50) / (N * SEG - 50), 0, 1) * (FOGN - 1)));
    const y1 = esy[k - 1];
    const y2 = esy[k];
    const x1 = esx[k - 1];
    const x2 = esx[k];
    const s1 = es[k - 1];
    const s2 = es[k];
    ctx.fillStyle = band ? P.grass1[f] : P.grass0[f];
    ctx.fillRect(0, y2, W, y1 - y2 + 1);
    quad(x1, y1, (ROAD_HALF + 2.8) * s1, x2, y2, (ROAD_HALF + 2.8) * s2, band ? P.walk1[f] : P.walk0[f]);
    quad(x1, y1, (ROAD_HALF + 0.5) * s1, x2, y2, (ROAD_HALF + 0.5) * s2, band ? P.curb1[f] : P.curb0[f]);
    quad(x1, y1, ROAD_HALF * s1, x2, y2, ROAD_HALF * s2, band ? P.road1[f] : P.road0[f]);
    if (band && cz < 330) {
      const lc = P.line[f];
      const hw1 = 0.07 * s1;
      const hw2 = 0.07 * s2;
      quad(x1 - LANE_W * 0.5 * s1, y1, hw1, x2 - LANE_W * 0.5 * s2, y2, hw2, lc);
      quad(x1 + LANE_W * 0.5 * s1, y1, hw1, x2 + LANE_W * 0.5 * s2, y2, hw2, lc);
    }
  }

  // ---- bucket obstacles & pickups by segment
  for (let k = 0; k <= N; k++) {
    bucketsO[k].length = 0;
    bucketsP[k].length = 0;
  }
  for (const o of g.obstacles) {
    const k = segOf(o.z);
    if (k >= 1 && k <= N) bucketsO[k].push(o);
  }
  for (const p of g.pickups) {
    const k = segOf(p.z);
    if (k >= 1 && k <= N) bucketsP[k].push(p);
  }

  // ---- sprites far -> near
  const night = BIOMES[b0].night;
  const t = g.t;
  for (let k = N; k >= 1; k--) {
    const i = base + k - 1;
    const zSeg = i * SEG;
    const clip = eclip[k];
    const bio = biomeOfZ(zSeg);
    const cz = ez[k] - camZ;
    const xr = ex[k - 1];
    const wy = ewy[k - 1];
    const h = hash32(i);
    if (i % 6 === 0) {
      const side = (i / 6) & 1 ? -1 : 1;
      const lx = xr + side * (ROAD_HALF + 1.3);
      drawSprite(art.lamp, lx, wy, zSeg, 0.62, 4.6, clip);
      if (BIOMES[bio].night && cz < 260) {
        const s = Dk / Math.max(NEAR, zSeg - camZ);
        const gx = W / 2 + (lx - cam.x - side * 0.15) * s;
        const gy = horizonY + (cam.y - wy - 4.4) * s;
        if (gy < clip) {
          ctx.globalAlpha = 0.22;
          ctx.fillStyle = '#ffe9a6';
          ctx.beginPath();
          ctx.arc(gx, gy, 1.1 * s, 0, 6.283);
          ctx.fill();
          ctx.globalAlpha = 1;
        }
      }
    } else if ((h & 7) < 3) {
      const side = (h >> 3) & 1 ? -1 : 1;
      drawSprite(art.biome[bio].tree, xr + side * (ROAD_HALF + 4.2 + ((h >> 4) & 7) * 0.7), wy, zSeg, 4.4, 5.4, clip);
    } else if ((h & 7) === 3 && cz < 300) {
      const side = (h >> 3) & 1 ? -1 : 1;
      drawSprite(art.biome[bio].bush, xr + side * (ROAD_HALF + 2.0), wy, zSeg, 2.4, 1.3, clip);
    } else if ((h & 63) === 4 && cz < 220) {
      const side = (h >> 3) & 1 ? -1 : 1;
      drawSprite(art.hydrant, xr + side * (ROAD_HALF + 1.0), wy, zSeg, 0.45, 0.72, clip);
    }
    if (((h >> 9) & 3) === 0) {
      const side = (h >> 11) & 1 ? -1 : 1;
      drawSprite(art.biome[bio].tree, xr + side * (ROAD_HALF + 11 + ((h >> 12) & 15)), wy, zSeg, 5, 6.2, clip);
    }

    const bp = bucketsP[k];
    for (let j = 0; j < bp.length; j++) {
      const p = bp[j];
      const gy = tr.groundAt(p.z);
      const cx = curveXAt(p.z);
      if (p.taken) continue;
      if (p.type === 'fish') {
        const bob = Math.sin(t * 5 + p.z) * 0.08;
        drawSprite(art.fish, cx + p.x, gy + p.y - 0.22 + bob, p.z, 0.78, 0.47, clip);
      } else {
        const bob = Math.sin(t * 4) * 0.12;
        drawSprite(art.nip, cx + p.x, gy + p.y - 0.5 + bob, p.z, 1.15, 1.15, clip);
      }
    }
    const bo = bucketsO[k];
    for (let j = 0; j < bo.length; j++) drawObstacle(bo[j], clip, night);
  }

  drawPlayer(px, py, pz, gyP, dt);
  updateParticles(dt);
  drawVacuum(dt);
  drawOverlays(dt);
  ctx.setTransform(1, 0, 0, 1, 0, 0);
}

function drawSky(b, a) {
  const B = BIOMES[b];
  const art2 = art.biome[b];
  if (a < 1) ctx.globalAlpha = a;
  ctx.fillStyle = skyGrads[b];
  ctx.fillRect(-20, -20, W + 40, H + 40);
  const sk = cam.sky;
  // sun / moon
  const sx = W * 0.78 - ((sk * 0.15) % (W * 1.6));
  const sunX = ((sx % (W * 1.6)) + W * 1.6) % (W * 1.6) - W * 0.3;
  const r = Math.min(W, H) * 0.06;
  ctx.fillStyle = B.sun;
  ctx.globalAlpha = a * 0.25;
  ctx.beginPath();
  ctx.arc(sunX, horizonY * 0.42, r * 1.8, 0, 6.283);
  ctx.fill();
  ctx.globalAlpha = a;
  ctx.beginPath();
  ctx.arc(sunX, horizonY * 0.42, r, 0, 6.283);
  ctx.fill();
  if (B.night) {
    ctx.fillStyle = '#ffffff';
    for (const [u, v] of stars) {
      const xx = (((u * W * 2 - sk * 0.1) % (W * 2)) + W * 2) % (W * 2);
      if (xx < W) ctx.fillRect(xx, v * horizonY, 2 * dpr, 2 * dpr);
    }
  } else {
    const cw = Math.min(W, H) * 0.32;
    for (let k = 0; k < 4; k++) {
      const span = W + cw * 2;
      const xx = ((((k * 0.29 + 0.1) * span - sk * 0.25 - game.t * 6 * dpr * (k + 1)) % span) + span) % span - cw;
      ctx.drawImage(art.cloud, xx, horizonY * (0.12 + k * 0.13), cw * (1 - k * 0.12), cw * 0.43 * (1 - k * 0.12));
    }
  }
  // skyline
  const sl = art2.skyline;
  const sh = Math.min(H * 0.2, W * 0.32);
  const sw = (sl.width / sl.height) * sh;
  let ox = -((sk * 0.5) % sw);
  if (ox > 0) ox -= sw;
  for (let xx = ox; xx < W; xx += sw) ctx.drawImage(sl, xx, horizonY - sh + 2, sw + 1, sh);
  ctx.globalAlpha = 1;
}

function drawObstacle(o, clip, night) {
  const g = game;
  const z = o.z;
  const gy = g.track.groundAt(Math.max(z, camZ + NEAR));
  const cx = curveXAt(z) + o.x;
  let img;
  let w;
  let h;
  if (o.type === 'box') {
    img = art.box;
    w = 1.65;
    h = 1.45;
  } else if (o.type === 'bar') {
    img = art.bar;
    w = 2.4;
    h = 2.08;
  } else if (o.type === 'van') {
    img = art.van;
    w = 2.3;
    h = 2.6;
  } else {
    img = art.car;
    w = 1.5;
    h = 1.02;
  }
  if (o.hit) {
    const tt = o.hitT;
    if (tt > 1.2) return;
    const cz = z - camZ;
    if (cz < NEAR) return;
    const s = Dk / cz;
    const sx = W / 2 + (cx + o.hdir * tt * 7 - cam.x) * s;
    const sy = horizonY + (cam.y - gy - (tt * 7 - 14 * tt * tt)) * s;
    ctx.save();
    ctx.globalAlpha = clamp(1.2 - tt, 0, 1);
    ctx.translate(sx, sy - (h * s) / 2);
    ctx.rotate(o.hdir * tt * 7);
    ctx.drawImage(img, (-w * s) / 2, (-h * s) / 2, w * s, h * s);
    ctx.restore();
    return;
  }
  if (o.type === 'car') {
    const wob = o.active ? Math.sin(g.t * 30 + o.z) * 0.02 : 0;
    drawSprite(img, cx, gy + wob, z, w, h, clip);
    if (o.active && (night || Math.sin(g.t * 14) > 0)) {
      const cz = z - camZ;
      if (cz > NEAR && cz < 200) {
        const s = Dk / cz;
        const sx = W / 2 + (cx - cam.x) * s;
        const sy = horizonY + (cam.y - gy - 0.36) * s;
        if (sy < clip) {
          ctx.globalAlpha = 0.35;
          ctx.fillStyle = '#fff7b0';
          ctx.beginPath();
          ctx.arc(sx - 0.47 * s, sy, 0.22 * s, 0, 6.283);
          ctx.arc(sx + 0.47 * s, sy, 0.22 * s, 0, 6.283);
          ctx.fill();
          ctx.globalAlpha = 1;
        }
      }
    }
    return;
  }
  drawSprite(img, cx, gy, z, w, h, clip);
  if (o.type === 'bar' && Math.sin(g.t * 9) > 0.2) {
    const cz = z - camZ;
    if (cz > NEAR && cz < 160) {
      const s = Dk / cz;
      const sy = horizonY + (cam.y - gy - 1.84) * s;
      if (sy < clip) {
        ctx.globalAlpha = 0.45;
        ctx.fillStyle = '#ffb02e';
        for (const sd of [-1, 1]) {
          ctx.beginPath();
          ctx.arc(W / 2 + (cx + sd * 1.13 - cam.x) * s, sy, 0.22 * s, 0, 6.283);
          ctx.fill();
        }
        ctx.globalAlpha = 1;
      }
    }
  }
}

function drawPlayer(px, py, pz, gyP, dt) {
  const g = game;
  const s = Dk / CAM_DIST;
  const cx = curveXAt(pz) + px;
  const sx = W / 2 + (cx - cam.x) * s;
  const gsy = horizonY + (cam.y - gyP) * s;
  // caught animation: shrink into the vacuum
  let scale = 1;
  let ox = 0;
  let oy = 0;
  let rot = 0;
  if (mode === 'dying' && g.cause === 'caught') {
    const k = clamp(dieT / 0.9, 0, 1);
    scale = 1 - k * 0.85;
    oy = k * k * (H - gsy) * 0.9;
    rot = k * 9;
  } else if (mode === 'dying' && g.cause === 'crash') {
    rot = Math.min(dieT * 3, 1.2) * (g.x <= 0 ? -1 : 1);
  }
  // shadow
  const shW = 0.62 * s * (1 - Math.min(py, 2.5) * 0.18) * scale;
  ctx.fillStyle = 'rgba(0,0,0,0.28)';
  ctx.beginPath();
  ctx.ellipse(sx + ox, gsy + oy, shW, shW * 0.26, 0, 0, 6.283);
  ctx.fill();
  if (g.boostT > 0) {
    ctx.globalAlpha = 0.35 + 0.15 * Math.sin(g.t * 20);
    ctx.fillStyle = '#9dff6a';
    ctx.beginPath();
    ctx.ellipse(sx, gsy - (py + 0.55) * s, 0.95 * s, 0.85 * s, 0, 0, 6.283);
    ctx.fill();
    ctx.globalAlpha = 1;
    if (Math.random() < 0.7) emit(sx + (Math.random() - 0.5) * 0.8 * s, gsy - py * s - Math.random() * s, (Math.random() - 0.5) * 40 * dpr, 220 * dpr, 0.45, 5 * dpr, '#b8ff8a');
  }
  if (g.invulnT > 0 && g.boostT <= 0 && Math.sin(g.t * 38) < 0) ctx.globalAlpha = 0.4;
  const sliding = g.slideT > 0 && py < 0.3;
  const lean = clamp((g.lane * LANE_W - g.x) * 0.16, -0.32, 0.32);
  const bob = g.grounded && !sliding && mode === 'play' ? Math.abs(Math.sin(g.t * 16)) * 0.035 : 0;
  ctx.save();
  ctx.translate(sx + ox, gsy - py * s + oy);
  ctx.rotate(lean * 0.6 + rot);
  ctx.scale(scale, scale);
  // board
  const bw = 1.18 * s;
  const bh = bw * (72 / 256);
  const tilt = !g.grounded ? clamp(g.vy * 0.012, -0.18, 0.18) : 0;
  ctx.save();
  ctx.rotate(tilt);
  ctx.drawImage(art.board, -bw / 2, -bh * 0.92, bw, bh);
  ctx.restore();
  // cat
  const cw = 1.08 * s * (sliding ? 1.14 : !g.grounded ? 0.96 : 1);
  const ch = 1.08 * s * (sliding ? 0.62 : !g.grounded ? 1.07 : 1);
  ctx.rotate(lean * 0.5);
  const frame = art.cats[((g.t * 9) | 0) & 1];
  ctx.drawImage(frame, -cw / 2, -bh * 0.55 - ch - bob * s, cw, ch);
  ctx.restore();
  ctx.globalAlpha = 1;
  if (mode === 'dying' && g.cause === 'crash') {
    for (let k = 0; k < 3; k++) {
      const a = g.t * 0 + dieT * 6 + (k * 6.283) / 3;
      ctx.fillStyle = '#ffd23f';
      ctx.font = `${Math.round(0.35 * s)}px system-ui`;
      ctx.fillText('★', sx + Math.cos(a) * 0.5 * s, gsy - 1.5 * s + Math.sin(a) * 0.15 * s);
    }
  }
  render.playerSX = sx;
  render.playerSY = gsy - (py + 0.6) * s;
  render.playerS = s;
}

function updateParticles(dt) {
  for (let i = 0; i < PN; i++) {
    const p = parts[i];
    if (!p.on) continue;
    p.life -= dt;
    if (p.life <= 0) {
      p.on = false;
      continue;
    }
    p.vy += p.g * dt;
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    ctx.globalAlpha = p.life / p.max;
    ctx.fillStyle = p.c;
    ctx.fillRect(p.x - p.s / 2, p.y - p.s / 2, p.s, p.s);
  }
  ctx.globalAlpha = 1;
}

function drawVacuum(dt) {
  const g = game;
  let c = clamp(1 - (g.gap - STUMBLE.gap) / (13 - STUMBLE.gap), 0, 1);
  if (mode === 'dying' && g.cause === 'caught') c = 1 + clamp(dieT / 0.6, 0, 1) * 0.5;
  drawVacuum.c = (drawVacuum.c || 0) + (c - (drawVacuum.c || 0)) * (1 - Math.exp(-dt * 6));
  const cc = drawVacuum.c;
  sound.setDanger(mode === 'play' ? clamp(cc, 0, 1) : 0);
  if (cc < 0.02) return;
  const vw = Math.min(W * 1.05, H * 0.85);
  const vh = (vw * 300) / 560;
  const x0 = W / 2 - vw / 2 + Math.sin(g.t * 2.3) * vw * 0.03;
  const y0 = H - vh * (0.08 + 0.5 * cc);
  // danger glow
  ctx.globalAlpha = clamp(cc, 0, 1) * 0.5;
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, W, H);
  ctx.globalAlpha = 1;
  // suction streaks toward the vacuum
  if (cc > 0.35) {
    ctx.strokeStyle = 'rgba(255,255,255,0.55)';
    ctx.lineWidth = 2 * dpr;
    ctx.beginPath();
    for (let k = 0; k < 7; k++) {
      const a = (k / 7) * 3.14 + g.t * 3;
      const r = ((g.t * 1.7 + k * 0.37) % 1) * vw * 0.45;
      const xx = W / 2 + Math.cos(a) * (vw * 0.5 - r);
      const yy = y0 - Math.abs(Math.sin(a)) * (vh * 0.8 - r * 0.5);
      ctx.moveTo(xx, yy);
      ctx.lineTo(xx + (W / 2 - xx) * 0.12, yy + (y0 + vh * 0.3 - yy) * 0.12);
    }
    ctx.stroke();
  }
  ctx.drawImage(art.vacuum, x0, y0, vw, vh);
  // brushes
  ctx.strokeStyle = '#b8bec9';
  ctx.lineWidth = 3 * dpr;
  for (const sd of [-1, 1]) {
    const bx = W / 2 + sd * vw * 0.38;
    const by = y0 + vh * 0.82;
    ctx.beginPath();
    for (let k = 0; k < 3; k++) {
      const a = g.t * 22 * sd + (k * 6.283) / 3;
      ctx.moveTo(bx, by);
      ctx.lineTo(bx + Math.cos(a) * vw * 0.07, by + Math.sin(a) * vw * 0.025);
    }
    ctx.stroke();
  }
  // eye
  const pulse = 0.6 + 0.4 * Math.sin(g.t * (6 + cc * 10));
  const ex0 = W / 2 + Math.sin(g.t * 3.1) * vw * 0.12;
  const ey0 = y0 + vh * 0.42;
  ctx.fillStyle = `rgba(255,40,70,${0.25 * pulse})`;
  ctx.beginPath();
  ctx.ellipse(ex0, ey0, vw * 0.11, vh * 0.09, 0, 0, 6.283);
  ctx.fill();
  ctx.fillStyle = `rgba(255,70,90,${0.7 + 0.3 * pulse})`;
  ctx.beginPath();
  ctx.ellipse(ex0, ey0, vw * 0.05, vh * 0.035, 0, 0, 6.283);
  ctx.fill();
  ctx.fillStyle = '#fff';
  ctx.fillRect(ex0 - vw * 0.012, ey0 - vh * 0.012, vw * 0.024, vh * 0.024);
}

function drawOverlays(dt) {
  const g = game;
  // speed lines
  const sp = g.boostT > 0 ? 1 : clamp((g.speed - 26) / 20, 0, 1);
  if (sp > 0 && (mode === 'play' || mode === 'title')) {
    ctx.strokeStyle = g.boostT > 0 ? 'rgba(200,255,170,0.55)' : 'rgba(255,255,255,0.35)';
    ctx.lineWidth = 2 * dpr;
    ctx.beginPath();
    const n = Math.round(6 + sp * 10);
    const vx = W / 2;
    const vy = horizonY;
    for (let k = 0; k < n; k++) {
      const a = Math.random() * 6.283;
      const r0 = Math.max(W, H) * (0.45 + Math.random() * 0.2);
      const r1 = r0 + Math.max(W, H) * (0.12 + sp * 0.2);
      ctx.moveTo(vx + Math.cos(a) * r0, vy + Math.sin(a) * r0 * 0.9);
      ctx.lineTo(vx + Math.cos(a) * r1, vy + Math.sin(a) * r1 * 0.9);
    }
    ctx.stroke();
  }
  // floating texts
  for (let i = texts.length - 1; i >= 0; i--) {
    const tx = texts[i];
    tx.t += dt;
    if (tx.t > 1.1) {
      texts.splice(i, 1);
      continue;
    }
    const k = tx.t / 1.1;
    const size = Math.round((tx.big ? 34 : 24) * dpr * (k < 0.12 ? 0.6 + k * 3.4 : 1));
    ctx.font = `900 ${size}px "PingFang SC","HarmonyOS Sans SC","MiSans","Microsoft YaHei",system-ui,sans-serif`;
    ctx.textAlign = 'center';
    ctx.globalAlpha = k > 0.7 ? (1 - k) / 0.3 : 1;
    const yy = H * 0.3 - k * 50 * dpr - i * 6 * dpr;
    ctx.lineWidth = 6 * dpr;
    ctx.strokeStyle = 'rgba(40,20,10,0.8)';
    ctx.strokeText(tx.text, W * tx.x, yy);
    ctx.fillStyle = tx.color;
    ctx.fillText(tx.text, W * tx.x, yy);
    ctx.globalAlpha = 1;
  }
  if (cam.flash > 0) {
    ctx.globalAlpha = cam.flash;
    ctx.fillStyle = cam.flashC;
    ctx.fillRect(-20, -20, W + 40, H + 40);
    ctx.globalAlpha = 1;
    cam.flash = Math.max(0, cam.flash - dt * 2.5);
  }
}

// ------------------------------------------------------------ events -> fx/sound
function handleEvents() {
  const g = game;
  const ev = g.events;
  if (!ev.length) return;
  const psx = render.playerSX || W / 2;
  const psy = render.playerSY || H * 0.75;
  const ps = render.playerS || 50;
  for (let i = 0; i < ev.length; i++) {
    const e = ev[i];
    if (mode === 'title' && e.type !== 'lane' && e.type !== 'jump' && e.type !== 'land') continue;
    if (mode !== 'title') sound.play(e.type, e.a);
    switch (e.type) {
      case 'jump':
      case 'land':
        for (let k = 0; k < 6; k++)
          emit(psx + (Math.random() - 0.5) * ps * 0.8, psy + ps * 0.6, (Math.random() - 0.5) * 120 * dpr, -Math.random() * 60 * dpr, 0.35, 4 * dpr, 'rgba(255,255,255,0.8)', 200 * dpr);
        break;
      case 'fish':
        for (let k = 0; k < 8; k++) {
          const a = Math.random() * 6.283;
          emit(psx, psy - ps * 0.2, Math.cos(a) * 260 * dpr, Math.sin(a) * 260 * dpr - 100 * dpr, 0.4, 5 * dpr, k & 1 ? '#ffe27a' : '#bfe3ff', 500 * dpr);
        }
        if (e.a >= 4 && e.a % 4 === 0) floatText(`连吃 ×${e.a}`, '#ffe27a');
        break;
      case 'near':
        floatText(`极限闪避 +${e.a}`, '#7dfcff', true);
        cam.shake = Math.max(cam.shake, 0.12);
        vibrate(12);
        break;
      case 'hop':
        floatText('漂亮！+10', '#ffffff');
        break;
      case 'duck':
        floatText('滑过去！+10', '#ffffff');
        break;
      case 'stumble':
        cam.shake = 0.45;
        cam.flash = 0.35;
        cam.flashC = '#ff2c4a';
        hitstop = 0.08;
        floatText('绊倒了！扫地机追上来了', '#ff6b7d', true);
        vibrate([40, 30, 60]);
        break;
      case 'bump':
        cam.shake = Math.max(cam.shake, 0.25);
        break;
      case 'edge':
        cam.shake = Math.max(cam.shake, 0.08);
        break;
      case 'smash':
        cam.shake = Math.max(cam.shake, 0.2);
        for (let k = 0; k < 14; k++)
          emit(psx + (Math.random() - 0.5) * ps, psy - ps * 0.4, (Math.random() - 0.5) * 700 * dpr, -Math.random() * 500 * dpr, 0.6, 7 * dpr, k & 1 ? '#c98b4c' : '#ffffff', 1300 * dpr);
        floatText('撞飞！+15', '#b8ff8a');
        break;
      case 'boost':
        cam.flash = 0.45;
        cam.flashC = '#b8ff8a';
        cam.shake = Math.max(cam.shake, 0.18);
        floatText('猫薄荷冲刺！', '#b8ff8a', true);
        vibrate(30);
        break;
      case 'caught':
      case 'crash':
        cam.shake = 0.8;
        cam.flash = 0.5;
        cam.flashC = e.type === 'crash' ? '#ffffff' : '#ff2c4a';
        vibrate([80, 40, 160]);
        break;
      case 'hint':
        showHint(e.a);
        break;
    }
  }
  ev.length = 0;
}

function vibrate(p) {
  try {
    if (navigator.vibrate) navigator.vibrate(p);
  } catch (e) {}
}

// ------------------------------------------------------------ HUD / screens
const hud = $('hud');
const elDist = $('dist');
const elScore = $('score');
const elFish = $('fish');
const elHint = $('hint');
const elBoost = $('boost');
let hintTimer = 0;
let shown = { d: -1, s: -1, f: -1, b: -1 };

function showHint(text) {
  elHint.textContent = text;
  elHint.classList.add('on');
  clearTimeout(hintTimer);
  hintTimer = setTimeout(() => elHint.classList.remove('on'), 2400);
}

function updateHud() {
  const g = game;
  const d = Math.floor(g.z);
  if (d !== shown.d) {
    shown.d = d;
    elDist.textContent = d;
  }
  const sc = score(g);
  if (sc !== shown.s) {
    shown.s = sc;
    elScore.textContent = sc;
  }
  if (g.fish !== shown.f) {
    shown.f = g.fish;
    elFish.textContent = g.fish;
  }
  const b = g.boostT > 0 ? Math.ceil(g.boostT * 10) : 0;
  if (b !== shown.b) {
    shown.b = b;
    elBoost.style.transform = `scaleX(${b / 40})`;
    elBoost.parentElement.classList.toggle('on', b > 0);
  }
}

function screen(id) {
  for (const s of document.querySelectorAll('.screen')) s.hidden = s.id !== id;
}

function startGame() {
  sound.unlock();
  game = createGame({ seed: SEED ?? undefined, tutorial: !tutDone });
  mode = 'play';
  acc = 0;
  hitstop = 0;
  dieT = 0;
  cam.init = false;
  cam.shake = 0;
  cam.flash = 0;
  texts.length = 0;
  for (const p of parts) p.on = false;
  shown = { d: -1, s: -1, f: -1, b: -1 };
  screen(null);
  hud.hidden = false;
  document.body.classList.add('playing');
  sound.play('start');
  sound.startMusic();
  ensureLoop();
}

function toTitle() {
  game = createGame({ demo: true, seed: 7 });
  mode = 'title';
  cam.init = false;
  hud.hidden = true;
  document.body.classList.remove('playing');
  sound.stopMusic();
  $('best').textContent = best;
  screen('title');
  ensureLoop();
}

function gameOver() {
  mode = 'over';
  sound.stopMusic();
  sound.setDanger(0);
  const g = game;
  const sc = score(g);
  const isBest = sc > best;
  if (isBest) {
    best = sc;
    store.set('chase.best', best);
  }
  if (g.z > 250) {
    tutDone = true;
    store.set('chase.tut', '1');
  }
  $('overTitle').textContent = g.cause === 'crash' ? '撞上快递车了！' : '被扫地机吸走了！';
  $('overTip').textContent =
    g.cause === 'crash'
      ? '快递车是硬的，只能换道躲开。'
      : '绊倒一次后 5 秒内再绊倒，就会被吸走。吃到猫薄荷能甩开它。';
  $('oDist').textContent = Math.floor(g.z);
  $('oFish').textContent = g.fish;
  $('oNear').textContent = g.nearMisses;
  $('oScore').textContent = sc;
  $('oBest').textContent = best;
  $('newBest').hidden = !isBest;
  hud.hidden = true;
  document.body.classList.remove('playing');
  screen('over');
  if (isBest) setTimeout(() => sound.play('record'), 250);
  setTimeout(() => $('again').focus({ preventScroll: true }), 50);
}

function pause() {
  if (mode !== 'play') return;
  mode = 'pause';
  sound.stopMusic();
  sound.setDanger(0);
  screen('pause');
}

function resume() {
  if (mode !== 'pause') return;
  mode = 'play';
  screen(null);
  sound.unlock();
  sound.startMusic();
  last = performance.now();
  ensureLoop();
}

// ------------------------------------------------------------ input
function act(a) {
  if (mode !== 'play') return;
  input(game, a);
}

const KEYS = {
  ArrowLeft: 'left',
  KeyA: 'left',
  ArrowRight: 'right',
  KeyD: 'right',
  ArrowUp: 'jump',
  KeyW: 'jump',
  Space: 'jump',
  ArrowDown: 'slide',
  KeyS: 'slide',
};
window.addEventListener('keydown', (e) => {
  sound.unlock();
  const code = e.code;
  if (mode === 'play') {
    if (KEYS[code]) {
      e.preventDefault();
      if (!e.repeat) act(KEYS[code]);
    } else if (code === 'KeyP' || code === 'Escape') pause();
    return;
  }
  if ((mode === 'title' || mode === 'over') && (code === 'Space' || code === 'Enter')) {
    e.preventDefault();
    startGame();
  } else if (mode === 'pause' && (code === 'Space' || code === 'Enter' || code === 'KeyP' || code === 'Escape')) {
    e.preventDefault();
    resume();
  }
});

const touch = { on: false, id: -1, x: 0, y: 0, t: 0, axis: '', n: 0 };
canvas.addEventListener(
  'pointerdown',
  (e) => {
    sound.unlock();
    if (mode !== 'play') return;
    e.preventDefault();
    touch.on = true;
    touch.id = e.pointerId;
    touch.x = e.clientX;
    touch.y = e.clientY;
    touch.axis = '';
    touch.n = 0;
    try {
      canvas.setPointerCapture(e.pointerId);
    } catch (err) {}
  },
  { passive: false }
);
canvas.addEventListener(
  'pointermove',
  (e) => {
    if (!touch.on || e.pointerId !== touch.id) return;
    e.preventDefault();
    const evs = e.getCoalescedEvents ? e.getCoalescedEvents() : null;
    const list = evs && evs.length ? evs : [e];
    for (const pe of list) swipeCheck(pe.clientX, pe.clientY);
  },
  { passive: false }
);
function swipeCheck(x, y) {
  const dx = x - touch.x;
  const dy = y - touch.y;
  const base = clamp(Math.min(window.innerWidth, window.innerHeight) * 0.035, 12, 26);
  const adx = Math.abs(dx);
  const ady = Math.abs(dy);
  if (adx < base && ady < base) return;
  const axis = adx > ady ? 'h' : 'v';
  // a second move along the same axis in one drag needs a longer pull
  if (touch.n > 0 && axis === touch.axis && Math.max(adx, ady) < base * 2.4) return;
  if (axis === 'h') act(dx < 0 ? 'left' : 'right');
  else act(dy < 0 ? 'jump' : 'slide');
  touch.axis = axis;
  touch.n++;
  touch.x = x;
  touch.y = y;
}
const endTouch = (e) => {
  if (e.pointerId === touch.id) touch.on = false;
};
canvas.addEventListener('pointerup', endTouch);
canvas.addEventListener('pointercancel', endTouch);
// stop iOS / WeChat from scrolling, zooming or bouncing the page
document.addEventListener('touchmove', (e) => e.preventDefault(), { passive: false });
document.addEventListener('gesturestart', (e) => e.preventDefault());
document.addEventListener('dblclick', (e) => e.preventDefault());

$('startBtn').addEventListener('click', startGame);
$('again').addEventListener('click', startGame);
$('home').addEventListener('click', toTitle);
$('pauseBtn').addEventListener('click', pause);
$('resumeBtn').addEventListener('click', resume);
$('restartBtn').addEventListener('click', startGame);
$('quitBtn').addEventListener('click', toTitle);
for (const b of document.querySelectorAll('.mute')) {
  b.addEventListener('click', () => {
    sound.unlock();
    sound.setMuted(!sound.muted);
    syncMute();
  });
}
function syncMute() {
  for (const b of document.querySelectorAll('.mute')) {
    b.classList.toggle('off', sound.muted);
    b.setAttribute('aria-pressed', sound.muted ? 'true' : 'false');
    b.lastElementChild.textContent = sound.muted ? '声音：关' : '声音：开';
  }
}
document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    pause();
    sound.suspend();
  } else sound.resume();
});
window.addEventListener('blur', pause);
window.addEventListener('resize', () => {
  resize();
  if (!running) renderOnce();
});

// ------------------------------------------------------------ loop
let ema = 16;
let slowT = 0;
function frame(ts) {
  if (!running) return;
  let dt = (ts - last) / 1000;
  last = ts;
  if (!(dt > 0)) dt = 0;
  if (dt > 0.1) dt = 0.1;

  if (mode === 'play' && dt > 0) {
    ema += (dt * 1000 - ema) * 0.05;
    if (ema > 21) slowT += dt;
    else slowT = Math.max(0, slowT - dt);
    if (slowT > 2.5 && renderScale > 0.6) {
      renderScale = Math.max(0.6, renderScale - 0.15);
      DRAW = Math.max(95, DRAW - 20);
      slowT = 0;
      resize();
    }
  }

  if (mode === 'play' || mode === 'title') {
    if (hitstop > 0) hitstop -= dt;
    else {
      acc += dt;
      let n = 0;
      while (acc >= TICK && n < 14) {
        if (mode === 'title') demoPilot();
        else if (BOT) {
          const a = botThink(game);
          if (a) input(game, a);
        }
        step(game, TICK);
        acc -= TICK;
        n++;
        if (game.over) break;
      }
      if (n === 14) acc = 0;
    }
    handleEvents();
    if (mode === 'play') {
      updateHud();
      sound.setTempo(clamp((game.speed - 15) / 31, 0, 1));
      if (game.over) {
        mode = 'dying';
        dieT = 0;
        acc = 0;
      }
    }
  } else if (mode === 'dying') {
    step(game, dt);
    handleEvents();
    dieT += dt;
    if (dieT > 1.15) gameOver();
  }

  render(mode === 'play' || mode === 'title' ? acc / TICK : 1, dt);
  if (mode === 'pause' || mode === 'over') {
    overIdle += dt;
    if (overIdle > 0.6) {
      running = false;
      return;
    }
  } else overIdle = 0;
  requestAnimationFrame(frame);
}
let overIdle = 0;

function ensureLoop() {
  overIdle = 0;
  if (running) return;
  running = true;
  last = performance.now();
  requestAnimationFrame(frame);
}

function renderOnce() {
  render(1, 0);
}

function demoPilot() {
  demoT -= TICK;
  if (demoT <= 0) {
    demoT = 0.8 + Math.random() * 1.4;
    const r = Math.random();
    if (r < 0.7) input(game, game.lane === -1 ? 'right' : game.lane === 1 ? 'left' : Math.random() < 0.5 ? 'left' : 'right');
    else input(game, 'jump');
  }
}

// ------------------------------------------------------------ boot
function boot() {
  resize();
  const face = drawCatFace(240);
  face.className = 'face';
  face.setAttribute('aria-hidden', 'true');
  $('logoFace').replaceWith(face);
  const face2 = drawCatFace(160);
  face2.className = 'face small';
  face2.setAttribute('aria-hidden', 'true');
  $('overFace').replaceWith(face2);
  $('best').textContent = best;
  const touchDev = matchMedia('(pointer: coarse)').matches;
  document.body.classList.add(touchDev ? 'touch' : 'mouse');
  syncMute();
  screen('title');
  document.body.classList.add('ready');
  ensureLoop();
}

window.__chase = {
  get game() {
    return game;
  },
  get mode() {
    return mode;
  },
  get frameMs() {
    return ema;
  },
  get quality() {
    return { renderScale, DRAW };
  },
  start: startGame,
  act,
  pause,
  resume,
};

boot();
