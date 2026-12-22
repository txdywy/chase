// 橘宝快逃 CHASE — pure game simulation (no DOM, deterministic, unit-tested).
// Units: metres and seconds. +z is forward along the road, +x is to the right.

export const TICK = 1 / 120;
export const SEG = 3; // length of one road segment
export const LANE_W = 2.2; // distance between lane centres
export const ROAD_HALF = LANE_W * 1.5 + 0.5;
export const PLAYER = { hw: 0.42, depth: 0.8, height: 1.25, slideHeight: 0.55 };
export const X_MAX = ROAD_HALF - PLAYER.hw - 0.08; // the cat keeps all four wheels on the road
// Steering is continuous: the finger (or the keys) moves a target, the cat follows it.
export const STEER = { k: 20, v: 17, key: 11, tap: 0.8 }; // sharpness, top sideways speed, keys, one tap
export const JUMP = { v: 13.6, g: 50, fastFall: 32, buffer: 0.14, coyote: 0.09 };
export const SLIDE_TIME = 0.62;
export const FORGIVE = 0.14; // hitbox forgiveness
export const LEDGE = 0.3; // this close to a roof counts as on it
export const GRAZE = 0.24; // a corner clipped by less than this only brushes past
export const SIDE_HIT = 11; // sideways speed (m/s) from which running into a side is a trip
export const NEAR = 0.4; // metres between the cat and a vehicle for a near miss
export const STUMBLE = { window: 5, invuln: 1.1, slow: 0.62, gap: 2.4 };
export const CHASER = { start: 7, far: 30, regen: 2.8 };
export const BOOST = { time: 4, mult: 1.38 };
export const SPAWN_AHEAD = 230;

// Everything on the road drives the same way as the cat, only slower. d is its length, h its roof.
//  low:  jump onto the roof and run over it    high: slide under it (h = roof, the belly is at `clear`)
//  wall: too tall to jump, too low to slide under: steer round it
export const OBST = {
  car: { hw: 0.88, d: 3.4, h: 1.22, kind: 'low' },
  van: { hw: 1.0, d: 3.4, h: 2.73, kind: 'wall' },
  bus: { hw: 1.02, d: 8.4, h: 2.95, kind: 'wall' },
  semi: { hw: 1.02, d: 9, h: 3.3, clear: 0.95, kind: 'high' },
  box: { hw: 0.78, d: 1.0, h: 0.95, kind: 'low' }, // falls off a van and stays where it lands
};
export const PAINTS = 8; // how many body colours a car or bus can have (the view picks them)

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
  return 20 + 27 * (1 - Math.exp(-Math.max(0, z) / 2600));
}
// what the traffic does meanwhile: the cat overtakes at the difference, 10 m/s at first, 30 at the end
export function trafficSpeed(z) {
  return 10 + 7 * (1 - Math.exp(-Math.max(0, z) / 2600));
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
// A row is a group of vehicles side by side in the three lanes (-1, 0, 1). All traffic drives at one
// speed, so a row stays a row, and the way through a course can be checked when it is made.
// 'x' marks a lane that a vehicle of the row is about to pull into.
const PATTERNS = [
  ['oneCar', (d) => 1 - 0.4 * d, ['car', null, null]],
  ['oneVan', () => 0.8, ['van', null, null]],
  ['oneBus', () => 0.45, ['bus', null, null]],
  ['twoCars', () => 0.45, ['car', 'car', null]],
  ['carVan', (d) => 0.3 + 0.8 * d, ['van', 'car', null]],
  ['twoTall', (d) => 0.25 + 1.1 * d, ['van', 'van', null]],
  ['busVan', (d) => (d > 0.03 ? 0.25 + 0.6 * d : 0), ['bus', 'van', null]],
  ['oneSemi', (d) => (d > 0.02 ? 0.4 : 0), ['semi', null, null]],
  ['pullCar', (d) => (d > 0.03 ? 0.45 + 0.4 * d : 0), 'pull', 'car'],
  ['pullVan', (d) => (d > 0.16 ? 0.7 * d : 0), 'pull', 'van'],
  ['carWall', (d) => (d > 0.06 ? 0.25 + 0.3 * d : 0), ['car', 'car', 'car']],
  ['semiWall', (d) => (d > 0.1 ? 0.2 + 0.3 * d : 0), ['semi', 'semi', 'semi']],
  ['semiVans', (d) => (d > 0.24 ? 0.6 * d : 0), ['semi', 'van', 'bus']],
  ['mixed', (d) => (d > 0.3 ? 0.7 * d : 0), ['car', 'semi', 'van']],
];

export const LANE_SWITCH_T = 0.2; // time budget per lane crossed, used by the generator
export const REACT_T = 0.2;

export function passable(lanes) {
  const out = [];
  for (let l = 0; l < 3; l++) if (lanes[l] !== 'x' && (!lanes[l] || OBST[lanes[l]].kind !== 'wall')) out.push(l - 1);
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

const TUTORIAL = [
  { gap: 46, lanes: [null, 'van', null], hint: '左右拖动  从旁边超过去' },
  { gap: 38, lanes: ['car', 'car', 'car'], hint: '上滑  跳上车顶' },
  { gap: 38, lanes: ['semi', 'semi', 'semi'], hint: '下滑  钻过车底' },
  { gap: 42, lanes: ['van', null, 'van'], hint: '小心扫地机，别绊倒两次！' },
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
    speed: opts.demo ? 18 : 14,
    vt: trafficSpeed(0),
    x: 0,
    px: 0,
    tx: 0, // where the steering wants the cat
    vx: 0,
    dir: 0, // a steering key held down: -1, 0, 1
    dirT: 0,
    push: 0,
    lane: 0, // the lane the cat is in now
    y: 0,
    py: 0,
    vy: 0,
    floor: 0, // height of what is under the cat: the road, or a roof
    grounded: true,
    coyote: 0,
    slideT: 0,
    slideQueued: false,
    under: null,
    jumpBuf: 0,
    stumbleT: 0,
    invulnT: 0,
    scrapeT: 0,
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
    nextRowZ: 0, // where the next row starts (it moves on with the traffic) …
    nextU: 0, // … and how much traffic there is before it, in metres
    prevPass: [-1, 0, 1],
    prevDepth: 0,
    fishLane: 0,
    nextNip: 300,
    tutorial: opts.tutorial ? 0 : -1,
    over: false,
    overT: 0,
    cause: null,
    by: null,
    struck: null,
    events: [],
    pruneT: 0,
  };
  g.nextRowZ = g.nextU = g.tutorial === 0 ? TUTORIAL[0].gap : g.demo ? 16 : 42;
  return g;
}

function ev(g, type, a, b) {
  g.events.push({ type, a, b });
}

export function score(g) {
  return Math.floor(g.z) + g.bonus;
}

export function addObstacle(g, type, lane, z) {
  const o = OBST[type];
  const ob = {
    type,
    lane,
    x: lane * LANE_W,
    z,
    y: 0,
    d: o.d,
    hw: o.hw,
    h: o.h,
    kind: o.kind,
    drives: type !== 'box', // in the traffic
    v: 0, // its own speed along the road, if it is not
    to: null, // the lane it will pull into
    pull: 0, // … and how far it has got (0…1)
    blink: 0,
    drop: false,
    vy: 0,
    paint: 0,
    hit: false,
    hitT: 0,
    hdir: 0,
    passed: false,
    beside: false,
    over: false,
    below: false,
    close: false,
    touched: false,
    spared: false,
    gap: 9,
  };
  g.obstacles.push(ob);
  return ob;
}

function addPickup(g, type, x, z, y) {
  g.pickups.push({ type, x, z, y, taken: false, t: 0 });
}

// The first stretch of every run is the same, so it can be learned and practised.
export const OPENING_U = 170;
const OPENING_SEED = 0x0c4a5e;

export function spawnRow(g) {
  if (g.demo || g.nextU >= OPENING_U) return spawnRowWith(g);
  if (!g.openRand) g.openRand = mulberry32(OPENING_SEED);
  const r = g.rand;
  g.rand = g.openRand;
  try {
    return spawnRowWith(g);
  } finally {
    g.rand = r;
  }
}

// About where on the road the cat will be when it has overtaken u metres of traffic.
export function roadAt(u) {
  let z = u * 2;
  for (let i = 0; i < 3; i++) z = (u * baseSpeed(z / 2)) / (baseSpeed(z / 2) - trafficSpeed(z / 2));
  return z;
}

function makeRow(g, dif) {
  const pat = pickPattern(g.rand, dif);
  if (pat[2] !== 'pull') return { lanes: shuffled(g.rand, pat[2]), pull: null };
  // one vehicle that will change lanes, seen from far enough to choose the third lane in time
  const from = Math.floor(g.rand() * 3);
  const to = from === 1 ? (g.rand() < 0.5 ? 0 : 2) : 1;
  const lanes = [null, null, null];
  lanes[from] = pat[3];
  lanes[to] = 'x';
  return { lanes, pull: { from, to } };
}

function spawnRowWith(g) {
  const r = g.rand;
  const z = g.nextRowZ;
  const at = roadAt(g.nextU);
  const dif = g.demo ? 0.12 : difficulty(at);
  const v = baseSpeed(at) - trafficSpeed(at); // the speed at which the cat comes up to it
  const tut = g.tutorial >= 0 && g.tutorial < TUTORIAL.length ? TUTORIAL[g.tutorial] : null;
  const last = g.rows[g.rows.length - 1];
  const gapToPrev = last ? z - last.z : 999;
  const dt = (gapToPrev - g.prevDepth) / v;
  let row = tut ? { lanes: tut.lanes.slice(), pull: null } : makeRow(g, dif);
  let pass = passable(row.lanes);
  let tries = 0;
  while (!tut && !reachable(g.prevPass, pass, dt) && tries++ < 24) {
    row = makeRow(g, dif);
    pass = passable(row.lanes);
  }
  if (!tut && !reachable(g.prevPass, pass, dt)) {
    row = { lanes: [null, null, null], pull: null };
    pass = [-1, 0, 1];
  }
  const { lanes, pull } = row;

  // the vehicles, not quite level with each other
  let depth = 0;
  const n = lanes.filter((t) => t && t !== 'x').length;
  const front = [0, 0, 0];
  const paint = Math.floor(r() * PAINTS);
  for (let l = 0; l < 3; l++) {
    const t = lanes[l];
    if (!t || t === 'x') continue;
    const off = tut || n < 2 ? 0 : r() * (n === 3 ? 1.6 : 4);
    const o = addObstacle(g, t, l - 1, z + off);
    front[l] = off;
    o.paint = (paint + l * 3) % PAINTS; // no two alike side by side
    if (pull) o.to = pull.to - 1;
    else if (t === 'van' && !tut && dif > 0.03 && r() < 0.5) o.drop = true;
    depth = Math.max(depth, off + o.d);
  }
  const out = { z, u: g.nextU, lanes, pass, depth, hint: tut ? tut.hint : null, hinted: false };
  g.rows.push(out);

  // fish: a line from the way through the last row to a way through this one, over a roof or under a
  // belly if that is what is there
  const from = last ? last.z + g.prevDepth + 2 : z - 24;
  const options = pass.filter((q) => g.prevPass.some((p) => Math.abs(p - q) * LANE_SWITCH_T + REACT_T <= dt));
  if (options.length) {
    const p0 = g.prevPass.includes(g.fishLane) ? g.fishLane : g.prevPass[0];
    const near = options.filter((q) => Math.abs(q - p0) * LANE_SWITCH_T + REACT_T <= dt);
    const list = near.length ? near : options;
    const q = list[Math.floor(r() * list.length)];
    const t = lanes[q + 1];
    const zc = z + front[q + 1];
    const stretch = zc - 2 - from;
    if (r() < 0.66 && stretch > 6) {
      const step = clamp(v * 0.13, 1.7, 3.2);
      const count = Math.min(7, Math.floor(stretch / step));
      // steer first, then straight on
      for (let k = 0; k < count; k++) {
        const f = clamp((k + 1) / (count * 0.7), 0, 1);
        const jumpNow = t === 'car' && zc - (from + (k + 1) * step) < v * 0.22;
        if (jumpNow) break;
        addPickup(g, 'fish', (p0 + (q - p0) * smooth(f)) * LANE_W, from + k * step, 0.6);
      }
      if (t === 'car') for (let k = 0; k < 3; k++) addPickup(g, 'fish', q * LANE_W, zc + 0.4 + k * 1.25, OBST.car.h + 0.75);
      else if (t === 'semi') for (let k = 0; k < 4; k++) addPickup(g, 'fish', q * LANE_W, zc + 0.8 + k * 2.2, 0.35);
    }
    g.fishLane = q;
    if (!tut && g.nextU >= g.nextNip && !t && stretch > 4) {
      addPickup(g, 'nip', q * LANE_W, zc - 1.5, 0.7);
      g.nextNip = g.nextU + 380 + r() * 300;
    }
  }

  g.prevPass = pass;
  g.prevDepth = depth;
  let next;
  if (tut) {
    g.tutorial++;
    next = depth + (TUTORIAL[g.tutorial] ? TUTORIAL[g.tutorial].gap : 40);
  } else {
    const T = (1.25 - 0.55 * dif) * (0.85 + 0.45 * r());
    next = depth + Math.max(9, v * T);
  }
  g.nextRowZ = z + next;
  g.nextU += next;
  return out;
}

// ---------------------------------------------------------------- input
// Steer to a place across the road (metres from its middle).
export function steerTo(g, x) {
  if (g.over) return;
  g.tx = clamp(x, -X_MAX, X_MAX);
  // pushing on at the kerb: one bump, until it turns back
  if (g.tx === x) {
    if (Math.abs(x) < X_MAX - 0.3) g.push = 0;
  } else if (Math.abs(g.x) > X_MAX - 0.3) {
    const before = g.push;
    g.push += Math.abs(x - g.tx);
    if (before < 0.5 && g.push >= 0.5) ev(g, 'edge', Math.sign(x));
  }
}
export function steerBy(g, dx) {
  steerTo(g, g.tx + dx);
}
// A steering key goes down (-1 or 1) or up (0). One tap is a small, sure step.
export function hold(g, dir) {
  if (g.over || dir === g.dir) return;
  g.dir = dir;
  g.dirT = 0;
  if (dir) steerTo(g, g.x + dir * STEER.tap);
}

export function input(g, act) {
  if (g.over) return;
  if (act === 'jump') {
    if (g.under) g.jumpBuf = JUMP.buffer; // no room for it under there
    else if (g.grounded || g.coyote > 0) doJump(g);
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
    } else {
      if (g.slideT <= 0.05) ev(g, 'slide');
      g.slideT = SLIDE_TIME;
      g.jumpBuf = 0;
    }
  }
}

function doJump(g) {
  g.vy = JUMP.v;
  g.grounded = false;
  g.coyote = 0;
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
    g.by = o.type;
    ev(g, 'caught', o.type);
    return;
  }
  g.stumbleT = STUMBLE.window;
  g.invulnT = STUMBLE.invuln;
  g.speed = Math.max(g.speed * STUMBLE.slow, g.vt + 2);
  ev(g, 'stumble', o.type);
}

const reach = (o) => o.hw + PLAYER.hw - FORGIVE;

// The cat is alongside and leans on it: it goes no further that way.
function pushOff(g, o, dt) {
  const s = g.x < o.x ? -1 : 1;
  const hard = Math.abs(g.vx);
  g.x = o.x + s * reach(o);
  if ((g.tx - g.x) * s < 0) g.tx = g.x;
  g.vx = 0;
  if (hard > SIDE_HIT && !o.touched && g.invulnT <= 0) {
    o.touched = true;
    g.x += s * 0.15;
    g.tx = clamp(g.x + s * 0.35, -X_MAX, X_MAX);
    ev(g, 'bump', -s);
    stumble(g, o);
    return;
  }
  if (!o.touched || g.scrapeT === 0) ev(g, 'scrape', -s);
  o.touched = true;
  g.scrapeT += dt * 3;
  if (g.scrapeT > 1.6 && g.invulnT <= 0) {
    g.scrapeT = 0;
    g.tx = clamp(g.x + s * 0.5, -X_MAX, X_MAX);
    stumble(g, o);
  }
}

function collide(g, o, dt) {
  if (g.boostT > 0) {
    o.hit = true;
    o.hdir = o.x === g.x ? (g.rand() < 0.5 ? -1 : 1) : Math.sign(o.x - g.x);
    g.bonus += 15;
    ev(g, 'smash', o.type);
    return;
  }
  const inside = reach(o) - Math.abs(g.x - o.x);
  if (o.beside || (inside < GRAZE && o.type !== 'box')) {
    o.beside = true;
    pushOff(g, o, dt);
    return;
  }
  // (what the cat is already passing through while protected never catches it when that runs out:
  // the last metres of a boost inside a van, or just after a stumble)
  if (g.invulnT > 0) {
    o.spared = true;
    return;
  }
  if (o.kind === 'wall') {
    g.over = true;
    g.cause = 'crash';
    g.by = o.type;
    g.struck = o;
    g.speed = g.vt;
    ev(g, 'crash', o.type);
    return;
  }
  o.touched = o.spared = true;
  if (o.type === 'box') {
    o.hit = true;
    o.hdir = g.rand() < 0.5 ? -1 : 1;
  } else if (o.kind === 'low') {
    // tripped over the boot: thrown up onto the roof
    g.y = Math.max(g.y, 0.45);
    g.vy = 10;
    g.grounded = false;
    g.slideT = 0;
  } else {
    // a knock on the head: down it goes, under the belly
    g.y = 0;
    g.vy = 0;
    g.slideT = 0.3;
  }
  stumble(g, o);
}

function onPass(g, o) {
  o.passed = true;
  if (o.hit || o.spared) return;
  const side = Math.sign(o.x - g.x);
  if (o.over) {
    g.bonus += 20;
    ev(g, 'hop', 20, o.type);
  } else if (o.below) {
    g.bonus += 30;
    ev(g, 'duck', 30, o.type);
  } else if (o.type !== 'box' && !o.touched && (o.close || o.gap < NEAR)) {
    g.nearMisses++;
    const pts = 30 + 10 * Math.min(g.combo, 5);
    g.bonus += pts;
    ev(g, 'near', pts, side);
  } else if (o.type !== 'box' && side && o.gap < LANE_W * 0.7) ev(g, 'pass', 0, side); // whizzing past in the next lane
}

// The vehicle's own life: driving on, pulling out, losing its load.
function drive(g, o, dt) {
  if (!o.drives) {
    o.z += o.v * dt;
    o.v *= Math.exp(-3.2 * dt);
    if (o.y > 0 || o.vy) {
      o.vy = o.vy - 22 * dt;
      o.y += o.vy * dt;
      if (o.y <= 0) {
        o.y = 0;
        o.vy = o.vy < -2 ? -o.vy * 0.35 : 0;
      }
    }
    return;
  }
  o.z += g.vt * dt;
  const dz = o.z - g.z;
  if (o.to !== null && o.pull < 1) {
    // Time left until the cat is there: 3 s ahead it signals, and it is across a good second before.
    const left = dz / Math.max(4, g.speed - g.vt);
    if (left < 3.2 || o.blink > 0) o.blink += dt;
    if (left < 2.4 || o.pull > 0) {
      if (o.pull === 0) ev(g, 'pull', o.type, o.to - o.lane);
      o.pull = Math.min(1, o.pull + dt / 0.9);
      o.x = (o.lane + (o.to - o.lane) * smooth(o.pull)) * LANE_W;
      if (o.pull === 1) {
        o.lane = o.to;
        o.blink = 0;
      }
    }
  }
  // a van with a clear lane behind it loses a parcel, a good second ahead of the cat
  if (o.drop && !g.demo && dz < g.speed * 1.3) {
    o.drop = false;
    if (dz > g.speed && !blocked(g, o)) {
      const b = addObstacle(g, 'box', o.lane, o.z - OBST.box.d - 0.3);
      b.y = 1.3;
      b.v = g.vt * 0.6;
      ev(g, 'drop');
    }
  }
}

// Would a parcel from this van land under something, or right at the cat's paws as it gets past others?
function blocked(g, o) {
  const tb = (o.z - 1.3 - g.z) / g.speed; // when the cat is there
  const c = Math.max(4, g.speed - g.vt);
  for (const q of g.obstacles) {
    if (q === o || q.hit || q.z + q.d < g.z || q.z > o.z) continue;
    if (q.lane === o.lane || (q.to !== null && q.to === o.lane)) return true;
    if (tb > (q.z - g.z) / c - 0.45 && tb < (q.z + q.d - g.z) / c + 0.4) return true;
  }
  return false;
}

export function step(g, dt = TICK) {
  g.pz = g.z;
  g.px = g.x;
  g.py = g.y;
  if (g.over) {
    // everybody brakes: the traffic, and the cat on whatever it landed on
    g.overT += dt;
    g.vt *= Math.exp(-2.2 * dt);
    g.z += g.vt * dt;
    for (const o of g.obstacles) {
      if (o.hit) o.hitT += dt;
      else if (o.drives) o.z += g.vt * dt;
    }
    for (const p of g.pickups) p.z += g.vt * dt;
    return;
  }
  g.t += dt;

  // timers
  if (g.stumbleT > 0) g.stumbleT = Math.max(0, g.stumbleT - dt);
  if (g.invulnT > 0) g.invulnT = Math.max(0, g.invulnT - dt);
  if (g.scrapeT > 0) g.scrapeT = Math.max(0, g.scrapeT - dt);
  if (g.coyote > 0) g.coyote -= dt;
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
  if (g.jumpBuf > 0 && !g.under) g.jumpBuf -= dt; // (under a trailer it waits for the way out)

  // forward speed
  const target = g.demo ? 18 : baseSpeed(g.z) * (g.boostT > 0 ? BOOST.mult : 1);
  if (g.speed < target) g.speed = Math.min(target, g.speed + (g.boostT > 0 ? 45 : 8) * dt);
  else g.speed = Math.max(target, g.speed - 18 * dt);
  g.z += g.speed * dt;
  g.vt = trafficSpeed(g.demo ? 0 : g.z);

  // steering
  if (g.dir) {
    g.dirT += dt;
    if (g.dirT > 0.07) steerTo(g, g.tx + g.dir * STEER.key * dt);
  }
  g.vx = clamp((g.tx - g.x) * STEER.k, -STEER.v, STEER.v);
  g.x += g.vx * dt;
  if (Math.abs(g.tx - g.x) < 0.002) g.x = g.tx;
  const lane = clamp(Math.round(g.x / LANE_W), -1, 1);
  if (lane !== g.lane && Math.abs(g.x - g.lane * LANE_W) > LANE_W * 0.6) {
    ev(g, 'lane', lane - g.lane);
    g.lane = lane;
  }

  g.track.ensure(Math.floor(g.z / SEG) + 240);
  // traffic
  const move = g.vt * dt;
  for (const r of g.rows) r.z += move;
  g.nextRowZ += move;
  for (const p of g.pickups) p.z += move;
  while (g.nextRowZ < g.z + SPAWN_AHEAD) spawnRow(g);
  for (let i = 0, n = g.obstacles.length; i < n; i++) if (!g.obstacles[i].hit) drive(g, g.obstacles[i], dt);

  // hints
  for (const r of g.rows) {
    if (r.hint && !r.hinted && r.z - g.z < 26) {
      r.hinted = true;
      ev(g, 'hint', r.hint);
    }
  }

  const pf = g.z + PLAYER.depth / 2;
  const pb = g.z - PLAYER.depth / 2;

  // what is under the cat
  let floor = 0;
  for (const o of g.obstacles) {
    if (o.hit || o.passed || o.z > pf || o.z + o.d < pb || Math.abs(g.x - o.x) >= reach(o)) continue;
    if (g.y >= o.y + o.h - LEDGE) {
      floor = Math.max(floor, o.y + o.h);
      o.over = true;
    }
  }
  g.floor = floor;

  // vertical
  if (g.grounded) {
    if (g.y > floor + 0.01) {
      g.grounded = false; // ran off the end of a roof
      g.vy = 0;
      g.coyote = JUMP.coyote;
    } else g.y = floor;
  }
  if (!g.grounded) {
    g.vy -= JUMP.g * dt;
    g.y += g.vy * dt;
    if (g.y <= floor && g.vy <= 0) {
      g.y = floor;
      g.vy = 0;
      g.grounded = true;
      ev(g, 'land', floor);
      if (g.slideQueued) {
        g.slideQueued = false;
        g.slideT = SLIDE_TIME;
        ev(g, 'slide');
      } else if (g.jumpBuf > 0) doJump(g);
    }
  }
  if (g.slideT > 0) g.slideT = Math.max(0, g.slideT - dt);

  // obstacles
  const was = g.under;
  g.under = null;
  for (let i = 0; i < g.obstacles.length; i++) {
    const o = g.obstacles[i];
    if (o.hit) {
      o.hitT += dt;
      continue;
    }
    if (o.passed) continue;
    if (o.z + o.d < pb) {
      onPass(g, o);
      continue;
    }
    const off = Math.abs(g.x - o.x);
    if (o.z > pf) {
      // still behind it, right on its bumper: getting out of there now is a near miss
      if (o.kind !== 'low' && off < reach(o) && g.y < o.h - LEDGE && (o.z - pf) / Math.max(4, g.speed - g.vt) < 0.26) o.close = true;
      continue;
    }
    if (off >= reach(o)) {
      if (g.y < o.y + o.h - LEDGE) {
        o.beside = true;
        o.gap = Math.min(o.gap, off - o.hw - PLAYER.hw);
      }
      continue;
    }
    if (g.y >= o.y + o.h - LEDGE - 0.02 || g.demo) continue; // on the roof (or over it)
    if (o.kind === 'high' && !o.beside && g.y < 0.35 && (g.slideT > 0 || was === o)) {
      // under the belly: it stays down until it is through, and between the wheels
      o.below = true;
      g.under = o;
      g.slideT = Math.max(g.slideT, 0.08);
      const c = clamp(g.x, o.x - 0.34, o.x + 0.34);
      g.x += (c - g.x) * (1 - Math.exp(-18 * dt));
      g.tx = clamp(g.tx, o.x - 0.34, o.x + 0.34);
      if (o.spared) o.below = false;
      continue;
    }
    if (o.spared) continue;
    collide(g, o, dt);
    if (g.over) return;
  }

  if (was && !g.under && g.jumpBuf > 0 && g.grounded) doJump(g); // asked for under the trailer

  // pickups
  const ph = g.slideT > 0 ? 0.3 : 0.6;
  for (let i = 0; i < g.pickups.length; i++) {
    const p = g.pickups[i];
    if (p.taken) {
      p.t += dt;
      continue;
    }
    if (Math.abs(p.z - g.z) > 1.0) continue;
    if (Math.abs(p.x - g.x) > 0.95) continue;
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
    g.obstacles = g.obstacles.filter((o) => o.z + o.d > lim && o.hitT < 1.5);
    g.pickups = g.pickups.filter((p) => p.z > lim && (!p.taken || p.t < 0.6));
    g.rows = g.rows.filter((r) => r.z + r.depth > lim - 30);
  }
}

// ---------------------------------------------------------------- autopilot
// Used by tests (to prove generated courses are beatable), the ?bot=1 demo and the title screen.
export function botPlay(g) {
  if (g.over) return;
  const pf = g.z + PLAYER.depth / 2;
  const pb = g.z - PLAYER.depth / 2;
  const cost = [0, 0, 0];
  const rel = (o) => Math.max(3, g.speed - (o.drives ? g.vt : o.v));
  const spans = (o, x) => Math.abs(x - o.x) < reach(o) + 0.12 || (o.to !== null && o.pull < 1 && Math.abs(x - o.to * LANE_W) < reach(o) + 0.12);
  for (const o of g.obstacles) {
    if (o.hit || o.passed || o.over) continue;
    const tt = Math.max(0, o.z - pf) / rel(o);
    if (o.z + o.d < pb || tt > 1.7) continue;
    for (let l = 0; l < 3; l++) {
      if (!spans(o, (l - 1) * LANE_W)) continue;
      if (o.kind === 'wall') cost[l] += 100 + 1000 / (0.05 + tt) + (tt < 0.6 ? 20000 : 0);
      else cost[l] += 1 + 1 / (0.2 + tt) + (l - 1 !== g.lane && tt < 0.45 ? 3000 : 0); // (no time left to change one's mind)
    }
  }
  // is something in the way on that side while the cat goes across?
  const crossing = (x) => {
    const T = Math.abs(x - g.x) / STEER.v + 0.13;
    const lo = Math.min(x, g.x);
    const hi = Math.max(x, g.x);
    for (const o of g.obstacles) {
      if (o.hit || o.passed || o.over || g.y >= o.h - LEDGE) continue;
      if (o.z > pf + rel(o) * T || o.z + o.d < pb) continue;
      if (Math.abs(g.x - o.x) < reach(o) && o.z > pf) {
        // the one straight ahead: is there time to get clear of it?
        const need = (reach(o) - Math.abs(g.x - o.x)) / STEER.v + 0.05;
        if ((o.z - pf) / rel(o) > need) continue;
      }
      if (o.x + reach(o) > lo && o.x - reach(o) < hi) return true;
    }
    return false;
  };
  let best = g.lane;
  let bestC = Infinity;
  for (let l = -1; l <= 1; l++) {
    const c = cost[l + 1] + Math.abs(l * LANE_W - g.x) * 0.3 + (l !== g.lane && crossing(l * LANE_W) ? 5000 : 0);
    if (c < bestC) {
      bestC = c;
      best = l;
    }
  }
  if (!g.under) steerTo(g, best * LANE_W);
  // timing for jumps and slides
  for (const o of g.obstacles) {
    if (o.hit || o.passed || o.over || o.kind === 'wall' || o.z < pf) continue;
    if (Math.abs(g.tx - o.x) >= reach(o) && Math.abs(g.x - o.x) >= reach(o)) continue;
    const t = (o.z - pf) / rel(o);
    if (o.kind === 'low' && t < 0.17 && g.grounded && g.y < o.h - LEDGE) input(g, 'jump');
    if (o.kind === 'high' && t < 0.16 && g.slideT < 0.25 && g.y < 1) input(g, 'slide');
  }
}
