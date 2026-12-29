const { test, before, after } = require('node:test'), assert = require('node:assert'), { serve, launch, open, ready } = require('./helper');
// The five endings: she never finds you. You watch from your hiding spot until she gives up
let s, b, p; const PL = ['Barangay', 'Palengke', 'Eskwelahan', 'Perya', 'Sayawan'];
const still = async p => { await p.evaluate(() => { window.requestAnimationFrame = () => 0 }); await p.waitForTimeout(200); return p };
before(async () => { s = await serve(); b = await launch(); p = await still(await open(b, s.url, { width: 740, height: 360, tb: 5 })) });
after(async () => { assert.deepEqual(p.errors, []); await b.close(); s.close() });
const START = (r = 0) => `cr=${r};setLv(1);world();reset();$('title').hidden=true;$('hud').hidden=false;mode='play';G.intro=false;A.first=false;A.say=99;G.pl=[];G.fire=G.sn=1e9;hidden=null;
const step=(n=1,d=1/30)=>{for(let i=0;i<n;i++)tick(d)},end_=()=>{G.t=179.99;tick(1/30)},upto=(t,f)=>{let i=0;while(mode=='wakas'&&G.ct<t&&i++<9000){tick(1/30);f&&f()}},free=(x,z)=>!blocked[cj(z)*GX+ci(x)];`;
const run = (r, code, q = p) => q.evaluate(q => __e(q), `(()=>{${START(r)}${code}})()`);
const LINES = [
  ['MARS! Nasaan ka na?!', 'Hay, pagod na ako… Bagong Taon naman.', 'Palilipasin ko na muna ’to. BUKAS NA LANG!', 'Hay, salamat! Hindi ako nakita ni Aling Maria!'],
  ['MARS! Nasaan ka na?!', 'Hala, magsasara na ang palengke!', 'Hindi pa ako nakakabili ng ulam!', 'Isang kilong baboy nga! Dali!', 'Ay, huling kilo na po!', 'Hay, salamat! Hindi ako nakita ni Aling Maria!'],
  ['MARS! Nasaan ka na?!', '₱500, may tubo… tapos may tubo ang tubo…', 'Hay, sumakit ang ulo ko! Uuwi na nga ako.', 'Hay, salamat! Hindi ako nakita ni Aling Maria!'],
  ['MARS! Nasaan ka na?!', 'Araw ng Puso, tapos ikaw ang hinahabol ko buong gabi?!', 'Hay… makauwi na nga!', 'Hay, salamat! Hindi ako nakita ni Aling Maria!', 'Teka… nasaan na ang ka-date ko?!'],
  ['MARS! Nasaan ka na?!', 'Hay, salamat… hindi ako nakita ni Aling Maria!', 'Hay naku… bahala ka na nga, Mars!', 'Sayang ang ayos ko. SASAYAW NA LANG AKO!', 'Mga kabarangay… BUDOTS NA!', 'Marunong pala siyang mag-budots?!', 'MARS! ANO NA?!', 'Ay! Aling Nenang… nandito ka pala!', 'YUNG UTANG MO SA AKIN!', 'Bukas na, Mars, promise!', 'HOY! Sabi mo bukas! BUKAS NA NGAYON!', 'Hala… pati pala siya!', 'Bukas na! PROMISE, BUKAS NA!']];

/* how it starts */
test('at 0:00 every round goes to its ending, whatever you and she were doing, and you are never caught', async () => {
  const how = { standing: '', hiding: 'const h=hides.find(hon);hidden=h;P.x=h.x;P.z=h.z;uiHide();', chased: "A.x=P.x+1.4;A.z=P.z;A.st='chase';A.vis=true;A.see=1;chaseMix=1;", running: 'inp.run=true;inp.mz=-1;', monster: 'G.sagad=true;nm.scale.setScalar(1.6);redE.visible=true;N.red=1;', rain: 'rainOn(1);', brownout: 'G.bo=5;G.dk=1;', stunned: "A.stun=4;A.sk='slip';", 'looking back': 'inp.back=true;P.back=1;', item: 'hand.act={t:0};' };
  for (let r = 0; r < 5; r++) for (const k in how) {
    if (k == 'item' || k == 'rain' && r) continue;
    const o = await run(r, `${how[k]}end_();const a=[mode,hidden,G.won,G.done,+nm.scale.x.toFixed(2),redE.visible,chaseMix,N.red,$('hud').className,$('lakt').hidden,$('wk').hidden,vm.visible||hand.visible||guhit.m.visible,npcs[4].g.visible,BO.g.visible];const m=new Set();upto(6,()=>m.add(mode));return{a,m:[...m],hp:G.lives,rain:N.rain||0,ph:$('pad').className}`);
    assert.deepEqual(o.a, ['wakas', null, true, true, 1.08, false, 0, 0, 'cine wk', false, false, false, false, false], PL[r] + ' ' + k); assert.deepEqual(o.m, ['wakas']); assert.equal(o.rain, 0);
  }
});
test('if you were not hiding at 0:00, you say that you hide now; if you were, you say nothing', async () => {
  for (let r = 0; r < 4; r++) { const o = await run(r, `end_();const a=$('sub').textContent;reset();mode='play';G.intro=false;hidden=hides.find(hon);end_();return[a,$('sub').textContent]`); assert.deepEqual(o, ['Ikaw: Dito muna ako!', '']) }
});
test('before 0:00 nothing changes: losing goes to the losing screen and shows nothing of the endings', async () => {
  for (let r = 0; r < 5; r++) {
    const o = await run(r, `G.t=179;G.pal=0;G.lives=1;caught();let w=0;for(let i=0;i<900&&mode!='end';i++){tick(1/30);w=w||mode=='wakas';const k=$('opts').children[0];if(mode=='talk'&&k)k.click()}step(20);return[mode,!!G.won,!!w,$('wk').hidden,$('lakt').hidden,!!(NE&&NE.visible)]`); assert.deepEqual(o, ['end', false, false, true, true, false], PL[r]);
  }
});

/* what you see and hear */
test('every line comes in order, by the right person, and stays long enough to read', async t => {
  for (let r = 0; r < 5; r++) {
    const o = await run(r, `hidden=hides.find(hon);end_();const L=[];let was='';upto(99,()=>{const q=$('sub').textContent;if(q!=was){was=q;if(q)L.push([q,0])}if(q)L.at(-1)[1]+=1/30});return{L,mode,n:G.ct}`);
    t.diagnostic(PL[r] + ' ' + o.n.toFixed(1) + ' s'); assert.equal(o.mode, 'end'); assert.deepEqual(o.L.map(q => q[0].replace(/^[^:]+: /, '')), LINES[r]);
    for (const [q, d] of o.L) assert.ok(d >= Math.min(2.2, .55 + q.length * .02), `${PL[r]}: "${q}" ${d.toFixed(1)} s`);
    assert.ok(o.L.every(([q]) => /^(Aling Maria|Aling Nenang|Ikaw|DJ|Tindera): /.test(q)));
  }
});
test('slow phone: at 10 frames a second no line is lost and it still ends', async () => {
  for (let r = 0; r < 5; r++) { const n = await run(r, `hidden=hides.find(hon);end_();const L=new Set();for(let i=0;i<1500&&mode=='wakas';i++){tick(.1);L.add($('sub').textContent)}L.delete('');return[mode,[...L].map(q=>q.replace(/^[^:]+: /,''))]`); assert.deepEqual(n, ['end', LINES[r]]) }
});
test('each place gives up in its own way', async () => {
  const B = ['ALAS DOSE NA!', 'SARADO NA ANG PALENGKE!', 'UMAGA NA!', 'ALAS DOSE NA!'];
  for (let r = 0; r < 4; r++) { const o = await run(r, `end_();upto(4);const b=[$('banner').textContent,+$('banner').style.opacity];upto(7);return[...b,+$('banner').style.opacity]`); assert.deepEqual(o, [B[r], 1, 0], PL[r]) }
  assert.ok(await run(0, `end_();upto(3.5);upto(5);return beat>0&&beat<1`));
  const m = await run(1, `const L=[],q=MK.light;MK.light=v=>{L.push(v);q(v)};end_();upto(9);MK.light=q;return L.slice(-5)`); assert.deepEqual(m, [false, true, false, true, false]);
  const e = await run(2, `end_();upto(3);const a=sc.fog.far;upto(11);return[a<=31,sc.fog.far>=69]`); assert.deepEqual(e, [true, true]);
});
test('she never walks through a wall, and no camera is inside or behind one', async () => {
  for (let r = 0; r < 5; r++) {
    const o = await run(r, `end_();const S=solids.filter(q=>q.k!='mars'),bad=[],cam_=[],blind=[];let n=0;upto(99,()=>{const T=G.ct;if(nm.visible&&T<(cr==4?62:99))for(const q of S)if(q.k!='rail'&&!(q.k=='sayaw'&&T>5.6)&&A.x>q.x0&&A.x<q.x1&&A.z>q.z0&&A.z<q.z1)bad.push([T.toFixed(1),q.k,A.x.toFixed(1),A.z.toFixed(1)]);
      if($('pv').hidden)for(const q of S)if(q.see&&!(q.k=='sayaw'&&T>5.6)&&cam.position.x>q.x0&&cam.position.x<q.x1&&cam.position.z>q.z0&&cam.position.z<q.z1&&cam.position.y<2)cam_.push([T.toFixed(1),q.k]);
      /* the close shots: nothing tall stands between the camera and her */
      if(cr<4&&T>3.7&&T<10.3&&$('pv').hidden){n++;if(!sees(cam.position.x,cam.position.z,A.x,A.z))blind.push(T.toFixed(1))}});return{bad:bad.slice(0,4),cam_:cam_.slice(0,4),blind:blind.slice(0,4),n}`);
    assert.deepEqual([o.bad, o.cam_, o.blind], [[], [], []], PL[r]);
  }
});
test('she is really in the picture while she talks, on a wide and on an upright phone', async () => {
  const up = await still(await open(b, s.url, { width: 360, height: 661, tb: 5 }));
  for (const q of [p, up]) for (let r = 0; r < 5; r++) {
    const o = await run(r, `end_();const out=[],v=new T.Vector3();upto(99,()=>{const w=$('sub').textContent;if(!/^Aling/.test(w)||G.sub<.4||G.ct<2)return;const m=/^Aling Nenang/.test(w)?NE:nm;cam.updateMatrixWorld();v.set(m.position.x,1.1,m.position.z).project(cam);if(!m.visible||Math.abs(v.x)>1.05||Math.abs(v.y)>1.4||v.z>1)out.push([G.ct.toFixed(1),w.slice(0,30),+v.x.toFixed(2),+v.y.toFixed(2)])});return out.filter((q,i)=>i%10==0).slice(0,5)`, q);
    assert.deepEqual(o, [], PL[r]);
  }
  assert.deepEqual(up.errors, []); await up.context().close();
});
test('motion turned down: the camera stands still inside a shot', async () => {
  const c = await b.newContext({ viewport: { width: 740, height: 360 }, reducedMotion: 'reduce' }), q = await c.newPage(); await q.addInitScript(() => localStorage.setItem('nena-save2', JSON.stringify({ v: 4, st: [3, 3, 3, 3, 3], best: [], lus: [], tb: 5, rk: 1, ms: null, top: [], tot: { r: 0, w: 0, l: 0 } }))); await q.goto(s.url); await ready(q); await still(q);
  for (let r = 0; r < 4; r++) {
    const o = await run(r, `if(!calm)return'not calm';end_();const P_=[];upto(16,()=>{const c=cam.position;P_.push([c.x,c.y,c.z].map(v=>v.toFixed(3)).join())});let cuts=0;P_.forEach((q,i)=>{if(i&&q!=P_[i-1])cuts++});return cuts`, q); assert.ok(o <= 6, PL[r] + ' ' + o);
  }
  await c.close();
});

/* the last ending */
test('sayawan: the budots plays only while she dances, stops when Aling Nenang comes, then the chase music starts', async () => {
  const o = await run(4, `end_();const at_=t=>{upto(t);return[!!CC.loud,!!CC.bud,chaseMix,!!(NE&&NE.visible)]};return[8,15.5,17,36,39.5,41,50,54,64].map(at_)`);
  assert.deepEqual(o, [[true, false, 0, false], [false, false, 0, false], [true, true, 0, false], [true, true, 0, false], [true, true, 0, true], [false, false, 0, true], [false, false, 0, true], [false, false, 1, true], [false, false, 1, true]]);
});
test('sayawan: when the music stops it is really quiet; the other places keep their own sounds', async () => {
  const q = await still(await open(b, s.url, { width: 740, height: 360, tb: 5 })), out = [];
  for (const [r, t] of [[4, 46], [0, 6]]) { await run(r, `mus=.8;audio();end_();upto(${t})`, q); for (let i = 0; i < 20; i++) { await q.evaluate(() => __e('music()')); await q.waitForTimeout(100) } out.push(await q.evaluate(() => __e('[gAm.gain.value,gPa.gain.value,gCh.gain.value]'))) }
  assert.ok(Math.max(...out[0]) < .03, JSON.stringify(out)); assert.ok(out[1][0] > .4, JSON.stringify(out)); await q.context().close();
});
test('sayawan: she starts out angry, smiles only after a while, and Aling Nenang chases her out of the gate', async () => {
  const o = await run(4, `end_();const f=()=>nm.fx.mouF.scale.y;upto(18);const a=f();upto(25);const b=f();upto(43);const c=f();let near=9,far=0;upto(63.5,()=>{if(G.ct>54){const d=hyp(A.x-NE.position.x,A.z-NE.position.z);near=Math.min(near,d);far=Math.max(far,d)}});const z=A.z;upto(65.5);return{a,b,c,near,far,z,wt:$('wt').hidden,txt:$('wt').textContent}`);
  assert.deepEqual([o.a, o.b, o.c], [1, -1, 1]); assert.ok(o.near > .9 && o.far < 3.4, JSON.stringify(o)); assert.ok(o.z > 15); assert.equal(o.wt, false); assert.equal(o.txt, 'Lahat may utang.Wakas!');
});
test('sayawan: the dancers leave the middle free for her, and go back to their own places next time', async () => {
  const o = await run(4, `const all=()=>CC.GR.flatMap(q=>q.m),k=()=>all().map(m=>[m.sx,m.sz,m.fy].map(v=>+v.toFixed(3)).join()).join('|'),a=k();end_();upto(17);const d=Math.min(...all().map(m=>hyp(m.x,m.z-.4)));const ch=k()!=a;tapos();step(10);reset();return{d,ch,back:k()==a}`);
  assert.ok(o.d > 3, 'nearest ' + o.d); assert.deepEqual([o.ch, o.back], [true, true]);
});
test('sayawan: Aling Nenang is the one at the gate; nobody is called Aling Baby and the cabinet is gone', async () => {
  const src = require('fs').readFileSync(require('path').join(process.env.GAME_ROOT || require('path').join(__dirname, '..'), 'index.html'), 'utf8').split('\n').filter(l => l.length < 9000).join('\n');
  assert.doesNotMatch(src, /Aling Baby|cabR|twistTick|KAPITAN/); assert.ok(await run(4, `return!!(VO['Aling Nenang']&&CO_['Aling Nenang']&&VO['Aling Nenang']!=VO['Aling Maria'])`));
});

/* Laktawan */
test('Laktawan works at any moment, with a tap or with Escape, and the round counts one time', async () => {
  for (const [r, T] of [[0, [.1, 5, 12]], [1, [2, 10]], [2, [6]], [3, [1, 17]], [4, [.1, 6, 15, 20, 38, 42, 50, 58, 65]]]) for (const t of T) for (const how of ["$('lakt').click()", "dispatchEvent(new KeyboardEvent('keydown',{key:'Escape'}))"]) {
    const o = await run(r, `const w=SV.tot.w;end_();upto(${t});${how};$('lakt').click();tapos();const m=mode;step(5);return[m,mode,SV.tot.w-w,$('end').hidden,$('wk').hidden,$('lakt').hidden,$('wt').hidden,+$('blk').style.opacity||0,chaseMix,nm.fx.mouF.scale.y,$('hud').hidden]`);
    assert.deepEqual(o, ['end', 'end', 1, false, true, true, true, 0, 0, 1, true], `${PL[r]} ${t} ${how}`);
  }
});
test('other taps and keys do nothing: the scene goes on', async () => {
  const o = await run(0, `end_();upto(2);for(const k of['w',' ','e','f','q','z'])dispatchEvent(new KeyboardEvent('keydown',{key:k}));$('hud').click();C.click();inp.mz=-1;upto(3);const c=[mode,G.ct>2.9,!!hidden];stopInput();return c`.replace('C.click();', '')); assert.deepEqual(o, ['wakas', true, false]);
});
test('the button is easy to tap and never sits on the banner or the words, on both screens', async () => {
  for (const [w, h] of [[740, 360], [360, 661], [320, 568], [1280, 720]]) {
    const q = await still(await open(b, s.url, { width: w, height: h, tb: 5 }));
    for (let r = 0; r < 5; r++) {
      const o = await run(r, `end_();const box=i=>{const g=document.createRange();g.selectNodeContents($(i));const e=i=='lakt'?$(i).getBoundingClientRect():g.getBoundingClientRect();return[e.left,e.top,e.right,e.bottom]},hit=(a,b)=>a[0]<b[2]&&b[0]<a[2]&&a[1]<b[3]&&b[1]<a[3],W=innerWidth,H=innerHeight,bad=[],B=box('lakt');if(B[0]<0||B[2]>W||B[1]<0||B[3]-B[1]<43)bad.push(['btn',...B]);let was='';upto(99,()=>{const s_=$('sub').textContent+$('banner').style.opacity;if(s_==was)return;was=s_;for(const i of['sub','banner'])if($(i).textContent&&(i=='sub'||+$(i).style.opacity)){const e=box(i);if(hit(e,B)||e[0]<0||e[2]>W||e[3]>H-20)bad.push([i,$(i).textContent,...e.map(Math.round)])}});return bad`, q);
      assert.deepEqual(o, [], `${w}x${h} ${PL[r]}`);
    }
    assert.deepEqual(q.errors, []); await q.context().close();
  }
});

/* after it */
test('the score screen: right words, right picture behind it, and it keeps running without errors', async () => {
  const H = ['Pinalampas ka niya!', 'Sarado na ang palengke!', 'Sumakit ang ulo niya!', 'Umuwi na siya!', 'Pati pala siya!'];
  for (let r = 0; r < 5; r++) {
    const o = await run(r, `end_();upto(99);step(200);const v=new T.Vector3(A.x,1.2,A.z);cam.updateMatrixWorld();v.project(cam);return[$('end').querySelector('h2').textContent,nm.visible,Math.abs(v.x)<1,!!(NE&&NE.visible),$('next').hidden,/May tubo na/.test($('end').textContent)]`); assert.deepEqual(o, [H[r], true, true, r == 4, r == 4, r < 4], PL[r]);
  }
});
test('from an ending to the next round, again, or home: everything is back to normal', async () => {
  const clean = `[$('wk').hidden,$('lakt').hidden,$('wt').hidden,$('pv').hidden||$('wk').hidden,!!(NE&&NE.visible),chaseMix,nm.fx.mouF.scale.y,+nm.ll.rotation.z,+nm.rotation.z.toFixed(3),N.red||0,!!(CC&&CC.bud),$('hud').className.includes('wk')]`, ok = [true, true, true, true, false, 0, 1, 0, 0, 0, false, false];
  for (let r = 0; r < 5; r++) for (const t of [6, 12, 99]) for (const how of ['world();reset();mode="play";G.intro=false;', 'cr=(cr+1)%5;world();reset();mode="play";G.intro=false;', 'home();']) {
    const o = await run(r, `end_();upto(${t});if(mode=='wakas')tapos();step(3);${how}step(4);return ${clean}`); assert.deepEqual(o, ok, PL[r] + ' ' + t + ' ' + how);
  }
});
test('by hand on a phone: the clock runs out, Laktawan, then the next round opens', async () => {
  const q = await open(b, s.url, { width: 740, height: 360, tb: 5 }); await q.evaluate(q => __e(q), `(()=>{${START(0)}G.t=179.9})()`);
  await q.waitForFunction(() => __e("mode=='wakas'"), null, { timeout: 20000 }); await q.locator('#lakt').tap(); assert.equal(await q.evaluate(() => __e('mode')), 'end');
  await q.locator('#next').tap(); await q.waitForFunction(() => __e("mode=='story'"), null, { timeout: 20000 }); assert.equal(await q.evaluate(() => __e('cr')), 1); assert.deepEqual(q.errors, []); await q.context().close();
});
