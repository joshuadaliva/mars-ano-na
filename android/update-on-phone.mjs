// The live update on a real Android, with the real plugin: a good one, one that breaks on the way, and one that does not open.
// The updates come from this computer (http://localhost:8099). Only for that, the workflow builds a second app that allows it; see android.yml.
import { execSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { createReadStream, readFileSync, statSync, writeFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { unzipSync, zipSync } from 'fflate';
const sleep = ms => new Promise(ok => setTimeout(ok, ms)), adb = c => execSync('adb ' + c, { maxBuffer: 1e8 }).toString(), ID = 'com.marsanona.game.test', START = `shell am start -W -n ${ID}/com.marsanona.game.MainActivity`;
// three updates, made from the game inside the app
const apk = unzipSync(readFileSync('mars-ano-na-virtual.apk'), { filter: f => f.name.startsWith('assets/public/') && !f.name.includes('cordova') && !f.name.includes('ota-builtin') }), game = {}; for (const k in apk) game[k.slice(14)] = apk[k];
const text = s => new TextEncoder().encode(s), now = JSON.parse(new TextDecoder().decode(game['build.json'])), all = Object.keys(game).find(f => /^assets\/all-/.test(f));
const make = (name, n, change) => { const f = { ...game, 'build.json': text(JSON.stringify({ version: now.version + n, id: name })) }; change(f); const z = zipSync(f, { level: 1 }); writeFileSync(`${name}.zip`, z); return { version: now.version + n, id: name, zip: `http://localhost:8099/${name}.zip`, size: z.length, sha256: createHash('sha256').update(z).digest('hex'), needsApp: '1.1' } };
const good = make('good', 10, f => { f['index.html'] = text(new TextDecoder().decode(f['index.html']).replace('<body>', '<body data-new="yes">')) }), cut = { ...make('cut', 20, () => {}), sha256: '0'.repeat(64) }, bad = make('bad', 30, f => { f[all] = text('throw new Error("this version is broken")') });
createServer((q, r) => { const f = '.' + q.url; console.log('asked for', q.url); try { r.writeHead(200, { 'content-length': statSync(f).size, 'content-type': 'application/zip' }); createReadStream(f).pipe(r) } catch (e) { r.writeHead(404); r.end() } }).listen(8099);
adb('reverse tcp:8099 tcp:8099');
// talk to the page; after a switch of the game the page is a new one, so ask through a fresh connection each time
let ws, id = 0; const wait = new Map;
const connect = async () => { for (let i = 0; i < 40; i++, await sleep(1000)) try { const pid = adb(`shell pidof ${ID}`).trim(); execSync(`adb forward tcp:9333 localabstract:webview_devtools_remote_${pid}`); const page = (await (await fetch('http://localhost:9333/json')).json()).find(p => p.type == 'page'); ws?.close(); ws = new WebSocket(page.webSocketDebuggerUrl); await new Promise((ok, no) => { ws.onopen = ok; ws.onerror = no }); ws.onmessage = m => { const d = JSON.parse(m.data); wait.get(d.id)?.(d); wait.delete(d.id) }; return } catch (e) {} throw new Error('cannot reach the page') };
const send = (method, params = {}) => new Promise((ok, no) => { const n = ++id; wait.set(n, ok); ws.send(JSON.stringify({ id: n, method, params })); setTimeout(() => no(new Error('no answer: ' + method)), 15000) });
const ask = async expression => { const r = await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true, userGesture: true }); if (r.result?.exceptionDetails) throw new Error(JSON.stringify(r.result.exceptionDetails).slice(0, 400)); return r.result?.result.value };
const until = async (what, q, s = 90) => { let v, e; for (const t = Date.now(); Date.now() - t < s * 1000; await sleep(700)) try { if (v = await ask(q)) { console.log('ok:', what, v === true ? '' : v); return v } } catch (x) { e = x; await connect() } let see = ''; try { see = await ask("document.body.innerText.slice(0,300)+' | '+localStorage.getItem('nena-update')") } catch (x) {} console.log(adb('logcat -d').split('\n').filter(l => /Capgo|CapacitorUpdater|chromium.*CONSOLE/i.test(l)).slice(-40).join('\n')); throw new Error(`never happened: ${what} | ${see} | ${e || ''}`) };
const picture = n => writeFileSync(`pictures/${n}.png`, execSync('adb exec-out screencap -p', { maxBuffer: 1e8 }));
const VERSION = "fetch('build.json',{cache:'no-store'}).then(r=>r.json()).then(q=>q.id)", SEE = "!document.getElementById('upd').hidden&&document.getElementById('upd').innerText.replace(/\\s+/g,' ')", LOADED = "!!document.querySelector('#boot.tap')";
// the website, as the page sees it: what it answers is ours
const site = async q => { await connect(); await send('Page.enable'); await send('Page.addScriptToEvaluateOnNewDocument', { source: `{const f=window.fetch;window.fetch=(u,o)=>String(u).endsWith('/update/latest.json')?Promise.resolve(new Response(${JSON.stringify(JSON.stringify(q))})):f(u,o)}` }); await send('Page.reload'); await sleep(1500); await until('loaded', LOADED); await ask("document.getElementById('bpg').click()") };

adb('uninstall ' + ID); adb('install mars-ano-na-virtual.apk'); adb('logcat -c'); adb(START); await connect(); await until('the app is open', LOADED, 120); await ask("localStorage.setItem('nena-name','Ana')");
await site(good); await until('it offers the update', `/bagong update/.test(${SEE})&&${SEE}`, 30); picture('u1-offer'); await ask("document.getElementById('upg').click()"); await sleep(300); picture('u2-download');
await until('the new game opened by itself', "document.body.dataset.new=='yes'", 120); await until('and it loads', LOADED); await sleep(3000); if (await ask(VERSION) != 'good') throw new Error('not the new version'); if (await ask("localStorage.getItem('nena-name')") != 'Ana') throw new Error('the name is gone'); console.log('ok: the name is still there');
adb('shell am force-stop ' + ID); await sleep(1000); adb(START); await connect(); await until('after closing the app it is still the new version', `(${LOADED})&&document.body.dataset.new=='yes'`);
await site(cut); await until('it offers the one that breaks', SEE, 30); await ask("document.getElementById('upg').click()"); await until('a damaged download is refused', `/Naputol/.test(${SEE})&&${SEE}`); if (await ask(VERSION) != 'good') throw new Error('the damaged one was used');
await site(bad); await until('it offers the one that does not open', SEE, 30); await ask("document.getElementById('upg').click()"); await until('the broken version is tried', `${VERSION}.then(v=>v=='bad')`, 120); picture('u3-broken');
await until('and it goes back to the one that works', `${VERSION}.then(v=>v=='good'&&${LOADED})`, 150); if (await ask("localStorage.getItem('nena-name')") != 'Ana') throw new Error('the name is gone');
// a new app over the old one brings its own, newer game
adb('install -r mars-ano-na-newer.apk'); adb(START); await connect(); await until('a newer app starts with its own game, not with an old download', `${VERSION}.then(v=>v=='${now.id}'&&${LOADED})`); if (await ask("localStorage.getItem('nena-name')") != 'Ana') throw new Error('the name is gone');
console.log('no errors'); process.exit(0);
