import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  TICK,
  SEG,
  LANE_W,
  STUMBLE,
  X_MAX,
  STEER,
  SIDE_HIT,
  mulberry32,
  baseSpeed,
  trafficSpeed,
  Track,
  createGame,
  addObstacle,
  steerTo,
  steerBy,
  hold,
  input,
  step,
  score,
  botPlay,
  OPENING_U,
  spawnRow,
} from '../src/logic.js';
import { createDrag } from '../src/swipe.js';

function quietGame(opts = {}) {
  const g = createGame({ seed: 1, ...opts });
  g.nextRowZ = 1e9; // no random rows: tests place obstacles themselves
  g.speed = 20;
  return g;
}

const place = (g, type, lane, ahead) => addObstacle(g, type, lane, g.z + ahead);

function run(g, seconds, each) {
  const n = Math.round(seconds / TICK);
  for (let i = 0; i < n && !g.over; i++) {
    if (each) each(g, i);
    step(g, TICK);
  }
}

const types = (g) => g.events.map((e) => e.type);

test('random numbers are deterministic per seed', () => {
  const a = mulberry32(42);
  const b = mulberry32(42);
  for (let i = 0; i < 100; i++) assert.equal(a(), b());
  const c = mulberry32(43);
  assert.notEqual(mulberry32(42)(), c());
});

test('speed ramps up smoothly and stays bounded', () => {
  let prev = baseSpeed(0);
  assert.ok(prev >= 19 && prev <= 21);
  for (let z = 100; z <= 50000; z += 100) {
    const s = baseSpeed(z);
    assert.ok(s >= prev, 'never slows down');
    assert.ok(s <= 47, 'top speed is capped');
    assert.ok(s - trafficSpeed(z) >= 10 && s - trafficSpeed(z) <= 30, 'the cat always overtakes, never at a blur');
    prev = s;
  }
});

test('track keeps generating gentle curves and hills', () => {
  const t = new Track(mulberry32(9));
  // the track is a ring buffer, so check it window by window as the game reads it
  for (let end = 3000; end <= 30000; end += 3000) {
    t.ensure(end);
    for (let i = end - 2900; i < end; i++) {
      assert.ok(Math.abs(t.curveAt(i)) <= 0.03);
      assert.ok(Math.abs(t.yAt(i)) <= 32);
      assert.ok(Math.abs(t.yAt(i + 1) - t.yAt(i)) < 0.6, 'no cliffs');
    }
  }
  const z = 123.4;
  assert.ok(Math.abs(t.groundAt(z) - t.groundAt(z + 0.01)) < 0.01);
  assert.ok(Number.isFinite(t.groundAt(SEG * 29999.5)));
});

test('steering is continuous: the cat goes where the finger puts it, quickly, and stays on the road', () => {
  const g = quietGame();
  steerBy(g, 1.37);
  run(g, 0.3);
  assert.ok(Math.abs(g.x - 1.37) < 0.02, `any place will do, not just a lane: ${g.x}`);
  steerTo(g, -LANE_W);
  let fastest = 0;
  const from = g.t;
  let there = 0;
  run(g, 0.5, (gg) => {
    fastest = Math.max(fastest, Math.abs(gg.vx));
    if (!there && Math.abs(gg.x + LANE_W) < 0.15) there = gg.t - from;
  });
  assert.ok(fastest <= STEER.v + 1e-9);
  assert.ok(there > 0 && there < 0.36, `a lane and a half in ${there.toFixed(2)} s`);
  steerBy(g, -9);
  run(g, 0.4);
  assert.ok(Math.abs(g.x + X_MAX) < 0.02, 'stops at the kerb');
  for (let i = 0; i < 5; i++) steerBy(g, -0.4);
  steerBy(g, 0.5);
  run(g, 0.3);
  assert.ok(g.x > -X_MAX + 0.4, 'turning back works at once, however far the finger went past the edge');
  assert.equal(types(g).filter((t) => t === 'edge').length, 1);
});

test('keys: a tap is a small step, holding goes on across the road', () => {
  const g = quietGame();
  hold(g, 1);
  run(g, 0.05);
  hold(g, 0);
  run(g, 0.3);
  assert.ok(Math.abs(g.x - STEER.tap) < 0.05, `tap ${g.x}`);
  hold(g, -1);
  run(g, 0.6);
  assert.ok(g.x < -X_MAX + 0.5, `held ${g.x}`);
});

test('traffic drives the same way as the cat, only slower', () => {
  const g = quietGame();
  const van = place(g, 'van', 1, 40);
  const z0 = van.z;
  run(g, 1);
  assert.ok(van.z - z0 > 9.5, 'it moves on');
  assert.ok(g.z > van.z - z0 + 8, 'the cat is faster');
});

test('jump goes up and lands, and a jump pressed just before landing fires on landing', () => {
  const g = quietGame();
  input(g, 'jump');
  let top = 0;
  let landedAt = -1;
  run(g, 1.2, (gg, i) => {
    top = Math.max(top, gg.y);
    if (landedAt < 0 && gg.grounded && i > 5) landedAt = i;
  });
  assert.ok(top > 1.5, `jump height ${top}`);
  assert.ok(landedAt > 0);

  const h = quietGame();
  input(h, 'jump');
  run(h, 0.5);
  // fall the rest of the way, press jump ~0.08 s before touching down
  let pressed = false;
  let jumps = 0;
  run(h, 1, (gg) => {
    if (!pressed && !gg.grounded && gg.vy < 0 && gg.y < 0.5) {
      input(gg, 'jump');
      pressed = true;
    }
  });
  jumps = types(h).filter((t) => t === 'jump').length;
  assert.equal(jumps, 2, 'buffered jump fired');
});

test('swipe down in the air dives and then slides', () => {
  const g = quietGame();
  input(g, 'jump');
  run(g, 0.15);
  input(g, 'slide');
  run(g, 0.5);
  const t = types(g);
  assert.ok(t.includes('dive'));
  assert.ok(t.includes('slide'));
});

test('hitting a box stumbles; a second stumble soon after gets you caught', () => {
  const g = quietGame();
  place(g, 'box', 0, 8);
  run(g, 1.5);
  assert.equal(g.stumbles, 1);
  assert.ok(g.stumbleT > 0);
  assert.equal(g.over, false);
  run(g, STUMBLE.invuln + 0.2);
  place(g, 'box', 0, 6);
  run(g, 1.5);
  assert.equal(g.over, true);
  assert.equal(g.cause, 'caught');
});

test('running into the back of a van or a bus ends the run', () => {
  for (const type of ['van', 'bus']) {
    const g = quietGame();
    place(g, type, 0, 10);
    run(g, 2);
    assert.equal(g.over, true);
    assert.equal(g.cause, 'crash');
    assert.equal(g.by, type);
    // … and the traffic brakes to a stop, the cat with it
    const o = g.obstacles[0];
    const ahead = o.z - g.z;
    for (let i = 0; i < 480; i++) step(g, TICK);
    assert.ok(g.vt < 0.01);
    assert.ok(Math.abs(o.z - g.z - ahead) < 1e-6);
  }
});

test('jump onto a car, run along its roof and off the front', () => {
  const g = quietGame();
  const car = place(g, 'car', 0, 10);
  let jumped = false;
  let onRoof = 0;
  run(g, 2.5, (gg) => {
    if (!jumped && (car.z - gg.z) / (gg.speed - gg.vt) < 0.18) {
      input(gg, 'jump');
      jumped = true;
    }
    if (gg.grounded && Math.abs(gg.y - car.h) < 0.01) onRoof += TICK;
  });
  assert.equal(g.stumbles, 0);
  assert.ok(onRoof > 0.05, `on the roof for ${onRoof.toFixed(2)} s`);
  assert.ok(g.grounded && g.y === 0, 'back on the road');
  const hop = g.events.find((e) => e.type === 'hop');
  assert.equal(hop.b, 'car');
});

test('slide under a trailer: one flick lasts until it is through, and a jump waits', () => {
  const g = quietGame();
  const semi = place(g, 'semi', 0, 10);
  let slid = false;
  let asked = false;
  run(g, 3, (gg) => {
    if (!slid && (semi.z - gg.z) / (gg.speed - gg.vt) < 0.18) {
      input(gg, 'slide');
      slid = true;
    }
    if (gg.under) {
      assert.ok(gg.y === 0 && gg.slideT > 0);
      if (!asked) input(gg, 'jump'); // once, right at the start
      asked = true;
      assert.ok(gg.grounded, 'no jumping under there');
    }
  });
  assert.equal(g.stumbles, 0);
  assert.ok(types(g).includes('duck'));
  assert.ok(types(g).includes('jump'), 'it comes on the way out');
});

test('tripping over a car throws the cat onto it; a trailer knocks it flat: never through either', () => {
  for (const [type, inside] of [['car', (g) => g.y >= 0.4], ['semi', (g) => g.y === 0 && g.slideT > 0]]) {
    const g = quietGame();
    const o = place(g, type, 0, 8);
    run(g, 3, (gg) => {
      if (gg.stumbles && gg.obstacles.includes(o) && o.z < gg.z + 0.3 && o.z + o.d > gg.z + 0.5) assert.ok(inside(gg), `${type}: y ${gg.y.toFixed(2)}`);
    });
    assert.equal(g.stumbles, 1);
    assert.equal(g.over, false);
  }
});

test('leaning on the side of a van only scrapes; running into it hard is a trip', () => {
  const soft = quietGame();
  soft.tx = soft.x = -LANE_W;
  const a = place(soft, 'van', 0, -0.2);
  run(soft, 0.25, (g) => steerBy(g, 0.06));
  assert.equal(soft.stumbles, 0);
  assert.ok(types(soft).includes('scrape'));
  assert.ok(soft.x < a.x - a.hw, 'and never gets inside');
  const hard = quietGame();
  hard.tx = hard.x = -LANE_W;
  const b = place(hard, 'van', 0, -0.2);
  steerTo(hard, LANE_W);
  run(hard, 0.3);
  assert.ok(types(hard).includes('bump'));
  assert.equal(hard.stumbles, 1);
  assert.ok(Math.abs(hard.x - b.x) >= b.hw, `bounced clear of it: x ${hard.x.toFixed(2)}`);
  assert.ok(SIDE_HIT < STEER.v);
});

test('catnip boost smashes through obstacles', () => {
  const g = quietGame();
  g.pickups.push({ type: 'nip', x: 0, z: g.z + 3, y: 0, taken: false, t: 0 });
  place(g, 'car', 0, 14);
  place(g, 'bus', 0, 30);
  run(g, 2);
  assert.ok(g.boostT > 0);
  assert.equal(g.stumbles, 0);
  assert.equal(types(g).filter((t) => t === 'smash').length, 2);
});

test('a last-moment dodge and a hair-breadth pass are near misses; a wide berth is not', () => {
  const late = quietGame();
  const van = place(late, 'van', 0, 12);
  run(late, 2, (g) => {
    if (g.tx === 0 && (van.z - g.z) / (g.speed - g.vt) < 0.26) steerTo(g, -LANE_W);
  });
  assert.equal(late.over, false);
  assert.equal(late.nearMisses, 1);
  const pass = (x) => {
    const g = quietGame();
    place(g, 'bus', 1, 6);
    steerTo(g, x);
    run(g, 2.5);
    assert.equal(g.stumbles, 0);
    return g.nearMisses;
  };
  assert.equal(pass(0.6), 1, 'close enough to touch');
  assert.equal(pass(-0.5), 0);
});

test('a vehicle that changes lanes signals first and is across in good time', () => {
  for (const speed of [20, 47]) {
    const g = quietGame();
    g.z = speed === 20 ? 0 : 12000;
    g.speed = speed;
    const o = place(g, 'van', 0, 120);
    o.to = 1;
    let signalled = 0;
    let done = 0;
    run(g, 12, (gg) => {
      const left = (o.z - gg.z) / (gg.speed - gg.vt);
      if (!signalled && o.blink > 0) signalled = left;
      if (signalled && !done && o.pull === 1) done = left;
      if (left < 1.2) steerTo(gg, -LANE_W);
    });
    assert.ok(signalled > 2.9, `signals ${signalled.toFixed(1)} s ahead`);
    assert.ok(done > 1.2, `across ${done.toFixed(1)} s ahead`);
    assert.ok(Math.abs(o.x - LANE_W) < 1e-9);
  }
});

test('same seed and same inputs give the same run', () => {
  const play = () => {
    const g = createGame({ seed: 77 });
    run(g, 40, botPlay);
    return [score(g), g.fish, g.z.toFixed(4)];
  };
  assert.deepEqual(play(), play());
});

test('the opening stretch is the same every run, then runs differ', () => {
  const rows = (seed, look) => {
    const g = createGame({ seed });
    const out = [];
    while (g.nextU < OPENING_U + 300) {
      if (look) for (let i = 0; i < 30; i++) step(g, TICK); // (whenever it is made)
      const r = spawnRow(g);
      out.push([r.u, `${r.u.toFixed(2)}:${r.lanes.join(',')}`]);
    }
    return out;
  };
  const open = (r) => r.filter((x) => x[0] < OPENING_U).map((x) => x[1]);
  const a = rows(1);
  const b = rows(99999);
  assert.ok(open(a).length >= 4, 'some rows in the opening');
  assert.deepEqual(open(a), open(b));
  assert.notDeepEqual(a, b);
});

test('every generated course can be survived (bot test, many seeds)', () => {
  const seen = {};
  for (let s = 1; s <= 80; s++) {
    const g = createGame({ seed: s * 7919 });
    let guard = 0;
    while (!g.over && g.z < 5000 && guard++ < 400000) {
      botPlay(g);
      step(g, TICK);
      for (const e of g.events) seen[e.type] = (seen[e.type] || 0) + 1;
      g.events.length = 0;
    }
    assert.equal(g.over, false, `seed ${s * 7919} ended (${g.cause}) at ${g.z.toFixed(0)} m`);
    assert.equal(g.stumbles, 0, `seed ${s * 7919} stumbled`);
  }
  for (const type of ['hop', 'duck', 'pull', 'drop', 'boost', 'near', 'pass']) assert.ok(seen[type] > 20, `${type} happens: ${seen[type]}`);
});

test('nothing in the traffic ever overlaps', () => {
  for (let s = 1; s <= 12; s++) {
    const g = createGame({ seed: s * 101 });
    let n = 0;
    while (!g.over && g.z < 3000) {
      botPlay(g);
      step(g, TICK);
      g.events.length = 0;
      if (n++ % 20) continue;
      const on = g.obstacles.filter((o) => !o.hit && !o.passed);
      for (const a of on)
        for (const b of on)
          if (a !== b && a.z <= b.z && a.z + a.d > b.z + 0.05 && Math.abs(a.x - b.x) < a.hw + b.hw - 0.02) assert.fail(`${a.type} in ${b.type}, seed ${s * 101}, ${g.z.toFixed(0)} m`);
    }
  }
});

test('the tutorial teaches each move once and the game keeps spawning', () => {
  const g = createGame({ seed: 3, tutorial: true });
  const hints = [];
  run(g, 60, (gg) => {
    botPlay(gg);
    for (const e of gg.events) if (e.type === 'hint') hints.push(e.a);
    gg.events.length = 0;
  });
  assert.equal(hints.length, 4);
  assert.equal(g.over, false);
  assert.ok(g.obstacles.length > 0);
});

test('up after a dive wins: the cat lands into a jump', () => {
  const g = quietGame();
  input(g, 'jump');
  run(g, 0.25);
  input(g, 'slide');
  input(g, 'jump');
  g.events.length = 0;
  run(g, 0.15);
  assert.ok(types(g).includes('jump') && !types(g).includes('slide'));
});

test('a boost that runs out inside a van does not trip the cat', () => {
  const g = quietGame();
  place(g, 'van', 0, 0.5);
  g.boostT = 0;
  g.invulnT = 0.1;
  run(g, 1);
  assert.equal(g.stumbles, 0);
  assert.equal(g.over, false);
});

test('one finger steers and flicks: arcs, rebounds and rests add no moves of their own', () => {
  const play = (points, first = 17) => {
    const s = createDrag();
    const out = [];
    let dx = 0;
    s.down(...points[0]);
    for (const p of points.slice(1)) {
      const m = s.move(...p, first);
      dx += m.dx;
      if (m.act) out.push(m.act);
    }
    return [out.join('>'), dx];
  };
  // [x, y, ms] along a path of (dx, dy) strokes at 8 ms a point
  const path = (...strokes) => {
    let x = 200, y = 500, t = 0;
    const p = [[x, y, t]];
    for (const [dx, dy, ms] of strokes) {
      const n = Math.max(1, Math.round(ms / 8));
      for (let i = 1; i <= n; i++) p.push([x + (dx * i) / n, y + (dy * i) / n, t + (ms * i) / n]);
      x += dx; y += dy; t += ms;
    }
    return p;
  };
  const acts = (...a) => play(...a)[0];
  assert.deepEqual(play(path([-90, 0, 90])), ['', -90], 'steering is the finger, one to one');
  assert.deepEqual(play(path([70, 25, 200], [-120, -30, 250])), ['', -50], 'the arc of a thumb only steers');
  assert.equal(acts(path([0, -20, 32])), 'jump', 'a short flick is enough');
  assert.equal(acts(path([0, 24, 40])), 'slide');
  assert.equal(acts(path([-60, 0, 80], [4, -60, 60])), 'jump', 'steer, then flick, without lifting');
  assert.equal(acts(path([0, -60, 60], [2, 18, 50])), 'jump', 'the rebound at the end');
  assert.equal(acts(path([0, -60, 60], [0, 60, 60])), 'jump>slide', 'a clear stroke back');
  assert.equal(acts(path([0, -45, 60], [0, 0, 200], [0, -45, 60])), 'jump>jump', 'flick, rest, flick');
  assert.equal(acts(path([0, -40, 900])), '', 'drifting slowly is no flick');
  assert.ok(Math.abs(play(path([20, -60, 60]))[1]) < 12, 'a flick hardly steers');
  assert.equal(acts([[200, 500, 0], [202, 440, 150], [203, 380, 300]]), 'jump', 'points held up by slow frames');
});
