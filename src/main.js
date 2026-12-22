// 橘宝快逃 CHASE — input, UI, sound and the main loop. The 3D view lives in world.js.
import { TICK, STUMBLE, LANE_W, createGame, addObstacle, step, input, steerTo, steerBy, hold, score, botPlay, clamp } from './logic.js';
import { drawCatFace } from './art.js';
import { Sound } from './audio.js';
import { World } from './world.js';
import { createDrag } from './swipe.js';

const params = new URLSearchParams(location.search);
const BOT = params.get('bot') === '1';
const TS = clamp(Number(params.get('ts')) || 1, 0.05, 1); // slow motion for screenshots
const SEED = params.has('seed') ? Number(params.get('seed')) >>> 0 : null;
const LOW = params.get('q') === 'low';
const CALM = matchMedia('(prefers-reduced-motion: reduce)').matches;

const $ = (id) => document.getElementById(id);
const canvas = $('c');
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

let world = null;
try {
  world = new World(canvas, { low: LOW, calm: CALM, preserve: params.get('shots') === '1' });
} catch (e) {
  console.error(e);
}

let W = 0;
let H = 0;
function resize() {
  W = window.innerWidth;
  H = window.innerHeight;
  if (world) world.resize(W, H, window.devicePixelRatio || 1);
}

// ------------------------------------------------------------ state
let mode = 'title'; // title | play | dying | over | pause
let game = createGame({ demo: true, seed: 7 });
let acc = 0;
let last = 0;
let running = false;
let hitstop = 0;
const SOFT = 0.8;
let soft = 0; // seconds left of the soft restart after a pause: time runs up from a third of its pace
let dieT = 0;
let best = Number(store.get('chase.best', 0)) || 0;
let runBest = best; // the best when this run started (a pause may already have saved a better one)
let tutDone = store.get('chase.tut2', '0') === '1'; // (2: the lesson for drag steering and traffic)

// ------------------------------------------------------------ DOM effects (text pops, flash, danger glow)
const fxLayer = $('fx');
const flashEl = $('flash');
const dangerEl = $('danger');
let flashA = 0;
let dangerC = 0;
function floatText(text, color, big = false) {
  const el = document.createElement('div');
  el.className = 'pop' + (big ? ' big' : '');
  el.textContent = text;
  el.style.color = color;
  const n = fxLayer.childElementCount;
  if (n > 3) fxLayer.firstElementChild.remove();
  el.style.top = 26 + n * 3 + '%';
  fxLayer.appendChild(el);
  setTimeout(() => el.remove(), 1100);
}
function flash(color, a) {
  flashEl.style.background = color;
  flashA = CALM ? a * 0.3 : a;
}
function render(alpha, dt) {
  const g = game;
  let c = clamp(1 - (g.gap - STUMBLE.gap) / (13 - STUMBLE.gap), 0, 1);
  if (mode === 'title') c = 0;
  if (mode === 'dying' && g.cause === 'caught') c = 1;
  dangerC += (c - dangerC) * (1 - Math.exp(-dt * 6));
  sound.setDanger(mode === 'play' ? dangerC : 0);
  const op = dangerC < 0.02 ? 0 : (dangerC * (0.55 + 0.15 * Math.sin(g.t * 9))).toFixed(3);
  if (op !== render.op) {
    render.op = op;
    dangerEl.style.opacity = op;
  }
  if (flashA > 0 || render.fa) {
    flashA = Math.max(0, flashA - dt * 2.5);
    flashEl.style.opacity = flashA.toFixed(3);
    render.fa = flashA > 0;
  }
  if (world) world.render(g, alpha, dt, mode);
}

// ------------------------------------------------------------ face cam
// a little round window with the cat's face, reacting to what happens
const MOODS = ['normal', 'scared', 'ouch', 'happy', 'dizzy', 'wow'];
const faces = {};
let faceCtx = null;
let faceMood = '';
let faceKick = '';
const moodT = { ouch: 0, happy: 0, sweat: 0 };
let overFace = null;
function setupFaceCam() {
  const c = $('faceCam');
  if (!c) return;
  faceCtx = c.getContext('2d');
  for (const m of MOODS) faces[m] = drawCatFace(128, m);
}
function pickMood() {
  const g = game;
  if (mode === 'dying' || mode === 'over') return g.cause === 'crash' ? 'dizzy' : 'scared';
  if (moodT.ouch > 0) return 'ouch';
  if (moodT.sweat > 0) return 'scared';
  if (g.boostT > 0) return 'wow';
  if (moodT.happy > 0) return 'happy';
  if (g.stumbleT > 0 || (world && world.danger > 0.5)) return 'scared';
  return 'normal';
}
function updateFaceCam(dt) {
  if (!faceCtx) return;
  moodT.ouch = Math.max(0, moodT.ouch - dt);
  moodT.happy = Math.max(0, moodT.happy - dt);
  moodT.sweat = Math.max(0, moodT.sweat - dt);
  const m = pickMood();
  if (m === faceMood) return;
  faceMood = m;
  faceCtx.clearRect(0, 0, 128, 128);
  faceCtx.drawImage(faces[m], 0, 0);
  const cl = faceCtx.canvas.classList;
  if (faceKick) cl.remove(faceKick);
  faceKick = m === 'scared' ? 'shiver' : m === 'ouch' || m === 'dizzy' ? 'jolt' : m === 'happy' || m === 'wow' ? 'hop' : '';
  if (faceKick) {
    void faceCtx.canvas.offsetWidth;
    cl.add(faceKick);
  }
}

// ------------------------------------------------------------ events -> fx/sound
const counts = {}; // how many of each event so far (tests read this)
function handleEvents() {
  const g = game;
  const ev = g.events;
  if (!ev.length) return;
  for (let i = 0; i < ev.length; i++) {
    const e = ev[i];
    counts[e.type] = (counts[e.type] || 0) + 1;
    if (mode === 'title' && e.type !== 'jump' && e.type !== 'land') continue;
    if (mode !== 'title') sound.play(e.type, e.a, e.b);
    if (world) world.fx(e.type, e.a, g, e.b);
    switch (e.type) {
      case 'jump':
      case 'land':
        break;
      case 'fish':
        moodT.happy = 0.5;
        if (e.a >= 4 && e.a % 4 === 0) floatText(`连吃 ×${e.a}`, '#ffe27a');
        break;
      case 'near':
        moodT.sweat = 0.7;
        floatText(`极限闪避 +${e.a}`, '#7dfcff', true);
        vibrate(12);
        break;
      case 'hop':
        floatText(`${e.b === 'box' ? '跳过去' : e.b === 'car' ? '踩过车顶' : '车顶狂奔'}！+${e.a}`, '#ffffff');
        break;
      case 'duck':
        floatText(`钻过车底！+${e.a}`, '#ffffff');
        break;
      case 'stumble':
        moodT.ouch = 0.9;
        flash('#ff2c4a', 0.35);
        hitstop = 0.08;
        floatText('绊倒了！扫地机追上来了', '#ff6b7d', true);
        vibrate([40, 30, 60]);
        break;
      case 'scrape':
        vibrate(8);
        break;
      case 'bump':
      case 'edge':
        break;
      case 'smash':
        moodT.happy = 0.6;
        floatText('撞飞！+15', '#b8ff8a');
        break;
      case 'boost':
        flash('#b8ff8a', 0.45);
        floatText('猫薄荷冲刺！', '#b8ff8a', true);
        vibrate(30);
        break;
      case 'caught':
      case 'crash':
        flash(e.type === 'crash' ? '#ffffff' : '#ff2c4a', 0.5);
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

function updateHud(dt = 0) {
  updateFaceCam(dt);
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

// Best score, today's best (like a daily board, but kept on this phone) and the tutorial, from the run
// as it stands: at its end, and also when a paused run is left or the page goes to the background.
function saveScore() {
  const sc = score(game);
  const isBest = sc > best;
  if (isBest) {
    best = sc;
    store.set('chase.best', best);
  }
  const day = new Date().toLocaleDateString('sv');
  const prev = store.get('chase.day', '') === day ? Number(store.get('chase.dayBest', 0)) || 0 : 0;
  const dayBest = Math.max(prev, sc);
  store.set('chase.day', day);
  store.set('chase.dayBest', dayBest);
  if (game.z > 250 && !tutDone) {
    tutDone = true;
    store.set('chase.tut2', '1');
  }
  return { sc, isBest, dayBest };
}

function startGame() {
  if (mode === 'pause') saveScore();
  sound.unlock();
  runBest = best;
  game = createGame({ seed: SEED ?? undefined, tutorial: !tutDone });
  letGo();
  mode = 'play';
  acc = 0;
  hitstop = 0;
  soft = 0;
  dieT = 0;
  if (world) world.reset();
  flashA = 0;
  fxLayer.textContent = '';
  shown = { d: -1, s: -1, f: -1, b: -1 };
  screen(null);
  hud.hidden = false;
  document.body.classList.add('playing');
  sound.play('start');
  sound.startMusic();
  ensureLoop();
}

function toTitle() {
  if (mode === 'pause') saveScore();
  game = createGame({ demo: true, seed: 7 });
  mode = 'title';
  if (world) world.reset();
  hud.hidden = true;
  document.body.classList.remove('playing');
  sound.stopMusic();
  sound.stopWind();
  $('best').textContent = best;
  screen('title');
  ensureLoop();
}

function gameOver() {
  mode = 'over';
  sound.stopMusic();
  sound.stopWind();
  sound.setDanger(0);
  const g = game;
  const before = runBest;
  const { sc, dayBest } = saveScore();
  const isBest = sc > before;
  $('oDay').textContent = dayBest;
  drawCatFace(160, g.cause === 'crash' ? 'dizzy' : 'scared', overFace);
  $('overTitle').textContent = g.cause === 'crash' ? (g.by === 'bus' ? '追尾大巴了！' : '追尾快递车了！') : '被扫地机吸走了！';
  $('overTip').textContent =
    g.cause === 'crash'
      ? '快递车和大巴太高，只能从旁边超过去。轿车能跳上去，长挂车能钻过去。'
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
  letGo();
  mode = 'pause';
  sound.stopMusic();
  sound.stopWind();
  sound.setDanger(0);
  screen('pause');
}

function resume() {
  if (mode !== 'pause') return;
  mode = 'play';
  soft = SOFT;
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

const STEER_KEYS = { ArrowLeft: -1, KeyA: -1, ArrowRight: 1, KeyD: 1 };
const held = []; // steering keys down, the newest last
const steerKeys = () => hold(game, held.length ? STEER_KEYS[held[held.length - 1]] : 0);
const KEYS = {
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
    } else if (STEER_KEYS[code]) {
      e.preventDefault();
      if (!held.includes(code)) {
        held.push(code);
        steerKeys();
      }
    } else if (code === 'KeyP' || code === 'Escape') pause();
    return;
  }
  // (a button reached with Tab presses itself: 回主页, 声音, 重新开始)
  if ((code === 'Space' || code === 'Enter') && e.target?.closest?.('.screen button, .screen a')) return;
  if ((mode === 'title' || mode === 'over') && (code === 'Space' || code === 'Enter')) {
    e.preventDefault();
    startGame();
  } else if (mode === 'pause' && (code === 'Space' || code === 'Enter' || code === 'KeyP' || code === 'Escape')) {
    e.preventDefault();
    resume();
  }
});

window.addEventListener('keyup', (e) => {
  const i = held.indexOf(e.code);
  if (i < 0) return;
  held.splice(i, 1);
  steerKeys();
});
function letGo() {
  held.length = 0;
  steerKeys();
  touch.on = false;
}

const touch = { on: false, id: -1 };
const drag = createDrag();
canvas.addEventListener(
  'pointerdown',
  (e) => {
    sound.unlock();
    if (mode !== 'play') return;
    e.preventDefault();
    touch.on = true;
    touch.id = e.pointerId;
    drag.down(e.clientX, e.clientY, e.timeStamp);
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
    for (const pe of list) dragTo(pe.clientX, pe.clientY, pe.timeStamp || e.timeStamp);
  },
  { passive: false }
);
// One lane is about a thumb's width: 66 px on a 390 px phone, never more than 80.
const PX_PER_LANE = () => clamp(Math.min(W, H) * 0.17, 48, 80);
function dragTo(x, y, t) {
  const m = drag.move(x, y, t, clamp(Math.min(W, H) * 0.045, 15, 30));
  if (mode !== 'play') return;
  if (m.dx) steerBy(game, (m.dx / PX_PER_LANE()) * LANE_W);
  if (m.act) act(m.act);
}
const endTouch = (e) => {
  if (e.pointerId === touch.id) touch.on = false;
};
canvas.addEventListener('pointerup', endTouch);
canvas.addEventListener('pointercancel', endTouch);
// stop iOS / WeChat from scrolling, zooming or bouncing the page
// (a card taller than a phone on its side still scrolls)
document.addEventListener('touchmove', (e) => { if (!e.target.closest?.('.card')) e.preventDefault(); }, { passive: false });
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
    if (mode === 'pause') saveScore();
    sound.suspend();
  } else sound.resume();
});
window.addEventListener('blur', pause);
// The phone took the GPU away (a backgrounded tab, low memory): stop the clock while nothing is drawn.
// three.js rebuilds itself when it comes back.
canvas.addEventListener('webglcontextlost', pause);
canvas.addEventListener('webglcontextrestored', () => {
  if (!running) renderOnce();
});
window.addEventListener('resize', () => {
  resize();
  if (!running) renderOnce();
});

// ------------------------------------------------------------ loop
let ema = 16;
let slowT = 0;
let tried = 0; // frame time (ms) when the resolution was last lowered
let capped = false;
let cpu = 0;
// recent frames, for the perf test: [js ms, frame ms]
const perfBuf = [];
function perfStats(reset) {
  if (reset) {
    perfBuf.length = 0;
    return null;
  }
  const q = (arr, f) => {
    const a = arr.slice().sort((x, y) => x - y);
    return a.length ? a[Math.min(a.length - 1, Math.floor(a.length * f))] : 0;
  };
  const c = perfBuf.map((p) => p[0]);
  const f = perfBuf.map((p) => p[1]);
  return { n: perfBuf.length, cpu50: q(c, 0.5), cpu95: q(c, 0.95), frame50: q(f, 0.5), frame95: q(f, 0.95) };
}
// For tests: play on by hand, a sixtieth at a time, until something is so, and stop the clock there.
let filmed = false;
function film(seconds, until) {
  filmed = true;
  for (let i = 0; i < seconds * 60 && !(until && until(game)); i++) {
    step(game, TICK);
    step(game, TICK);
    handleEvents();
    render(1, 1 / 60);
  }
  updateHud(0);
  render(1, 0);
}
function frame(ts) {
  if (!running) return;
  if (filmed) {
    last = ts;
    requestAnimationFrame(frame);
    return;
  }
  const t0 = performance.now();
  let dt = (ts - last) / 1000;
  last = ts;
  if (!(dt > 0)) dt = 0;
  if (dt > 0.1) dt = 0.1;
  dt *= TS;
  const real = dt;
  if (soft > 0 && mode === 'play') {
    dt *= 1 - (0.67 * soft) / SOFT;
    soft -= real;
  }

  if (mode === 'play' && real > 0) {
    ema += (real * 1000 - ema) * 0.05;
    if (ema > 21 && !capped) slowT += real;
    else {
      slowT = Math.max(0, slowT - real);
      if (!slowT) tried = 0; // (fast enough again: a later slow spell is judged on its own)
    }
    if (slowT > 2.5) {
      slowT = 0;
      // Fewer pixels brought nothing: the display itself is capped (iPhone Low Power Mode runs at 30
      // a second). The sharper picture comes back, and stays.
      if (tried && ema > tried * 0.9) {
        capped = true;
        if (world) world.sharpen();
      } else {
        tried = ema;
        if (world) world.degrade();
      }
    }
  }

  if (mode === 'play' || mode === 'title') {
    if (hitstop > 0) hitstop -= dt;
    else {
      acc += dt;
      let n = 0;
      while (acc >= TICK && n < 14) {
        if (BOT || mode === 'title') botPlay(game);
        step(game, TICK);
        acc -= TICK;
        n++;
        if (game.over) break;
      }
      if (n === 14) acc = 0;
    }
    handleEvents();
    if (mode === 'play') {
      updateHud(dt);
      sound.setTempo(clamp((game.speed - 20) / 27, 0, 1));
      sound.setWind(clamp((game.speed - 12) / 34, 0, 1), game.boostT > 0 ? 1 : 0);
      if (game.over) {
        mode = 'dying';
        dieT = 0;
        acc = 0;
      }
    }
  } else if (mode === 'dying') {
    step(game, dt);
    handleEvents();
    updateFaceCam(dt);
    dieT += dt;
    if (dieT > 1.9) gameOver();
  }

  render(mode === 'play' || mode === 'title' ? acc / TICK : 1, dt);
  const used = performance.now() - t0;
  cpu += (used - cpu) * 0.05;
  if (mode === 'play') {
    perfBuf.push([used, dt * 1000]);
    if (perfBuf.length > 600) perfBuf.shift();
  }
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

// ------------------------------------------------------------ boot
function boot() {
  if (!world) {
    $('nogl').hidden = false;
    document.body.classList.add('ready');
    return;
  }
  resize();
  world.warmup();
  const face = drawCatFace(240);
  face.className = 'face';
  face.setAttribute('aria-hidden', 'true');
  $('logoFace').replaceWith(face);
  overFace = drawCatFace(160);
  overFace.className = 'face small';
  overFace.setAttribute('aria-hidden', 'true');
  $('overFace').replaceWith(overFace);
  setupFaceCam();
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
  get cpuMs() {
    return cpu;
  },
  perf: perfStats,
  counts,
  get quality() {
    return world ? { pixelRatio: world.pr, scale: world.prScale, ...world.info() } : null;
  },
  get world() {
    return world;
  },
  start: startGame,
  act,
  film,
  steer: (x) => steerTo(game, x),
  place: (type, lane, ahead) => addObstacle(game, type, lane, game.z + ahead), // (tests set scenes with this)
  pause,
  resume,
};

boot();
