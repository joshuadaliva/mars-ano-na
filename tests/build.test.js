// The game exactly as players get it: small names, no hook. The other tests use a readable build.
const { test, before, after } = require('node:test'), assert = require('node:assert'), path = require('path'), { REPO, serve, launch } = require('./helper');
let b, s; before(async () => { b = await launch(); s = await serve({ root: path.join(REPO, 'dist'), real: true }) }); after(async () => { await b.close(); s.close() });
test('the real build loads, starts a round and walks without an error', async () => {
  const p = await (await b.newContext({ viewport: { width: 740, height: 360 }, hasTouch: true, isMobile: true })).newPage(), e = [];
  p.on('pageerror', x => e.push(x.message)); p.on('console', m => m.type() == 'error' && e.push(m.text()));
  await p.goto(s.url); await p.waitForSelector('#boot.tap', { timeout: 60000 }); await p.click('#bpg', { force: true }); await p.waitForSelector('#boot', { state: 'detached' });
  await p.click('#start'); await p.waitForSelector('#story:not([hidden])'); await p.click('#skip'); await p.click('#hx', { timeout: 15000 }); await p.waitForSelector('#hud:not([hidden])');
  await p.keyboard.down('w'); await p.waitForTimeout(2500); await p.keyboard.up('w');
  assert.match(await p.innerText('#clock'), /^\d:\d\d$/); assert.deepEqual(e, []);
});
test('inside the Android app: it never asks for full screen, hides that setting, and a round is not paused', async () => {
  const p = await (await b.newContext({ viewport: { width: 740, height: 360 }, hasTouch: true, isMobile: true })).newPage(), e = []; p.on('pageerror', x => e.push(x.message));
  await p.addInitScript(() => { window.Capacitor = { isNativePlatform: () => true }; window.asked = 0; Element.prototype.requestFullscreen = async () => { asked++ }; delete window.speechSynthesis });   // an app has no phone voice either
  await p.goto(s.url); await p.waitForSelector('#boot.tap', { timeout: 60000 }); await p.click('#bpg', { force: true }); await p.waitForSelector('#boot', { state: 'detached' });
  assert.equal(await p.isVisible('#fsb'), false); await p.click('#start'); await p.click('#skip'); await p.click('#hx', { timeout: 15000 }); await p.waitForSelector('#hud:not([hidden])'); await p.waitForTimeout(1500);
  assert.equal(await p.isHidden('#set'), true); assert.equal(await p.evaluate(() => asked), 0); assert.deepEqual(e, []);
});
