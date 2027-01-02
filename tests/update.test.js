// The live update: what the player sees, with a pretend updater. The real one is checked on a virtual phone, see android/update-on-phone.mjs
const { test, before, after } = require('node:test'), assert = require('node:assert'), fs = require('fs'), os = require('os'), path = require('path'), crypto = require('crypto'), { execFileSync } = require('child_process'), { REPO, ROOT, serve, launch, open } = require('./helper');
let s, b; before(async () => { s = await serve(); b = await launch() }); after(async () => { await b.close(); s.close() });
const mine = JSON.parse(fs.readFileSync(path.join(ROOT, 'build.json'), 'utf8'));
const NEW = { version: mine.version + 100, id: 'new', zip: 'game.zip', size: 7340032, sha256: 'abc', needsApp: '1.1', must: false };
// q.web: what the website says (null: no internet). The pretend updater writes down what it is asked, and downloads when the test says so
const using = async (q, f) => {
  const p = await open(b, s.url, { width: 844, height: 390, tb: 5 }), E = x => p.evaluate(x => __e(x), x), web = { now: q.web };
  await p.route('**/update/latest.json', r => web.now ? r.fulfill({ json: web.now, headers: { 'access-control-allow-origin': '*' } }) : r.abort());
  const begin = (v = '1.1-test') => p.evaluate(v => { window.did = []; window.have = window.have || []; window.fakeP = { addListener: async (n, f) => { window.tell = percent => f({ percent }) }, list: async () => ({ bundles: have }), download: o => { did.push(['download', o]); return new Promise((ok, no) => { window.ok = () => ok({ id: 'b1', version: o.version, status: 'pending' }); window.no = () => no(new Error('cut off')) }) }, set: async o => { did.push(['set', o]) } }; return __e(`made.then(()=>startUpdates(fakeP,'${v}'))`) }, v);
  const see = async () => await p.isVisible('#upd') ? (await p.innerText('#upd')).replace(/\s+/g, ' ').trim() : '', did = () => p.evaluate(() => did);
  try { await f({ p, E, web, begin, see, did }); assert.deepEqual(p.errors, []) } finally { await p.context().close() }
};
test('a new version: it asks, downloads with a bar, and opens the new game', () => using({ web: NEW }, async ({ p, begin, see, did, E }) => {
  await begin(); assert.match(await see(), /May bagong update! Laki: 7\.0 MB.*I-download Mamaya na/); assert.deepEqual(await did(), []);
  await p.click('#upg'); await p.waitForFunction(() => window.ok); assert.deepEqual(await did(), [['download', { url: 'https://mars-ano-na.vercel.app/update/game.zip', version: String(NEW.version), checksum: 'abc' }]]);
  await p.evaluate(() => tell(45.6)); assert.match(await see(), /45% ng 7\.0 MB/); assert.equal(await p.getAttribute('#upb', 'aria-valuenow'), '45');
  await p.evaluate(() => ok()); await p.waitForFunction(() => did.length == 2); assert.deepEqual((await did())[1], ['set', { id: 'b1' }]); assert.equal(await E('goBack()'), true); assert.ok(await see(), 'while it opens, back does nothing');
}));
test('later: gone with the button or with back, and it does not come back by itself', () => using({ web: NEW }, async ({ p, begin, see, did, E }) => {
  await begin(); await p.click('#upl'); assert.equal(await see(), ''); await p.waitForTimeout(700); assert.equal(await see(), ''); await E('updCheck()'); assert.ok(await see()); assert.equal(await E('goBack()'), true); assert.equal(await see(), ''); assert.deepEqual(await did(), []); assert.equal(await E('goBack()'), false);
}));
test('it never shows in a round or over Settings, only on the home screen', () => using({ web: NEW }, async ({ p, begin, see, E }) => {
  await E("$('title').hidden=true;hintOk=true;go();0"); await begin(); await p.waitForTimeout(700); assert.equal(await see(), ''); await E('home();openSet(false);0'); await p.waitForTimeout(700); assert.equal(await see(), ''); await E('shutSet();0'); await p.waitForTimeout(700); assert.ok(await see());
}));
test('play while it downloads: when it is done it waits for the home screen and asks', () => using({ web: NEW }, async ({ p, begin, see, did, E }) => {
  await begin(); await p.click('#upg'); await p.waitForFunction(() => window.ok); await p.click('#upl'); await E("$('title').hidden=true;hintOk=true;go();0"); await p.evaluate(() => { tell(80); ok() }); await p.waitForTimeout(700);
  assert.equal(await see(), ''); assert.equal((await did()).length, 1); await E('home();0'); await p.waitForTimeout(700); assert.match(await see(), /Handa na ang update!.*Buksan/); await p.click('#upg'); await p.waitForFunction(() => did.length == 2);
}));
test('a download that breaks: it says so, and a second try works. What is already on the phone is not downloaded again', () => using({ web: NEW }, async ({ p, begin, see, did }) => {
  await begin(); await p.click('#upg'); await p.waitForFunction(() => window.ok); await p.evaluate(() => no()); await p.waitForTimeout(100); assert.match(await see(), /Naputol.*Subukan ulit Mamaya na/);
  await p.evaluate(v => { have = [{ id: 'b7', version: v, status: 'pending' }] }, String(NEW.version)); await p.click('#upg'); await p.waitForFunction(() => did.length == 2); assert.deepEqual((await did())[1], ['set', { id: 'b7' }]);
}));
test('no internet, the same version, an older one, or only changes you cannot see: nothing happens', async () => {
  for (const web of [null, { ...NEW, version: mine.version }, { ...NEW, version: mine.version - 9 }, { ...NEW, id: mine.id }, { hello: 1 }]) await using({ web }, async ({ p, begin, see }) => { await begin(); await p.waitForTimeout(600); assert.equal(await see(), '', JSON.stringify(web)) });
});
test('a version that did not open twice is not offered again, but the next one is', () => using({ web: NEW }, async ({ p, begin, see, E, web }) => {
  await p.evaluate(() => localStorage.setItem('nena-update', JSON.stringify({ id: 'new', n: 2 }))); await begin(); await p.waitForTimeout(600); assert.equal(await see(), ''); web.now = { ...NEW, id: 'newer', version: NEW.version + 1 }; await E('updCheck()'); assert.match(await see(), /May bagong update/);
}));
test('an update that needs a new app says so, once, and downloads nothing', () => using({ web: { ...NEW, needsApp: '1.10' } }, async ({ p, begin, see, did, E }) => {
  await begin('1.9-test'); assert.match(await see(), /May bagong app!.*Sige/); assert.equal(await p.isVisible('#upg'), false); await p.click('#upl'); await E('updCheck()'); assert.equal(await see(), ''); assert.deepEqual(await did(), []);
}));
test('an update you must take has no "later", and back leaves the app', () => using({ web: { ...NEW, must: true } }, async ({ p, begin, see, E }) => { await begin(); assert.ok(await see()); assert.equal(await p.isVisible('#upl'), false); assert.equal(await E('goBack()'), false); assert.ok(await see()) }));
test('on the website nothing is asked, and Settings and the home screen tell which version this is', () => using({ web: NEW }, async ({ p, see, E }) => { let n = 0; p.on('request', r => n += r.url().includes('update/')); await p.waitForTimeout(500); assert.equal(n, 0); assert.equal(await see(), ''); await E('openSet(false);0'); assert.match(await p.innerText('#ver'), /^Bersyon: \w+ \d+, \d{4}/); await E('shutSet();0'); assert.equal(await p.innerText('#kver'), await p.textContent('#ver')) }));
test('the packed game is complete, its numbers are right, and the app itself does not carry it', () => {
  const d = fs.mkdtempSync(path.join(os.tmpdir(), 'mars-')); fs.cpSync(path.join(REPO, 'dist'), d, { recursive: true, filter: f => !/[\\/]update$/.test(f) }); execFileSync('node', [path.join(REPO, 'tools/make-update.mjs'), d]);
  const q = JSON.parse(fs.readFileSync(path.join(d, 'update/latest.json'))), z = fs.readFileSync(path.join(d, 'update/game.zip')), my = JSON.parse(fs.readFileSync(path.join(d, 'build.json')));
  assert.equal(q.size, z.length); assert.equal(q.sha256, crypto.createHash('sha256').update(z).digest('hex')); assert.deepEqual([q.version, q.id], [my.version, my.id]); for (const f of ['index.html', 'build.json', 'models/aling-maria.bin', 'lib/three.min.js']) assert.ok(z.includes(f), f); assert.ok(!z.includes('update/')); fs.rmSync(d, { recursive: true });
  const app = fs.readFileSync(path.join(REPO, 'android/app/build.gradle'), 'utf8').match(/versionName "([\d.]+)"/)[1], n = v => v.split('.').reduce((a, x) => a * 1000 + +x, 0); assert.ok(n(q.needsApp) <= n(app), `the game needs app ${q.needsApp}, but this app is ${app}`);
  const c = JSON.parse(fs.readFileSync(path.join(REPO, 'capacitor.config.json'))).plugins.CapacitorUpdater; assert.deepEqual([c.autoUpdate, c.updateUrl, c.statsUrl, c.channelUrl, c.httpsOnly ?? true], ['off', '', '', '', true]);
});
