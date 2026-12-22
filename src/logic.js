// 橘宝快逃 CHASE — pure game simulation (no DOM, deterministic, unit-tested).
// Units: metres and seconds. +z is forward along the road, +x is to the right.

export const TICK = 1 / 120;
export const SEG = 3; // length of one road segment
export const LANE_W = 2.2; // distance between lane centres
export const ROAD_HALF = LANE_W * 1.5 + 0.5;
export const PLAYER = { hw: 0.42, depth: 0.8, height: 1.25, slideHeight: 0.55 };
export const JUMP = { v: 13.6, g: 50, fastFall: 32, buffer: 0.14 };
export const SLIDE_TIME = 0.62;
export const LANE_K = 26; // lane-change sharpness (higher = snappier)
export const FORGIVE = 0.14; // hitbox forgiveness
export const STUMBLE = { window: 5, invuln: 1.1, slow: 0.62, gap: 2.4 };
export const CHASER = { start: 7, far: 30, regen: 2.8 };
export const BOOST = { time: 4, mult: 1.38 };
export const CAR_ACT = 70; // remote-control cars start rolling at this distance
export const SPAWN_AHEAD = 330;

export const OBST = {
  box: { hw: 0.78, d: 1.0, h: 0.95, kind: 'low' },
  car: { hw: 0.68, d: 1.5, h: 0.85, kind: 'low', v: 9 },
  bar: { hw: 1.05, d: 0.35, h: 0.9, kind: 'high' }, // h = clearance under the bar
  van: { hw: 1.0, d: 3.4, h: 3.0, kind: 'wall' },
};

export function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function hash32(n) {
  let h = Math.imul(n ^ 0x9e3779b9, 0x85ebca6b);
  h ^= h >>> 13;
  h = Math.imul(h, 0xc2b2ae35);
  h ^= h >>> 16;
  return h >>> 0;
}

export const smooth = (t) => t * t * (3 - 2 * t);
export const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);

export function baseSpeed(z) {
  return 15 + 31 * (1 - Math.exp(-Math.max(0, z) / 2600));
}
export function difficulty(z) {
  return clamp((z - 120) / 5000, 0, 1);
}

// ---------------------------------------------------------------- track
const CAP = 4096;
const MASK = CAP - 1;

export class Track {
  constructor(rand) {
    this.rand = rand;
    this.curve = new Float32Array(CAP);
    this.y = new Float32Array(CAP);
    this.n = 0;
    this.lastY = 0;
    this.add(50, 0, 0);
  }
  add(len, curve, dh) {
    const y0 = this.lastY;
    const edge = Math.max(1, Math.floor(len * 0.25));
    for (let k = 0; k < len; k++) {
      const i = this.n++ & MASK;
      let c = curve;
      if (k < edge) c = curve * smooth(k / edge);
      else if (k >= len - edge) c = curve * smooth((len - k) / edge);
      this.curve[i] = c;
      this.y[i] = y0 + dh * smooth(k / len);
    }
    this.lastY = y0 + dh;
  }
  addRandom() {
    const r = this.rand;
    const roll = r();
    const len = 30 + Math.floor(r() * 70);
    const sgn = () => (r() < 0.5 ? -1 : 1);
    let dh = sgn() * (3 + r() * 8);
    if (Math.abs(this.lastY + dh) > 22) dh = -dh;
    if (roll < 0.22) this.add(len, 0, 0);
    else if (roll < 0.58) this.add(len, sgn() * (0.006 + r() * 0.02), 0);
    else if (roll < 0.8) this.add(len, 0, dh);
    else this.add(len, sgn() * (0.006 + r() * 0.016), dh * 0.7);
  }
  ensure(idx) {
    while (this.n <= idx + 1) this.addRandom();
  }
  curveAt(i) {
    return this.curve[i & MASK];
  }
  yAt(i) {
    return this.y[i & MASK];
  }
  groundAt(z) {
    const f = z / SEG;
    const i = Math.floor(f);
    const a = this.yAt(i);
    return a + (this.yAt(i + 1) - a) * (f - i);
  }
}

// ---------------------------------------------------------------- rows
// A row is one "wall" of obstacles across the three lanes (-1, 0, 1).
const PATTERNS = [
  ['oneBox', (d) => 1 - 0.5 * d, ['box', null, null]],
  ['oneVan', () => 1, ['van', null, null]],
  ['twoBox', () => 0.45, ['box', 'box', null]],
  ['twoVans', (d) => 0.3 + 1.2 * d, ['van', 'van', null]],
  ['vanBox', (d) => 0.25 + 0.8 * d, ['van', 'box', null]],
  ['boxWall', (d) => (d > 0.04 ? 0.3 + 0.4 * d : 0), ['box', 'box', 'box']],
  ['barWall', (d) => (d > 0.08 ? 0.3 + 0.4 * d : 0), ['bar', 'bar', 'bar']],
  ['oneBar', (d) => (d > 0.02 ? 0.4 : 0), ['bar', null, null]],
  ['barVans', (d) => (d > 0.22 ? 0.7 * d : 0), ['bar', 'van', 'van']],
  ['mixed', (d) => (d > 0.32 ? 0.7 * d : 0), ['box', 'bar', 'van']],
  ['car', (d) => (d > 0.02 ? 0.35 + 0.45 * d : 0), ['car', null, null]],
];

export const LANE_SWITCH_T = 0.17; // time budget per lane switch used by the generator
export const REACT_T = 0.16;

export function passable(lanes) {
  const out = [];
  for (let l = 0; l < 3; l++) if (lanes[l] !== 'van') out.push(l - 1);
  return out;
}

export function reachable(prevPass, pass, dt) {
  for (const p of prevPass)
    for (const q of pass) if (Math.abs(p - q) * LANE_SWITCH_T + REACT_T <= dt) return true;
  return false;
}

function pickPattern(rand, dif) {
  let total = 0;
  for (const p of PATTERNS) total += p[1](dif);
  let r = rand() * total;
  for (const p of PATTERNS) {
    r -= p[1](dif);
    if (r <= 0) return p;
  }
  return PATTERNS[0];
}

function shuffled(rand, arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    const t = a[i];
    a[i] = a[j];
    a[j] = t;
  }
  return a;
}

export function rowDepth(lanes) {
  let d = 0;
  for (const t of lanes) if (t && t !== 'car') d = Math.max(d, OBST[t].d);
  return d;
}

const TUTORIAL = [
  { gap: 75, lanes: [null, 'van', null], hint: '左右滑动  换道躲开' },
  { gap: 55, lanes: ['box', 'box', 'box'], hint: '上滑  跳过纸箱' },
  { gap: 55, lanes: ['bar', 'bar', 'bar'], hint: '下滑  钻过栏杆' },
  { gap: 50, lanes: ['van', null, 'van'], hint: '小心扫地机，别绊倒两次！' },
];

// ---------------------------------------------------------------- game
export function createGame(opts = {}) {
  const seed = (opts.seed ?? (Math.random() * 2 ** 32) >>> 0) >>> 0;
  const rand = mulberry32(seed);
  const g = {
    seed,
    rand,
    demo: !!opts.demo,
    track: new Track(mulberry32(seed ^ 0xa5a5a5a5)),
    t: 0,
    z: 0,
    pz: 0,
    speed: opts.demo ? 12 : 11,
    x: 0,
    px: 0,
    lane: 0,
    laneFrom: 0,
    laneT: -9,
    y: 0,
    py: 0,
    vy: 0,
    grounded: true,
    slideT: 0,
    slideQueued: false,
    jumpBuf: 0,
    stumbleT: 0,
    invulnT: 0,
    boostT: 0,
    gap: opts.demo ? 99 : CHASER.start,
    fish: 0,
    combo: 0,
    comboT: 0,
    bonus: 0,
    nearMisses: 0,
    stumbles: 0,
    obstacles: [],
    pickups: [],
    rows: [],
    nextRowZ: 0,
    prevPass: [-1, 0, 1],
    prevDepth: 0,
    nextNip: 520,
    tutorial: opts.tutorial ? 0 : -1,
    over: false,
    overT: 0,
    cause: null,
    events: [],
    pruneT: 0,
  };
  g.nextRowZ = g.tutorial === 0 ? TUTORIAL[0].gap : 70;
  return g;
}

function ev(g, type, a, b) {
  g.events.push({ type, a, b });
}

export function score(g) {
  return Math.floor(g.z) + g.bonus;
}

function addObstacle(g, type, lane, z) {
  const o = OBST[type];
  const ob = {
    type,
    lane,
    x: lane * LANE_W,
    z,
    d: o.d,
    hw: o.hw,
    h: o.h,
    kind: o.kind,
    v: o.v || 0,
    active: false,
    hit: false,
    hitT: 0,
    passed: false,
    cleared: false,
    close: false,
    hdir: 0,
  };
  g.obstacles.push(ob);
  return ob;
}

function addPickup(g, type, lane, z, y) {
  g.pickups.push({ type, x: lane * LANE_W, z, y, taken: false, t: 0 });
}

function makeRowLanes(g, dif) {
  if (g.tutorial >= 0 && g.tutorial < TUTORIAL.length) return TUTORIAL[g.tutorial].lanes.slice();
  const pat = pickPattern(g.rand, dif);
  return shuffled(g.rand, pat[2]);
}

// The first stretch of every run is the same, so it can be learned and practised.
export const OPENING_Z = 260;
const OPENING_SEED = 0x0c4a5e;

export function spawnRow(g) {
  if (g.demo || g.nextRowZ >= OPENING_Z) return spawnRowWith(g);
  if (!g.openRand) g.openRand = mulberry32(OPENING_SEED);
  const r = g.rand;
  g.rand = g.openRand;
  try {
    spawnRowWith(g);
  } finally {
    g.rand = r;
  }
}

function spawnRowWith(g) {
  const z = g.nextRowZ;
  const dif = difficulty(z);
  const v = baseSpeed(z);
  const tut = g.tutorial >= 0 && g.tutorial < TUTORIAL.length ? TUTORIAL[g.tutorial] : null;
  let lanes = makeRowLanes(g, dif);
  let pass = passable(lanes);
  const gapToPrev = g.rows.length ? z - g.rows[g.rows.length - 1].z : 999;
  const dt = (gapToPrev - g.prevDepth) / v;
  let tries = 0;
  while (!tut && !reachable(g.prevPass, pass, dt) && tries++ < 24) {
    lanes = makeRowLanes(g, dif);
    pass = passable(lanes);
  }
  if (!tut && !reachable(g.prevPass, pass, dt)) {
    lanes = [null, null, null];
    pass = [-1, 0, 1];
  }
  const row = { z, lanes, pass, depth: rowDepth(lanes), hint: tut ? tut.hint : null, hinted: false };
  g.rows.push(row);
  for (let l = 0; l < 3; l++) {
    const t = lanes[l];
    if (!t) continue;
    if (t === 'car') {
      const shift = (CAR_ACT * OBST.car.v) / (v + OBST.car.v);
      addObstacle(g, 'car', l - 1, z + shift);
    } else addObstacle(g, t, l - 1, z);
  }

  // pickups in the run-up to this row, in a lane that is reachable and passable
  const runStart = g.rows.length > 1 ? g.rows[g.rows.length - 2].z + g.prevDepth + 4 : z - 40;
  const options = pass.filter((q) => g.prevPass.some((p) => Math.abs(p - q) * LANE_SWITCH_T + REACT_T <= dt));
  if (!tut && options.length && g.rand() < 0.62 && z - runStart > 10) {
    const q = options[Math.floor(g.rand() * options.length)];
    const t = lanes[q + 1];
    if (t === 'box' || t === 'car') {
      // arc over the obstacle, following the jump curve
      const zc = t === 'car' ? z : z + 0.5;
      for (let k = -3; k <= 3; k++) {
        const tt = 0.272 + k * 0.07;
        const yy = JUMP.v * tt - 0.5 * JUMP.g * tt * tt;
        addPickup(g, 'fish', q, zc + k * v * 0.07, Math.max(0.6, yy + 0.55));
      }
    } else {
      const n = 4 + Math.floor(g.rand() * 5);
      const end = z - 3;
      const step = 2.6;
      const low = t === 'bar' ? 0.35 : 0.6;
      for (let k = 0; k < n; k++) {
        const fz = end - k * step;
        if (fz < runStart) break;
        addPickup(g, 'fish', q, fz, k < 2 ? low : 0.6);
      }
    }
  }
  if (!tut && z >= g.nextNip) {
    const free = [];
    for (let l = 0; l < 3; l++) if (!lanes[l] && options.includes(l - 1)) free.push(l - 1);
    if (free.length) {
      addPickup(g, 'nip', free[Math.floor(g.rand() * free.length)], z - 9, 0.7);
      g.nextNip = z + 650 + g.rand() * 500;
    }
  }

  g.prevPass = pass;
  g.prevDepth = row.depth;
  if (tut) {
    g.tutorial++;
    const next = TUTORIAL[g.tutorial];
    g.nextRowZ = z + (next ? next.gap : 70);
  } else {
    const T = (1.2 - 0.6 * dif) * (0.85 + 0.45 * g.rand());
    g.nextRowZ = z + Math.max(14, v * T) + row.depth;
  }
  return row;
}

// ---------------------------------------------------------------- input
export function input(g, act) {
  if (g.over) return;
  if (act === 'left' || act === 'right') {
    const d = act === 'left' ? -1 : 1;
    const nl = g.lane + d;
    if (nl < -1 || nl > 1) {
      ev(g, 'edge', d);
      return;
    }
    g.laneFrom = g.lane;
    g.lane = nl;
    g.laneT = g.t;
    ev(g, 'lane', d);
  } else if (act === 'jump') {
    if (g.grounded) doJump(g);
    else {
      g.jumpBuf = JUMP.buffer;
      g.slideQueued = false; // (the last wish counts: a dive, then up, lands into a jump)
    }
  } else if (act === 'slide') {
    if (!g.grounded) {
      g.vy = Math.min(g.vy, -JUMP.fastFall);
      g.slideQueued = true;
      g.jumpBuf = 0;
      ev(g, 'dive');
    } else if (g.slideT <= 0.05) {
      g.slideT = SLIDE_TIME;
      ev(g, 'slide');
    } else g.slideT = SLIDE_TIME;
  }
}

function doJump(g) {
  g.vy = JUMP.v;
  g.grounded = false;
  g.slideT = 0;
  g.slideQueued = false;
  g.jumpBuf = 0;
  ev(g, 'jump');
}

// ---------------------------------------------------------------- step
function stumble(g, o) {
  g.combo = 0;
  g.stumbles++;
  if (g.stumbleT > 0) {
    g.over = true;
    g.cause = 'caught';
    ev(g, 'caught', o && o.type);
    return;
  }
  g.stumbleT = STUMBLE.window;
  g.invulnT = STUMBLE.invuln;
  g.speed *= STUMBLE.slow;
  ev(g, 'stumble', o && o.type);
}

function collide(g, o) {
  if (g.boostT > 0) {
    o.hit = true;
    o.hdir = o.x === g.x ? (g.rand() < 0.5 ? -1 : 1) : Math.sign(o.x - g.x);
    g.bonus += 15;
    ev(g, 'smash', o.type);
    return;
  }
  // (what the cat is already passing through while protected never catches it when that runs out:
  // the last metres of a boost inside a van, or just after a stumble)
  if (g.invulnT > 0) o.spared = true;
  if (o.spared) return;
  const pen = g.z + PLAYER.depth / 2 - o.z;
  const side = pen > 0.6 + (o.active ? o.v * 0.05 : 0);
  if (side) {
    // bumped into it while changing lanes: bounce back
    // (away from it, on the side the cat is on: two quick moves past a van start from its own lane)
    const at = Math.round(o.x / LANE_W);
    let back = at + (g.x < o.x ? -1 : 1);
    if (back < -1 || back > 1) back = at - (g.x < o.x ? -1 : 1);
    g.lane = back;
    g.laneFrom = back;
    g.x += (g.x < o.x ? -1 : 1) * 0.15;
    ev(g, 'bump');
    stumble(g, o);
    return;
  }
  if (o.kind === 'wall') {
    g.over = true;
    g.cause = 'crash';
    g.speed = 0;
    ev(g, 'crash', o.type);
    return;
  }
  o.hit = true;
  o.hdir = g.rand() < 0.5 ? -1 : 1;
  stumble(g, o);
}

function clears(g, o) {
  if (o.kind === 'low') return g.y >= o.h - 0.12;
  if (o.kind === 'high') return g.slideT > 0 && g.y < 0.3;
  return false;
}

function onPass(g, o) {
  o.passed = true;
  if (o.hit) return;
  const side = Math.sign(o.x - g.x);
  if (o.close && (o.kind === 'wall' || o.type === 'car')) {
    g.nearMisses++;
    const pts = 30 + 10 * Math.min(g.combo, 5);
    g.bonus += pts;
    ev(g, 'near', pts, side);
  } else if ((o.kind === 'wall' || o.type === 'car') && side && Math.abs(o.x - g.x) < LANE_W * 1.3) {
    // whizzing past a van in the next lane
    ev(g, 'pass', 0, side);
  } else if (o.cleared) {
    g.bonus += 10;
    ev(g, o.kind === 'low' ? 'hop' : 'duck', 10);
  }
}

export function step(g, dt = TICK) {
  g.pz = g.z;
  g.px = g.x;
  g.py = g.y;
  if (g.over) {
    g.overT += dt;
    return;
  }
  g.t += dt;

  // timers
  if (g.stumbleT > 0) g.stumbleT = Math.max(0, g.stumbleT - dt);
  if (g.invulnT > 0) g.invulnT = Math.max(0, g.invulnT - dt);
  if (g.boostT > 0) {
    g.boostT = Math.max(0, g.boostT - dt);
    if (g.boostT === 0) {
      g.invulnT = Math.max(g.invulnT, 0.6);
      ev(g, 'boostEnd');
    }
  }
  if (g.comboT > 0) {
    g.comboT -= dt;
    if (g.comboT <= 0) g.combo = 0;
  }
  if (g.jumpBuf > 0) g.jumpBuf -= dt;

  // forward speed
  const target = g.demo ? 12 : baseSpeed(g.z) * (g.boostT > 0 ? BOOST.mult : 1);
  if (g.speed < target) g.speed = Math.min(target, g.speed + (g.boostT > 0 ? 45 : 8) * dt);
  else g.speed = Math.max(target, g.speed - 18 * dt);
  g.z += g.speed * dt;

  // lateral
  const tx = g.lane * LANE_W;
  g.x += (tx - g.x) * (1 - Math.exp(-LANE_K * dt));
  if (Math.abs(tx - g.x) < 0.004) g.x = tx;

  // vertical
  if (!g.grounded) {
    g.vy -= JUMP.g * dt;
    g.y += g.vy * dt;
    if (g.y <= 0) {
      g.y = 0;
      g.vy = 0;
      g.grounded = true;
      ev(g, 'land');
      if (g.slideQueued) {
        g.slideQueued = false;
        g.slideT = SLIDE_TIME;
        ev(g, 'slide');
      } else if (g.jumpBuf > 0) doJump(g);
    }
  }
  if (g.slideT > 0) g.slideT = Math.max(0, g.slideT - dt);

  g.track.ensure(Math.floor(g.z / SEG) + 240);
  if (!g.demo) while (g.nextRowZ < g.z + SPAWN_AHEAD) spawnRow(g);

  // hints
  for (const r of g.rows) {
    if (r.hint && !r.hinted && r.z - g.z < 42) {
      r.hinted = true;
      ev(g, 'hint', r.hint);
    }
  }

  // obstacles
  const pf = g.z + PLAYER.depth / 2;
  const pb = g.z - PLAYER.depth / 2;
  for (let i = 0; i < g.obstacles.length; i++) {
    const o = g.obstacles[i];
    if (o.type === 'car' && !o.hit) {
      if (!o.active && o.z - g.z < CAR_ACT) {
        o.active = true;
        ev(g, 'car');
      }
      if (o.active) o.z -= o.v * dt;
    }
    if (o.hit) {
      o.hitT += dt;
      continue;
    }
    if (o.passed) continue;
    if (o.z + o.d < pb) {
      onPass(g, o);
      continue;
    }
    if (o.z > pf) continue;
    const lat = Math.abs(g.x - o.x);
    if (!o.close && g.laneFrom === o.lane && g.lane !== o.lane && g.t - g.laneT < 0.32) o.close = true;
    if (lat >= o.hw + PLAYER.hw - FORGIVE) continue;
    if (clears(g, o)) {
      o.cleared = true;
      continue;
    }
    collide(g, o);
    if (g.over) return;
  }

  // pickups
  const ph = g.slideT > 0 ? 0.3 : 0.6;
  for (let i = 0; i < g.pickups.length; i++) {
    const p = g.pickups[i];
    if (p.taken) {
      p.t += dt;
      continue;
    }
    if (Math.abs(p.z - g.z) > 1.0) continue;
    if (Math.abs(p.x - g.x) > 1.0) continue;
    if (Math.abs(p.y - (g.y + ph)) > 1.05) continue;
    p.taken = true;
    if (p.type === 'fish') {
      g.fish++;
      g.combo = g.comboT > 0 ? Math.min(g.combo + 1, 20) : 1;
      g.comboT = 1.3;
      const pts = 5 * Math.min(1 + Math.floor(g.combo / 4), 5);
      g.bonus += pts;
      ev(g, 'fish', g.combo);
    } else {
      g.boostT = BOOST.time;
      g.stumbleT = 0;
      g.bonus += 50;
      ev(g, 'boost');
    }
  }

  // the robot vacuum
  if (g.demo) g.gap = 99;
  else if (g.boostT > 0) g.gap = Math.min(CHASER.far + 10, g.gap + 25 * dt);
  else if (g.stumbleT > 0) g.gap += (STUMBLE.gap - g.gap) * (1 - Math.exp(-4 * dt));
  else g.gap = Math.min(CHASER.far, g.gap + CHASER.regen * dt);

  // prune
  g.pruneT += dt;
  if (g.pruneT > 0.5) {
    g.pruneT = 0;
    const lim = g.z - 14;
    g.obstacles = g.obstacles.filter((o) => o.z + o.d > lim);
    g.pickups = g.pickups.filter((p) => p.z > lim && (!p.taken || p.t < 0.6));
    g.rows = g.rows.filter((r) => r.z > lim - 30);
  }
}

// ---------------------------------------------------------------- autopilot
// Used by tests (to prove generated courses are beatable) and the ?bot=1 demo.
export function botThink(g) {
  if (g.over) return null;
  const v = g.speed;
  const look = v * 0.75 + 8;
  const cost = [0, 0, 0];
  for (const o of g.obstacles) {
    if (o.hit || o.passed) continue;
    const dz = o.z - (g.z + PLAYER.depth / 2);
    if (dz + o.d < -PLAYER.depth || dz > look) continue;
    const l = o.lane + 1;
    const closing = v + (o.active ? o.v : 0);
    const tt = Math.max(0, dz) / closing;
    if (o.kind === 'wall') cost[l] += 100 + 1000 / (0.05 + tt);
    else cost[l] += 1 + 1 / (0.2 + tt);
  }
  // don't cut sideways through something that is right beside us
  const blocked = [false, false, false];
  for (const o of g.obstacles) {
    if (o.hit || o.passed) continue;
    const reach = v * 0.14 + (o.active ? o.v * 0.14 : 0);
    if (o.z > g.z + PLAYER.depth / 2 + reach || o.z + o.d < g.z - PLAYER.depth / 2) continue;
    if (o.kind === 'low' && g.y >= o.h) continue;
    blocked[o.lane + 1] = true;
  }
  let best = g.lane;
  let bestC = Infinity;
  for (let l = -1; l <= 1; l++) {
    let c = cost[l + 1] + Math.abs(l - g.lane) * 0.6;
    const dir = Math.sign(l - g.lane);
    for (let k = g.lane + dir; dir && k !== l + dir; k += dir) if (blocked[k + 1]) c += 5000;
    if (c < bestC) {
      bestC = c;
      best = l;
    }
  }
  if (best !== g.lane) return best < g.lane ? 'left' : 'right';
  // timing for jumps and slides in the current lane
  for (const o of g.obstacles) {
    if (o.hit || o.passed || o.lane !== g.lane) continue;
    const dz = o.z - (g.z + PLAYER.depth / 2);
    if (dz < -o.d) continue;
    const close = v + (o.active ? o.v : 0);
    const t = dz / close;
    if (o.kind === 'low' && t < 0.13 && g.grounded) return 'jump';
    if (o.kind === 'high' && t < 0.22 && g.slideT < 0.25) return 'slide';
  }
  return null;
}
