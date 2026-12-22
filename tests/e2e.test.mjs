// Browser smoke test: loads the real page in headless Chromium on a phone-sized
// touch screen and a desktop window, plays a little and saves screenshots.
// Headless Chromium draws WebGL on the CPU (SwiftShader), so a frame there can take far
// longer than on a phone; the game then runs in slow motion. Tests therefore wait for game
// time (g.t / g.z), not wall-clock time.
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { mkdirSync } from 'node:fs';
import { chromium } from 'playwright';
import { startServer } from '../scripts/serve.mjs';

const SHOTS = 'test-results/screens';
mkdirSync(SHOTS, { recursive: true });
// With PRINT_SHOTS=1 a small JPEG of every screenshot is also printed to the log
// as base64, for reviewers who can read CI logs but not download artifacts.
const PRINT = process.env.PRINT_SHOTS === '1';
async function shot(page, name) {
  await page.screenshot({ path: `${SHOTS}/${name}.png` });
  if (!PRINT) return;
  const b64 = (await page.screenshot({ type: 'jpeg', quality: 60, scale: 'css' })).toString('base64');
  for (let i = 0, k = 0; i < b64.length; i += 3000, k++) console.log(`SHOT ${name} ${k} ${b64.slice(i, i + 3000)}`);
}
let server;
let browser;
let base;

before(async () => {
  server = await startServer(0);
  base = `http://127.0.0.1:${server.address().port}/chase/`;
  browser = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
});
after(async () => {
  await browser?.close();
  server?.close();
});

async function open(ctxOpts, path = '') {
  const context = await browser.newContext(ctxOpts);
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(String(e)));
  page.on('console', (m) => {
    if (m.type() === 'error') errors.push(m.text());
  });
  await page.goto(base + path);
  await page.waitForFunction(() => document.body.classList.contains('ready') && window.__chase);
  assert.ok(await page.evaluate(() => !!window.__chase.world), 'WebGL world created');
  return { context, page, errors };
}

const untilGame = (page, fn, arg, timeout = 90000) => page.waitForFunction(fn, arg, { timeout, polling: 100 });

const state = (page) =>
  page.evaluate(() => {
    const g = window.__chase.game;
    return { mode: window.__chase.mode, z: g.z, t: g.t, lane: g.lane, x: g.x, grounded: g.grounded, slideT: g.slideT, over: g.over, frameMs: window.__chase.frameMs, cpuMs: window.__chase.cpuMs, quality: window.__chase.quality, cause: g.cause, stumbles: g.stumbles };
  });

async function swipe(page, cdp, dx, dy) {
  const x = 195;
  const y = 600;
  // (points 16 ms apart, as a finger makes them, however long the software renderer takes per frame)
  const at = Date.now() / 1000;
  const send = (type, touchPoints, i) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints, timestamp: at + i * 0.016 });
  await send('touchStart', [{ x, y }], 0);
  for (let i = 1; i <= 4; i++) await send('touchMove', [{ x: x + (dx * i) / 4, y: y + (dy * i) / 4 }], i);
  await send('touchEnd', [], 5);
}

test('phone: title, touch start, a finger steers, jumps and slides', async () => {
  // A real CDP swipe spans multiple rendered frames. Leave time for all
  // four gestures before the tutorial van reaches the centre lane at 75 m.
  const { context, page, errors } = await open({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 2,
    isMobile: true,
    hasTouch: true,
    userAgent:
      'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148 MicroMessenger/8.0.47 NetType/WIFI Language/zh_CN',
  }, '?ts=0.6');
  await page.waitForTimeout(600);
  await shot(page, 'phone-title');
  await page.tap('#startBtn');
  await page.waitForFunction(() => window.__chase.mode === 'play');
  const cdp = await context.newCDPSession(page);
  await page.waitForTimeout(300);
  // drag left: the cat follows, as far as the finger went (66 px to a lane)
  await swipe(page, cdp, -66, 0);
  await untilGame(page, () => Math.abs(window.__chase.game.x + 2.2) < 0.25, null, 10000);
  // and part of the way back: it stops between the lanes
  await swipe(page, cdp, 36, 0);
  await untilGame(page, () => Math.abs(window.__chase.game.x + 1) < 0.25, null, 10000);
  // swipe up: jump. (A slow software-rendered frame can outlast the whole jump, so count
  // the jump events rather than looking for the cat in the air.)
  const n = (type) => page.evaluate((t) => window.__chase.counts[t] || 0, type);
  const jumps = await n('jump');
  await swipe(page, cdp, 0, -120);
  await untilGame(page, (j) => (window.__chase.counts.jump || 0) > j, jumps, 10000);
  await untilGame(page, () => window.__chase.game.grounded, null, 20000);
  // swipe down: slide (or a dive, if a slow frame left the cat in the air)
  const downs = (await n('slide')) + (await n('dive'));
  await swipe(page, cdp, 0, 120);
  await untilGame(page, (s) => (window.__chase.counts.slide || 0) + (window.__chase.counts.dive || 0) > s, downs, 10000);
  await untilGame(page, () => window.__chase.game.z > 30);
  await shot(page, 'phone-play');
  assert.deepEqual(errors, []);
  await context.close();
});

test('phone: a bot run keeps going without errors', async () => {
  const { context, page, errors } = await open(
    { viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true },
    '?bot=1&seed=2024'
  );
  await page.tap('#startBtn');
  await untilGame(page, () => window.__chase.game.t >= 9 || window.__chase.mode !== 'play');
  await shot(page, 'phone-bot-9s');
  const s = await state(page);
  console.log(`bot run: ${s.z.toFixed(0)} m in ${s.t.toFixed(1)} s game time`);
  assert.equal(s.mode, 'play', `bot still running (${s.cause})`);
  assert.ok(s.z > 100, `bot got far (${s.z})`);
  assert.deepEqual(errors, []);
  await context.close();
});

test('desktop: keyboard controls, pause, crash and game over', async () => {
  const { context, page, errors } = await open({ viewport: { width: 1280, height: 720 } }, '?seed=1');
  await shot(page, 'desktop-title');
  await page.keyboard.press('Enter');
  await page.waitForFunction(() => window.__chase.mode === 'play');
  await page.keyboard.down('ArrowRight');
  await untilGame(page, () => window.__chase.game.x > 1.6, null, 10000);
  await page.keyboard.up('ArrowRight');
  await page.keyboard.down('KeyA');
  await untilGame(page, () => window.__chase.game.x < 0.6, null, 10000);
  await page.keyboard.up('KeyA');
  await page.evaluate(() => { window.__chase.game.tx = 0; });
  await page.keyboard.press('Space');
  await untilGame(page, () => (window.__chase.counts.jump || 0) > 0, null, 10000);
  await untilGame(page, () => window.__chase.game.grounded, null, 20000);
  await page.keyboard.press('KeyP');
  assert.equal((await state(page)).mode, 'pause');
  await shot(page, 'desktop-pause');
  await page.click('#resumeBtn');
  assert.equal((await state(page)).mode, 'play');
  // first tutorial obstacle is a delivery van in the middle lane: do nothing and crash
  await untilGame(page, () => window.__chase.mode === 'dying' || window.__chase.mode === 'over');
  await page.waitForTimeout(250);
  await shot(page, 'desktop-crash');
  // the knock-out moment: the cat is thrown up onto the van's roof
  await untilGame(page, () => window.__chase.world.death && window.__chase.world.death.t > 0.9, null, 30000);
  const roof = await page.evaluate(() => window.__chase.world.death.pos.y);
  assert.ok(roof > 2.5, `cat should land on the van roof, y=${roof}`);
  await shot(page, 'desktop-roof');
  await untilGame(page, () => window.__chase.mode === 'over', null, 30000);
  await page.waitForTimeout(500);
  await shot(page, 'desktop-over');
  assert.equal(await page.isVisible('#over'), true);
  assert.equal(await page.textContent('#oDay'), await page.textContent('#oScore'));
  await page.click('#again');
  await page.waitForFunction(() => window.__chase.mode === 'play');
  assert.deepEqual(errors, []);
  await context.close();
});

test('phone landscape renders the stumble and chaser', async () => {
  const { context, page, errors } = await open(
    { viewport: { width: 844, height: 390 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true },
    '?seed=5'
  );
  await page.tap('#startBtn');
  await page.waitForTimeout(400);
  // put a parcel right in front of the cat to show the stumble + vacuum closing in
  await page.evaluate(() => {
    const g = window.__chase.game;
    window.__chase.place('box', 0, g.speed * 0.4);
  });
  await untilGame(page, () => window.__chase.game.stumbles === 1);
  // let the camera pull back so the vacuum looms behind the cat
  const t0 = await page.evaluate(() => window.__chase.game.t);
  await untilGame(page, (t0) => window.__chase.game.t > t0 + 0.8, t0);
  await shot(page, 'landscape-stumble');
  assert.equal(await page.evaluate(() => window.__chase.game.stumbles), 1);
  // the result card on a phone on its side: 再来一局 is on screen, and the card scrolls by touch
  await page.evaluate(() => Object.assign(window.__chase.game, { over: true, cause: 'caught' }));
  await page.waitForSelector('#over', { state: 'visible', timeout: 60000 });
  await page.waitForTimeout(500);
  await shot(page, 'landscape-over');
  const again = await page.locator('#again').boundingBox();
  assert.ok(again.y >= 0 && again.y + again.height <= 390, `再来一局 on screen: ${JSON.stringify(again)}`);
  assert.equal(
    await page.evaluate(() => {
      const t = (el) => el.dispatchEvent(new Event('touchmove', { bubbles: true, cancelable: true }));
      return `${t(document.querySelector('#over .card'))} ${t(document.querySelector('#c'))}`;
    }),
    'true false',
    'a touch scrolls the card but never the page behind it'
  );
  assert.deepEqual(errors, []);
  await context.close();
});

// What the traffic looks like up close, from the camera of a phone: the back of each kind of vehicle,
// on top of a car and a bus, under a trailer, one pulling out, and past a bus with a hand's breadth to spare.
test('phone: overtaking, on a roof, under a trailer, a lane change', async () => {
  const { context, page, errors } = await open(
    { viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true },
    '?seed=5'
  );
  await page.tap('#startBtn');
  await untilGame(page, () => window.__chase.mode === 'play' && window.__chase.game.t > 0.4);
  // an empty road, then a scene set by hand
  const scene = (fn) =>
    page.evaluate((src) => {
      const c = window.__chase, g = c.game;
      g.tutorial = -1;
      g.obstacles.length = g.pickups.length = g.rows.length = 0;
      Object.assign(g, { nextRowZ: g.z + 1e6, stumbleT: 0, slideT: 0, invulnT: 0, gap: 30, y: 0, vy: 0, grounded: true, speed: 30 });
      c.steer(0);
      new Function('c', 'g', src)(c, g);
    }, fn);
  const film = (seconds, until) => page.evaluate(([s, u]) => window.__chase.film(s, u && new Function('g', `return ${u}`)), [seconds, until]);
  const g = (expr) => page.evaluate((e) => new Function('g', `return ${e}`)(window.__chase.game), expr);
  await scene(`c.place('car',-1,14).paint=0;c.place('van',0,24);c.place('semi',1,17).paint=0;c.place('bus',-1,32).paint=0;c.place('car',1,40).paint=4;c.place('car',0,42).paint=1`);
  await film(0.35);
  await shot(page, 'traffic');
  await scene(`c.place('car',0,14).paint=1;c.place('car',-1,26).paint=4;c.place('van',1,22)`);
  await film(3, `g.obstacles[0].z - g.z < 2.6`);
  await page.evaluate(() => window.__chase.act('jump'));
  await film(2, `g.grounded && g.floor > 1`);
  assert.ok(await g('g.floor > 1'), 'on the roof of the car');
  await shot(page, 'on-car');
  await scene(`c.place('semi',0,14).paint=1;c.place('car',-1,28).paint=2;c.place('bus',1,34).paint=2`);
  await film(3, `g.obstacles[0].z - g.z < 2.6`);
  await page.evaluate(() => window.__chase.act('slide'));
  await film(2, `g.under && g.under.z < g.z - 5.5`);
  assert.ok(await g('!!g.under'), 'under the trailer');
  await shot(page, 'under-semi');
  await scene(`c.place('bus',-1,10);const o=c.place('van',1,48);o.to=0;c.place('car',0,62).to=1`);
  await page.evaluate(() => window.__chase.steer(-0.66));
  await film(5, `g.obstacles[1].pull > 0.4 && (g.obstacles[1].blink * 3.2) % 1 < 0.4`);
  await shot(page, 'pulling-out');
  await scene(`g.y=3.2;g.grounded=false;c.place('bus',0,-1).paint=4;c.place('car',1,12).paint=6;c.place('van',-1,18)`);
  await film(0.3);
  assert.ok(await g('g.floor > 2 && g.grounded'), 'on the bus');
  await shot(page, 'on-bus');
  assert.equal(await g('g.stumbles'), 0);
  assert.deepEqual(errors, []);
  await context.close();
});

test('phone performance: draw calls and JS time per frame', async () => {
  // iPhone-sized screen at 3x. GPU time here is SwiftShader on the CI CPU and says little
  // about a real phone, so we check what we control: draw calls, triangles and the JS time
  // each frame costs (simulation + scene update + WebGL command submission).
  const { context, page, errors } = await open(
    { viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true },
    '?bot=1&seed=99'
  );
  await page.tap('#startBtn');
  // warm up, then measure a fresh window of frames
  await untilGame(page, () => window.__chase.game.t >= 1.5 || window.__chase.mode !== 'play');
  await page.evaluate(() => window.__chase.perf(true));
  await untilGame(page, () => window.__chase.game.t >= 4.5 || window.__chase.mode !== 'play');
  const p = await page.evaluate(() => window.__chase.perf());
  const q = await page.evaluate(() => window.__chase.quality);
  console.log(
    `perf (390x844 @3x, SwiftShader, ${p.n} frames): JS median ${p.cpu50.toFixed(2)} ms, p95 ${p.cpu95.toFixed(2)} ms; ` +
      `frame median ${p.frame50.toFixed(1)} ms; ${q.calls} draw calls, ${q.triangles} triangles, pixel ratio ${q.pr.toFixed(2)}`
  );
  await shot(page, 'phone-perf');
  assert.ok(p.n >= 10, `measured ${p.n} frames`);
  assert.ok(q.calls <= 90, `draw calls ${q.calls}`);
  assert.ok(q.triangles <= 200000, `triangles ${q.triangles}`);
  assert.ok(p.cpu50 < 8, `JS time per frame (median) ${p.cpu50}`);
  assert.deepEqual(errors, []);
  await context.close();
});
