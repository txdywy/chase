// Turns the path of one finger into moves: 'left' | 'right' | 'jump' | 'slide'.
// The first move needs only a flick (`first` px). A second move in the same touch needs a clear stroke
// of its own (left, then up), so neither the arc of a thumb nor its rebound at the end adds one.
// A finger that has rested for a moment starts afresh: left, rest, left again without lifting.
// (Slow means slow: a stroke whose points arrive late, when the phone drops frames, is still one stroke.)
const REST = 120; // ms
const SLOW = 0.15; // px a ms over that rest
const CHAIN = 2.2; // times `first`

export function createSwipe() {
  let ox = 0, oy = 0; // where the current stroke is measured from
  let px = 0, py = 0, moved = 0; // last point, and when the finger last really moved
  let axis = '';
  return {
    down(x, y, t) {
      ox = px = x;
      oy = py = y;
      moved = t;
      axis = '';
    },
    move(x, y, t, first) {
      if (axis && t - moved > REST && Math.abs(x - px) + Math.abs(y - py) < (t - moved) * SLOW) {
        axis = '';
        ox = px;
        oy = py;
      }
      if (Math.abs(x - px) + Math.abs(y - py) > 1.5) moved = t;
      px = x;
      py = y;
      if (axis) {
        // going on in the same direction: the stroke is measured from the furthest point, and up to
        // as much sideways drift as headway is the arc of the thumb
        const h = axis === 'left' || axis === 'right';
        const on = h ? (axis === 'left' ? ox - x : x - ox) : axis === 'jump' ? oy - y : y - oy;
        if (on > 0) {
          if (h) {
            ox = x;
            oy += Math.max(-on, Math.min(on, y - oy));
          } else {
            oy = y;
            ox += Math.max(-on, Math.min(on, x - ox));
          }
        }
      }
      const dx = x - ox;
      const dy = y - oy;
      const need = axis ? first * CHAIN : first;
      if (Math.abs(dx) < need && Math.abs(dy) < need) return '';
      axis = Math.abs(dx) > Math.abs(dy) ? (dx < 0 ? 'left' : 'right') : dy < 0 ? 'jump' : 'slide';
      ox = x;
      oy = y;
      return axis;
    },
  };
}
