const { test, before, after } = require('node:test'), assert = require('node:assert'), fs = require('fs'), path = require('path'), { serve, launch, open, ready, loaded } = require('./helper');
let b; before(async () => { b = await launch() }); after(() => b.close());
const LIB = '/lib/three.min.js', MODEL = '/models/aling-maria.bin', pct = p => p.evaluate(() => parseInt(document.getElementById('bpp')?.textContent ?? '100'));
const using = async (o, f) => { const s = await serve(o); try { await f(s) } finally { for (const c of b.contexts()) await c.close(); s.close() } };
const bad = p => p.waitForFunction(() => document.getElementById('bpx') && !document.getElementById('bpx').hidden, null, { timeout: 15000 });

test('slow internet: the logo shows at once and the bar only moves forward', () => using({ slow: { [MODEL]: 12000, [LIB]: 26000 } }, async s => {
  const p = await open(b, s.url, { wait: false }); await p.waitForSelector('#boot h1', { timeout: 3000 });
  assert.match(await p.innerText('#boot h1'), /Mars,\s*Ano Na\?/); await p.waitForFunction(() => document.querySelector('#blg img').naturalWidth > 0);
  const seen = []; for (let i = 0; i < 200 && await p.$('#boot:not(.tap)'); i++) { seen.push(await pct(p)); await p.waitForTimeout(60) }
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
test('no internet for her 3D model: says so, and "Subukan ulit" recovers', async () => {
  let down = true; await using({ broken: f => f == MODEL && down }, async s => {
    const p = await open(b, s.url, { wait: false }); await bad(p); assert.match(await p.innerText('#bpm'), /internet/);
    down = false; await p.click('#bpx'); await ready(p); assert.equal(await p.innerText('#start'), 'Simulan');
  });
});
test('the code of the game does not arrive: says so, and "Subukan ulit" recovers', async () => {
  let down = true; await using({ broken: f => /^\/assets\/all-/.test(f) && down }, async s => {
    const p = await open(b, s.url, { wait: false }); await bad(p); assert.match(await p.innerText('#bpm'), /Naputol/);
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

// ---- the last step of the loading screen: one tap, which lets the browser play sound
const E = (p, q) => p.evaluate(q => __e(q), q), soon = async (p, q, ms = 15000) => { for (const t = Date.now(); Date.now() - t < ms;) { if (await E(p, q)) return true; await p.waitForTimeout(60) } return false };
const MUS = '!!AC&&AC.state=="running"&&!!TRK.tago&&TRK.tago.g.gain.value>.2';
test('first tap: the button is there at every shape, no sound before it, and the music starts with the home screen', () => using({}, async s => {
  await Promise.all([[320, 568], [661, 360], [1280, 720]].map(async ([width, height]) => {
    const phone = width < 1000, p = await open(b, s.url, { width, height, phone, wait: false }); await loaded(p); assert.equal(await p.innerText('#bpg'), 'Pindutin para pumasok');
    const o = await p.evaluate(() => ['#blg h1', '#bpg', '#bpn'].filter(k => { const q = document.querySelector(k).getBoundingClientRect(); return !q.width || q.left < 0 || q.top < 0 || q.right > innerWidth || q.bottom > innerHeight })); assert.deepEqual(o, [], width + 'x' + height);
    assert.equal(await p.isVisible('#bpb'), false); assert.equal(await E(p, '!!AC'), false); phone ? await p.tap('#bpg', { force: true }) : await p.click('#bpg', { force: true }); assert.ok(await soon(p, MUS), 'music'); assert.equal(await E(p, 'mode'), 'title'); assert.equal(await p.$('#boot'), null); assert.deepEqual(p.errors, []);
  }));
}));
test('first tap: anywhere on the screen, or any key, but not Tab or a shortcut; it never presses Simulan as well', () => using({}, async s => {
  const p = await open(b, s.url, { wait: false }); await loaded(p); await p.touchscreen.tap(30, 30); assert.ok(await soon(p, MUS)); assert.equal(await E(p, 'mode'), 'title');
  const q = await open(b, s.url, { phone: false, width: 800, height: 500, wait: false }); await loaded(q); await q.keyboard.press('Tab'); await q.keyboard.press('Shift'); await q.waitForTimeout(500); assert.ok(await q.$('#boot.tap:not(.out)'), 'still waiting');
  await q.keyboard.press('Enter'); assert.ok(await soon(q, MUS)); await q.waitForTimeout(500); assert.equal(await E(q, 'mode'), 'title'); assert.equal(await q.$('#boot'), null);
}));
test('first tap: tapping twice quickly opens the home screen once', () => using({}, async s => {
  const p = await open(b, s.url, { wait: false }); await loaded(p); await p.evaluate(() => { const n = window.gameSound; window.N = 0; window.gameSound = () => { N++; n() }; const q = document.getElementById('bpg'); q.click(); q.click() }); await p.waitForTimeout(600); assert.equal(await p.evaluate(() => N), 1); assert.equal(await E(p, 'mode'), 'title'); assert.deepEqual(p.errors, []);
}));
test('first tap while the sounds cannot be downloaded: the game still opens, and the music comes when the internet is back', async () => {
  let down = true; await using({ broken: f => /snd/.test(f) && down }, async s => { const p = await open(b, s.url, { wait: false }); await loaded(p); await p.tap('#bpg', { force: true }); await p.waitForTimeout(900); assert.equal(await p.$('#boot'), null); down = false; await E(p, 'for(const k in BUF)if(BUF[k]>0)BUF[k]=.001;0'); assert.ok(await soon(p, MUS)); assert.deepEqual(p.errors, []) });
});
test('a browser without sound: the button still opens the game', () => using({}, async s => {
  const c = await b.newContext(), p = await c.newPage(), e = []; p.on('pageerror', x => e.push(x.message)); await p.addInitScript(() => { delete window.AudioContext; delete window.webkitAudioContext }); await p.goto(s.url); await loaded(p); await p.click('#bpg', { force: true }); await p.waitForTimeout(600); assert.equal(await p.$('#boot'), null); await p.click('#gear'); assert.ok(await p.isVisible('#set')); assert.deepEqual(e, []);
}));
test('slow internet: the story voices still come before the music', () => using({ slow: { '/snd/boses.bin': 15000 } }, async s => {
  const p = await open(b, s.url, { wait: false }); await loaded(p); await p.waitForTimeout(700); assert.equal(s.hits['/snd/tago.mp3'] || 0, 0, 'voices first'); assert.ok(await soon(p, '!!RAW.tago')); assert.ok(await E(p, 'VD.got>4e5')); assert.equal(await E(p, '!!AC'), false);
}));

// ---- the picture on the browser tab
test('tab icon: named by the page, all sizes are there and really load, a face on a full tile', () => using({}, async s => {
  const p = await open(b, s.url), l = await p.$$eval('link[rel~="icon"],link[rel="apple-touch-icon"]', q => q.map(e => [e.rel, e.getAttribute('href')]));
  assert.deepEqual(l, [['icon', './favicon.ico'], ['icon', './img/icon-192.png'], ['apple-touch-icon', './img/icon-180.png']]);
  const o = await p.evaluate(async l => { const out = []; for (const [, h] of l) { const m = new Image(); m.src = h; await m.decode(); const c = document.createElement('canvas'); c.width = c.height = 32; const x = c.getContext('2d'); x.drawImage(m, 0, 0, 32, 32); const d = x.getImageData(0, 0, 32, 32).data, set = new Set(); let full = 0; for (let i = 0; i < d.length; i += 4) { if (d[i + 3] > 200) full++; set.add((d[i] >> 5) + '-' + (d[i + 1] >> 5) + '-' + (d[i + 2] >> 5)) } out.push([m.naturalWidth, full > 900, set.size > 20]) } return out }, l);
  assert.deepEqual(o.map(q => q.slice(1)), [[true, true], [true, true], [true, true]]); assert.equal(o[1][0], 192); assert.equal(o[2][0], 180);
  const f = fs.readFileSync(path.join(require('./helper').ROOT, 'favicon.ico')); assert.deepEqual(Array.from({ length: f.readUInt16LE(4) }, (_, i) => f[6 + i * 16]).sort((a, b) => a - b), [16, 32, 48]);
}));
