// Turns the path of one finger into steering and moves (pure functions, unit-tested).
// The cat follows the finger sideways all the time; a quick flick up jumps, a flick down slides,
// without lifting the finger. A flick is told from steering by looking at the last moment only: it is
// fast, and clearly more up-and-down than sideways. After one, neither its rebound nor the arc of the
// thumb adds another: a second flick needs a longer stroke of its own, or a moment's rest first.
const WINDOW = 110; // ms looked at
const REST = 120; // ms
const SLOW = 0.15; // px a ms over that rest
const CHAIN = 2.2; // times `first`
const STEEP = 1.35; // how much more up-and-down than sideways a flick is

export function createDrag() {
  let pts = []; // [x, y, ms], the last moment of the path
  let px = 0;
  let py = 0;
  let moved = 0; // when the finger last really moved
  let axis = ''; // the flick still under way
  let oy = 0; // … and its furthest point
  const out = { dx: 0, act: '' }; // (one object, reused)
  return {
    down(x, y, t) {
      pts = [[x, y, t]];
      px = x;
      py = y;
      moved = t;
      axis = '';
    },
    // dx: how far to steer, in px. act: '' | 'jump' | 'slide'
    move(x, y, t, first) {
      const still = Math.abs(x - px) + Math.abs(y - py);
      if (axis && t - moved > REST && still < (t - moved) * SLOW) {
        axis = '';
        pts = [[px, py, t]];
      }
      if (still > 1.5) moved = t;
      out.dx = x - px;
      out.act = '';
      px = x;
      py = y;
      pts.push([x, y, t]);
      // (points can arrive late when the phone drops frames: always keep the one before)
      while (pts.length > 2 && t - pts[0][2] > WINDOW) pts.shift();
      const sx = x - pts[0][0];
      const sy = y - pts[0][1];
      const steep = Math.abs(sy) > Math.abs(sx) * STEEP;
      if (axis) {
        // going on the same way: the next stroke is measured from the furthest point
        if (axis === 'jump' ? y < oy : y > oy) oy = y;
        const back = axis === 'jump' ? y - oy : oy - y;
        if (back >= first * CHAIN && steep) out.act = axis === 'jump' ? 'slide' : 'jump';
      } else if (steep && Math.abs(sy) >= first) out.act = sy < 0 ? 'jump' : 'slide';
      if (out.act) {
        axis = out.act;
        oy = y;
        pts = [[x, y, t]];
      }
      // the sideways part of a flick is no steering
      if (steep && Math.abs(sy) > first * 0.5) out.dx *= 0.25;
      return out;
    },
  };
}
