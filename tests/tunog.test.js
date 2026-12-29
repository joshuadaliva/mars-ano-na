// The recorded sounds: music that follows the hunt, the sung videoke, Mars's breathing, steps, knocks, falls, throwing and placing.
const { test, before, after } = require('node:test'), assert = require('node:assert'), fs = require('fs'), path = require('path');
const { serve, launch, open } = require('./helper');
let s, b;
before(async () => { s = await serve(); b = await launch(['--autoplay-policy=no-user-gesture-required']) });
after(async () => { await b.close(); s.close() });

// The page's own clock is stopped: the tests move the game themselves. LOG lists every short sound ('!' = not there yet, the built-in one plays).
async function game(cr, { url = s.url, sounds = true } = {}) {
  const p = await open(b, url, { width: 400, height: 220, tb: 5 }); p.E = q => p.evaluate(q => __e(q), q);
  await p.evaluate(() => { window.requestAnimationFrame = () => 0 }); await p.waitForTimeout(80);
  await p.E(`window.LOG=[];{const o=clip;clip=(...a)=>{const r=o(...a);LOG.push(a[0]+(r?'':'!'));return r}}
    window.tStart=()=>{cr=${cr};setLv(1);world();reset();for(const i of['title','hint','story','talk','end','sing'])$(i).hidden=true;$('hud').hidden=false;mode='play';G.intro=false;A.first=false;G.pl=[];G.sn=G.fire=G.amp=1e9;for(const i of items)sc.remove(i.m);items=[];for(const q of npcs)q.off=true;BO.g.visible=false;BO.x=BO.z=99;BO.off=1e9;tFar()};
    window.tFar=()=>{A.st='look';A.wait=1e9;A.path=[];A.see=0;A.stun=0;A.x=BX-2;A.z=BZ-2;hidden=null;P.x=0;P.z=6;P.yaw=0;P.sta=1;P.wind=0;P.boost=0;inp.mx=inp.mz=0;inp.run=false;inp.breath=false};
    window.tRun=(sec,f)=>{LOG.length=0;for(let i=0;i<sec*30;i++){f&&f(i);tick(1/30)}return LOG.join(' ')};
    window.tVol=n=>TRK[n]?+TRK[n].g.gain.value.toFixed(3):null;
    audio();tStart();0`);
  if (sounds) { const w = await p.E(`['tunog','kaba','habol','tago',cr<4?'hangin'+cr:'kaba'].concat(SNG[cr]?[SNG[cr]]:cr==4?['sayaw']:[])`); await p.E('tick(1/30);0');
    for (let i = 0; i < 100 && !await p.E(`${JSON.stringify(w)}.every(n=>BUF[n]&&BUF[n].duration)`); i++) await p.waitForTimeout(100);
    assert.ok(await p.E(`${JSON.stringify(w)}.every(n=>BUF[n]&&BUF[n].duration)`), 'every sound arrived') }
  // lets real time pass while the game holds one situation
  p.hold = (ms, code = '') => p.evaluate(([ms, code]) => new Promise(ok => { const t0 = performance.now(), f = () => { __e(code + ';music();0'); performance.now() - t0 < ms ? setTimeout(f, 30) : ok() }; f() }), [ms, code]);
  return p;
}
const count = (l, re) => l.split(' ').filter(x => re.test(x)).length;

test('files: all there, small, and before the first tap only the voices, the home music and the short sounds are fetched', async () => {
  const d = path.join(process.env.GAME_ROOT || path.join(__dirname, '..'), 'snd'), f = fs.readdirSync(d);
  for (const n of ['tunog', 'kaba', 'habol', 'tago', 'budots', 'sayaw', 'videoke', 'hangin0', 'hangin1', 'hangin2', 'hangin3']) { assert.ok(f.includes(n + '.mp3'), n); assert.ok(fs.statSync(path.join(d, n + '.mp3')).size < 600e3, n + ' is small') }
  const q = await serve(), p = await open(b, q.url, { tb: 5 }); await p.waitForTimeout(3000);
  assert.deepEqual(Object.keys(q.hits).filter(x => /snd/.test(x)).sort(), ['/snd/boses.bin', '/snd/tago.mp3', '/snd/tunog.mp3']); assert.deepEqual(p.errors, []); await p.close(); q.close();
});
test('short sounds: every one can be heard, starts at once and does not distort', async () => {
  const p = await game(2), r = await p.E(`Object.entries(CLP).map(([k,[o,d]])=>{const b=BUF.tunog,x=b.getChannelData(0),a=Math.round((.2+clp0+o)*b.sampleRate),n=Math.round(d*b.sampleRate);let m=0,first=-1;for(let i=0;i<n;i++)m=Math.max(m,Math.abs(x[a+i]));for(let i=0;i<n;i++)if(Math.abs(x[a+i])>m*.06){first=i/b.sampleRate;break}return[k,m,first,d,o+d+.2+clp0<=b.duration]})`);
  assert.ok(r.length >= 36);
  for (const [k, m, first, d, inside] of r) { assert.ok(m > .08 && m <= 1.02, `${k} loudness ${m}`); assert.ok(first < Math.max(.09, d * .35), `${k} starts at ${first}`); assert.ok(inside, k) }
  await p.close();
});
test('sounds that never arrive: the simple ones play and nothing breaks; tried again later', async () => {
  const q = await serve({ broken: u => /snd/.test(u) }), p = await game(0, { url: q.url, sounds: false });
  const l = await p.E(`tRun(3,()=>{inp.mz=-1;inp.run=true})`); assert.ok(count(l, /^st\d!$/) > 3, l);
  await p.E(`tFar();S.knock();S.slip();S.lay('tama');S.pinto();G.fireOn=7;G.fn=0;N.cover='videoke';coverFx();G.fireOn=0;0`);
  await p.waitForTimeout(500); assert.equal(await p.E('Object.keys(TRK).length'), 0);
  const n = q.hits['/snd/tunog.mp3']; await p.E('for(let i=0;i<60;i++)tick(1/30);0'); await p.waitForTimeout(400); assert.equal(q.hits['/snd/tunog.mp3'], n, 'not asked again and again');
  await p.E(`BUF.tunog=now()-.001;tick(1/30);0`); await p.waitForTimeout(400); assert.ok(q.hits['/snd/tunog.mp3'] > n, 'tried again after a while');
  assert.deepEqual(p.errors, []); await p.close(); q.close();
});
test('only the music of the place you are in is kept', async () => {
  const p = await game(1); assert.deepEqual(await p.E(`Object.keys(BUF).sort()`), ['habol', 'hangin1', 'kaba', 'tago', 'tunog', 'videoke']);
  await p.E('cr=3;world();reset();mode="play";G.intro=false;tick(1/30);0'); await p.waitForTimeout(1500); await p.E('music();0');
  assert.deepEqual(await p.E(`Object.keys(BUF).sort()`), ['habol', 'hangin3', 'kaba', 'tago', 'tunog', 'videoke']); assert.equal(await p.E('TRK.hangin1'), undefined); assert.deepEqual(p.errors, []); await p.close();
});
test('music: calm when far, "kaba" rises when she is near, chase music in a chase, and back again', async () => {
  const p = await game(0); await p.E('P.x=8;P.z=12;A.x=-8;A.z=-20;0'); await p.hold(1800); const far = await p.E('[tVol("tago"),tVol("kaba"),tVol("habol")]');
  await p.E('A.x=P.x+3;A.z=P.z;0'); await p.hold(1500); const near = await p.E('[tVol("tago"),tVol("kaba"),tVol("habol")]');
  await p.E('A.st="chase";chaseMix=1;0'); await p.hold(700); const run = await p.E('[tVol("tago"),tVol("kaba"),tVol("habol")]');
  await p.E('A.st="look";chaseMix=0;A.x=-8;A.z=-20;0'); await p.hold(1800); const back = await p.E('[tVol("tago"),tVol("kaba"),tVol("habol")]');
  const say = JSON.stringify({ far, near, run, back });
  assert.ok(far[0] > .2 && far[1] < .1 && !far[2], say); assert.ok(near[1] > far[1] * 4, say); assert.ok(run[2] > .4 && run[0] < .03 && run[1] < .03, say); assert.ok(back[0] > .2 && back[2] < .02, say);
  await p.close();
});
test('the last minute: the chase music runs faster', async () => {
  const p = await game(2); await p.E('A.st="chase";chaseMix=1;0'); await p.hold(200); assert.equal(await p.E('TRK.habol.q.playbackRate.value'), 1);
  await p.E('G.sagad=true;0'); await p.hold(200); assert.ok(await p.E('TRK.habol.q.playbackRate.value') > 1.05); await p.close();
});
test('hiding: the music sounds muffled, and clear again outside', async () => {
  const p = await game(2); await p.hold(400); await p.E('hidden={t:"cab",ox:0,oz:0,x:0,z:0};0'); await p.hold(900); assert.ok(await p.E('trF.frequency.value') < 2200);
  await p.E('hidden=null;0'); await p.hold(900); assert.ok(await p.E('trF.frequency.value') > 14000); await p.close();
});
test('the air of each place: real sound under the music, softer in a chase, none when caught, clean loop', async () => {
  for (const cr of [0, 1, 2, 3]) { const p = await game(cr); await p.hold(1500); const calm = await p.E(`tVol('hangin${cr}')`); await p.E('A.st="chase";chaseMix=1;0'); await p.hold(1400); const run = await p.E(`tVol('hangin${cr}')`); await p.E('mode="caught";0'); await p.hold(1800);
    assert.ok(calm > .4 && run < .32 && run > .1, calm + ' ' + run); assert.ok(await p.E(`tVol('hangin${cr}')`) < .03); assert.ok(await p.E(`Math.abs(BUF.hangin${cr}.duration-24.5)`) < .1); assert.deepEqual(p.errors, []); await p.close() }
});
test('music slider at zero: no music; the hiding signal of the videoke can still be heard', async () => {
  const p = await game(1); await p.E('mus=0;0'); await p.hold(1800); assert.ok(await p.E('tVol("tago")') < .01); await p.E('G.fireOn=7.5;coverFx();0'); await p.hold(500); assert.ok(await p.E('tVol("videoke")') > .2); await p.close();
});
for (const cr of [1, 3]) test(`videoke in round ${cr + 1}: the real song, another part each time, with its words, and it stops`, async () => {
  const p = await game(cr), seen = [];
  assert.equal(await p.E('N.cover'), 'videoke');
  for (let i = 0; i < 5; i++) { await p.E(`$('sub').textContent='';G.fire=-1;G.fireOn=0;tick(1/30);tick(1/30);0`); seen.push(await p.E(`$('sub').textContent`)); assert.ok(await p.E(`!!TRK.videoke`)) }
  assert.equal(new Set(seen.slice(0, 4)).size, 4, 'four different parts ' + seen); assert.equal(seen[4], seen[0]); assert.ok(seen.every(t => /^♪ /.test(t)), seen[0]);
  await p.hold(900, 'G.fireOn=5'); const loud = await p.E(`[tVol("videoke"),tVol("tago")]`); assert.ok(loud[0] > .6 && loud[1] < .2, 'song in front of the music ' + loud);
  await p.hold(1800, 'G.fireOn=0'); assert.ok(await p.E(`tVol("videoke")`) < .02, 'quiet again'); assert.deepEqual(p.errors, []); await p.close();
});
test('videoke: the words change with the singing, and every part ends before the song does', async () => {
  const p = await game(1); assert.ok(await p.E(`AWS.every(o=>o+7.5<BUF.videoke.duration)&&AWIT.every((q,i)=>!i||q[0]>AWIT[i-1][0])`));
  await p.E(`vkn=0;$('sub').textContent='';G.fireOn=7.5;coverFx();0`); assert.match(await p.E(`$('sub').textContent`), /Isang kanta pa/);
  await p.E(`TRK.videoke.at-=5;musika();0`); assert.match(await p.E(`$('sub').textContent`), /Kapitbahay/);
  await p.E(`$('sub').textContent='Aling Maria: MARS!';TRK.videoke.at-=6;musika();0`); assert.equal(await p.E(`$('sub').textContent`), 'Aling Maria: MARS!'); await p.close();
});
test('videoke never covers a line someone is saying', async () => { const p = await game(1); await p.E(`$('sub').textContent='HOY!';G.fireOn=7.5;coverFx();0`); assert.equal(await p.E(`$('sub').textContent`), 'HOY!'); await p.close() });
test('Barangay: the neighbour sings at the videoke machine, louder the nearer you are', async () => {
  const p = await game(0); await p.E('P.x=-3;P.z=-9.5;0'); await p.hold(1500); const near = await p.E('tVol("videoke")'); await p.E('P.x=8;P.z=16;0'); await p.hold(1700); const far = await p.E('tVol("videoke")');
  assert.ok(near > .3 && far < .02, near + ' ' + far); await p.close();
});
test('school and dance: no videoke; the DJ is never mixed with the other music', async () => {
  const p = await game(2); await p.hold(300); assert.ok(!await p.E('Object.keys(TRK).some(n=>/videoke/.test(n))')); await p.close();
  const q = await game(4); await q.E('CC.loud=true;A.st="chase";chaseMix=1;0'); await q.hold(900, 'CC.loud=true'); const on = await q.E('[tVol("kaba"),tVol("habol")]'); await q.hold(900, 'CC.loud=false'); const off = await q.E('tVol("habol")');
  assert.ok(on[0] < .03 && on[1] < .03, 'DJ alone ' + on); assert.ok(off > .4, 'chase music when the DJ stops ' + off); assert.deepEqual(q.errors, []); await q.close();
});
test('breathing: silent when walking, breathes when running, faster and louder when tired, calms down after', async () => {
  const p = await game(0), R = `{const o=clip;window.VOL=[];clip=(...a)=>{if(/^(in|ou)/.test(a[0]))VOL.push(a[1]);return o(...a)}}`; await p.E(R + '0');
  assert.equal(count(await p.E(`tFar();tRun(3,()=>{inp.mz=-.6})`), /^(in|ou|hi|ho)\d$/), 0, 'walking');
  const loop = 'P.x=0;P.z=6;inp.mz=-1;inp.run=true;P.wind=0;', fresh = await p.E(`tFar();VOL.length=0;[count_=tRun(3,()=>{${loop}P.sta=.95}),VOL.reduce((a,v)=>a+v,0)/VOL.length]`.replace('count_=', '')), tired = await p.E(`tFar();VOL.length=0;[tRun(3,()=>{${loop}P.sta=.15}),VOL.reduce((a,v)=>a+v,0)/VOL.length]`);
  assert.ok(count(fresh[0], /^in/) >= 2 && count(fresh[0], /^ou/) >= 2, 'in and out ' + fresh[0]); assert.ok(tired[1] > fresh[1] * 2, `louder ${fresh[1]} ${tired[1]}`);
  assert.ok(count(await p.E(`tFar();P.sta=.2;tRun(2)`), /^(in|ou)/) >= 2, 'still panting after the run'); assert.equal(count(await p.E(`tFar();P.sta=1;tRun(2)`), /^(in|ou)/), 0, 'rested');
  await p.close();
});
test('frightened breathing: every breath used, soft in and stronger out, room to rest, grows slowly, more with her right behind', async () => {
  const p = await game(0), m = await p.E(`(()=>{const o=clip,run=(d)=>{const L=[];let T=0;clip=(n,v,...a)=>{if(/^(in|ou)\\d$/.test(n))L.push([n,v,T]);return o(n,v,...a)};tFar();hngW=0;for(let i=0;i<14*60;i++){T=i/60;P.x=0;P.z=6;P.sta=1;P.wind=0;P.step=0;inp.mz=-1;inp.run=true;if(d){A.x=0;A.z=6+d;A.st='chase';A.stun=9;A.lost=0;G.dz=null;A.dg=0}hinga(1/60);P.run=P.mv=true}clip=o;const q=L.filter(x=>x[0][0]=='o');return{kinds:[...new Set(L.map(x=>x[0]))].sort().join(' '),beat:(q[q.length-1][2]-q[0][2])/(q.length-1),loud:Math.max(...L.map(x=>x[1])),start:Math.max(...L.slice(0,2).map(x=>x[1])),fill:L.reduce((a,x)=>a+CLP[x[0]][1],0)/14,turns:L.every((x,i)=>!i||x[0][0]!=L[i-1][0][0])}};return[run(0),run(12),run(2)]})()`), t = JSON.stringify(m);
  for (const q of m) { assert.equal(q.kinds, 'in0 in1 in2 ou0 ou1 ou2 ou3', t); assert.ok(q.turns, 'in, out, in, out ' + t); assert.ok(q.beat > .55 && q.beat < 1.05, 'unhurried ' + t); assert.ok(q.loud < .45 && q.start < q.loud * .7, 'grows slowly, never full ' + t); assert.ok(q.fill < .85, 'room to rest ' + t) }
  assert.ok(m[0].loud < m[1].loud || m[1].loud < m[2].loud, t); assert.ok(m[2].loud > m[0].loud * 1.5, 'louder with her behind ' + t); assert.ok(m[2].beat < m[0].beat - .08, 'quicker ' + t);
  const e = await p.E(`['in','ou'].map(k=>{let s=0,n=0;const b=BUF.tunog,x=b.getChannelData(0);for(const q in CLP)if(q.startsWith(k)&&q.length==3){const a=(.2+clp0+CLP[q][0])*b.sampleRate|0,z=CLP[q][1]*b.sampleRate|0;for(let i=0;i<z;i++)s+=x[a+i]**2;n+=z}return 10*Math.log10(s/n)})`); assert.ok(e[1] - e[0] > 2 && e[1] < -20, 'both soft, the breath in softer still ' + e); await p.close();
});
test('out of breath: one long gasp, no other breath on top of it', async () => {
  const p = await game(0), l = await p.E(`tFar();P.sta=.02;tRun(2.5,i=>{P.x=0;P.z=6;inp.mz=-1;if(i<3)inp.run=true})`); assert.equal(count(l, /^hingal$/), 1, l); assert.equal(count(l.slice(l.indexOf('hingal')), /^(in|ou)/), 0, l); await p.close();
});
test('hiding: soft breaths; holding them is silent, letting go breathes out; too long is a gasp', async () => {
  const p = await game(0), H = `tFar();hidden={t:'cab',ox:0,oz:6,x:0,z:6};P.y0=0;P.breath=1;hngB=false;`;
  assert.ok(count(await p.E(H + 'tRun(3)'), /^h[io]\d$/) >= 2, 'soft breaths');
  const l = await p.E(H + 'tRun(3,i=>{inp.breath=i>3&&i<60})'); assert.equal(count(l, /^pigil$/), 1, l); assert.equal(count(l, /^buga$/), 1, l); assert.equal(l.split('pigil ')[1].split(' ')[0], 'buga', 'silent while holding: ' + l);
  const m = await p.E(H + 'inp.breath=true;tRun(7)'); assert.equal(count(m, /^hingal$/), 1, m); await p.close();
});
test('steps: slippers on cement, wood inside a house, water in a puddle; hers are heavier; creeping is quiet', async () => {
  const p = await game(0), go = `tRun(1.5,i=>{P.x=X0;P.z=Z0;inp.mz=-1})`;
  assert.ok(count(await p.E(`tFar();window.X0=0;window.Z0=6;${go}`), /^st\d$/) >= 2, 'cement');
  assert.ok(count(await p.E(`tFar();{const h=houses[0];h.locked=false;X0=h.cx;Z0=h.cz}${go}`), /^kw\d$/) >= 2, 'wood');
  const w = await p.E(`(()=>{for(let x=-BX;x<BX;x+=.5)for(let z=-BZ;z<BZ;z+=.5)if(wet(x,z)&&open_(x,z))return[x,z];return null})()`); if (w) assert.ok(count(await p.E(`tFar();X0=${w[0]};Z0=${w[1]};${go}`), /^basa\d$/) >= 1, 'water');
  const v = await p.E(`(()=>{tFar();const o=clip,r={};clip=(n,v)=>{r[n.slice(0,2)]=v;return true};S.step(.025);const creep=r.st;S.step(.24);const run=r.st;S.step(.7,0,1);clip=o;return[creep,run,r.ma]})()`); assert.ok(v[0] < v[1] / 5 && v[2] > .7, v.join()); await p.close();
});
test('knock, fall, throw, place, drink, dodge: each has its own sound', async () => {
  const p = await game(0), one = async (c, re) => { const l = await p.E(`tFar();LOG.length=0;${c};LOG.join(' ')`); assert.match(l, re, c); assert.ok(!l.includes('!'), l) };
  await one('S.knock()', /katok/); await one('S.knock(.8,-.3)', /kalampag/); await one('S.slip()', /bagsak/); await one('S.pinto()', /pinto/);
  await one('G.peel=1;dropPeel()', /balat/); await one(`handAct('throw',()=>{})`, /hagis/); await p.E('hand.act=null;0'); await one(`handAct('drink',()=>{})`, /lata/); await p.E('hand.act=null;0');
  for (const [k, n] of [['candy', 'kendi'], ['toot', 'tama']]) await one(`G.shot={k:'${k}',x:0,z:6,y:.1,vx:0,vz:0,vy:-3,m:new T.Group()};tick(1/30)`, new RegExp(n));
  await one(`A.x=0;A.z=4;A.st='chase';G.dz={t:.5};iwas()`, /iwas/); assert.deepEqual(p.errors, []); await p.close();
});
test('hiding places: diving under a bed, a wooden cabinet, a crowd', async () => {
  const p = await game(0), r = await p.E(`(()=>{const o=[];for(const t of['bed','cab','crowd']){LOG.length=0;kubli({t});o.push(LOG[0])}return o})()`); assert.deepEqual(r, ['dapa', 'aparador', 'pulot']); await p.close();
});
test('when she spots you, you gasp; a sound made far away is softer', async () => {
  const p = await game(0), v = await p.E(`(()=>{const o=clip,r=[];clip=(n,v)=>{r.push(v);return true};P.x=P.z=0;A.x=1;A.z=1;S.slip();A.x=15;A.z=15;S.slip();clip=o;return r})()`); assert.ok(v[0] > .9 && v[1] < .4, v.join());
  const l = await p.E(`tFar();P.x=0;P.z=6;A.x=0;A.z=2;A.yaw=0;A.wait=0;A.see=.99;tRun(1)`); assert.match(l, /gulat/, l); await p.close();
});
test('endings: no hunting music; the silent moment of the last ending stays silent', async () => {
  for (const cr of [0, 4]) { const p = await game(cr); await p.E('A.st="look";0'); await p.hold(300); await p.E('wakas();chaseMix=0;0'); await p.hold(1800); const v = await p.E(`[Math.max(...Object.keys(TRK).filter(n=>!/hangin|sayaw/.test(n)).map(tVol)),gAm.gain.value]`); assert.ok(v[0] < .02, cr + ' ' + v); assert.ok(cr ? v[1] < .03 : v[1] > .4, cr + ' ' + v); assert.deepEqual(p.errors, []); await p.close() }
});
test('a whole minute in every place: no errors, and the sounds cost almost no time', async () => {
  for (const cr of [0, 1, 2, 3, 4]) { const p = await game(cr), ms = await p.E(`(()=>{G.fire=3;let q=0;const o=musika;for(let i=0;i<900;i++){inp.mz=-1;inp.run=i%200<120;if(mode!='play')break;tick(1/15)}mode='play';const t=performance.now();for(let i=0;i<3000;i++){hinga(.03);o(false)}return(performance.now()-t)/3000})()`); assert.ok(ms < .5, ms + ' ms'); assert.deepEqual(p.errors, []); await p.close() }
});

test('one song: every place starts at its own part, the heartbeat drums stay in time with it, every loop closes without a click', async () => {
  const p = await game(0), o = [];
  for (let k = 0; k < 5; k++) { await p.E(`cr=${k};world();reset();mode='play';G.intro=false;tFar();0`); await p.hold(700, 'A.wait=1e9'); o.push(await p.E(`[TRK.tago.off,TRK.tago.cr,Math.abs(((trPos('kaba')-trPos('tago'))%TLEN('kaba')+TLEN('kaba')*1.5)%TLEN('kaba')-TLEN('kaba')/2)]`)) }
  o.forEach(([off, c, d], k) => { assert.equal(c, k); assert.ok(Math.abs(off - k * 32 * 60 / 136) < .001, 'place ' + k + ' starts at ' + off); assert.ok(d < .03, 'in time ' + d) });
  const j = await p.E(`['tago','kaba','habol'].map(n=>{const b=BUF[n],x=b.getChannelData(0),r=b.sampleRate,a=Math.round(.2*r),z=Math.round((.2+TLEN(n))*r);let q=0;for(let i=-200;i<200;i++)q=Math.max(q,Math.abs(x[z+i+1]-x[z+i]),Math.abs(x[a+i+1]-x[a+i]));return[n,b.duration>.2+TLEN(n)+.03,Math.abs(x[a]-x[z-1])/q]})`); for (const [n, long, e] of j) { assert.ok(long, n + ' is long enough'); assert.ok(e <= 1.05, n + ': the join is no bigger a step than the music around it ' + e) }
  assert.deepEqual(p.errors, []); await p.close();
});
for (const [name, f, want] of [
  ['she sees you', `S.spot()`, 'hoy'], ['caught', `caught()`, 'bum'], ['money', `S.cash()`, 'kwarta'], ['a good trick', `S.ding()`, 'ding'], ['something finished', `S.tada()`, 'tada'], ['picking something up', `S.coin()`, 'ayos'], ['you lost', `finish('lose')`, 'sayang'],
]) test('effect: ' + name + ' has its own sound, once', async () => {
  const p = await game(1); const l = await p.E(`LOG.length=0;${f};LOG.join(' ')`), n = l.split(' ').filter(x => /^(hoy|bum|kwarta|ayos|sayang|ding|tada)$/.test(x)); assert.deepEqual(n, [want], l); assert.deepEqual(p.errors, []); await p.close();
});
test('effect: winning has no sad trombone', async () => {
  const p = await game(1); assert.ok(!/sayang/.test(await p.E(`LOG.length=0;finish('win');LOG.join(' ')`))); await p.close();
});
test('the clock ticks once a second in the last ten seconds only', async () => {
  const p = await game(1); const l = await p.E(`(()=>{const f=()=>{A.st='look';A.wait=1e9;A.see=0;P.x=0;P.z=6;A.x=BX-2;A.z=BZ-2};G.t=LV.n-14;const a=count_(tRun(3.8,f));G.t=LV.n-10.05;const b=count_(tRun(8,f));return[a,b]})()`.replace(/count_\(/g, "(l=>l.split(' ').filter(x=>x=='tik').length)(")); assert.equal(l[0], 0); assert.ok(l[1] >= 7 && l[1] <= 9, 'ticks ' + l[1]); await p.close();
});
test('budots: the full track plays only while she dances, in step with her, and stops with the scratch and an awkward silence', async () => {
  const p = await game(4); await p.E(`G.t=LV.n;wakas();0`);
  for (let i = 0; i < 100 && !await p.E(`BUF.budots&&BUF.budots.duration`); i++) await p.hold(100);
  const at = async (t, on) => { await p.E(`LOG.length=0;while(G.ct<${t}&&mode=='wakas')tick(1/30);0`); if (!on) { await p.hold(250); return p.E(`TRK.budots?1:0`) } return p.E(`(()=>{music();const L=TLEN('budots'),e=Math.abs(trPos('budots')-CC.bt*60/BPM%L);return[1,Math.min(e,L-e),TRK.budots.g.gain.value>=0]})()`) };
  assert.equal(await at(12, false), 0, 'not before the drop'); const a = await at(18, true); assert.ok(a[1] < .19, 'in step ' + a); const b2 = await at(36, true); assert.ok(b2[1] < .19, 'still in step ' + b2);
  const e = await at(41, false); assert.equal(e, 0, 'stops'); assert.match(await p.E(`LOG.join(' ')`), /kuliglig/); assert.deepEqual(p.errors, []); await p.close();
});
test('budots: leaving in the middle of the dance stops it; without the file the built-in beat plays', async () => {
  const p = await game(4); await p.E(`G.t=LV.n;wakas();0`); for (let i = 0; i < 100 && !await p.E(`BUF.budots&&BUF.budots.duration`); i++) await p.hold(100);
  await p.E(`while(G.ct<20)tick(1/30);music();0`); assert.ok(await p.E(`!!TRK.budots`)); await p.E(`tapos();0`); await p.hold(150); assert.equal(await p.E(`!!TRK.budots`), false);
  const n = await p.E(`(()=>{cr=4;world();reset();mode='play';G.t=LV.n;wakas();BUF.budots=now()+99;trOff('budots');let n=0;const o=budots;budots=(...a)=>{n++;return o(...a)};while(G.ct<20){tick(1/30);music()}budots=o;return n})()`); assert.ok(n > 0, 'beats ' + n); assert.deepEqual(p.errors, []); await p.close();
});
test('the dance party: the real budots during play, dancers in step, quiet when the DJ stops, own beat until the file is here', async () => {
  const p = await game(4); const run = (ms, x) => p.evaluate(([ms, x]) => new Promise(ok => { let l = performance.now(), t0 = l; const f = () => { const q = performance.now(); __e(`CC.bt+=${(q - l) / 1000}*BPM/60*(G.dz?.6:1);${x};music();0`); l = q; q - t0 < ms ? setTimeout(f, 30) : ok() }; f() }), [ms, x]);
  await run(1500, 'CC.loud=true'); const step = () => p.E(`(()=>{const e=((trPos('sayaw')*BPM/60-CC.bt+32)%64+64)%64-32;return Math.abs(e)})()`);
  assert.ok(await p.E('!!TRK.sayaw')); assert.ok(await step() < .25, 'in step'); assert.equal(await p.E('BPM'), 140);
  await run(2500, 'CC.loud=true;G.dz={}'); assert.ok(await step() < .25, 'in step when dizzy'); assert.equal(await p.E('TRK.sayaw.q.playbackRate.value'), Math.fround(.6)); await p.E('G.dz=null;0');
  await p.E('window.s0=TRK.sayaw;CC.bt+=9;0'); await run(400, 'CC.loud=true'); assert.ok(await step() < .3, 'catches up after a jump'); assert.ok(await p.E('TRK.sayaw!=s0'));
  await run(300, 'CC.loud=false'); assert.equal(await p.E('!!TRK.sayaw'), false, 'stops with the DJ');
  assert.equal(await p.E(`(()=>{BUF.sayaw=now()+99;let n=0;const o=tone;CC.loud=true;const k=AC.createOscillator.bind(AC);AC.createOscillator=()=>{n++;return k()};CC.bt+=2;music();AC.createOscillator=k;return n>0})()`), true, 'own beat'); assert.deepEqual(p.errors, []); await p.close();
  const q = await game(1); await q.E('music();0'); assert.equal(await q.E('BUF.sayaw===undefined&&BUF.budots===undefined'), true, 'only where people dance'); await q.close();
});
test('both budots loops: long enough, and the join is no bigger a step than the music around it', async () => {
  const p = await game(4); await p.E(`G.t=LV.n;wakas();0`); for (let i = 0; i < 100 && !await p.E(`BUF.budots&&BUF.budots.duration`); i++) await p.hold(100);
  for (const [n, long, e] of await p.E(`['budots','sayaw'].map(n=>{const b=BUF[n],x=b.getChannelData(0),r=b.sampleRate,a=Math.round(.2*r),z=Math.round((.2+TLEN(n))*r);let q=0;for(let i=-200;i<200;i++)q=Math.max(q,Math.abs(x[z+i+1]-x[z+i]),Math.abs(x[a+i+1]-x[a+i]));return[n,b.duration>.2+TLEN(n)+.03,Math.abs(x[a]-x[z-1])/q]})`)) { assert.ok(long, n); assert.ok(e <= 1.05, n + ' ' + e) } await p.close();
});
const shape = `(n=>{const b=BUF.tunog,x=b.getChannelData(0),r=b.sampleRate,[o,d]=CLP[n],s=x.subarray(Math.round((.2+clp0+o)*r),Math.round((.2+clp0+o+d)*r)),h=Math.round(.01*r),e=[];for(let i=0;i+h<=s.length;i+=h){let q=0;for(let j=i;j<i+h;j++)q+=s[j]*s[j];e.push(Math.sqrt(q/h))}return{d,e,top:e.indexOf(Math.max(...e))*.01}})`;
test('throwing: a short swish that is loudest when the thing leaves her hand', async () => {
  const p = await game(1); const q = await p.E(`${shape}('hagis')`); assert.ok(q.d < .25, 'short ' + q.d); assert.ok(Math.abs(.13 + q.top - await p.E('HIT.throw')) < .05, 'on time ' + q.top); await p.close();
});
test('banana: a slip and then a thud exactly when her back lands; the peel has its own soft sound', async () => {
  const p = await game(1); const q = await p.E(`${shape}('bagsak')`); assert.ok(Math.abs(q.top - .455) < .05, 'thud at ' + q.top); assert.ok(Math.max(...q.e.slice(0, 40)) > Math.max(...q.e) * .15, 'something is heard while she slips'); assert.ok(await p.E('CLP.balat[1]') < .25); await p.close();
});
test('soft drink: opens, gulps while the can is at the mouth, a soft sigh of Mars, and never the old stock voice', async () => {
  const p = await game(1); const q = await p.E(`${shape}('lata')`), m = (a, b) => Math.max(...q.e.slice(a * 100, b * 100));
  assert.ok(q.d < 1.75, 'the old one was 2 s'); assert.ok(m(0, .3) > .02 && m(.4, .95) > .1, 'can and gulps'); assert.ok(m(1.15, 1.6) < m(.4, .95) * .5, 'the sigh is soft'); assert.ok(m(1.15, 1.6) > .01, 'and it is there');
  // a breath has no pitch: nothing repeats itself between 80 and 400 times a second
  const c = await p.E(`(()=>{const b=BUF.tunog,x=b.getChannelData(0),r=b.sampleRate,o=.2+clp0+CLP.lata[0];let hi=0;for(let t=1.2;t<1.5;t+=.05){const s=x.subarray(Math.round((o+t)*r),Math.round((o+t+.05)*r));let z=0;for(const v of s)z+=v*v;for(let k=Math.round(r/400);k<r/80;k++){let q=0;for(let i=0;i+k<s.length;i++)q+=s[i]*s[i+k];hi=Math.max(hi,q/z)}}return hi})()`); assert.ok(c < .5, 'no voice in it ' + c);
  const l = await p.E(`LOG.length=0;G.soda=1;handAct('drink',drink);while(hand.act)handTick(1/30);LOG.join(' ')`); assert.equal(count(l, /^lata$/), 1, 'once: ' + l); await p.close();
});

// ---- the sound of money is only for money: there are no coins in the game
const PERA = /^(kwarta|barya|ayos|ding|tada)!?$/, heard = async (p, code) => (await p.E(`LOG.length=0;${code};LOG.join(' ')`)).split(' ').filter(x => PERA.test(x));
const quiet = `A.st='look';A.wait=1e9;A.stun=0;A.x=0;A.z=0;P.x=0;P.z=6;SV.ms=[];`;
test('she slips on the peel: only the slip is heard, nothing on top of it', async () => {
  const p = await game(1), l = await p.E(`${quiet}{const m=peelMesh();G.peels=[{x:A.x,z:A.z,m}]}LOG.length=0;for(let i=0;i<12&&A.sk!='slip';i++)tick(1/30);const b=$('banner').textContent;LOG.join(' ')+'|'+b`);
  assert.match(l, /NADULAS!/); assert.equal(count(l.split('|')[0], /^bagsak$/), 1, l); assert.deepEqual(l.split('|')[0].split(' ').filter(x => PERA.test(x)), []); assert.deepEqual(p.errors, []); await p.close();
});
test('torotot and candy: one small ding, no money', async () => {
  const p = await game(1); assert.deepEqual(await heard(p, `${quiet}G.sagad=false;lure({x:3,z:3,ok:false})`), ['ding']); assert.match(await p.E(`$('banner').textContent`), /NAILIHIS/);
  assert.deepEqual(await heard(p, `${quiet}snack()`), ['ding']); assert.match(await p.E(`$('banner').textContent`), /NAPAHINTO/); await p.close();
});
test('escaping from a chase keeps its own sound', async () => {
  const p = await game(1), l = await heard(p, `${quiet}SV.lus={};A.x=BX-2;A.z=BZ-2;P.x=2-BX;P.z=2-BZ;A.st='chase';A.saw=false;A.lost=9.2;A.lx=A.x;A.lz=A.z;tick(1/30)`); assert.match(await p.E(`$('banner').textContent`), /LUSOT/); assert.deepEqual(l, ['ayos']); await p.close();
});
test('excuse, mission, record, rank: ta-da, and the excuse can still be heard over it', async () => {
  const p = await game(1);
  const v = await p.E(`window.VL=[];{const o=S.tada;S.tada=function(v){VL.push(v===undefined?.8:v);return o.call(this,v)}}0`);
  assert.deepEqual(await heard(p, `${quiet}palusot();sg.p=sg.c;note()`), ['tada']); assert.ok(await p.E('VL[0]<=.5'), 'soft under her voice'); assert.deepEqual(await heard(p, `sg.cool=0;sg.p=sg.c+.9;note()`), [], 'a bad excuse is not praised');
  await p.E(`mode='play';$('sing').hidden=true;SV.ms=[{k:'amp',v:need({k:'amp'})-1}];LOG.length=0;ev('amp');0`); await p.waitForTimeout(1800); assert.deepEqual((await p.E(`LOG.join(' ')`)).split(' ').filter(x => PERA.test(x)), ['tada']); assert.match(await p.E(`$('banner').textContent`), /MISYON TAPOS/);
  assert.deepEqual(await heard(p, `${quiet}SV.best[pk()]=60;G.rec=false;G.t=59.99;tick(1/30);tick(1/30)`), ['tada']); assert.match(await p.E(`$('banner').textContent`), /RECORD/);
  assert.deepEqual(await heard(p, `SV.rk=1;SV.ms=[{k:'lus',v:99}];finish('win')`), ['tada']); assert.match(await p.E(`$('ms').textContent`), /Bagong ranggo/); assert.deepEqual(p.errors, []); await p.close();
});
test('the endings: ka-ching only for the pork and for the debt, none when the alarm of the Barangay rings', async () => {
  for (const [cr, n, end] of [[0, 0, 16], [1, 1, 17], [2, 0, 18], [3, 0, 18], [4, 1, 67]]) { const p = await game(cr); await p.E(`G.t=LV.n;LOG.length=0;wakas();while(mode=='wakas'&&G.ct<${end})tick(1/20);0`); const l = (await p.E(`LOG.join(' ')`)).split(' ').filter(x => /^kwarta/.test(x)); assert.equal(l.length, n, 'place ' + (cr + 1)); assert.deepEqual(p.errors, []); await p.close() }
});
test('an ampao is real money: ka-ching; nothing in any place is a coin, and the old coin sound is gone', async () => {
  const p = await game(1); const l = await heard(p, `${quiet}for(const i of items)sc.remove(i.m);items=[];G.ampI=spawn('ampao',P.x,P.z,.9);G.ampT=9;for(let i=0;i<4&&G.ampI;i++)tick(1/30)`); assert.deepEqual(l, ['kwarta']); assert.match(await p.E(`$('banner').textContent`), /AMPAO/);
  assert.equal(await p.E(`'barya' in CLP`), false); assert.deepEqual(await p.E(`(()=>{const o=new Set();for(let k=0;k<5;k++){cr=k;setLv(1);world();for(let i=0;i<12;i++){reset();mode='play';ayuda();for(const q of items)o.add(q.k)}}return[...o].sort()})()`), ['kendi', 'saging', 'sopdrinks', 'tsinelas']); assert.deepEqual(p.errors, []); await p.close();
});
test('without the sound file: the simple tones take over and nothing breaks', async () => {
  const z = await serve({ broken: f => f == '/snd/tunog.mp3' }), p = await game(1, { url: z.url, sounds: false }); await p.E(`S.ding();S.tada();S.coin();S.cash();praise('NADULAS!');praise('X','ding');0`); assert.deepEqual(p.errors, []); await p.close(); z.close();
});

// ---- the main screens have sound too
test('menu home: music at full strength in all places, the party music in the Sayawan, and back again', async () => {
  const p = await game(0); await p.E(`home();cr=0;for(let i=0;i<9;i++)tick(1/30);0`); await p.hold(1600, `tick(1/60)`); assert.equal(await p.E('mode'), 'title'); assert.ok(await p.E(`tVol('tago')`) > .4, 'home music');
  await p.E(`cr=4;world();reset();$('hud').hidden=true;mode='title';0`); for (let i = 0; i < 60 && !await p.E('!!TRK.sayaw'); i++) await p.hold(100, 'tick(1/30)');
  await p.hold(2200, 'tick(1/30)'); assert.ok(await p.E('gPa.gain.value') > .15, 'party'); assert.ok(await p.E(`tVol('tago')`) < .08); const a = await p.E('TRK.sayaw.at'); await p.hold(1500, 'tick(1/30)'); assert.equal(await p.E('TRK.sayaw.at'), a, 'does not start over');
  await p.E(`cr=0;world();reset();$('hud').hidden=true;mode='title';0`); await p.hold(1800, 'tick(1/60)'); assert.equal(await p.E('!!TRK.sayaw'), false); assert.ok(await p.E(`tVol('tago')`) > .4); assert.deepEqual(p.errors, []); await p.close();
});
test('menu score screen: quiet under the sad trombone, then the music comes back; after winning the Sayawan the party goes on', async () => {
  const p = await game(1); await p.E(`G.t=50;finish('lose');0`); await p.hold(1700, 'tick(1/60)'); assert.ok(await p.E(`tVol('tago')`) < .16, 'room for the trombone'); await p.hold(2600, 'tick(1/60)'); assert.ok(await p.E(`tVol('tago')`) > .25, 'music'); await p.close();
  const q = await game(4); await q.E(`G.t=LV.n;wakas();tapos();0`); assert.equal(await q.E('mode'), 'end'); await q.hold(2500, 'tick(1/30)'); assert.ok(await q.E('!!TRK.sayaw&&gPa.gain.value>.1')); const a = await q.E('TRK.sayaw.at'); await q.hold(1500, 'tick(1/30)'); assert.equal(await q.E('TRK.sayaw.at'), a);
  await q.E(`home();cr=4;go();0`); await q.E('LOG.length=0;0'); assert.deepEqual(q.errors, []); await q.close();
});
test('menu music slider at zero: the home screen is silent', async () => { const p = await game(1); await p.E('home();mus=0;0'); await p.hold(2200, 'tick(1/60)'); assert.ok(await p.E(`tVol('tago')`) < .02); await p.close() });
test('menu buttons: one soft pop each, in the home screen, settings and scores; none from a locked round or from the buttons of the game', async () => {
  const p = await game(1), pops = async f => { await p.E('LOG.length=0;0'); await f(); return (await p.E(`LOG.join(' ')`)).split(' ').filter(x => x == 'pindot').length };
  const cl = id => p.evaluate(i => document.querySelector(i).click(), id); await p.E('home();0');
  assert.equal(await pops(() => cl('#gear')), 1); assert.equal(await pops(() => cl('#lv button')), 1); assert.equal(await pops(() => cl('#setx')), 1); assert.equal(await pops(() => cl('#scoreb')), 1); assert.equal(await pops(() => cl('#scrx')), 1); assert.equal(await pops(() => cl('#rds button:nth-child(1)')), 1);
  await p.E(`SV.tb=1;drawNg();0`); assert.equal(await pops(() => cl('#rds button:nth-child(4)')), 0, 'locked');
  await p.E('tStart();0'); assert.equal(await pops(() => cl('#lamp')), 0); assert.equal(await pops(() => cl('#act')), 0); assert.deepEqual(p.errors, []); await p.close();
});
