const { test, before, after } = require('node:test'), assert = require('node:assert'), { serve, launch, open } = require('./helper');
// Aling Maria, the story before each round, and what your right hand holds in each place
let s, b, p; const ui = { width: 740, height: 360 }, ITEM = ['flashlight', 'plastic', 'ilaw ng cellphone', 'light stick', 'pamaypay'];
const still = async p => { await p.evaluate(() => { window.requestAnimationFrame = () => 0 }); await p.waitForTimeout(200); return p };
before(async () => { s = await serve(); b = await launch(); p = await still(await open(b, s.url, { ...ui, tb: 5 })) });
after(async () => { assert.deepEqual(p.errors, []); await b.close(); s.close() });
const START = (r = 0) => `cr=${r};world();reset();$('title').hidden=true;$('hud').hidden=false;mode='play';hidden=null;G.intro=false;A.first=false;A.say=99;G.sn=G.fire=G.amp=G.kd=1e9;G.pl=[];G.wb=1;G.peel=G.candy=G.throws=G.soda=3;sel=0;hand.act=null;uiHide();itemUI();
const away=()=>{A.st='roam';A.x=0;A.z=-17;A.list=[[0,-17]];A.wait=1e9;A.see=0;A.dis=9;A.stun=0},step=(n=1)=>{for(let i=0;i<n;i++){away();tick(1/60)}},at=()=>{P.x=0;P.z=${r == 0 ? 15 : 12.6};P.yaw=0;P.sta=1};inp.mx=inp.mz=0;inp.run=false;at();`;
const run = (code, r, q = p) => q.evaluate(c => __e(c), `(()=>{${START(r)}${code}})()`);
const TELL = `cr=R_;world();story();`;

/* her name */
test('name: every speaker, sign and sentence about her says Aling Maria', async () => {
  const src = await (await fetch(s.url)).text(), code = src.split('\n').filter(l => l.length < 20000).join('\n');
  const left = [...code.matchAll(/.{0,24}\b(?:ni|si|kay) Mars\b.{0,14}/gi)].map(m => m[0]); assert.equal(left.length, 4, left.join(' | ')); for (const q of left) assert.match(q, /nasaan si Mars|Hindi si Mars ito|utang ni Mars\?|paa ni Mars/);   // in these four she is talking about you
  assert.doesNotMatch(code, /say\('Mars'|L\('Mars'|Aling Nena\b/); assert.match(code, /<title>Mars, Ano Na\?<\/title>/);
  const o = await run(`nena('Mars, ano na?');const a=$('sub').textContent;caught();return[a,$('sub').textContent,$('hud').textContent.includes('Galit niya')]`); assert.match(o[0], /^Aling Maria: Mars, ano na\?/); assert.ok(o[2]);
});
test('name: her mouth moves when Aling Maria talks, and stays shut when you or others talk', async () => {
  const o = await run(`const talk_=f=>{setFace('calm');let n=0;for(let i=0;i<120;i++){f();faceTick(i/60);n+=shownF=='calmT'}return n};const a=talk_(()=>say('Aling Maria','Hoy',5)),j=talk_(()=>say('Jun','Hoy',5));G.sub=0;mode='story';G.ct=1;$('sw').textContent='Aling Maria';const c=talk_(()=>0);$('sw').textContent='Palengke';const d=talk_(()=>0);mode='play';return[a,j,c,d]`);
  assert.ok(o[0] > 40 && o[2] > 40, JSON.stringify(o)); assert.equal(o[1], 0); assert.equal(o[3], 0);
});

/* the stories */
test('story: three shots with their own words in every round, she speaks in the second, then the game', async () => {
  const PL = ['Barangay', 'Palengke', 'Eskwelahan', 'Perya', 'Sayawan'], want = [/media noche/, /Namamalengke/, /baon/, /Araw ng mga Puso/, /ang sayawan/];
  for (let r = 0; r < 5; r++) {
    const o = await p.evaluate(c => __e(c), `(()=>{${TELL.replace('R_', r)}const out=[];let last='';let t=0;while((mode=='story'||mode=='cut')&&t<60){tick(1/60);t+=1/60;const k=$('sw').textContent+'|'+$('sy').textContent;if(k!=last&&!$('story').hidden){last=k;out.push([k,mode,+t.toFixed(1),nm.visible,vm.visible])}}return{out,t,end:mode,hint:!$('hint').hidden,bar:$('story').hidden}})()`);
    assert.equal(o.out.length, 3, JSON.stringify(o)); assert.deepEqual(o.out.map(q => q[1]), ['story', 'story', 'cut']); assert.ok(o.out[0][0].startsWith(PL[r] + '|')); assert.match(o.out[0][0], want[r]); assert.ok(o.out[1][0].startsWith('Aling Maria|')); assert.ok(o.out[2][0].startsWith('|'));
    assert.equal(o.out[1][3], true); assert.equal(o.out[0][3], r == 0); assert.equal(o.out[0][4], r > 0); assert.ok(o.t > 8 && o.t < 21, 'seconds ' + o.t); assert.equal(o.end, 'talk'); assert.equal(o.hint, true); assert.equal(o.bar, true);
  }
});
test('story: enough time to read each text', async () => {
  const o = await run(`return RS.flatMap(q=>q.story.map(([w,s])=>[s.length,readT(s)]))`); assert.equal(o.length, 15); for (const [n, t] of o) { assert.ok(t >= 2.9 && n / t < 18, n + ' letters in ' + t); assert.ok(n < 115) }
});
test('story: Laktawan works in every shot of every round and leaves nothing behind', async () => {
  for (let r = 0; r < 5; r++) for (let k = 0; k < 3; k++) {
    const o = await p.evaluate(c => __e(c), `(()=>{${TELL.replace('R_', r)}for(let i=0;i<${k};i++){G.ct=1;nextShot()}for(let i=0;i<9;i++)tick(1/60);$('skip').click();const h=!$('hint').hidden,b=$('story').hidden;$('hx').disabled=false;$('hx').click();for(let i=0;i<4;i++)tick(1/60);const S=at_.start;return{h,b,m:mode,nm:nm.visible,lamp:P.lamp,fov:Math.abs(cam.fov-fovB)<14,t:G.t<.2,hud:!$('hud').hidden,p:S?hyp(P.x-S.p[0],P.z-S.p[1])<.4:true,face:curF}})()`);
    assert.deepEqual(o, { h: true, b: true, m: 'play', nm: true, lamp: r != 1 && r != 4, fov: true, t: true, hud: true, p: true, face: 'calm' }, 'round ' + (r + 1) + ' shot ' + (k + 1));
  }
});
test('story: tap for the next shot; a double tap does not jump two; keys work too', async () => {
  const o = await p.evaluate(c => __e(c), `(()=>{const key=k=>dispatchEvent(new KeyboardEvent('keydown',{key:k}));const out=[];${TELL.replace('R_', 3)}out.push(G.si);$('story').click();out.push(G.si);for(let i=0;i<30;i++)tick(1/60);$('story').click();$('story').click();out.push(G.si);for(let i=0;i<30;i++)tick(1/60);key(' ');out.push(mode);key('Enter');out.push(mode);for(let i=0;i<30;i++)tick(1/60);key('e');out.push(mode,!$('hint').hidden);$('hint').hidden=true;${TELL.replace('R_', 3)}key('Escape');out.push(mode,!$('hint').hidden,$('set').hidden);return out})()`);
  assert.deepEqual(o, [0, 0, 1, 'cut', 'cut', 'talk', true, 'talk', true, true]);
});
test('story: the camera and Aling Maria are never inside something, and you can see her face above the text', async t => {
  const list = []; await Promise.all([[568, 320], [740, 360], [932, 430]].map(async ([width, height]) => { const q = await still(await open(b, s.url, { width, height, tb: 5 }));
    for (let r = 0; r < 5; r++) for (let k = 0; k < 2; k++) {
      const o = await q.evaluate(c => __e(c), `(()=>{${TELL.replace('R_', r)}for(let i=0;i<${k};i++){G.ct=1;nextShot()}const bad=[],ins=(x,z,m,y)=>solids.some(q=>q.see&&!q.off&&!(q.sc&&q.open)&&x>q.x0-m&&x<q.x1+m&&z>q.z0-m&&z<q.z1+m);let h=null,sees_=true,n=0;while(mode=='story'&&G.si==${k}&&n++<400){tick(1/60);if(G.si!=${k}||mode!='story')break;const c=cam.position;if(ins(c.x,c.z,.15))bad.push(['cam',c.x,c.z]);if(nm.visible){if(ins(A.x,A.z,.1))bad.push(['her',A.x,A.z]);cam.updateMatrixWorld(true);const v=new T.Vector3(A.x,1.42,A.z).project(cam);h=[v.x,(1-v.y)/2*SH,v.z];sees_=sees_&&sees(c.x,c.z,A.x,A.z)}}const e=$('story').getBoundingClientRect(),y=$('sy').getBoundingClientRect(),x=$('skip').getBoundingClientRect();$('story').hidden=false;const E=$('story').getBoundingClientRect(),X=$('skip').getBoundingClientRect(),Y=$('sy').getBoundingClientRect();return{bad:bad.slice(0,2),h,sees_,top:E.top,H:innerHeight,btn:[X.width,X.height,X.right<=innerWidth,X.bottom<=innerHeight],txt:Y.right<=X.left&&Y.bottom<=innerHeight+1&&$('sy').scrollWidth<=$('sy').clientWidth+1}})()`);
      const m = `${width} round ${r + 1} shot ${k + 1} ${JSON.stringify(o)}`; assert.deepEqual(o.bad, [], m); assert.ok(o.btn[0] >= 44 && o.btn[1] >= 40 && o.btn[2] && o.btn[3], m); assert.ok(o.txt, m); assert.ok(o.top > o.H * .55, m);
      if (o.h) { assert.ok(Math.abs(o.h[0]) < .6 && o.h[1] > 10 && o.h[1] < o.top && o.h[2] < 1, m); assert.ok(o.sees_, m); list.push(1) } } await q.context().close() })); assert.equal(list.length, 18);
});
test('story: plays after Simulan and before the next round, but not when you try again', async () => {
  const q = await open(b, s.url, { ...ui, tb: 5 }), mode = m => q.waitForFunction(m => __e('mode') == m, m, { timeout: 20000 });
  await q.locator('#rds button').nth(0).tap(); await q.locator('#start').tap(); await mode('story'); await q.locator('#skip').tap(); await mode('talk'); await q.waitForFunction(() => !document.getElementById('hx').disabled); await q.locator('#hx').tap(); await mode('play');
  await q.evaluate(() => __e("(()=>{G.pal=0;finish('huli')})()")); await q.locator('#again').tap(); await mode('talk'); assert.equal(await q.locator('#story').isHidden(), true); assert.equal(await q.locator('#hint').isVisible(), true);
  await q.evaluate(() => __e("(()=>{$('hint').hidden=true;mode='play';G.t=180;finish('win')})()")); await q.locator('#next').tap(); await mode('story'); assert.equal(await q.evaluate(() => __e('cr')), 1); assert.match(await q.locator('#sy').textContent(), /Namamalengke/);
  assert.equal(await q.locator('#end').isHidden(), true); assert.equal(await q.locator('#hud').isHidden(), true); assert.deepEqual(q.errors, []); await q.context().close();
});
test('story: with reduced motion the camera stands still', async () => {
  const c = await b.newContext({ viewport: ui, reducedMotion: 'reduce', isMobile: true, hasTouch: true }), q = await c.newPage(); await q.addInitScript(() => localStorage.setItem('nena-save2', JSON.stringify({ v: 4, st: [3, 3, 3, 3, 3], best: [], lus: [], tb: 5, rk: 1, ms: null, top: [], tot: { r: 0, w: 0, l: 0 } })));
  await q.goto(s.url); await q.waitForFunction(() => window.__e && !document.getElementById('boot'), null, { timeout: 40000 }); await still(q);
  const code = `(()=>{${TELL.replace('R_', 1)}tick(1/60);const a=cam.position.clone();for(let i=0;i<120;i++)tick(1/60);return cam.position.distanceTo(a)})()`; assert.ok(await q.evaluate(c => __e(c), code) < .001); assert.ok(await p.evaluate(c => __e(c), code) > .3); await c.close();
});

/* the right hand */
test('right hand: each place has its own item, and only that one, also when you go back and forth', async () => {
  for (const r of [0, 1, 2, 3, 4, 1, 0, 3, 2]) { const o = await run(`step(20);return[vm.visible,vm.it.map(q=>!!q&&q.visible).lastIndexOf(true),vm.it.filter(q=>q&&q.visible).length,RH[vm.i].n]`, r); assert.deepEqual(o, [true, r, 1, ITEM[r]]) }
});
test('right hand: the three lights switch on and off, and go out in a brownout, with the right word', async () => {
  const col = new Set(); for (const r of [0, 2, 3]) { const o = await run(`step(3);const g=()=>{let n=0;vm.it[vm.i].traverse(o=>{if(o.isSprite&&o.visible)n++});return[P.lamp,torch.intensity>0,n,$('lamp').classList.contains('on')]};const a=g();lampKey();step(2);const c=g();lampKey();patay();step(5);const d=g();lampKey();return{a,c,d,say:$('sub').textContent,col:torch.color.getHex()}`, r);
    assert.deepEqual([o.a, o.c, o.d], [[true, true, 1, true], [false, false, 0, false], [false, false, 0, false]], 'round ' + (r + 1)); assert.ok(o.say.includes(ITEM[r]), o.say); col.add(o.col) } assert.equal(col.size, 3);
});
test('right hand: every item stays in front of walls, on its own side, and drops out of sight when the arm swings back', async () => {
  for (let r = 1; r < 5; r++) { const o = await run(`ren.setPixelRatio(1);ren.setSize(370,180,false);const gl=ren.getContext(),px_=()=>{hand.visible=guhit.m.visible=false;hc.fov=cam.fov;hc.aspect=cam.aspect;hc.updateProjectionMatrix();ren.setClearColor(0,1);ren.clear();ren.render(hs,hc);const a=new Uint8Array(370*180*4);gl.readPixels(0,0,370,180,gl.RGBA,gl.UNSIGNED_BYTE,a);let n=0,l=370;for(let y=0;y<180;y++)for(let x=0;x<370;x++){const i=(y*370+x)*4;if(a[i]+a[i+1]+a[i+2]>70){n++;l=Math.min(l,x)}}return[n,l]};step(30);const rest=px_();inp.run=true;inp.mz=-1;at();step(50);const R_=[];for(let i=0;i<48;i++){at();step();R_.push([...px_(),vm.position.z,vm.position.y])}size();const n=R_.map(q=>q[0]);return{rest,mx:Math.max(...n),mn:Math.min(...n),left:Math.min(...R_.filter(q=>q[0]>200).map(q=>q[1])),n:R_.length}`, r);
    assert.ok(o.rest[0] > 2500 && o.rest[1] > 185, r + JSON.stringify(o)); assert.ok(o.mx > 1500 && o.mn < (r == 4 ? 100 : 60), r + JSON.stringify(o)); assert.ok(o.left > 170, r + JSON.stringify(o)) }
});
test('right hand: the bag hangs straight and swings, and never spins around', async () => {
  for (const r of [1]) { const o = await run(`step(60);const a=Math.abs(vm.hang.rotation.z+vm.rotation.z*.8);inp.run=true;inp.mz=-1;let mx=0,mn=0;for(let i=0;i<160;i++){at();inp.mx=i>80?.5:0;step();const q=vm.hang.rotation.z;mx=Math.max(mx,q);mn=Math.min(mn,q)}inp.mx=inp.mz=0;inp.run=false;step(150);return[a,mx-mn,Math.abs(sway)]`, r); assert.ok(o[0] < .02 && o[1] > .08 && o[1] < 1.2 && o[2] < .02, r + JSON.stringify(o)) }
});

/* the plastic bag */
const FAR = `const far=(bag,st='look')=>{let mx=0;for(let d=1.5;d<24;d+=.25){P.bag=bag;A.see=0;A.st=st;A.wait=9;A.stun=0;A.dis=0;A.x=0;A.z=0;A.yaw=0;P.x=0;P.z=d;const S2=[...solids];solids.length=0;nenaTick(1/60);solids.push(...S2);if(A.vis)mx=d}return mx};`;
test('bag: with the bag up she has to come much closer to recognize you; close by it does not help', async t => {
  const o = await run(FAR + `return{no:far(false),yes:far(true),ch:far(true,'chase'),no2:far(false,'chase')}`, 1); t.diagnostic(JSON.stringify(o)); assert.ok(o.no >= 15); assert.ok(o.yes > 3 && o.yes < 6, JSON.stringify(o)); assert.equal(o.ch, o.no2);
  assert.equal((await run(FAR + `G.sagad=true;return[far(false),far(true)]`, 1)).every((v, i, a) => v == a[0]), true);
});
test('bag: the button raises and lowers it, the hand moves smoothly, and it hides part of your view but not all', async t => {
  const o = await run(`step(10);const B=$('lamp');const on=()=>B.classList.contains('on');const out={svg:B.innerHTML.includes('M11 19h26'),lab:B.getAttribute('aria-label'),a:[!!P.bag,on()]};let y=vm.position.y,j=0;lampKey();for(let i=0;i<50;i++){step();j=Math.max(j,Math.abs(vm.position.y-y));y=vm.position.y}out.b=[P.bag,on()];out.j=j;ren.setPixelRatio(1);ren.setSize(370,180,false);const gl=ren.getContext();hand.visible=false;hc.fov=cam.fov;hc.aspect=cam.aspect;hc.updateProjectionMatrix();ren.setClearColor(0,1);ren.clear();ren.render(hs,hc);const a=new Uint8Array(370*180*4);gl.readPixels(0,0,370,180,gl.RGBA,gl.UNSIGNED_BYTE,a);let n=0,m=0;for(let i=0;i<a.length;i+=4)if(a[i]+a[i+1]+a[i+2]>70)n++;for(let y=80;y<100;y++)for(let x=175;x<195;x++)if(a[(y*370+x)*4]>40)m++;out.cover=n/370/180;out.mid=m/400;size();lampKey();step(50);out.c=[P.bag,on()];out.back=Math.abs(vm.position.y+.135)<.03;return out`, 1);
  t.diagnostic(JSON.stringify(o)); assert.ok(o.svg); assert.match(o.lab, /plastic/); assert.deepEqual([o.a, o.b, o.c], [[false, false], [true, true], [false, false]]); assert.ok(o.j < .06, o.j); assert.ok(o.cover > .1 && o.cover < .4 && o.mid > .5, JSON.stringify(o)); assert.ok(o.back);
});
test('bag: comes down by itself when you run, hide, get chased, or in SAGAD MODE', async () => {
  const o = await run(`const up_=()=>{hidden=null;uiHide();at();inp.run=false;inp.mz=0;G.sagad=false;step(3);bagUp(true);step(5);return P.bag};const out=[];out.push(up_());inp.run=true;inp.mz=-1;step(3);out.push(P.bag);out.push(up_());hidden=hides[3];uiHide();step(2);out.push(P.bag);out.push(up_());A.st='chase';A.lost=0;A.lx=0;A.lz=0;A.x=0;A.z=-17;tick(1/60);out.push(P.bag);lampKey();out.push(P.bag,$('sub').textContent);A.st='roam';out.push(up_());G.sagad=true;step(2);out.push(P.bag);return out`, 1);
  assert.deepEqual(o, [true, false, true, false, true, false, false, 'Nakilala ka na niya! Takbo!', true, false]);
});
test('bag: walking and items still work with the bag up; it is down in a new game and after a palusot; only the fan of round 5 works the same way', async () => {
  const o = await run(`bagUp(true);inp.mz=-1;const z=P.z;step(30);const v=(z-P.z)*2;sel=0;const n=G.peel;useItem();step(60);const used=n-G.peel,still_=P.bag;reset();mode='play';const fresh=!!P.bag;return{v,used,still_,fresh}`, 1); assert.ok(o.v > 4.5 && o.v < 5.2, o.v); assert.equal(o.used, 1); assert.equal(o.still_, true); assert.equal(o.fresh, false);
  for (const r of [0, 2, 3]) assert.equal(await run(`lampKey();step(3);return!!P.bag||$('lamp').innerHTML.includes('M11 19h26')`, r), false);
  assert.deepEqual(await run(`const a=!!P.bag;lampKey();step(3);return[a,!!P.bag,P.lamp]`, 4), [false, true, false]);
});
test('bag: a tap on the button and the F key both work on the real screen', async () => {
  const q = await open(b, s.url, { ...ui, tb: 5 }); await q.evaluate(() => __e("(()=>{cr=1;world();reset();$('title').hidden=true;mode='play';A.x=0;A.z=-17;A.wait=1e9;A.dis=1e9;uiHide()})()")); const B = await q.locator('#lamp').boundingBox(); assert.ok(B.width >= 40 && B.height >= 40);
  await q.locator('#lamp').tap(); assert.equal(await q.evaluate(() => __e('P.bag')), true); await q.keyboard.press('f'); assert.equal(await q.evaluate(() => __e('P.bag')), false); assert.deepEqual(q.errors, []); await q.context().close();
});

/* speed */
test('speed: making a place\'s item is quick, happens once, and adds little to draw', async t => {
  const q = await still(await open(b, s.url, { ...ui, tb: 5 })), o = await q.evaluate(() => __e(`(()=>{const out=[];for(let i=1;i<4;i++){const made=!!vm.it[i],a=performance.now();vm.pick(i);const m=performance.now()-a,k=vm.it[i];vm.pick(0);vm.pick(i);let c=0,tr=0;k.traverse(o=>{if(o.isMesh){c++;tr+=(o.geometry.index?o.geometry.index.count:o.geometry.attributes.position.count)/3}});out.push([made,+m.toFixed(0),vm.it[i]==k,c,tr|0])}return out})()`)); t.diagnostic(JSON.stringify(o));
  for (const e of o) { assert.equal(e[0], false); assert.ok(e[1] < 900, 'ms ' + e[1]); assert.equal(e[2], true); assert.ok(e[3] < 26 && e[4] < 16000, JSON.stringify(e)) } await q.context().close();
});
