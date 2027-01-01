// Serves the game (built by "npm test" into dist-test) and opens it in Chromium. Only the served copy gets a hook (window.__e) into the game's private code.
const http = require('http'), fs = require('fs'), path = require('path'), { chromium } = require('playwright');
const REPO = path.join(__dirname, '..'), ROOT = process.env.GAME_ROOT || path.join(REPO, 'dist-test');
const TYPE = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.woff2': 'font/woff2', '.webp': 'image/webp', '.mp3': 'audio/mpeg', '.png': 'image/png', '.ico': 'image/x-icon' };
const hook = f => { const s = fs.readFileSync(f, 'utf8'), i = s.lastIndexOf('requestAnimationFrame(frame);'); if (i < 0) throw new Error('hook point not found'); return s.slice(0, i) + 'window.__e=q=>eval(q);' + s.slice(i) };
// the game's own code as text, in the order it runs
const source = () => [...fs.readFileSync(path.join(REPO, 'src/all.js'), 'utf8').matchAll(/from '(.+?)'/g)].map(m => fs.readFileSync(path.join(REPO, 'src', m[1]), 'utf8')).join('\n');

// slow: { '/path': bytes per 50 ms }, broken: function(url, nth request) => true to drop it
// hold: { '/path': bytes } sends that much, then waits for release()
// real: the game as players get it, without the hook
async function serve({ slow = {}, broken = () => false, hold = {}, root: ROOT_ = ROOT, real = false } = {}) {
  const hits = {}, waiting = [];
  const srv = http.createServer((q, r) => {
    const u = q.url.split('?')[0], f = u == '/' ? '/index.html' : u, n = hits[f] = (hits[f] || 0) + 1, file = path.join(ROOT_, f);
    if (broken(f, n)) return r.destroy();
    if (!fs.existsSync(file)) { r.writeHead(404); return r.end() }
    const b = /^\/assets\/all-.*\.js$/.test(f) && !real ? Buffer.from(hook(file)) : fs.readFileSync(file);
    r.writeHead(200, { 'content-type': TYPE[path.extname(f)] || 'text/plain', 'content-length': b.length, 'cache-control': 'no-store' });
    if (hold[f]) { r.write(b.subarray(0, hold[f])); return waiting.push(() => r.end(b.subarray(hold[f]))) }
    if (!slow[f]) return r.end(b);
    let i = 0; const t = setInterval(() => { r.write(b.subarray(i, i += slow[f])); if (i >= b.length) { clearInterval(t); r.end() } }, 50); r.on('close', () => clearInterval(t));
  });
  await new Promise(k => srv.listen(0, k));
  return { url: `http://localhost:${srv.address().port}/`, hits, release: () => waiting.splice(0).forEach(f => f()), close: () => { srv.closeAllConnections(); srv.close() } };
}
const launch = (args = []) => chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', ...args] });
const save = (tb, st = [3, 3, 3, 3, 3]) => ({ v: 4, st: st.slice(0, tb), best: [], lus: [], tb, rk: 1, ms: null, top: [], tot: { r: 0, w: 0, l: 0 } });
async function open(b, url, { width = 360, height = 661, tb = 3, phone = true, wait = true } = {}) {
  const c = await b.newContext({ viewport: { width, height }, ...(phone ? { hasTouch: true, isMobile: true } : {}) }), p = await c.newPage();
  p.errors = []; p.on('pageerror', e => p.errors.push(e.message));
  await p.addInitScript(s => localStorage.setItem('nena-save2', s), JSON.stringify(save(tb)));
  await p.goto(url, { waitUntil: 'commit' });
  if (wait) await ready(p);
  return p;
}
// 'tap': the loading screen has finished and waits for the player's first tap. ready() takes it away without a tap, so there is no sound yet
const loaded = p => p.waitForFunction(() => window.__e && !document.getElementById('start').disabled && (!document.getElementById('boot') || document.querySelector('#boot.tap:not(.out)')), null, { timeout: 45000 });
const ready = async p => { await loaded(p); await p.evaluate(() => document.getElementById('boot')?.remove()) };
module.exports = { REPO, ROOT, source, serve, launch, open, ready, loaded };
