export const STEP = 1 / 120;
export const BITE = 6;
export const MAX_LANE = 2;
export const clamp = (v, min, max) => Math.min(max, Math.max(min, v));
export function dateSeed(date = new Date()) {
  // Use the same day worldwide, rolling over at midnight in China.
  const day = new Date(date.getTime() + 8 * 3600000).toISOString().slice(0, 10);
  return Number(day.replace(/-/g, ''));
}
export function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let x = Math.imul(a ^ (a >>> 15), a | 1);
    x ^= x + Math.imul(x ^ (x >>> 7), x | 61);
    return ((x ^ (x >>> 14)) >>> 0) / 4294967296;
  };
}
export function makeRoute(seed) {
  const rand = rng(seed);
  let n = 0, next = 77, safe = 1;
  return () => {
    // Each designated lane is reachable from the last; first rows teach without text.
    const options = [0, 1, 2].filter(i => Math.abs(i - safe) <= 1);
    safe = n < 7 ? [1,1,0,0,1,2,2][n] : options[Math.floor(rand() * options.length)];
    const other = [0, 1, 2].filter(i => i !== safe);
    const blocks = n === 0 ? [] : n > 9 && rand() < Math.min(.77, .35 + n * .008) ? other : [other[Math.floor(rand() * other.length)]];
    const row = { z: next, safe, blocks, fish: n < 8 || rand() < .7, style: n % 3 };
    n++;
    next += Math.max(34, 51 - n * .35);
    return row;
  };
}
export function makeRun(seed) {
  const spawn = makeRoute(seed);
  return {spawn, rows: [spawn()], x: 1, target: 1, z: 0, t: 0, movedAt: -99, fish: 0, dodge: 0, combo: 0, charge: 0, boost: 0, ended: false};
}
export function steer(run, delta) {
  const next = clamp(run.target + delta, 0, MAX_LANE);
  if (next !== run.target) {run.target = next; run.movedAt = run.t;}
}
export function tick(run, dt = STEP) {
  if (run.ended) return null;
  run.t += dt;
  run.boost = Math.max(0, run.boost - dt);
  run.z += (27 + Math.min(22, run.t * .42) + (run.boost > 0 ? 9 : 0)) * dt;
  run.x += clamp(run.target - run.x, -9 * dt, 9 * dt);
  while (run.rows[run.rows.length - 1].z < run.z + 170) run.rows.push(run.spawn());
  while (run.rows[0].z < run.z - 10) run.rows.shift();
  const row = run.rows.find(r => !r.done && run.z >= r.z);
  if (!row) return null;
  row.done = true;
  const hit = row.blocks.some(l => Math.abs(l - run.x) < .41);
  if (hit && run.boost <= 0) {run.ended = true; return 'crash';}
  if (hit) return 'break';
  if (row.fish && Math.abs(row.safe - run.x) < .38) {
    run.fish++; run.combo++; run.charge++;
    if (run.charge === BITE) {run.charge = 0; run.boost = 3; return 'boost';}
  } else run.combo = 0;
  const near = row.blocks.some(l => Math.abs(l - run.x) < 1.12) && run.t - run.movedAt < .43;
  if (near) {run.dodge++; return 'dodge';}
  return row.fish && run.combo > 0 ? 'fish' : null;
}
