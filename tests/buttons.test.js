const { test, before, after } = require('node:test'), assert = require('node:assert'), { serve, launch, open } = require('./helper');
let s, b, p; before(async () => { s = await serve(); b = await launch(); p = await open(b, s.url) }); after(async () => { await b.close(); s.close() });
const measure = () => p.evaluate(() => [...document.querySelectorAll('#rds button')].map(q => {
  const c = q.getBoundingClientRect(), r = document.createRange(); r.selectNodeContents(q); let over = -99;
  const w = document.createTreeWalker(q, NodeFilter.SHOW_TEXT); while (w.nextNode()) { r.selectNodeContents(w.currentNode); for (const t of r.getClientRects()) over = Math.max(over, t.right - (c.right - 2), (c.left + 2) - t.left, t.bottom - (c.bottom - 2), (c.top + 2) - t.top) }
  const n = q.querySelector('.rn'), f = parseFloat(getComputedStyle(n || q).fontSize); return { text: q.innerText.replace(/\s+/g, ' '), over, f } }));
const saves = [['new player', 0], ['round 4 open', 3], ['everything open', 5]];
for (const [w, h] of [[320, 568], [340, 624], [360, 661], [375, 667], [390, 844], [412, 915], [430, 932], [568, 320], [640, 360], [740, 360], [844, 390], [932, 430], [768, 1024], [1280, 720]])
  test(`names stay inside their buttons at ${w}x${h}`, async () => {
    await p.setViewportSize({ width: w, height: h });
    for (const [label, tb] of saves) {
      await p.evaluate(tb => __e(`SV.tb=${tb};SV.st=[3,3,3,3,3].slice(0,${tb});drawNg()`), tb);
      for (const q of await measure()) { assert.ok(q.over <= 0, `${label}: "${q.text}" sticks out ${q.over.toFixed(1)} px`); assert.ok(q.f >= 11, `${label}: "${q.text}" is only ${q.f}px`) }
    }
    const fit = await p.evaluate(() => { const a = document.querySelector('#rds').getBoundingClientRect(), s = document.querySelector('#start').getBoundingClientRect(), n = document.querySelector('#nd').getBoundingClientRect(); return { onScreen: s.bottom <= innerHeight && s.right <= innerWidth && a.left >= 0, clear: a.top >= n.bottom } });
    assert.deepEqual(fit, { onScreen: true, clear: true });
  });
test('locked rounds say so and cannot be opened', async () => {
  await p.evaluate(() => __e('SV.tb=0;SV.st=[];cr=0;drawNg()'));
  const r = await p.evaluate(() => [...document.querySelectorAll('#rds button')].map(q => [q.disabled, q.querySelector('.rn').textContent]));
  assert.deepEqual(r, [[false, 'Down: ₱1,000'], [true, 'Naka-lock'], [true, 'Naka-lock'], [true, 'Naka-lock'], [true, 'Naka-lock']]);
});
test('the last round keeps its name secret until it is finished', async () => {
  await p.evaluate(() => __e('SV.tb=4;SV.st=[3,2,1,3];drawNg()'));
  assert.equal(await p.evaluate(() => document.querySelectorAll('#rds .rn')[4].textContent), '???');
});
test('stars match the save, and tapping a button still picks that round', async () => {
  await p.setViewportSize({ width: 360, height: 661 });
  assert.deepEqual(await p.evaluate(() => [...document.querySelectorAll('#rds i')].map(q => q.textContent)), ['★★★', '★★☆', '★☆☆', '★★★', '☆☆☆']);
  await p.locator('#rds button').nth(2).tap(); assert.equal(await p.evaluate(() => __e('cr')), 2);
  assert.equal(await p.locator('#rds button').nth(2).getAttribute('aria-pressed'), 'true'); assert.deepEqual(p.errors, []);
});
