const { test, before, after } = require('node:test'), assert = require('node:assert'), { serve, launch, open, ready } = require('./helper');
let b; before(async () => { b = await launch() }); after(() => b.close());
const LIB = '/lib/three.min.js', pct = p => p.evaluate(() => parseInt(document.getElementById('bpp')?.textContent ?? '100'));
const using = async (o, f) => { const s = await serve(o); try { await f(s) } finally { for (const c of b.contexts()) await c.close(); s.close() } };
const bad = p => p.waitForFunction(() => document.getElementById('bpx') && !document.getElementById('bpx').hidden, null, { timeout: 15000 });

test('slow internet: the logo shows at once and the bar only moves forward', () => using({ slow: { '/index.html': 30000, [LIB]: 26000 } }, async s => {
  const p = await open(b, s.url, { wait: false }); await p.waitForSelector('#boot h1', { timeout: 3000 });
  assert.match(await p.innerText('#boot h1'), /Mars,\s*Ano Na\?/); await p.waitForFunction(() => document.querySelector('#blg img').naturalWidth > 0);
  const seen = []; for (let i = 0; i < 200 && await p.$('#boot:not(.out)'); i++) { seen.push(await pct(p)); await p.waitForTimeout(60) }
  await ready(p); for (let i = 1; i < seen.length; i++) assert.ok(seen[i] >= seen[i - 1], seen.join(' '));
  assert.ok(new Set(seen).size >= 6, 'real steps, not a jump: ' + seen.join(' ')); assert.ok(seen[0] < 40); assert.deepEqual(p.errors, []);
}));
test('nothing of the unfinished home screen shows through, at any shape', () => using({ slow: { [LIB]: 9000 } }, async s => {
  for (const [width, height] of [[320, 568], [360, 661], [430, 932], [568, 320], [740, 360], [1280, 720]]) {
    const p = await open(b, s.url, { width, height, wait: false }); await p.waitForFunction(() => parseInt(document.getElementById('bpp')?.textContent) > 0);
    const r = await p.evaluate(() => ({ top: ['scoreb', 'gear', 'start'].every(i => { const e = document.getElementById(i); if (!e) return true; const q = e.getBoundingClientRect(); return !!document.elementFromPoint(q.x + q.width / 2, q.y + q.height / 2)?.closest('#boot') }),
      out: ['#blg h1', '#bpt', '#bpb', '#bpm'].filter(k => { const q = document.querySelector(k).getBoundingClientRect(); return q.left < 0 || q.top < 0 || q.right > innerWidth || q.bottom > innerHeight }) }));
    assert.deepEqual(r, { top: true, out: [] }, `${width}x${height}`); await p.context().close();
  }
}));
test('no internet for the 3D file: says so, and "Subukan ulit" recovers', async () => {
  let down = true; await using({ broken: f => f == LIB && down }, async s => {
    const p = await open(b, s.url, { wait: false }); await bad(p); assert.match(await p.innerText('#bpm'), /internet/);
    down = false; await p.click('#bpx'); await ready(p); assert.equal(await p.innerText('#start'), 'Simulan');
  });
});
test('still no internet on the retry: the button comes back', () => using({ broken: f => f == LIB }, async s => {
  const p = await open(b, s.url, { wait: false }); await bad(p); const n = s.hits[LIB]; await p.click('#bpx'); await p.waitForTimeout(300); await bad(p); assert.ok(s.hits[LIB] > n);
}));
test('fetch blocked (page opened as a file): falls back and still starts', () => using({}, async s => {
  const c = await b.newContext(), p = await c.newPage(); await p.addInitScript(() => { window.fetch = () => Promise.reject(new Error('blocked')) }); await p.goto(s.url); await ready(p);
}));
test('missing logo picture: the name still shows and the game starts', () => using({ broken: f => f.endsWith('.webp'), slow: { [LIB]: 30000 } }, async s => {
  const p = await open(b, s.url, { wait: false }); await p.waitForFunction(() => document.getElementById('blg') && !document.querySelector('#blg img')); assert.match(await p.innerText('#boot h1'), /Mars/); await ready(p);
}));
test('phone without 3D: a clear message, not an endless bar', () => using({}, async s => {
  const c = await b.newContext(), p = await c.newPage(); await p.addInitScript(() => { HTMLCanvasElement.prototype.getContext = () => null }); await p.goto(s.url); await bad(p); assert.match(await p.innerText('#bpm'), /3D/);
}));
test('stuck for 20 seconds: offers a retry, and still finishes if data comes back', () => using({ hold: { [LIB]: 300000 } }, async s => {
  const c = await b.newContext(), p = await c.newPage(); await p.addInitScript(() => { const n = Date.now; let j = 0; Date.now = () => n() + j; window.__jump = v => j += v }); await p.goto(s.url, { waitUntil: 'commit' });
  await p.waitForFunction(() => parseInt(document.getElementById('bpp')?.textContent) > 55); await p.waitForTimeout(400); await p.evaluate(() => __jump(60000)); await p.waitForFunction(() => !document.getElementById('bpx').hidden, null, { timeout: 2000 });
  assert.match(await p.innerText('#bpm'), /Mabagal/); s.release(); await ready(p);
}));
test('when it leaves, the home screen works', () => using({}, async s => {
  const p = await open(b, s.url); assert.equal(await p.$('#boot'), null); await p.tap('#gear'); assert.ok(await p.isVisible('#set')); assert.deepEqual(p.errors, []);
}));
