// The recorded voices (snd/boses.bin): right line, right loudness, one at a time, and what happens when the file is late or missing.
const { test, before, after } = require('node:test'), assert = require('node:assert'), fs = require('fs'), path = require('path');
const { serve, launch, open } = require('./helper');
const ROOT = process.env.GAME_ROOT || path.join(__dirname, '..');
const pack = () => { const b = fs.readFileSync(path.join(ROOT, 'snd/boses.bin')), n = b.readUInt32LE(0); return { m: JSON.parse(b.subarray(4, 4 + n)), size: b.length - 4 - n, b, at: 4 + n } };
let s, b; before(async () => { s = await serve(); b = await launch(['--autoplay-policy=no-user-gesture-required']) }); after(async () => { await b.close(); s.close() });
// the phone's own voice is replaced by a list, so a test can see if it was used
const page = async (url = s.url, o = {}) => { const p = await open(b, url, { tb: 5, width: 400, height: 240, ...o }); await p.evaluate(() => { window.said = []; const y = { getVoices: () => [{ lang: 'fil-PH' }], cancel() {}, speak: u => said.push(u.text) }; Object.defineProperty(window, 'speechSynthesis', { value: y, configurable: true }); window.SpeechSynthesisUtterance = function (t) { this.text = t }; __e('findVoice();audio()') }); return p };
const E = (p, q) => p.evaluate(q => __e(q), q), until = (p, q, ms = 8000) => p.waitForFunction(q => __e(q), q, { timeout: ms, polling: 30 });
const ready = p => E(p, 'vLoad()').then(() => until(p, '!!VD'));

test('the pack: every entry is a whole mp3, in order, with a sane length', () => {
  const { m, size, b, at } = pack(); let o = 0;
  for (const k in m) { const [a, l, d] = m[k]; assert.equal(a, o, k); o += l; assert.equal(b[at + a], 0xff, k); assert.ok((b[at + a + 1] & 0xe0) == 0xe0, k); assert.ok(d > .5 && d < 9, k + ' ' + d); assert.ok(l > d * 4000 && l < d * 7500 + 2500, k + ' size') }
  assert.equal(o, size); assert.ok(Object.keys(m).length >= 255);
});

test('the pack: every line in it is still a line of the game, and every person who speaks has one', async () => {
  const p = await page(), src = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8').replace(/\\'/g, "'"), { m } = pack(), names = new Set();
  for (const k in m) { const [w, t] = k.split('|'); names.add(w); if (t != 'MARS!') assert.ok(src.includes(t.replace(/^MARS(?=! YUNG UTANG MO!!!)/, '')), 'not in the game any more: ' + k) }
  const vo = await E(p, 'Object.keys(VO)');
  for (const w of names) assert.ok(w == 'Tagapagsalaysay' || vo.includes(w), w);
  await p.context().close();
});

test('a line plays its own recording, and the phone voice stays silent', async () => {
  const p = await page(); await ready(p);
  await E(p, "go();say('Marites','ALING MARIA! ANDITO SIYA!',2)"); await until(p, '!!VN');
  assert.equal(await E(p, 'VN.k'), 'Marites|ALING MARIA! ANDITO SIYA!');
  const [a, d] = await E(p, '[VN.q.buffer.duration,VN.d]'); assert.ok(Math.abs(a - d) < .25, a + ' vs ' + d);
  assert.deepEqual(await p.evaluate(() => said), []); assert.deepEqual(p.errors, []);
  await p.context().close();
});

test('a new line stops the one before it, so two voices never overlap', async () => {
  const p = await page(); await ready(p); await E(p, 'go()');
  await E(p, "say('Lola Ising','Apo, bakit ka hinihingal? May maitutulong ba ako?')"); await until(p, "VN&&VN.k.startsWith('Lola')");
  await E(p, "window.k0=VN;window.nStop=0;{const o=k0.q.stop.bind(k0.q);k0.q.stop=t=>{nStop++;o(t)}}say('Aling Maria','Ayan ka pala!')"); await until(p, "VN&&VN.k=='Aling Maria|Ayan ka pala!'");
  assert.equal(await E(p, "nStop"), 1);
  // two lines in the same moment: only the last one is heard, even though the first may finish unpacking later
  await E(p, "say('Aling Maria','NASA LISTAHAN KA!');say('Mang Berto','O, Mars! Saan ang takbo mo?')"); await p.waitForTimeout(400);
  assert.ok((await E(p, 'VN.k')).startsWith('Mang Berto'));
  await p.context().close();
});

test('Aling Maria is louder when she is near and soft when she is far', async () => {
  const p = await page(); await ready(p); await E(p, 'go()'); const v = [];
  for (const d of [2, 14, 27]) { await E(p, `P.x=0;P.z=0;A.x=${d};A.z=0;vOff();nena('Ayan ka pala!')`); await until(p, '!!VN'); v.push(await E(p, 'VN.g.gain.value')) }
  assert.ok(v[0] > v[1] * 1.3 && v[1] > v[2] * 1.5 && v[2] > .05, v.join(' '));
  await p.context().close();
});

test('she shouts your full name on screen, and the recording says MARS', async () => {
  const p = await page(); await ready(p); await E(p, 'go()');
  for (const [q, k] of [["say('Aling Maria',FULL()+'! YUNG UTANG MO!!!',5)", 'Aling Maria|MARS! YUNG UTANG MO!!!'], ["nena(FULL()+'!')", 'Aling Maria|MARS!']]) { await E(p, 'vOff();' + q); await until(p, '!!VN'); assert.equal(await E(p, 'VN.k'), k); assert.ok((await E(p, "$('sub').textContent")).includes(await E(p, 'FULL()'))) }
  await p.context().close();
});

test('"where is she?": every answer of every neighbour in every place leads to that neighbour\'s own line', async () => {
  const p = await page(); await ready(p); const { m } = pack();
  const r = await E(p, `(()=>{const o=[],F={'Lola Ising':w=>\`Naku, \${w}. Mag-ingat ka, apo, galit na galit!\`,'Ninong Ed':w=>\`Nakita ko, \${w}. Bilisan mo!\`,Jun:w=>\`Pre, \${w}. Pati ako tinataguan ko 'yan.\`,'Mang Berto':w=>\`Ayun, \${w}. Dahan-dahan ka lang.\`,Marites:w=>\`Ay, \${w}! Teka… ALING MARIA! ANDITO SIYA!\`};for(let k=0;k<5;k++){cr=k;world();reset();const S=new Set();for(let x=-19;x<=19;x+=1)for(let z=-21;z<=21;z+=1){A.x=x;A.z=z;S.add(where())}for(const w of S)for(const n in F){const i=vKey(n,F[n](w));o.push([n,i,i==n+'|'+VALT[n][1]])}}return o})()`);
  assert.ok(r.length > 200); for (const [n, k, ok] of r) assert.ok(ok, n + ': ' + k);
  // the greetings are not mistaken for an answer
  for (const [w, t] of [['Jun', 'Pre! Akala ko si Aling Maria. May utang din ako!'], ['Lola Ising', 'Nagbi-bingo lang ako, apo! Bakit ka hinihingal?']]) assert.equal(await E(p, `vKey(${JSON.stringify(w)},${JSON.stringify(t)})`), w + '|' + t);
  await p.context().close();
});

test('a line without a recording is subtitles only: no phone voice, and the old line stops', async () => {
  const p = await page(); await ready(p); await E(p, 'go()');
  await E(p, "say('Lola Ising','Apo, bakit ka hinihingal? May maitutulong ba ako?')"); await until(p, '!!VN');
  await E(p, "say('Aling Maria','Wala pang boses ito.')");
  assert.equal(await E(p, '!!VN'), false); assert.match(await E(p, "$('sub').textContent"), /Wala pang boses ito/); assert.deepEqual(await p.evaluate(() => said), []);
  // a hint with no speaker does not cut a person off
  await E(p, "say('Aling Maria','Ayan ka pala!')"); await until(p, '!!VN'); await E(p, "say('','Kalembangin ang bell para doon siya pumunta!',3)"); assert.equal(await E(p, '!!VN'), true);
  await p.context().close();
});

test('she prefers lines that have a recording, and borrows everyday lines when a place has few', async () => {
  const p = await page(); await ready(p);
  const r = await E(p, `(()=>{const o=[];for(let c=0;c<5;c++)for(const g of['look','hoy','run']){const a=LN[c][g],h=a.filter(x=>vMay('Aling Maria',x)),s=new Set();for(let i=0;i<300;i++)s.add(bunot(a,g));o.push([c,g,h.length,a.length,[...s].filter(x=>!vMay('Aling Maria',x)).length,s.size])}return o})()`);
  for (const [c, g, h, n, silent, kinds] of r) { assert.ok(silent == 0 || h == 0 && silent == 1, `${c} ${g}: ${silent} silent`); assert.ok(kinds >= 3, `${c} ${g} only ${kinds} lines`) }
  // nothing recorded at all, or the file is not here: any line of the list
  const q = await E(p, `(()=>{const s=new Set(),t=new Set(),k=VD;for(let i=0;i<200;i++)s.add(bunot(['a','b','c']));VD=null;for(let i=0;i<200;i++)t.add(bunot(LN[1].look,'look'));VD=k;return[s.size,t.size]})()`); assert.deepEqual(q, [3, 7]);
  await p.context().close();
});

test('the subtitle stays until she has finished speaking', async () => {
  const p = await page(); await ready(p); await E(p, 'go()');
  await E(p, "say('Aling Maria','Uy, Mars! Hinatid ko rin si Buboy. May pambaon ang anak mo, pero walang pambayad?!',.5)"); await until(p, '!!VN');
  assert.ok(await E(p, 'G.sub>=VN.d')); await p.context().close();
});

test('going home stops the voice at once', async () => {
  const p = await page(); await ready(p); await E(p, 'go()'); await E(p, "say('Lola Ising','Apo, bakit ka hinihingal? May maitutulong ba ako?')"); await until(p, '!!VN'); await E(p, 'home()');
  assert.equal(await E(p, '!!VN'), false); await p.waitForTimeout(300); assert.equal(await E(p, '!!VN'), false); await p.context().close();
});

test('slow connection: the line waits a moment for the file, without the phone voice', async () => {
  const z = await serve({ hold: { '/snd/boses.bin': 5000 } }), p = await page(z.url); await E(p, 'go()'); await p.waitForTimeout(300);
  await E(p, "say('Aling Maria','Ayan ka pala!')"); assert.equal(await E(p, '!!VN'), false); z.release(); await until(p, '!!VN'); assert.equal(await E(p, 'VN.k'), 'Aling Maria|Ayan ka pala!'); assert.deepEqual(await p.evaluate(() => said), []);
  await p.context().close(); z.close();
});

test('the file came too late for that line: it is not said out of place', async () => {
  const z = await serve({ hold: { '/snd/boses.bin': 5000 } }), p = await page(z.url); await E(p, 'vLoad()'); await E(p, "say('Aling Maria','Ayan ka pala!')"); await E(p, 'VQ.at-=5'); z.release(); await until(p, '!!VD'); await p.waitForTimeout(300); assert.equal(await E(p, '!!VN'), false);
  await p.context().close(); z.close();
});

test('the file cannot be downloaded: the phone voice speaks, the game goes on, and it tries again later', async () => {
  let down = true; const z = await serve({ broken: f => down && f == '/snd/boses.bin' }), p = await page(z.url); await E(p, 'vLoad()'); await until(p, 'VS<0');
  await E(p, "go();say('Aling Maria','Ayan ka pala!')"); assert.ok((await p.evaluate(() => said)).includes('ayan ka pala!')); assert.deepEqual(p.errors, []);
  down = false; await E(p, 'VS=-.001;vLoad()'); await until(p, 'VS==2'); await E(p, "vOff();said.length=0;say('Aling Maria','Ayan ka pala!')"); await until(p, '!!VN'); assert.deepEqual(await p.evaluate(() => said), []);
  await p.context().close(); z.close();
});

test('the music dips while someone speaks and comes back', async () => {
  const p = await page(); await ready(p); await E(p, 'go()'); await until(p, '!!trBus', 15000); await E(p, "say('Lola Ising','Apo, bakit ka hinihingal? May maitutulong ba ako?')"); await until(p, 'VN&&trBus.gain.value<.75'); await E(p, 'vOff()'); await until(p, 'trBus.gain.value>.9||!!VN&&(vOff(),false)');
  await p.context().close();
});

test('endings: a line waits for the one before it to finish, but never for long', async () => {
  const p = await page(); await ready(p);
  await E(p, "cr=1;setLv(1);world();reset();$('title').hidden=true;$('hud').hidden=false;mode='play';G.intro=false;wakas();window.requestAnimationFrame=()=>0"); await p.waitForTimeout(80);
  await E(p, "vOff();G.ct=1;WK={};say('Aling Maria','Hala, magsasara na ang palengke!')"); await until(p, '!!VN');
  assert.equal(await E(p, "G.ct=5;wSay(4.4,'Aling Maria','NASA LISTAHAN KA!');!!WK['s4.4']"), false);       // still speaking: wait
  assert.equal(await E(p, "G.ct=5.7;wSay(4.4,'Aling Maria','NASA LISTAHAN KA!');!!WK['s4.4']"), true);      // at most 1.2 seconds
  await E(p, "vOff();G.ct=8;wSay(7.9,'Mang Berto','O, Mars! Saan ang takbo mo?')"); assert.equal(await E(p, "!!WK['s7.9']"), true);   // nobody speaks: at once
  await p.context().close();
});

test('endings: no recorded line is longer than the time it gets', async () => {
  const src = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8'), { m } = pack(); let q = null, n = 0;
  for (const x of src.matchAll(/wSay\(([\d.]+),'([^']*)','((?:[^'\\]|\\.)*)'/g)) { const t = +x[1], k = x[2] + '|' + x[3].replace(/\\'/g, "'"); if (q && t > q.t && k != q.k && m[q.k]) { n++; assert.ok(m[q.k][2] < t - q.t + 1.2, q.k + ' ' + m[q.k][2] + ' s in ' + (t - q.t).toFixed(1)) } q = { t, k } }
  assert.ok(n >= 6);
});

test('story pictures stay until the line has been spoken', async () => {
  const p = await page(); await ready(p); await E(p, 'cr=2;world();reset();G.si=1;shotText(1)');
  const [cl, l] = await E(p, "[G.cl,vLen(...N.story[1])]"); assert.ok(l > 4 && cl >= l + .39, cl + ' ' + l); await p.context().close();
});

test('the sigh of relief that closes the endings has its voice, in both spellings', async () => {
  const p = await page(); await ready(p); await E(p, 'go()');
  for (const t of ['Hay, salamat! Hindi ako nakita ni Aling Maria!', 'Hay, salamat… hindi ako nakita ni Aling Maria!']) { await E(p, `vOff();say('Ikaw',${JSON.stringify(t)})`); await until(p, '!!VN'); assert.equal(await E(p, 'VN.k'), 'Ikaw|Hay, salamat… hindi ako nakita ni Aling Maria!') }
  assert.equal(await E(p, "vMay('Ikaw',TAPOS)"), true); await p.context().close();
});

test('nothing is left without a voice: her lines in every place, the greetings and the story', async () => {
  const p = await page(); await ready(p);
  const r = await E(p, `(()=>{const no=[];let n=0;const c=(w,t)=>{n++;if(!vMay(w,t))no.push(w+'|'+t)};
    for(const k in LN)for(const g in LN[k]){const v=LN[k][g];if(Array.isArray(v))for(const t of v)c(g=='ex'?'Ikaw':'Aling Maria',t);else for(const h in v)for(const t of [].concat(v[h]))c(h=='ex'?'Ikaw':'Aling Maria',t)}
    const W={lola:'Lola Ising',ninong:'Ninong Ed',jun:'Jun',berto:'Mang Berto',marites:'Marites'};for(const k in KUM)for(const w in KUM[k])if(W[w])for(const t of [].concat(KUM[k][w]))c(W[w],t);
    for(let k=0;k<5;k++){cr=k;world();reset();for(const [w,t] of N.story)c(w,t)}return{no,n}})()`);
  assert.deepEqual(r.no, []); assert.ok(r.n > 90, 'looked at ' + r.n);
  // so every place keeps to its own lines: nothing borrowed
  assert.ok(await E(p, `[0,1,2,3,4].every(c=>['look','hoy','run'].every(g=>{for(let i=0;i<150;i++)if(!LN[c][g].includes(bunot(LN[c][g],g)))return false;return true}))`));
  await p.context().close();
});

// ---- the voice of the story: there from the first word
const start = (p, cr = 0) => p.evaluate(cr => { const E = q => __e(q); window.LOGV = []; E(`cr=${cr};world();0`); const t0 = performance.now(); let k = null, s = -1, v = null; const f = () => { const [m, i, n, sv] = E(`[mode,G.si,VN&&VN.k,!$('sv').hidden]`); if ((m == 'story' || m == 'cut') && i != s) { s = i; LOGV.push(['pic', i, (performance.now() - t0) / 1000]) } if (n && n != k) { k = n; LOGV.push(['say', i, (performance.now() - t0) / 1000, n]) } if (sv && !v) { v = 1; LOGV.push(['wait', i]) } setTimeout(f, 15) }; E('story();0'); f() }, cr);
test('the pack: the story comes first, place by place, so it arrives first', () => {
  const { m } = pack(), src = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8').replace(/\\'/g, "'"), end = k => m[k][0] + m[k][1], K = Object.keys(m);
  const f = K.findIndex(k => k.startsWith('Tagapagsalaysay|Disyembre 31')); assert.equal(f, 0); const last = K.filter(k => /^Tagapagsalaysay\|/.test(k)).pop(); assert.ok(end(last) < 450e3, 'story ends at ' + end(last)); assert.ok(end(K[2]) < 130e3, 'first place ' + end(K[2]));
});
test('voices start to download on the title screen, before any tap; not when the phone saves data', async () => {
  const q = await serve(), p = await open(b, q.url, { tb: 1 }); await p.waitForFunction(() => __e('VS==2'), null, { timeout: 9000 }); assert.equal(await E(p, 'AC===undefined||AC===null'), true); assert.equal(q.hits['/snd/tunog.mp3'], undefined); await p.context().close();
  const c = await b.newContext(), o = await c.newPage(); await o.addInitScript(() => Object.defineProperty(navigator, 'connection', { value: { saveData: true } })); await o.goto(q.url); await require('./helper').ready(o); await o.waitForTimeout(900); assert.equal(await o.evaluate(() => __e('VS')), 0); await c.close(); q.close();
});
test('all five places: every line of the story is heard, together with its picture', async () => {
  for (const cr of [0, 1, 2, 3, 4]) { const p = await page(); await until(p, 'VS==2'); await start(p, cr); const n = await E(p, 'N.story.length'); let L = [];
    for (let i = 0; i < n; i++) { await p.waitForFunction(i => LOGV.some(q => q[0] == 'say' && q[1] == i), i, { timeout: 6000 }); L = await p.evaluate(() => LOGV); const a = L.find(q => q[0] == 'pic' && q[1] == i)[2], v = L.find(q => q[0] == 'say' && q[1] == i); assert.ok(v[2] - a < (i ? .6 : 1.5), `place ${cr} line ${i}: ${(v[2] - a).toFixed(2)} s late`); const w = await E(p, `vKey(...N.story[${i}])`); assert.equal(v[3], w); await E(p, 'G.ct=99;0') }
    assert.deepEqual(p.errors, []); await p.context().close() }
});
test('slow internet, tap at once: the story waits a moment, says so, and every line is still heard', async () => {
  const z = await serve({ slow: { '/snd/boses.bin': 1500 } }), p = await page(z.url); await start(p, 0); await p.waitForFunction(() => LOGV.some(q => q[0] == 'say' && q[1] == 0), null, { timeout: 7000 });
  const L = await p.evaluate(() => LOGV); assert.ok(L.some(q => q[0] == 'wait'), 'it says that it is loading'); assert.ok(await E(p, "$('sv').hidden"), 'and stops saying it'); assert.ok(await E(p, 'G.ct<1.2&&G.cl>=G.ct+VN.d-.6'), 'the picture waited and stays until the end of the line'); await p.waitForFunction(() => LOGV.some(q => q[0] == 'say' && q[1] == 1), null, { timeout: 14000 }); assert.deepEqual(await p.evaluate(() => said), []); await p.context().close(); z.close();
});
test('the voice never comes: the story goes on by itself after five seconds in all, with its words, and can be tapped away', async () => {
  const z = await serve({ hold: { '/snd/boses.bin': 9000 } }), p = await page(z.url); await p.evaluate(() => { window.requestAnimationFrame = () => 0 }); await p.waitForTimeout(80); await E(p, 'cr=0;world();story();0');
  const o = await E(p, `(()=>{const t=[];let n=0,s=G.si;while(mode=='story'&&n<2000){tick(1/30);n++;if(G.si!=s||mode!='story'){t.push(n/30);n=0;s=G.si}}return[t,mode,readT(N.story[0][1]),readT(N.story[1][1])]})()`); assert.equal(o[1], 'cut'); assert.ok(Math.abs(o[0][0] - o[2] - 5) < .3, 'first ' + o[0]); assert.ok(Math.abs(o[0][1] - o[3]) < .3, 'the second does not wait again');
  await E(p, 'story();for(let i=0;i<15;i++)tick(1/30);0'); await E(p, "$('story').onclick()"); assert.equal(await E(p, 'G.si'), 1); await E(p, "$('skip').onclick({stopPropagation(){}})"); assert.ok(['play', 'talk'].includes(await E(p, 'mode'))); assert.deepEqual(p.errors, []); await p.context().close(); z.close();
});
test('the download breaks halfway: what arrived is used, the rest comes with the next try', async () => {
  let n = 0; const srv = require('http').createServer((q, r) => { const f = path.join(ROOT, 'snd/boses.bin'), d = fs.readFileSync(f); r.writeHead(200, { 'access-control-allow-origin': '*', 'content-length': d.length }); if (!n++) { r.write(d.subarray(0, 500000)); setTimeout(() => r.destroy(), 300) } else r.end(d) }); await new Promise(k => srv.listen(0, k)); const u = `http://localhost:${srv.address().port}/`;
  const z = await serve(), p = await open(b, z.url, { tb: 5, wait: false }); await p.addInitScript(() => 0); await p.route('**/snd/boses.bin', r => r.continue()); await require('./helper').ready(p); await until(p, 'VS!=1&&VS!=0'); await p.evaluate(u => { const o = fetch; window.fetch = (x, y) => o(/boses/.test(x) ? u : x, y); __e('audio();VD=null;VS=0;vLoad();0') }, u);
  await until(p, 'VS<0'); assert.ok(await E(p, 'VD.got>400000&&VD.got<VD.b.length')); await E(p, `go();say(...['Ikaw',N.story[0][1]]);bigkas('',N.story[0][1]);0`); await until(p, '!!VN'); await E(p, 'vOff();VS=-.001;vLoad();0'); await until(p, 'VS==2'); assert.ok(await E(p, 'VD.got==VD.b.length&&Object.keys(VD.m).every(vHere)')); assert.deepEqual(p.errors, []); await p.context().close(); z.close(); srv.closeAllConnections(); srv.close();
});
test('the phone put the sound to sleep: the story waits, and a tap wakes it', async () => {
  const p = await page(); await until(p, 'VS==2'); await E(p, 'AC.suspend()'); await until(p, "AC.state=='suspended'"); await E(p, 'cr=0;world();story();0'); await p.waitForTimeout(700); assert.ok(await E(p, 'G.ct<.3&&vHuli()'), 'waits'); await p.evaluate(() => dispatchEvent(new Event('touchend'))); await until(p, "AC.state=='running'&&G.ct>.3"); assert.equal(await E(p, 'vHuli()'), false); await p.context().close();
});
