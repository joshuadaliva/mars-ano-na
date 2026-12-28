const { test, before, after } = require('node:test'), assert = require('node:assert'), { serve, launch, open } = require('./helper');
// Round 2: the open-air market
let s, b, p; const ui = { width: 740, height: 360 };
const still = async p => { await p.evaluate(() => { window.requestAnimationFrame = () => 0 }); await p.waitForTimeout(200); return p };
before(async () => { s = await serve(); b = await launch(); p = await still(await open(b, s.url, { ...ui, tb: 5 })) });
after(async () => { assert.deepEqual(p.errors, []); await b.close(); s.close() });
// a round already past the intro, nothing else going on
const START = (r = 1, l = 1) => `cr=${r};setLv(${l});world();reset();$('title').hidden=true;mode='play';hidden=null;G.intro=false;A.first=false;A.list=[[0,-15]];A.wait=0;A.say=99;G.sn=1e9;G.fire=1e9;G.amp=1e9;G.pl=[];
const step=(n=1)=>{for(let i=0;i<n;i++)tick(1/60)},free=(x,z)=>!blocked[cj(z)*GX+ci(x)],away=()=>{A.st='roam';A.x=16;A.z=-17;A.list=[[16,-17]];A.wait=1e9;A.path=[];A.see=0},enter=h=>{hidden=h;P.x=h.x;P.z=h.z;P.y0=P.yaw=Math.atan2(-(h.ox-h.x),-(h.oz-h.z));P.breath=1;P.danger=0;G.heat=0;uiHide()};`;
const run = (code, r, l) => p.evaluate(q => __e(q), `(()=>{${START(r, l)}${code}})()`);

/* the place */
test('place: only round 2 is the market, and switching back and forth leaves nothing behind', async () => {
  const o = await run(`const out=[];for(const k of[0,1,0,2,1,1,3,4,1,4,0]){cr=k;world();reset();out.push([k,town.visible,DK[1].visible,houses.length,doors.length,solids.length,hides.length,hides.filter(hon).length,POINTS.length,COIN.length,solids.filter(q=>q.k).length,blocked.reduce((a,b)=>a+b,0),npcs.map(n=>[n.hx.toFixed(1),n.hz.toFixed(1)].join()).join(' ')])}return out`);
  const first = {}; for (const q of o) { const k = q[0]; const street = k != 1 && k != 2; assert.equal(q[1], street, 'street shown in round ' + (k + 1)); assert.equal(q[2], k == 1); assert.equal(q[3], street ? 6 : 0); assert.equal(q[4], street ? 12 : 0); assert.equal(q[10] > 0, !street); if (first[k]) assert.deepEqual(q, first[k], 'round ' + (k + 1) + ' changed after a visit elsewhere'); else first[k] = q }
});
test('place: plenty of cover, everything reachable, nothing overlaps, everyone stands on free floor', async t => {
  const o = await run(`const S0=[ci(P.x),cj(P.z)],seen=new Set([S0+'']),q=[S0];while(q.length){const[i,j]=q.pop();for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const u=i+a,v=j+b,k=u+','+v;if(u<0||v<0||u>=GX||v>=GZ||blocked[v*GX+u]||seen.has(k))continue;seen.add(k);q.push([u,v])}}
   const on=(x,z)=>seen.has(ci(x)+','+cj(z)),bad=[];for(const h of hides){const w=path(P.x,P.z,h.ox,h.oz).at(-1);if(!on(h.ox,h.oz)&&(!w||hyp(w[0]-h.ox,w[1]-h.oz)>.6))bad.push([h.n,h.ox,h.oz])}for(const[n,l]of[['point',POINTS],['item',COIN],['Marites',MK.walk],['intro',MK.start.l],['next',MK.start.n],['Mars',[[0,-16]]],['Buboy',[[1.5,-14],[3.4,-16.2]]]])for(const[x,z]of l)if(!on(x,z))bad.push([n,x,z]);
   let pocket=0;const pk_=[];for(let i=0;i<GX*GZ;i++)if(!blocked[i]&&!seen.has(i%GX+','+(i/GX|0))){pocket++;pk_.push([px(i%GX),pz(i/GX|0)])}
   const over=[];solids.forEach((a,i)=>solids.slice(0,i).forEach(b=>{if([a.k,b.k].some(k=>k=='rail'||k=='trunk'||k=='mars'))return;const x=Math.min(a.x1,b.x1)-Math.max(a.x0,b.x0),z=Math.min(a.z1,b.z1)-Math.max(a.z0,b.z0);if(x>.03&&z>.03)over.push([a.k,b.k,a.x0,a.z0])}));
   const C=[...seen].map(k=>{const[i,j]=k.split(',').map(Number);return[px(i),pz(j)]}).filter((_,i)=>i%5==0),near_=C.map(c=>Math.min(...hides.map(h=>hyp(h.ox-c[0],h.oz-c[1]))));let v=0,n=0;for(let i=0;i<C.length;i+=2)for(let j=0;j<C.length;j+=3){const e=hyp(C[i][0]-C[j][0],C[i][1]-C[j][1]);if(e<2||e>15.5)continue;n++;v+=sees(...C[i],...C[j])}
   return{hides:hides.length,bad,over,pocket,pk_,near:near_.reduce((a,b)=>a+b)/near_.length,worst:Math.max(...near_),view:v/n}`);
  t.diagnostic(JSON.stringify(o)); assert.deepEqual(o.bad, []); assert.deepEqual(o.over, []); assert.equal(o.pocket, 0); assert.ok(o.hides >= 45, o.hides + ' spots'); assert.ok(o.near < 3.2); assert.ok(o.worst < 12); assert.ok(o.view < .55, 'too open: ' + o.view);
});
test('start: tap Round 2, watch her arrive, and play, on a phone', async () => {
  const q = await open(b, s.url, { ...ui, tb: 5 }); const mode = m => q.waitForFunction(m => __e('mode') == m, m, { timeout: 20000 });
  await q.locator('#rds button').nth(1).tap(); assert.equal(await q.evaluate(() => __e('town.visible')), false); await q.locator('#rds button').nth(1).tap();
  await mode('talk'); assert.match(await q.locator('#say').textContent(), /palengke/); await q.evaluate(() => __e("window.cut_=[];{const o=animNena;}")); await q.locator('#opts button').tap(); await mode('cut'); await q.waitForFunction(() => __e('mode') != 'cut', null, { timeout: 20000 });
  assert.match(await q.locator('#hint').textContent(), /Round 2/); await q.waitForFunction(() => !document.getElementById('hx').disabled); await q.locator('#hx').tap(); await mode('play');
  const o = await q.evaluate(() => __e("({near:solids.filter(s=>s.k=='jeep').map(s=>hyp(P.x-clamp(P.x,s.x0,s.x1),P.z-clamp(P.z,s.z0,s.z1)))[0],free:!blocked[cj(P.z)*GX+ci(P.x)],goal:$('goal').textContent,lamp:$('lamp').offsetWidth})"));
  assert.ok(o.near < 2, 'beside the jeepney: ' + o.near); assert.ok(o.free); assert.match(o.goal, /Paparating/); assert.equal(o.lamp, 0); assert.deepEqual(q.errors, []); await q.context().close();
});
test('start: she walks in without crossing anything, and there is time to hide before she looks', async () => {
  const o = await run(`const bad=[];reset();mode='cut';G.ct=0;for(let i=0;i<150&&mode=='cut';i++){tick(1/60);const x=A.x,z=A.z;if(solids.some(s=>x>s.x0-.2&&x<s.x1+.2&&z>s.z0-.2&&z<s.z1+.2))bad.push([x,z])}const out=[];for(const i of hides.map((h,i)=>[hyp(h.ox-MK.start.p[0],h.oz-MK.start.p[1]),i]).sort((a,b)=>a[0]-b[0]).slice(0,2)){for(const l of[0,1,2]){setLv(l);reset();mode='play';G.sn=1e9;G.pl=[];const h=hides[i[1]];let t=0;const D={x:P.x,z:P.z,yaw:0,path:[],re:0};while(t<14&&mode=='play'){if(!hidden){walkTo(D,h.ox,h.oz,5,1/30);P.x=D.x;P.z=D.z;if(hyp(D.x-h.ox,D.z-h.oz)<.8&&t>.5)enter(h)}inp.breath=!!hidden&&nd()<3.6;tick(1/30);t+=1/30}out.push([l,h.n,mode,A.st=='chase'])}}inp.breath=false;setLv(1);return{bad,out}`);
  assert.deepEqual(o.bad, []); for (const q of o.out) assert.deepEqual(q.slice(2), ['play', false], JSON.stringify(o.out));
});

test('opening: it is built ahead on the home and end screens, never for someone who cannot open it yet, never in the middle of a round', async () => {
  const q = await open(b, s.url, { ...ui, tb: 0 }); await q.waitForTimeout(2300); assert.equal(await q.evaluate(() => __e('!!MK')), false);
  const o = await q.evaluate(() => __e("(()=>{window.requestAnimationFrame=()=>0;const out=[];SV.tb=1;mode='play';warmUp();out.push(!!MK);mode='end';warmUp();out.push(!!MK,DK[1].visible,town.visible,houses.length,hides.every(h=>!h.c));const m=MK;warmUp();cr=1;world();out.push(m==MK,town.visible);return out})()")); assert.deepEqual(o, [false, true, false, true, 6, true, true, false]); await q.context().close();
  const w = await open(b, s.url, { ...ui, tb: 0 }); await w.evaluate(() => __e("cr=0;world();reset();mode='play';SV.tb=1;finish('win')")); await w.waitForFunction(() => __e('!!MK'), null, { timeout: 8000 }); assert.deepEqual(w.errors, []); await w.context().close();
});

/* no flashlight */
test('no flashlight: not in the hand, no button, no light, whatever happens', async () => {
  const o = await run(`const st=()=>[P.lamp,torch.intensity,vm.visible,$('lamp').hidden];const out={};step(3);out.start=st();lampKey();step(2);out.key=st();enter(hides[3]);step(2);act();step(2);out.hide=st();patay();step(5);out.dark=st();step(640);out.after=st();palusot();sg.p=sg.c;note();step(110);out.palusot=[mode,...st()];mode='play';openSet(1);edOpen();edClose();shutSet();step(2);out.editor=st();return out`);
  for (const k in o) assert.deepEqual(o[k].slice(-4), [false, 0, false, true], k + ' ' + JSON.stringify(o)); assert.equal(o.palusot[0], 'play');
});
test('no flashlight: the other rounds still have it, also right after the market', async () => {
  for (const r of [0, 2, 3, 4]) assert.deepEqual(await run(`step(3);const a=[P.lamp,torch.intensity>0,vm.visible,$('lamp').hidden];lampKey();step(2);return[...a,P.lamp]`, r), [true, true, true, false, false], 'round ' + (r + 1));
});
test('no flashlight: she notices you from closer than on the street', async () => {
  const far = r => run(`let mx=0;for(let d=6;d<24;d+=.5){A.see=0;A.st='look';A.wait=9;A.stun=0;A.dis=0;A.x=0;A.z=0;A.yaw=0;P.x=0;P.z=d;const S2=[...solids];solids.length=0;nenaTick(1/60);solids.push(...S2);if(A.vis)mx=d}return mx`, r);
  const m = await far(1), st = await far(0); assert.ok(m >= 15 && m <= 15.5, 'market ' + m); assert.ok(st >= 20, 'street ' + st);
});
test('patay-ilaw: the bulbs go out for 10 seconds, with its own words, then come back', async () => {
  const o = await run(`const txt=[];for(let i=0;i<60;i++){const e=plan().find(q=>q[2]==patay);if(e)txt.push(e[3])}step(2);const pts=DK[1].children.find(m=>m.isPoints),a=pts.visible;patay();step(5);const d=pts.visible;step(620);const c=pts.visible;patay();step(3);reset();mode='play';step(2);return{txt:[...new Set(txt)],a,d,c,e:pts.visible}`);
  assert.deepEqual(o, { txt: ['PATAY ILAW! Dumilim ang palengke!'], a: true, d: false, c: true, e: true });
  assert.deepEqual(await run(`return[...new Set(Array.from({length:60},()=>plan().find(q=>q[2]==patay)).filter(Boolean).map(q=>q[3]))]`, 0), ['PATAY ILAW! Pati ang flashlight mo!']);
});

/* wet floor */
test('wet floor: your steps carry farther, tiptoe stays silent, and only in the market', async () => {
  const o = await run(`const w=wet(-12,-9),dry=hk.call(0);P.x=-12;P.z=-9;const wt=hk();P.x=0;P.z=6;const d=hk();const heard=(x,z,ax,run)=>{let n=0;P.x=x;P.z=z;away();A.x=ax;A.z=z;A.hc=0;G.an=9;hear(run);return A.st=='look'};return{w,r:+(wt/d).toFixed(2),in_:[[-17,-13],[-6.5,-3.5]].map(q=>wet(...q)),out:[[-5.5,-9],[-12,-2.5],[-12,-14.5],[12,-9]].map(q=>wet(...q)),wetFar:heard(-12,-9,-6.2,false),dryFar:heard(0,6.8,5.8,false)}`);
  assert.equal(o.w, true); assert.equal(o.r, 1.5); assert.deepEqual(o.in_, [true, true]); assert.deepEqual(o.out, [false, false, false, false]); assert.equal(o.wetFar, true); assert.equal(o.dryFar, false);
  const tip = await run(`P.x=-17.2;P.z=-5;P.yaw=0;away();A.x=-11.6;A.z=-7.6;A.yaw=PI/2;let h=0;inp.mx=0;inp.mz=-.46;for(let i=0;i<80;i++){step();if(A.st!='roam')h=1}inp.mz=0;return h`); assert.equal(tip, 0, 'tiptoe on the wet floor');
  for (const r of [0, 2, 3, 4]) assert.equal(await run(`return wet(-12,-9)`, r), false);
});
test('wet floor: Mars has to slow down there, hunting, chasing and in SAGAD MODE', async () => {
  const o = await run(`const sp=(x,z,st,sg)=>{G.sagad=sg;A.stun=0;A.lg=null;A.st=st;A.x=x;A.z=z;P.x=x+7;P.z=z;hidden=null;A.lost=0;A.run=0;A.lx=P.x;A.lz=P.z;A.list=[[x+3,z]];A.path=[];A.re=0;A.wait=0;nenaTick(1/60);const v=A.v;G.sagad=false;return v};const r=(st,sg)=>+(sp(-15,-9,st,sg)/sp(-15,-15.5,st,sg)).toFixed(2);return[r('look'),r('chase'),r('chase',true)]`);
  assert.deepEqual(o, [.78, .78, .78]);
});
test('wet floor: the sign shows once, and waits for its turn', async () => {
  const o = await run(`away();items=[];const sub=()=>[$('banner').textContent,$('sub').textContent];P.x=-12;P.z=-9;banner('IBA',1);$('sub').textContent='';step(20);const a=$('banner').textContent;step(50);const c=sub();P.x=0;P.z=6;step(150);banner('X',.1);P.x=-12;P.z=-9;step(60);const d=$('banner').textContent;G.wb=0;G.intro=true;step(30);G.intro=false;return{a,c,d,e:G.wb}`);
  assert.equal(o.a, 'IBA'); assert.equal(o.c[0], 'BASA ANG SAHIG!'); assert.match(o.c[1], /mabagal din si Mars/); assert.equal(o.d, 'X'); assert.equal(o.e, 0);
});

/* packing up */
test('nagliligpit: in every schedule once, only late in the round, only in the market', async () => {
  const o = await run(`let lo=999,hi=0,n=0;for(let i=0;i<300;i++){const q=plan().filter(e=>e[1]=='nagliligpit');n+=q.length;lo=Math.min(lo,q[0][0]);hi=Math.max(hi,q[0][0])}return{n,lo,hi}`); assert.equal(o.n, 300); assert.ok(o.lo >= 80, 'too early ' + o.lo); assert.ok(o.hi <= 138.01);
  for (const r of [0, 2, 3, 4]) assert.equal(await run(`let n=0;for(let i=0;i<100;i++)n+=plan().filter(e=>e[1]=='nagliligpit').length;return n`, r), 0);
});
test('nagliligpit: a warning first, then one stall at a time, four in all, and a new game puts them back', async () => {
  const o = await run(`away();P.x=0;P.z=-6;const n0=hides.filter(hon).length;let first=null,warn={},log=[];ligpit();for(let i=0;i<60*40;i++){step();if(mode!='play'){mode='play';G.done=false}A.wait=1e9;for(const[k,o]of MK.packs.entries()){if(o.h.wn&&!warn[k])warn[k]=i;if(o.on&&!log.some(q=>q[0]==k))log.push([k,i,(i-warn[k])/60,o.m.visible,o.m2.visible,hon(o.h)])}}const n1=hides.filter(hon).length,t=MK.packs.filter(o=>o.on).map(o=>{P.x=o.h.ox;P.z=o.h.oz;P.yaw=Math.atan2(-(o.h.x-P.x),-(o.h.z-P.z));const q=findTarget();return!!q&&q.o==o.h});reset();mode='play';return{n0,n1,log,t,left:G.lig,n2:hides.filter(hon).length,on:MK.packs.filter(o=>o.on||o.h.wn||!o.m.visible||o.m2.visible).length}`);
  assert.equal(o.log.length, 4); assert.equal(o.n0 - o.n1, 4); assert.equal(o.n2, o.n0); assert.equal(o.on, 0); assert.ok(!o.left); assert.deepEqual(o.t, [false, false, false, false]);
  for (const [k, , w, m, m2, h] of o.log) { assert.ok(w > 4, 'only ' + w + ' s of warning'); assert.deepEqual([m, m2, h], [false, true, false]) } const at = o.log.map(q => q[1]); for (let i = 1; i < 4; i++) assert.ok(at[i] - at[i - 1] > 200, 'two at once');
});
test('nagliligpit: never the stall you are hiding in; she asks, waits, and packs once you have left', async () => {
  const o = await run(`const out=[];for(const o of MK.packs){reset();mode='play';G.intro=false;G.pl=[];G.sn=1e9;away();enter(o.h);G.lig=[{o,t:2}];let asked=0;for(let i=0;i<600;i++){G.heat=.1;step();if($('sub').textContent.includes('liligpitin'))asked=1}const kept=!o.on&&hidden==o.h&&hon(o.h);act();step(30);const beside=o.on;P.x=0;P.z=6.8;step(5);out.push([asked,kept,beside,!!o.on])}return out`);
  for (const q of o) assert.deepEqual(q, [1, true, false, true]); assert.equal(o.length, 6);
});
test('nagliligpit: with everything packed you and Mars can still reach every place, and nobody is stuck', async () => {
  const o = await run(`const bad=[];for(let m=1;m<64;m+=m<8?1:11){MK.packs.forEach((o,i)=>MK.fold(o,m>>i&1));nav();for(const[x,z]of[...hides.filter(hon).map(h=>[h.ox,h.oz]),...POINTS]){const e=path(...(hyp(x,z-6.8)<1?[0,-7.6]:[0,6.8]),x,z).at(-1);if(!e||hyp(e[0]-x,e[1]-z)>1)bad.push([m,x,z])}for(const n of npcs)if(solids.some(s=>s.k!='tao'&&firm(s)&&n.x>s.x0&&n.x<s.x1&&n.z>s.z0&&n.z<s.z1))bad.push(n.id)}MK.packs.forEach(o=>MK.fold(o,1));nav();const wall=MK.packs.flatMap(o=>o.s).map(s=>{P.x=(s.x0+s.x1)/2;P.z=s.z0-.6;for(let i=0;i<40;i++){P.z+=.03;push3()}return P.z>s.z0});return{bad,open:wall}`);
  assert.deepEqual(o.bad, []); assert.ok(o.open.length == 4);
});
test('nagliligpit: the map marks what is about to go, then drops it', async () => {
  const o = await run(`const px_=()=>{const c=$('map').getContext('2d').getImageData(0,0,280,280).data;let r=0;for(let i=0;i<c.length;i+=4)if(c[i]==255&&c[i+1]==90&&c[i+2]==61)r++;return r};const o=MK.packs[0];P.x=o.h.ox;P.z=o.h.oz+2;mini(0);const a=px_(),k0=mKey;o.h.wn=1;mini(.2);const c=px_();MK.fold(o,1);mini(.2);return{a,c,d:px_(),key:k0!=mKey}`); assert.equal(o.a, 0); assert.ok(o.c > 20, o.c + ' red pixels'); assert.equal(o.d, 0); assert.equal(o.key, true);
});

/* hiding */
test('hiding: from every spot you can see out, nothing sits in front of your eyes', async () => {
  const o = await run(`away();const bad=[],rc=new T.Raycaster(),ms=[];DK[1].updateMatrixWorld(true);DK[1].traverse(m=>{if(m.isMesh&&m.visible)ms.push(m)});hides.forEach((h,i)=>{enter(h);step(1);cam.updateMatrixWorld();let open_=0;for(const a of[-.5,-.25,0,.25,.5]){const y=P.y0+a;rc.set(cam.position,new T.Vector3(-Math.sin(y),0,-Math.cos(y)));rc.far=1;if(!rc.intersectObjects(ms,false).length)open_++}if(open_<4)bad.push([i,h.n,h.x,h.z,open_])});hidden=null;return bad`); assert.deepEqual(o, []);
});
test('hiding: each kind of spot has its own view, and all of them have a button and a name', async () => {
  const o = await run(`away();const L={};for(const h of hides){hidden=null;uiHide();P.x=h.ox;P.z=h.oz;P.yaw=Math.atan2(-(h.x-P.x),-(h.z-P.z));step(1);const t=findTarget();L[h.n]=L[h.n]||{ok:0,n:0,bg:''};L[h.n].n++;if(t&&t.t=='hide')L[h.n].ok++;enter(h);L[h.n].bg=getComputedStyle($('hide')).backgroundImage}hidden=null;uiHide();return L`);
  for (const k in o) { assert.equal(o[k].ok, o[k].n, k); assert.ok(o[k].bg.includes('gradient'), k) } assert.ok(new Set(Object.values(o).map(q => q.bg)).size >= 6); assert.notEqual(o['ilalim ng mesa ng isda'].bg, o['ilalim ng mesa ng gulay'].bg);
});
test('hiding: silip is survivable in every spot of the market, at every level of anger', async () => {
  const one = al => run(`const bad=[];for(const[i,h]of hides.entries()){mode='play';G.done=false;enter(h);G.heat=.2;G.guest=G.t=0;G.ang=[0,30,60,90][${al}];G.al=${al};A.stun=0;A.st='look';const q=POINTS.filter(q=>hyp(q[0]-h.ox,q[1]-h.oz)>6).sort((a,b)=>hyp(a[0]-h.ox,a[1]-h.oz)-hyp(b[0]-h.ox,b[1]-h.oz))[0];A.x=q[0];A.z=q[1];suStart('silip');let w=0,ph=0;for(let k=0;k<1500&&mode=='play'&&(A.su||w++<200);k++){inp.breath=nd()<3.5;tick(1/30);ph=ph||A.su&&A.su.ph}if(mode!='play'||!hidden||!ph)bad.push([h.n,i,mode,!!hidden,ph])}inp.breath=false;hidden=null;return bad`);
  for (let al = 0; al < 4; al++) assert.deepEqual(await one(al), [], 'anger ' + al);
});

/* Mars in the market */
test('trail: in a chase she follows your running, not your walking, and noise covers it', async () => {
  const o = await run(`const go=(run,cov,far)=>{A.stun=0;A.st='chase';A.saw=false;A.lost=2;A.x=-12;A.z=-9;P.x=far?12:-12;P.z=far?-3:-14.8;P.run=run;G.fireOn=cov?5:0;hidden=null;A.lx=A.lz=0;const q=solid(-12,-12,8,.2,true);A.dis=99;nenaTick(1/60);solids.pop();G.fireOn=0;return A.lost<1};return[go(1),go(0),go(1,1),go(1,0,1)]`); assert.deepEqual(o, [true, false, false, false]);
  assert.equal(await run(`P.run=1;hidden=null;return trail(3)`, 0), false);
});
test('speed: on no level is she faster than you can run', async () => {
  for (const l of [0, 1, 2]) for (const r of [1]) { const v = await run(`let mx=0;for(const a of[0,30,60,90]){G.ang=a;G.al=[0,30,60,90].indexOf(a);A.stun=0;A.lg=null;G.t=150;A.mad=.35;A.st='chase';A.run=9;A.lost=0;A.x=0;A.z=-6;P.x=0;P.z=-14;A.lx=0;A.lz=-14;A.path=[];nenaTick(1/60);mx=Math.max(mx,A.v)}return mx`, r, l); assert.ok(v > 5 && v < 7.7, 'level ' + l + ': ' + v) }
});
test('surprises: only the two that fit an open place, and sulpot follows its rules', async () => {
  const o = await run(`const k=new Set();for(let i=0;i<40;i++){reset();mode='play';G.intro=false;A.first=false;G.pl=[];if(i%2)enter(hides[i]);else{P.x=12;P.z=11.8}A.st='roam';A.x=0;A.z=-15.6;A.list=[[0,-15.6]];G.sn=0;supr(1/60);if(A.su)k.add(A.su.k)}let jumps=0;const bad=new Set();for(let i=0;i<100;i++){G.t=0;mode='play';G.done=false;hidden=null;A.stun=0;const a=pick(POINTS),e=pick(POINTS.filter(q=>hyp(q[0]-a[0],q[1]-a[1])>14));P.x=a[0];P.z=a[1];A.x=e[0];A.z=e[1];A.st='look';A.see=0;suStart('sulpot');for(let k=0;k<400&&A.su&&mode=='play';k++){const x=A.x,z=A.z,v=sees(x,z,P.x,P.z);tick(1/30);if(hyp(A.x-x,A.z-z)>1.5){jumps++;if(v)bad.add('was seen');if(sees(A.x,A.z,P.x,P.z))bad.add('in sight');if(nd()<7)bad.add('too close');if(!free(A.x,A.z))bad.add('wall')}}}return{k:[...k].sort(),jumps,bad:[...bad]}`); assert.deepEqual(o.k, ['silip', 'sulpot']); assert.deepEqual(o.bad, []); assert.ok(o.jumps > 25, o.jumps + ' jumps');
});
test('falling: 400 slips anywhere in the market, normal and SAGAD size, she never lies inside a stall', async t => {
  const o = await run(`const v=new T.Vector3(),W_=solids.filter(s=>s.see),skip=new Set([nm.cone]);nm.li.traverse(o=>skip.add(o));const deep=()=>{nm.updateMatrixWorld(true);let mx=0;nm.traverse(o=>{if(!o.isMesh||skip.has(o)||o.material.transparent)return;for(let q=o;q&&q!=sc;q=q.parent)if(!q.visible)return;const n=o.geometry.attributes.position,st=Math.max(1,n.count/90|0);for(let i=0;i<n.count;i+=st){v.fromBufferAttribute(n,i).applyMatrix4(o.matrixWorld);if(v.y>2.1||v.y<.02)continue;for(const s of W_)if(v.x>s.x0&&v.x<s.x1&&v.z>s.z0&&v.z<s.z1)mx=Math.max(mx,Math.min(v.x-s.x0,s.x1-v.x,v.z-s.z0,s.z1-v.z))}});return mx};let n=0,bad=0;while(n<400){const i=R()*GX*GZ|0;if(blocked[i])continue;n++;nm.scale.setScalar(n%4?1.08:1.6);A.x=px(i%GX);A.z=pz(i/GX|0);A.yaw=R()*6.28;A.st='chase';A.stun=0;A.bx=null;P.x=A.x+6;P.z=A.z;stun('slip',3.4);for(let q=0;q<30;q++){T0+=1/30;nenaTick(1/30);animNena(T0,0)}if(deep()>.05)bad++}nm.scale.setScalar(1.08);return{n,bad}`); t.diagnostic(JSON.stringify(o)); assert.ok(o.bad / o.n <= .03, JSON.stringify(o));
});

/* people */
test('Marites walks her whole round of the plaza without entering a stall, and still tells on you', async () => {
  const o = await run(`mar();away();enter(hides[0]);const m=npcs[4],seen=new Set();let bad=0,mv=0;for(let i=0;i<60*150;i++){G.heat=0;A.wait=1e9;const x=m.x,z=m.z;m.wt=Math.min(m.wt,.2);marites(1/60);mv=Math.max(mv,hyp(m.x-x,m.z-z));MK.walk.forEach((w,k)=>{if(hyp(m.x-w[0],m.z-w[1])<.8)seen.add(k)});if(solids.some(s=>firm(s)&&m.x>s.x0&&m.x<s.x1&&m.z>s.z0&&m.z<s.z1))bad++}hidden=null;uiHide();m.x=0;m.z=7.4;m.path=[];m.g.rotation.y=PI/2;m.ry=PI/2;m.wt=9;G.mar=-1;P.x=4;P.z=7.4;marites(1/60);return{seen:seen.size,all:MK.walk.length,bad,mv,tell:[$('banner').textContent,A.st,m.point>0]}`);
  assert.equal(o.seen, o.all); assert.equal(o.bad, 0); assert.ok(o.mv < .06); assert.deepEqual(o.tell, ['SUMBONG!', 'look', true]);
});
test('vendors: all four can be talked to, give their gift, and say where Mars is', async () => {
  const o = await run(`away();const out=[];for(const n of npcs.slice(0,4)){let ok=0;for(let a=0;a<12;a++){P.x=n.x+Math.cos(a/2)*1.3;P.z=n.z+Math.sin(a/2)*1.3;if(!free(P.x,P.z))continue;P.yaw=Math.atan2(-(n.x-P.x),-(n.z-P.z));const t=findTarget();if(t&&t.o==n)ok++}const g=[G.candy,G.peel,G.throws,G.soda].join();chat(n);$('opts').children[0].click();$('opts').children[0].click();out.push([n.id,ok>0,g!=[G.candy,G.peel,G.throws,G.soda].join(),mode]);mode='play'}const W=new Set();for(let x=-18;x<=18;x+=1.5)for(let z=-20;z<=20;z+=1.5){A.x=x;A.z=z;W.add(where())}return{out,W:[...W]}`);
  assert.deepEqual(o.out.map(q => q.slice(1)), Array(4).fill([true, true, 'play'])); assert.equal(o.W.length, 10); for (const w of o.W) assert.match(w, /^nasa /);
});
test('Buboy and the crowds work here too', async () => {
  const o = await run(`bub();away();P.x=0;P.z=6.8;BO.x=0;BO.z=10.4;BO.yaw=PI;BO.wait=5;step(70);const f=BO.st;tao();G.tao=-1;A.st='roam';A.wait=1e9;const q=crowdS[0];P.x=q.x0-1;P.z=q.z0;inp.run=true;P.sta=1;inp.mz=-1;let c=0;for(let i=0;i<40;i++){step();if($('banner').textContent.includes('NAPANSIN'))c=1}inp.run=false;inp.mz=0;return{f,c,n:crowdS.length,shut:crowdS.every(q=>!q.open)}`); assert.deepEqual(o, { f: 'follow', c: 1, n: 3, shut: true });
});

/* endings, items, screen */
test('caught anywhere: she always has room to stand in front of you, and a palusot puts you back', async () => {
  const o = await run(`const bad=[];let n=0;const L=[...hides.map(h=>[h.ox,h.oz]),...POINTS,MK.start.p];for(const[x,z]of L){n++;reset();mode='play';G.intro=false;G.pal=1;P.x=x;P.z=z;P.yaw=R()*6.28;push3();A.x=x+1;A.z=z;caught();const dark=!!dark_;for(let i=0;i<200&&mode=='caught';i++)tick(1/60);if(mode!='sing'){bad.push([x,z,mode]);continue}const w=roomAt(P.yaw);if(!dark&&w<1.3)bad.push([x,z,'room '+w]);sg.p=sg.c;note();for(let i=0;i<110;i++)tick(1/60);if(mode!='play'||!DK[1].visible||town.visible||vm.visible)bad.push([x,z,'after',mode])}lightsOn();return{n,bad}`); assert.ok(o.n > 60); assert.deepEqual(o.bad, []);
});
test('winning: nothing stands between you and her store, the words fit, and round 3 opens in its own place', async () => {
  const o = await run(`const line=solids.filter(s=>s.k!='mars'&&s.x1>-.7&&s.x0<.7&&s.z1>-16.4&&s.z0<-8.9).map(s=>s.k);G.t=179.99;tick(1/30);const m=[mode];for(let i=0;i<400&&mode=='win';i++)tick(1/60);const b_=$('banner').textContent;m.push(mode);while(mode=='talk'){const a=$('opts').children[0];a.click()}m.push(mode);for(let i=0;i<500&&mode=='party';i++)tick(1/60);m.push(mode);$('next').click();if(pending){const f=pending;pending=null;f()}return{line,b_,m,cr,mk:DK[1].visible,sk:DK[2].visible}`);
  assert.deepEqual(o.line, []); assert.equal(o.b_, 'SARADO NA ANG PALENGKE!'); assert.deepEqual(o.m, ['win', 'talk', 'party', 'end']); assert.equal(o.cr, 2); assert.equal(o.mk, false); assert.equal(o.sk, true);
});
test('items: thrown ones never leave the market, and every item lands where you can get it', async () => {
  const o = await run(`away();const bad=[];for(let i=0;i<120;i++){const q=pick(POINTS);P.x=q[0];P.z=q[1];P.yaw=R()*6.28;P.pitch=.9;G.shot=null;G.toot=null;fling(i%2?'candy':'throws');for(let k=0;k<200&&G.shot;k++){mode='play';G.done=false;tick(1/60);if(G.shot&&(Math.abs(G.shot.x)>BX||Math.abs(G.shot.z)>BZ))bad.push([G.shot.x,G.shot.z])}if(G.shot)bad.push('still flying');A.st='roam';A.wait=1e9;mode='play';G.done=false}for(let i=0;i<40;i++){reset();for(const q of items)if(!free(q.x,q.z))bad.push([q.k,q.x,q.z])}mode='play';return bad`); assert.deepEqual(o, []);
});
test('words: nothing in round 2 still talks about the tiangge or the street', async () => {
  const o = await run(`return JSON.stringify([RS[1],TIP[1],LN[1],PH[1].map(q=>[q[1],q[3]])])`); assert.doesNotMatch(o, /tiangge|kalsada|mga ilaw/i); assert.match(o, /PALENGKE/);
});
test('home: each round shows its place first, then the occasion', async () => {
  const q = await still(await open(b, s.url, { width: 390, height: 844, tb: 2 }));
  assert.deepEqual(await q.evaluate(() => [...document.querySelectorAll('#rds button')].map(b => [b.querySelector('.rp').textContent, b.querySelector('.rn').textContent])), [['Barangay', 'Bagong Taon'], ['Palengke', 'Sweldo'], ['Eskwelahan', 'Kuwentahan'], ['Barangay', 'Naka-lock'], ['Barangay', 'Naka-lock']]);
  assert.match(await q.locator('#rds button').nth(1).getAttribute('aria-label'), /Round 2: Palengke, Sweldo/); assert.deepEqual(q.errors, []); await q.context().close();
});
test('speed: the market is no heavier to draw than the street rounds', async t => {
  const one = r => run(`ren.setSize(740,360,false);const c=[],k=[];for(const q of POINTS)for(let a=0;a<6;a++){cam.position.set(q[0],1.6,q[1]);cam.rotation.set(0,a*PI/3,0);cam.updateMatrixWorld();ren.render(sc,cam);c.push(ren.info.render.calls);k.push(ren.info.render.triangles)}const av=a=>a.reduce((x,y)=>x+y)/a.length;return{calls:av(c),tris:av(k)}`, r);
  const m = await one(1), o = [await one(0), await one(3), await one(4)]; t.diagnostic(JSON.stringify({ m, o })); assert.ok(m.calls <= .75 * Math.min(...o.map(q => q.calls))); assert.ok(m.tris <= 1.15 * Math.max(...o.map(q => q.tris)));
});
