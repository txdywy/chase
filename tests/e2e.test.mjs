// Browser smoke test: loads the real page in headless Chromium on a phone-sized
// touch screen and a desktop window, plays a little and saves screenshots.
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
  base = `http://127.0.0.1:${server.address().port}/`;
  browser = await chromium.launch();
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
  return { context, page, errors };
}

const state = (page) =>
  page.evaluate(() => {
    const g = window.__chase.game;
    return { mode: window.__chase.mode, z: g.z, lane: g.lane, grounded: g.grounded, slideT: g.slideT, over: g.over, frameMs: window.__chase.frameMs, cause: g.cause };
  });

async function swipe(page, cdp, dx, dy) {
  const x = 195;
  const y = 600;
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y }] });
  for (let i = 1; i <= 4; i++)
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: x + (dx * i) / 4, y: y + (dy * i) / 4 }] });
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
}

test('phone: title, touch start, swipes move the cat', async () => {
  const { context, page, errors } = await open({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 3,
    isMobile: true,
    hasTouch: true,
    userAgent:
      'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148 MicroMessenger/8.0.47 NetType/WIFI Language/zh_CN',
  });
  await page.waitForTimeout(600);
  await shot(page, 'phone-title');
  await page.tap('#startBtn');
  await page.waitForFunction(() => window.__chase.mode === 'play');
  const cdp = await context.newCDPSession(page);
  await page.waitForTimeout(300);
  await swipe(page, cdp, -120, 0);
  await page.waitForTimeout(250);
  assert.equal((await state(page)).lane, -1, 'swipe left changes lane');
  await swipe(page, cdp, 120, 0);
  await page.waitForTimeout(250);
  assert.equal((await state(page)).lane, 0, 'swipe right changes lane');
  await swipe(page, cdp, 0, -120);
  await page.waitForTimeout(60);
  assert.equal((await state(page)).grounded, false, 'swipe up jumps');
  await page.waitForTimeout(700);
  await swipe(page, cdp, 0, 120);
  await page.waitForTimeout(60);
  assert.ok((await state(page)).slideT > 0, 'swipe down slides');
  await page.waitForTimeout(800);
  await shot(page, 'phone-play');
  const s = await state(page);
  assert.ok(s.z > 20, `distance grows (${s.z})`);
  assert.deepEqual(errors, []);
  await context.close();
});

test('phone: a bot run keeps going without errors', async () => {
  const { context, page, errors } = await open(
    { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true },
    '?bot=1&seed=2024'
  );
  await page.tap('#startBtn');
  await page.waitForTimeout(9000);
  await shot(page, 'phone-bot-9s');
  const s = await state(page);
  console.log(`bot run: ${s.z.toFixed(0)} m, avg frame ${s.frameMs.toFixed(1)} ms`);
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
  await page.keyboard.press('ArrowRight');
  await page.waitForTimeout(100);
  assert.equal((await state(page)).lane, 1);
  await page.keyboard.press('KeyA');
  await page.waitForTimeout(100);
  assert.equal((await state(page)).lane, 0);
  await page.keyboard.press('Space');
  await page.waitForTimeout(60);
  assert.equal((await state(page)).grounded, false);
  await page.waitForTimeout(600);
  await page.keyboard.press('KeyP');
  assert.equal((await state(page)).mode, 'pause');
  await shot(page, 'desktop-pause');
  await page.click('#resumeBtn');
  assert.equal((await state(page)).mode, 'play');
  // first tutorial obstacle is a delivery van in the middle lane: do nothing and crash
  await page.waitForFunction(() => window.__chase.mode === 'dying' || window.__chase.mode === 'over', null, { timeout: 15000 });
  await page.waitForTimeout(250);
  await shot(page, 'desktop-crash');
  await page.waitForFunction(() => window.__chase.mode === 'over', null, { timeout: 5000 });
  await page.waitForTimeout(500);
  await shot(page, 'desktop-over');
  assert.equal(await page.isVisible('#over'), true);
  await page.click('#again');
  await page.waitForFunction(() => window.__chase.mode === 'play');
  assert.deepEqual(errors, []);
  await context.close();
});

test('phone landscape renders the stumble and chaser', async () => {
  const { context, page, errors } = await open(
    { viewport: { width: 844, height: 390 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true },
    '?seed=5'
  );
  await page.tap('#startBtn');
  await page.waitForTimeout(400);
  // put a box right in front of the cat to show the stumble + vacuum closing in
  await page.evaluate(() => {
    const g = window.__chase.game;
    g.obstacles.push({ type: 'box', lane: 0, x: 0, z: g.z + 9, d: 1, hw: 0.78, h: 0.95, kind: 'low', v: 0, active: false, hit: false, hitT: 0, passed: false, cleared: false, close: false, hdir: 0 });
  });
  await page.waitForTimeout(1300);
  await shot(page, 'landscape-stumble');
  const st = await page.evaluate(() => window.__chase.game.stumbles);
  assert.equal(st, 1);
  assert.deepEqual(errors, []);
  await context.close();
});
