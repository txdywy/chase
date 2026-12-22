import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  TICK,
  SEG,
  LANE_W,
  OBST,
  STUMBLE,
  mulberry32,
  baseSpeed,
  Track,
  createGame,
  input,
  step,
  score,
  botThink,
  OPENING_Z,
  spawnRow,
} from '../src/logic.js';
import { createSwipe } from '../src/swipe.js';

function quietGame(opts = {}) {
  const g = createGame({ seed: 1, ...opts });
  g.nextRowZ = 1e9; // no random rows: tests place obstacles themselves
  g.speed = 20;
  return g;
}

function place(g, type, lane, ahead) {
  const o = OBST[type];
  const ob = {
    type,
    lane,
    x: lane * LANE_W,
    z: g.z + ahead,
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
  assert.ok(prev >= 14 && prev <= 16);
  for (let z = 100; z <= 50000; z += 100) {
    const s = baseSpeed(z);
    assert.ok(s >= prev, 'never slows down');
    assert.ok(s < 47, 'top speed is capped');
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

test('lane changes stop at the edges', () => {
  const g = quietGame();
  input(g, 'left');
  input(g, 'left');
  assert.equal(g.lane, -1);
  assert.equal(g.events.at(-1).type, 'edge');
  input(g, 'right');
  input(g, 'right');
  input(g, 'right');
  assert.equal(g.lane, 1);
  run(g, 0.4);
  assert.ok(Math.abs(g.x - LANE_W) < 0.01, 'eases into the lane quickly');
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

test('running into a van ends the run', () => {
  const g = quietGame();
  place(g, 'van', 0, 10);
  run(g, 2);
  assert.equal(g.over, true);
  assert.equal(g.cause, 'crash');
});

test('jumping clears a box and sliding clears a barrier', () => {
  const g = quietGame();
  place(g, 'box', 0, 10);
  place(g, 'bar', 0, 30);
  let didJump = false;
  let didSlide = false;
  run(g, 2.5, (gg) => {
    const next = gg.obstacles.find((o) => !o.passed && o.z > gg.z);
    if (!next) return;
    const dt = (next.z - gg.z) / gg.speed;
    if (next.type === 'box' && !didJump && dt < 0.12) {
      input(gg, 'jump');
      didJump = true;
    }
    if (next.type === 'bar' && !didSlide && dt < 0.2) {
      input(gg, 'slide');
      didSlide = true;
    }
  });
  assert.equal(g.stumbles, 0);
  const t = types(g);
  assert.ok(t.includes('hop'));
  assert.ok(t.includes('duck'));
  assert.ok(g.bonus >= 20);
});

test('catnip boost smashes through obstacles', () => {
  const g = quietGame();
  g.pickups.push({ type: 'nip', x: 0, z: g.z + 3, y: 0, taken: false, t: 0 });
  place(g, 'box', 0, 20);
  place(g, 'bar', 0, 35);
  run(g, 2);
  assert.ok(g.boostT > 0);
  assert.equal(g.stumbles, 0);
  assert.equal(types(g).filter((t) => t === 'smash').length, 2);
});

test('dodging a van at the last moment counts as a near miss', () => {
  const g = quietGame();
  place(g, 'van', 0, 12);
  run(g, 2, (gg) => {
    const o = gg.obstacles[0];
    if (gg.lane === 0 && o.z - gg.z < gg.speed * 0.15) input(gg, 'left');
  });
  assert.equal(g.over, false);
  assert.equal(g.nearMisses, 1);
});

test('same seed and same inputs give the same run', () => {
  const play = () => {
    const g = createGame({ seed: 77 });
    run(g, 40, (gg) => {
      const a = botThink(gg);
      if (a) input(gg, a);
    });
    return [score(g), g.fish, g.z.toFixed(4)];
  };
  assert.deepEqual(play(), play());
});

test('the opening stretch is the same every run, then runs differ', () => {
  const rows = (seed) => {
    const g = createGame({ seed });
    while (g.nextRowZ < OPENING_Z + 300) spawnRow(g);
    return g.rows.map((r) => `${r.z.toFixed(2)}:${r.lanes.join(',')}`);
  };
  const a = rows(1);
  const b = rows(99999);
  const open = (r) => r.filter((x) => parseFloat(x) < OPENING_Z);
  assert.ok(open(a).length >= 3, 'some rows in the opening');
  assert.deepEqual(open(a), open(b));
  assert.notDeepEqual(a, b);
});

test('every generated course can be survived (bot test, many seeds)', () => {
  const seeds = 80;
  let worst = Infinity;
  for (let s = 1; s <= seeds; s++) {
    const g = createGame({ seed: s * 7919 });
    let guard = 0;
    while (!g.over && g.z < 5000 && guard++ < 400000) {
      const a = botThink(g);
      if (a) input(g, a);
      step(g, TICK);
    }
    assert.equal(g.over, false, `seed ${s * 7919} ended (${g.cause}) at ${g.z.toFixed(0)} m`);
    assert.equal(g.stumbles, 0, `seed ${s * 7919} stumbled`);
    worst = Math.min(worst, g.z);
  }
  assert.ok(worst >= 5000);
});

test('the tutorial teaches each move once and the game keeps spawning', () => {
  const g = createGame({ seed: 3, tutorial: true });
  const hints = [];
  run(g, 60, (gg) => {
    const a = botThink(gg);
    if (a) input(gg, a);
    for (const e of gg.events) if (e.type === 'hint') hints.push(e.a);
    gg.events.length = 0;
  });
  assert.equal(hints.length, 4);
  assert.equal(g.over, false);
  assert.ok(g.obstacles.length > 0);
});

test('two quick moves into the side of a van bounce the cat away from it, never into it', () => {
  const g = quietGame();
  input(g, 'left');
  run(g, 0.5);
  const van = place(g, 'van', 0, -0.5);
  input(g, 'right');
  input(g, 'right');
  run(g, 0.4);
  assert.ok(types(g).includes('bump'));
  assert.ok(Math.abs(g.x - van.x) >= van.hw, `clear of the van: x ${g.x.toFixed(2)}`);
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

test('swipes: one flick is one move, arcs and rebounds add none, a clear turn or a rest starts another', () => {
  const play = (points, first = 14) => {
    const s = createSwipe();
    const out = [];
    s.down(...points[0]);
    for (const p of points.slice(1)) {
      const m = s.move(...p, first);
      if (m) out.push(m);
    }
    return out.join('>');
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
  assert.equal(play(path([-90, 0, 90])), 'left');
  assert.equal(play(path([0, -16, 24])), 'jump', 'a short flick is enough');
  assert.equal(play(path([-60, 6, 60], [-40, 30, 60])), 'left', 'the arc of a thumb');
  assert.equal(play(path([-90, 0, 90], [18, 4, 40])), 'left', 'the rebound at the end');
  assert.equal(play(path([-70, 0, 70], [0, -70, 70])), 'left>jump', 'a clear turn');
  assert.equal(play(path([-60, 0, 60], [60, 0, 60])), 'left>right');
  assert.equal(play(path([-50, 0, 60], [0, 0, 200], [-50, 0, 60])), 'left>left', 'left, rest, left');
  assert.equal(play([[200, 500, 0], [150, 500, 60], [145, 500, 260], [135, 500, 268], [105, 500, 290]]), 'left>left', 'a finger at rest sends nothing');
  assert.equal(play([[200, 500, 0], [230, 500, 150], [260, 500, 300], [290, 500, 450], [320, 500, 600]]), 'right', 'points held up by slow frames');
});
