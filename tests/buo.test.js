// Full screen: the browser's bars go away, on a laptop and on a phone, and there is a way in and a way out
const { test, before, after } = require('node:test'), assert = require('node:assert'), { serve, launch, open, loaded, ready } = require('./helper');
let s, b; before(async () => { s = await serve(); b = await launch() }); after(async () => { await b.close(); s.close() });
const E = (p, q) => p.evaluate(q => __e(q), q), // the browser changes first and tells the game a moment later, so wait until the button shows it too
  full = (p, v) => p.waitForFunction(v => !!document.fullscreenElement == v && document.getElementById('fsb').getAttribute('aria-pressed') == String(v), v, { timeout: 10000 });
const using = async (o, f) => { const p = await open(b, s.url, { width: 1280, height: 720, phone: false, tb: 5, wait: false, ...o }); try { await f(p); assert.deepEqual(p.errors, []) } finally { await p.context().close() } };
const PLAY = "$('title').hidden=true;hintOk=true;go()";
const bare = async (o, init, f) => { const c = await b.newContext(o), p = await c.newPage(); await p.addInitScript(init); await p.goto(s.url); await ready(p); try { await f(p) } finally { await c.close() } };

for (const phone of [false, true]) test(`${phone ? 'phone' : 'laptop'}: the first tap opens the game in full screen, the button on the home screen leaves it and is remembered`, () => using(phone ? { width: 740, height: 360, phone } : {}, async p => {
  await loaded(p); await p.click('#bpg', { force: true }); await full(p, true); await p.waitForFunction(() => !document.getElementById('boot'));
  assert.equal(await p.getAttribute('#fsb', 'aria-pressed'), 'true'); await p.click('#fsb'); await full(p, false); assert.equal(await p.getAttribute('#fsb', 'aria-pressed'), 'false');
  await p.click('#start'); await p.waitForTimeout(400); assert.equal(await p.evaluate(() => !!document.fullscreenElement), false, 'you said no');
  await p.reload(); await loaded(p); await p.click('#bpg', { force: true }); await p.waitForTimeout(600); assert.equal(await p.evaluate(() => !!document.fullscreenElement), false, 'still no after a reload');
  await p.click('#fsb'); await full(p, true);
}));
test('leaving full screen in a round pauses it, and "Tuloy ang laro" brings both back', () => using({}, async p => {
  await ready(p); await p.click('#fsb'); await full(p, true); await E(p, PLAY); assert.equal(await E(p, 'mode'), 'play');
  await p.evaluate(() => document.exitFullscreen()); await full(p, false); await p.waitForFunction(() => !document.getElementById('set').hidden);
  assert.equal(await p.innerText('#setx'), 'Tuloy ang laro'); assert.equal(await p.getAttribute('#fs button:nth-child(2)', 'aria-pressed'), 'true');
  await p.click('#setx'); await full(p, true); assert.equal(await E(p, 'mode'), 'play');
}));
test('the setting turns it on and off, also while the round is paused', () => using({}, async p => {
  await ready(p); await E(p, PLAY + ';pause()'); await p.click('#fs button:nth-child(1)'); await full(p, true); assert.equal(await p.getAttribute('#fs button:nth-child(1)', 'aria-pressed'), 'true'); assert.match(await p.innerText('#fsn'), /Esc/);
  await p.click('#fs button:nth-child(2)'); await full(p, false); await p.click('#setx'); await p.waitForTimeout(300); assert.equal(await p.evaluate(() => !!document.fullscreenElement), false); assert.equal(await E(p, 'mode'), 'play');
}));
test('iPhone: no button that does nothing, but a tip to add the game to the Home Screen', () => bare({ viewport: { width: 740, height: 360 }, hasTouch: true, isMobile: true, userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X)' }, () => { delete Element.prototype.requestFullscreen; delete Element.prototype.webkitRequestFullscreen; delete Element.prototype.webkitRequestFullScreen }, async p => {
  await p.tap('#fsb'); assert.ok(await p.isVisible('#set')); assert.equal(await p.isVisible('#fs'), false); assert.match(await p.innerText('#fsn'), /Add to Home Screen/);
}));
test('a browser that refuses says what to do', () => bare({ viewport: { width: 1280, height: 720 } }, () => { Element.prototype.requestFullscreen = () => Promise.reject(new TypeError('no')) }, async p => {
  await p.click('#gear'); await p.click('#fs button:nth-child(1)'); await p.waitForFunction(() => /F11/.test(document.getElementById('fsn').textContent)); assert.equal(await p.getAttribute('#fs button:nth-child(1)', 'aria-pressed'), 'false');
}));
test('opened from the Home Screen icon: already full, so there is nothing to choose', () => bare({ viewport: { width: 740, height: 360 }, hasTouch: true, isMobile: true }, () => Object.defineProperty(navigator, 'standalone', { get: () => true }), async p => {
  assert.equal(await p.isVisible('#fsb'), false); await p.tap('#gear'); assert.equal(await p.isVisible('#fsw'), false);
}));
test('the Home Screen file is complete', async () => {
  const p = await open(b, s.url), o = await p.evaluate(async () => { const m = await (await fetch(document.querySelector('link[rel=manifest]').href)).json(), z = []; for (const i of m.icons) { const g = new Image(); g.src = i.src; await g.decode(); z.push(g.naturalWidth + 'x' + g.naturalHeight == i.sizes) } return { d: m.display, o: m.orientation, z } });
  assert.deepEqual(o, { d: 'fullscreen', o: 'landscape', z: [true, true] }); await p.context().close();
});
// The camera hole: the picture goes under it, the map and the buttons do not. Sides are [left, right, top, bottom] of the phone
for (const [name, w, h, L, R, T, B, turned] of [['camera on the left', 802, 360, 34, 0, 0, 0], ['camera on the right', 802, 360, 0, 34, 0, 0], ['iPhone', 844, 390, 47, 47, 0, 21], ['small phone, camera on the left', 640, 300, 34, 0, 0, 0], ['phone that does not turn', 360, 802, 0, 0, 34, 0, true]])
  test(`${name}: the game fills the screen and nothing is under the camera`, () => using({ width: w, height: h, phone: true }, async p => {
    await ready(p); const css = `#stage{--it:${T}px;--ir:${R}px;--ib:${B}px;--il:${L}px}#stage.rot{--it:${R}px;--ir:${B}px;--ib:${L}px;--il:${T}px}`; await p.addStyleTag({ content: css });
    if (turned) await E(p, 'force=true;size()'); await E(p, PLAY); await p.waitForTimeout(300);
    const under = q => p.evaluate(([q, L, R, T, B]) => q.filter(i => { const e = document.querySelector(i), r = e.getBoundingClientRect(); return !r.width || r.left < L - .5 || r.right > innerWidth - R + .5 || r.top < T - .5 || r.bottom > innerHeight - B + .5 }), [q, L, R, T, B]);
    assert.deepEqual(await p.evaluate(() => { const r = document.getElementById('c').getBoundingClientRect(); return [r.left, r.top, Math.round(r.width), Math.round(r.height)] }), [0, 0, w, h]);
    assert.deepEqual(await under(['#map', '#cash', '#home', '#stick', '#ear', '#run', '#use', '#swap', '#back', '#clock']), []);
    await E(p, 'pause()'); assert.deepEqual(await under(['#set h2', '#setx', '#menu .ghost', '#fs']), []); await E(p, "$('set').hidden=true;home()"); assert.deepEqual(await under(['#fsb', '#gear', '#start', '#rds']), []);
  }));
