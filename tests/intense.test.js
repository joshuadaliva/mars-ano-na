const { test, before, after } = require('node:test'), assert = require('node:assert'), { serve, launch, open } = require('./helper');
let s, b, p; const ui = { width: 740, height: 360 };
before(async () => { s = await serve(); b = await launch(); p = await open(b, s.url, { ...ui, tb: 5 }); await p.evaluate(() => { window.requestAnimationFrame = () => 0 }); await p.waitForTimeout(200) });
after(async () => { assert.deepEqual(p.errors, []); await b.close(); s.close() });
// fresh round, already past the intro, nobody else around
const START = (r = 0, l = 1) => `setLv(${l});cr=${r};world();reset();mode='play';hidden=null;G.intro=false;A.first=false;A.list=[[0,-15]];A.wait=0;A.say=99;G.sn=1e9;G.fire=1e9;G.amp=1e9;G.pl=[];const step=(n=1)=>{for(let i=0;i<n;i++)tick(1/60)},put=(px_,pz_,ax,az)=>{P.x=px_;P.z=pz_;A.x=ax;A.z=az;A.yaw=Math.atan2(px_-ax,pz_-az);A.st='chase';A.lost=0;A.stun=0;A.sk='';A.lg=P.ds=null;A.dg=0;A.lx=px_;A.lz=pz_;A.path=[];A.re=0};`;
const run = (code, r, l) => p.evaluate(q => __e(q), `(()=>{${START(r, l)}${code}})()`);

/* random events */
test('events: 300 schedules per round keep every rule', async () => {
  for (let r = 0; r < 5; r++) {
    const o = await run(`const core=PH[cr].slice(0,4).map(q=>q[1]),bad=[],orders=new Set(),first=new Set(),ex=new Set();for(let i=0;i<300;i++){const q=plan();const t=q.map(e=>e[0]);if(q.length!=(cr?7:6))bad.push('count');if(!core.every(c=>q.some(e=>e[1]==c)))bad.push('missing');if(new Set(q.map(e=>e[1])).size!=q.length)bad.push('twice');if(t[0]<24||t[t.length-2]>138.01)bad.push('range');for(let k=1;k<t.length-1;k++)if(t[k]-t[k-1]<12.99)bad.push('gap');const z=q[q.length-1];if(z[0]!=150||z[1]!='SAGAD MODE')bad.push('sagad');if(q.find(e=>e[1]=='si Buboy')[0]<45)bad.push('buboy early');orders.add(q.map(e=>e[1]).join());first.add(q[0][1]);q.forEach(e=>core.includes(e[1])||ex.add(e[1]))}return{bad:[...new Set(bad)],orders:orders.size,first:first.size,ex:ex.size}`, r);
    assert.deepEqual(o.bad, [], 'round ' + (r + 1)); assert.ok(o.orders > 40, 'only ' + o.orders + ' orders'); assert.ok(o.first >= 4); assert.equal(o.ex, r == 4 ? 5 : 4);
  }
});
test('events: the next game never opens with the same event', async () => {
  assert.equal(await run(`let same=0;for(let i=0;i<200;i++){const a=plan();first_=a[0][1];same+=plan()[0][1]==first_}first_='';return same`), 0);
});
test('events: every event runs once, on time, in all rounds, and the sign does not spoil it', async () => {
  for (let r = 0; r < 5; r++) {
    const o = await run(`G.pl=plan();const want=G.pl.map(q=>q[1]),seen=[],late=[],signs=new Set();G.pl=G.pl.map(q=>[q[0],q[1],q[2]==sagad?sagad:()=>{seen.push(q[1]);late.push(G.t-q[0]);q[2]()},q[3]]);while(G.t<149){hidden=hides[0];P.danger=0;G.heat=0;A.stun=5;G.done=false;const g=goal();signs.add(g.startsWith('Susunod')?'named:'+(NEXT()[1]):g.startsWith('Ampao')?'':g);tick(1/30);if(mode!='play')mode='play'}hidden=null;return{want,seen,late:Math.max(...late),signs:[...signs].filter(Boolean)}`, r);
    assert.deepEqual(o.seen, o.want.slice(0, -1)); assert.ok(o.late < .1); assert.deepEqual(o.signs.filter(q => q.startsWith('named')), ['named:SAGAD MODE']); assert.ok(o.signs.includes('May paparating!'));
  }
});
test('event patay-ilaw: 10 s of dark, flashlight dead, then back (with and without power)', async () => {
  for (const pow of [0, 1]) {
    const o = await run(`if(${pow}){G.pow=1e9;power(true)}A.stun=1e9;A.sk='react';patay();step(5);const on0=bulbs.visible,l0=P.lamp;lampKey();step(2);const l1=P.lamp,h1=redE.visible;step(620);return{on0,l0,l1,h1,on:bulbs.visible,l:P.lamp,eyes:redE.visible}`);
    assert.deepEqual(o, { on0: false, l0: false, l1: false, h1: true, on: !!pow, l: true, eyes: false });
  }
});
test('event aso: calls her to you, but fireworks cover it and it never breaks a chase', async () => {
  const o = await run(`A.x=0;A.z=-15;P.x=0;P.z=10;A.st='roam';aso();const a=A.st,near_=hyp(A.list[0][0]-P.x,A.list[0][1]-P.z);A.st='roam';G.fireOn=5;aso();const c=A.st;G.fireOn=0;A.st='chase';aso();return{a,near_,c,d:A.st}`);
  assert.equal(o.a, 'look'); assert.ok(o.near_ < 4); assert.equal(o.c, 'roam'); assert.equal(o.d, 'chase');
});
test('event ayuda: three items close to you', async () => {
  const o = await run(`P.x=0;P.z=0;const n=items.length;ayuda();return items.slice(n).map(i=>hyp(i.x,i.z))`); assert.equal(o.length, 3); assert.ok(o.every(d => d > 2 && d <= 18));
});

/* anger */
test('anger: what raises it, what lowers it, and its limits', async () => {
  const o = await run(`const d=f=>{const a=G.ang;f();return+(G.ang-a).toFixed(2)};A.x=0;A.z=0;P.x=3;P.z=0;const out={};A.st='roam';out.noise=d(()=>noise(1,1,9));A.st='roam';out.again=d(()=>noise(1,1,9));G.an=0;G.fireOn=5;out.covered=d(()=>noise(1,1,9));G.fireOn=0;G.ang=50;anger(0);out.candy=d(snack);A.stun=0;G.ang=5;out.floor=(anger(-50),G.ang);out.top=(anger(99),anger(99),G.ang);G.ang=0;G.al=0;G.intro=true;out.intro=d(()=>anger(20));G.intro=false;const w=d(()=>angerTick(10));out.time=w;return out`, 1);
  assert.equal(o.noise, 5); assert.equal(o.again, 0, 'one noise at a time'); assert.equal(o.covered, 0); assert.equal(o.candy, -15); assert.equal(o.floor, 0); assert.equal(o.top, 100); assert.equal(o.intro, 0); assert.equal(o.time, 1);
});
test('anger: slower on Chill and in round 1, faster on High blood', async () => {
  const v = []; for (const [r, l] of [[0, 1], [1, 0], [1, 1], [1, 2]]) v.push(await run('anger(10);return G.ang', r, l)); assert.deepEqual(v.map(x => +x.toFixed(1)), [8, 7.5, 10, 12]);
});
test('anger: four levels change speed, hearing, search and size, and the name does not flicker', async () => {
  const o = await run(`const L=[];for(const a of[0,25,55,85]){G.ang=a;G.al=0;anger(0);const al=G.al,h=hk();for(let i=0;i<200;i++)angerTick(1/60);G.ang=a;put(0,14,0,-10);A.run=0;nenaTick(1/60);const v=A.v;angerUI();L.push({al,h,v,sc:+nm.scale.x.toFixed(2),t:$('angt').textContent,w:[...$('ang').querySelectorAll('u')].map(u=>parseFloat(u.style.width))})}G.ang=56;G.al=2;anger(-3);const keep=G.al;anger(-5);return{L,keep,drop:G.al}`, 1);
  assert.deepEqual(o.L.map(q => q.al), [0, 1, 2, 3]); assert.deepEqual(o.L.map(q => q.t), ['Kalmado', 'Naiinis', 'Galit na', 'Sukdulan']);
  for (const k of ['h', 'v', 'sc']) for (let i = 1; i < 4; i++) assert.ok(o.L[i][k] > o.L[i - 1][k], k + ' level ' + i + JSON.stringify(o.L)); assert.deepEqual(o.L[2].w, [100, 100, 0, 0]); assert.equal(o.keep, 2); assert.equal(o.drop, 1);
});
test('anger: she is never faster than you can run, and SAGAD MODE keeps its own speed', async () => {
  const o = await run(`let mx=0;for(let l=0;l<3;l++)for(let c=0;c<5;c++){setLv(l);cr=c;G.ang=100;G.al=3;G.t=149;put(0,14,0,-14);A.run=11;A.mad=.35;nenaTick(1/60);mx=Math.max(mx,A.v)}cr=0;setLv(1);G.sagad=true;put(0,14,0,-14);G.al=0;nenaTick(1/60);const a=A.v;G.al=3;nenaTick(1/60);return{mx,same:Math.abs(a-A.v)<1e-9}`); assert.ok(o.mx < 7.7, 'top speed ' + o.mx); assert.ok(o.same);
});

/* Iwas! */
const wait = `const until=(f,n=300)=>{for(let i=0;i<n&&!f();i++)step();return f()};`;
test('iwas: tap in time and she misses, falls, and does not catch you', async () => {
  const o = await run(`${wait}put(0,0,0,-4);const shown=until(()=>G.dz),d0=nd(),vis=!$('iw').hidden,pad=getComputedStyle($('pad')).visibility;const ok=iwas(),x=P.x;until(()=>A.sk=='slip');const side=hyp(P.x-x,P.z);step(100);return{shown:!!shown,d0,vis,pad,ok,sk:A.sk,mode,side,hid:$('iw').hidden}`);
  assert.ok(o.shown && o.vis && o.ok); assert.equal(o.pad, 'hidden'); assert.ok(o.d0 > .95 && o.d0 < 1.76); assert.equal(o.sk, 'slip'); assert.equal(o.mode, 'play'); assert.ok(o.side > 1.1, 'moved ' + o.side); assert.ok(o.hid);
});
test('iwas: no tap, or a late tap, and she catches you', async () => {
  const o = await run(`${wait}put(0,0,0,-4);until(()=>G.dz);let n=0;while(G.dz&&mode=='play'){step();n++}const early=mode,late=iwas();until(()=>mode!='play');return{early,late,mode,secs:n/60}`); assert.equal(o.early, 'play', 'never caught while the ring is closing'); assert.equal(o.late, false); assert.equal(o.mode, 'caught'); assert.ok(Math.abs(o.secs - .8) < .05, o.secs + ' s');
});
test('iwas: time to tap by anger and difficulty', async () => {
  const o = await run(`const v=[];for(let l=0;l<3;l++){setLv(l);v.push([0,1,2,3].map(a=>{G.al=a;return+IWT().toFixed(2)}))}setLv(1);return v`); assert.deepEqual(o, [[.96, .84, .72, .6], [.8, .7, .6, .5], [.72, .63, .54, .45]]);
});
test('iwas: once per chase; a new chase or a palusot gives it back', async () => {
  const o = await run(`${wait}put(0,0,0,-4);until(()=>G.dz);iwas();until(()=>A.stun>0);A.stun=0;A.sk='';P.x=0;P.z=0;A.x=0;A.z=-4;A.lx=A.lz=0;A.st='chase';let again=false;for(let i=0;i<300&&mode=='play';i++){step();again=again||!!G.dz}const m=mode;mode='play';G.done=false;A.st='roam';A.list=[[0,-15]];P.x=17;P.z=17;step();const back=A.dg;return{again,m,back}`); assert.equal(o.again, false); assert.equal(o.m, 'caught'); assert.equal(o.back, 0);
});
test('iwas: you go where you push; with no push, where there is room; never into a wall', async () => {
  const o = await run(`${wait}const go=(mx,mz,w)=>{put(0,0,0,-4);P.yaw=PI;w&&w();until(()=>G.dz);inp.mx=mx;inp.mz=mz;const ok=iwas();inp.mx=inp.mz=0;const x=P.x,z=P.z;until(()=>A.sk=='slip');const r=[+(P.x-x).toFixed(1),ok,push3()||Math.min(...solids.filter(b=>!b.open).map(b=>hyp(P.x-clamp(P.x,b.x0,b.x1),P.z-clamp(P.z,b.z0,b.z1))))];G.dz=null;return r};
   const r=go(1,0),l=go(-1,0),wx=houses[1].X(4.6),k=Math.sign(wx),wall=()=>{P.x=wx-k*.45;A.x=P.x;P.z=houses[1].cz+2.4;A.z=P.z-4;A.lx=P.x;A.lz=P.z};return{r,l,free:go(0,0,wall),into:go(-k,0,wall),k}`);
  assert.ok(o.r[1] && o.l[1]); assert.ok(o.r[0] * o.l[0] < 0, JSON.stringify(o)); assert.ok(Math.abs(o.r[0]) > 1.1 && Math.abs(o.l[0]) > 1.1); for (const q of [o.free, o.into]) { assert.ok(q[1]); assert.ok(q[0] * o.k < -.8, 'away from the wall ' + JSON.stringify(o)); assert.ok(q[2] >= .27) }
});
test('iwas: no button when cornered, hidden, or on the other side of a wall', async () => {
  const o = await run(`const any=(n=200)=>{let v=false;for(let i=0;i<n&&mode=='play';i++){step();v=v||!!G.dz}mode='play';G.done=false;$('hud').className='';return v};const box=[solid(-.75,0,.6,9,true),solid(.75,0,.6,9,true)];put(0,0,0,-3);const corner=any();for(const q of box)solids.splice(solids.indexOf(q),1);
   put(0,0,0,-3);hidden=hides[0];const hid=any(60);hidden=null;const h=houses[1],w=h.X(4.6),k=Math.sign(w);put(w+k*.6,h.cz+3,w-k*.6,h.cz+3);A.stun=0;nenaTick(1/600);return{corner,hid,wall:!!G.dz}`); assert.deepEqual(o, { corner: false, hid: false, wall: false });
});
test('iwas: hiding, running clear or a candy hit while the ring closes cancels it safely', async () => {
  const o = await run(`${wait}put(0,0,0,-4);until(()=>G.dz);hidden=hides[0];step();const a=!!G.dz;hidden=null;put(0,0,0,-4);until(()=>G.dz);P.z=5;step();const b=!!G.dz,back=A.dg;put(0,0,0,-4);until(()=>G.dz);snack();step();return{a,b,back,c:!!G.dz,mode,ui:$('iw').hidden}`); assert.deepEqual(o, { a: false, b: false, back: 0, c: false, mode: 'play', ui: true });
});
test('iwas: works in SAGAD MODE, she gets up faster', async () => {
  const o = await run(`${wait}sagad();put(0,0,0,-6);until(()=>G.dz);const w=G.dz.w,ok=iwas();until(()=>A.sk=='slip');return{w,ok,st:A.s0}`); assert.ok(o.ok); assert.equal(o.w, .5); assert.equal(o.st, 1.3);
});
test('iwas: real finger tap, Space key, and pausing does not use up the time', async () => {
  await p.evaluate(q => __e(q), `(()=>{${START()}${wait}G.t=5;put(0,0,0,-4);until(()=>G.dz)})()`); const box = await p.locator('#iw').boundingBox(); assert.ok(box.width >= 90 && box.x + box.width <= 740 && box.y + box.height <= 360, JSON.stringify(box));
  await p.touchscreen.tap(box.x + box.width / 2, box.y + box.height / 2); await p.waitForFunction(() => __e('G.iw') == 1, null, { polling: 50, timeout: 4000 });
  await p.evaluate(q => __e(q), `(()=>{${START()}${wait}put(0,0,0,-4);until(()=>G.dz)})()`); await p.keyboard.press('Space'); assert.equal(await p.evaluate(() => __e('G.iw')), 1);
  const o = await run(`${wait}put(0,0,0,-4);until(()=>G.dz);const a=G.dz.t;pause();step(200);const b=G.dz&&G.dz.t,h=$('iw').hidden;return{a,b,h,mode}`); assert.equal(o.a, o.b); assert.ok(o.h); assert.notEqual(o.mode, 'play');
});

/* surprises */
const HID = i => `hidden=hides[${i}];P.x=hidden.x;P.z=hidden.z;P.y0=P.yaw=Math.atan2(-(hidden.ox-hidden.x),-(hidden.oz-hidden.z));uiHide();`;
test('silip: she stares at your hiding spot; hold your breath and she leaves, breathe and she catches you', async () => {
  const o = await run(`const go=hold=>{mode='play';G.done=false;${HID(0)}G.heat=0;P.breath=1;P.danger=0;A.stun=0;A.st='look';A.x=hidden.ox;A.z=hidden.oz;const pts=POINTS.map(q=>[...q,path(q[0],q[1],hidden.ox,hidden.oz).length]).filter(q=>hyp(q[0]-P.x,q[1]-P.z)>7).sort((a,b)=>hyp(a[0]-P.x,a[1]-P.z)-hyp(b[0]-P.x,b[1]-P.z))[0];A.x=pts[0];A.z=pts[1];suStart('silip');let stare=0,face=9;for(let i=0;i<1800&&mode=='play'&&A.su;i++){inp.breath=hold&&nd()<3.6;step();if(A.su&&A.su.ph){stare+=1/60;face=Math.min(face,Math.abs(Math.atan2(Math.sin(A.yaw-Math.atan2(P.x-A.x,P.z-A.z)),Math.cos(A.yaw-Math.atan2(P.x-A.x,P.z-A.z)))))}}for(let i=0;i<240&&mode=='play';i++){inp.breath=hold&&nd()<3.6;step()}inp.breath=false;return{mode,stare,face,d:nd()}};const a=go(true),b=go(false);hidden=null;return{a,b}`);
  assert.equal(o.a.mode, 'play', JSON.stringify(o)); assert.ok(o.a.stare > 2); assert.ok(o.a.face < .1); assert.ok(o.a.d > 4); assert.equal(o.b.mode, 'caught');
});
test('silip: survivable in every hiding spot, every level of anger', async t => {
  const o = await run(`const bad=[];for(let al=0;al<4;al++)for(const[i,h]of hides.entries()){if(!hon(h))continue;mode='play';G.done=false;hidden=h;P.x=h.x;P.z=h.z;P.y0=P.yaw=0;G.heat=.2;G.guest=G.t=0;houses.forEach(q=>q.locked=false);P.breath=1;P.danger=0;G.ang=[0,30,60,90][al];G.al=al;A.stun=0;A.st='look';const q=POINTS.filter(q=>hyp(q[0]-h.ox,q[1]-h.oz)>6).sort((a,b)=>hyp(a[0]-h.ox,a[1]-h.oz)-hyp(b[0]-h.ox,b[1]-h.oz))[0];A.x=q[0];A.z=q[1];suStart('silip');let w=0,ph=0;for(let k=0;k<1500&&mode=='play'&&(A.su||w++<200);k++){inp.breath=nd()<3.5;tick(1/30);ph=ph||A.su&&A.su.ph}if(mode!='play'||!hidden||!ph)bad.push([al,h.n,i,mode,!!hidden,ph])}inp.breath=false;hidden=null;return bad`, 1); assert.deepEqual(o, []);
});
test('abang: waits outside every house, out of the doorway, then gives up', async () => {
  const o = await run(`const bad=[];for(const h of houses){G.t=0;mode='play';G.done=false;P.x=h.X(-1);P.z=h.cz;G.guest=0;hidden=null;A.stun=0;A.st='look';A.x=0;A.z=h.cz>0?-14:14;const o=outside(h);if(!o){bad.push([h.id,'no place']);continue}suStart('abang');let ph=0,w=0,q=path(A.x,A.z,o[0],o[1]).at(-1);if(hyp(q[0]-o[0],q[1]-o[1])>1)bad.push([h.id,'unreachable']);for(let k=0;k<1200&&A.su;k++){G.guest=0;tick(1/30);if(A.su&&A.su.ph){ph=1;w+=1/30;if(Math.abs(A.x-h.cx)<4.6&&Math.abs(A.z-h.cz)<4)bad.push([h.id,'inside'])}}if(!ph||w<5.5||w>9.6||A.su)bad.push([h.id,ph,w,!!A.su,A.st])}return bad`); assert.deepEqual(o, []);
});
test('abang: walk out and she sees you', async () => {
  assert.equal(await run(`const h=houses[1];P.x=h.X(-1);P.z=h.cz;A.st='look';A.x=0;A.z=-8;suStart('abang');for(let k=0;k<900&&!(A.su&&A.su.ph);k++){G.guest=0;tick(1/30)}const d=A.su.o[2],k=Math.sign(d.x-h.cx);P.x=d.x+k*2.6;P.z=d.z+.3;step(90);return A.st`), 'chase');
});
test('sulpot: 200 times, she only moves unseen, never lands next to you, never in a wall', async t => {
  const o = await run(`let jumps=0;const bad=new Set();for(let i=0;i<200;i++){G.t=G.guest=0;mode='play';G.done=false;hidden=null;A.stun=0;const a=pick(POINTS.filter(q=>Math.abs(q[0])>10||1));P.x=a[0];P.z=a[1];const c=POINTS.filter(q=>hyp(q[0]-a[0],q[1]-a[1])>14);const e=pick(c);A.x=e[0];A.z=e[1];A.st='look';A.see=0;suStart('sulpot');for(let k=0;k<400&&A.su&&mode=='play';k++){const x=A.x,z=A.z,v=sees(x,z,P.x,P.z);tick(1/30);if(hyp(A.x-x,A.z-z)>1.5){jumps++;const d=nd();if(v)bad.add('was seen');if(sees(A.x,A.z,P.x,P.z))bad.add('lands in sight');if(d<7||d>13.5)bad.add('distance '+d);if(blocked[cj(A.z)*GX+ci(A.x)])bad.add('wall')}}}return{jumps,bad:[...bad]}`); t.diagnostic(o.jumps + ' jumps'); assert.deepEqual(o.bad, []); assert.ok(o.jumps > 60);
});
test('sulpot: she jumps out with BULAGA! and you get a moment to react', async t => {
  const o = await run(`let bul=0,n=0,fast=0;for(let i=0;i<60;i++){G.t=G.guest=0;mode='play';G.done=false;hidden=null;A.stun=0;const a=pick(POINTS);P.x=a[0];P.z=a[1];const c=POINTS.filter(q=>hyp(q[0]-a[0],q[1]-a[1])>14&&!sees(q[0],q[1],a[0],a[1]));if(!c.length)continue;n++;const e=pick(c);A.x=e[0];A.z=e[1];A.st='look';A.see=0;$('banner').textContent='';suStart('sulpot');let at=-1;for(let k=0;k<500&&mode=='play';k++){tick(1/30);if(at<0&&$('banner').textContent=='BULAGA!'){at=k;bul++}if(at>=0&&A.st=='chase'){if((k-at)/30<.69)fast++;break}if(!A.su&&at<0)break}}return{n,bul,fast}`); t.diagnostic(`${o.bul} of ${o.n}`); assert.ok(o.bul / o.n > .6, JSON.stringify(o)); assert.equal(o.fast, 0);
});
test('silip: she stands far enough for you to see her face', async () => {
  assert.deepEqual(await run(`const bad=[];for(const[i,h]of hides.entries()){if(!hon(h))continue;hidden=h;suStart('silip');const s=A.su.s,q=[h.x+(h.ox-h.x)*(h.t=='bed'?.3:.42),h.z+(h.oz-h.z)*(h.t=='bed'?.3:.42)],e=hyp(s[0]-q[0],s[1]-q[1]);if(e<.9||e>2.6)bad.push([i,h.n,+e.toFixed(2)]);A.su=null}hidden=null;return bad`, 1), []);
});
test('surprises: never during the intro, a chase, a torotot or SAGAD; never the same one twice when there is a choice', async () => {
  const o = await run(`const t=f=>{A.su=null;G.sn=0;A.st='roam';A.stun=0;G.toot=null;G.sagad=G.intro=false;A.first=false;hidden=null;P.x=0;P.z=15;A.x=16;A.z=-14;A.vis=false;f&&f();supr(1/60);const r=A.su&&A.su.k;A.su=null;return r};const h=houses[1],inn=()=>{const s=hides.find(q=>q.h==1);hidden=s;P.x=s.x;P.z=s.z};
   const r={free:t(),intro:t(()=>G.intro=true),first:t(()=>A.first=true),chase:t(()=>A.st='chase'),toot:t(()=>G.toot={}),sagad:t(()=>G.sagad=true),early:t(()=>G.sn=5),seen:t(()=>{A.x=0;A.z=-14})};const pair=new Set();for(let i=0;i<40;i++){const was=G.sl,k=t(inn);if(k==was)pair.add('twice');pair.add(k)}r.pair=[...pair].sort();hidden=null;return r`);
  assert.deepEqual(o, { free: 'sulpot', intro: null, first: null, chase: null, toot: null, sagad: null, early: null, seen: null, pair: ['abang', 'silip'] });
});
test('surprises: she is off the map and silent, and a torotot still pulls her away', async () => {
  const o = await run(`let n=0;const k=S.step;S.step=(v,p,m)=>{if(m)n++};P.x=0;P.z=0;P.yaw=0;hidden=null;const h=houses[1];P.x=h.X(-1);P.z=h.cz;A.st='look';A.x=0;A.z=-8;suStart('abang');step(120);const quiet=n;A.su=null;A.list=[[0,8]];A.path=[];A.wait=0;step(120);const loud=n;S.step=k;A.x=0;A.z=0;suStart('abang');G.toot={x:4,z:4,t:5,n:0,ok:false};step(10);return{quiet,loud:loud>0,su:!!A.su,st:A.st,l:A.list[0]}`); assert.equal(o.quiet, 0); assert.ok(o.loud); assert.equal(o.su, false); assert.equal(o.st, 'look'); assert.deepEqual(o.l, [4, 4]);
});

/* everything together */
test('a new round starts clean', async () => {
  const o = await run(`sagad();patay();G.dz={t:1,w:1};A.su={k:'silip'};iwUI();reset();mode='play';step(2);angerUI();return{ang:G.ang<1,al:G.al,bo:G.bo,dz:G.dz,su:A.su,lg:A.lg,sc:+nm.scale.x.toFixed(2),eyes:redE.visible,iw:$('iw').hidden,dzc:$('hud').className,l:P.lamp}`); assert.deepEqual(o, { ang: true, al: 0, bo: 0, dz: null, su: null, lg: null, sc: 1.08, eyes: false, iw: true, dzc: '', l: true });
});
test('screen: the meter, clock, distance and Iwas! button never overlap or leave the screen', async () => {
  const q = await open(b, s.url, { ...ui, tb: 5 }), bad = [];
  await q.evaluate(() => { window.requestAnimationFrame = () => 0 }); await q.waitForTimeout(150);
  for (const [width, height] of [[568, 320], [640, 360], [667, 375], [740, 360], [844, 390], [932, 430], [1024, 768]]) {
    await q.setViewportSize({ width, height }); await q.waitForTimeout(80);
    for (const mad of [0, 1]) {
      const o = await q.evaluate(c => __e(c), `(()=>{${START(4)}G.t=${mad ? 160 : 100};size();$('title').hidden=true;G.ang=60;anger(0);if(${mad})sagad();put(0,0,0,-4);for(let i=0;i<300&&!G.dz;i++)step();for(let i=0;i<8;i++)step();const r=id=>{const b=$(id).getBoundingClientRect();return[b.left,b.top,b.right,b.bottom]};const a=$('ang').querySelector('p');return{cash:r('cash'),clock:r('clock'),gap:r('gap'),iw:r('iw'),stick:r('stick'),tr:r('tr'),cut:a.scrollWidth-a.clientWidth}})()`);
      const hit = (a, b) => a[0] < b[2] - 1 && b[0] < a[2] - 1 && a[1] < b[3] - 1 && b[1] < a[3] - 1;
      for (const [a, c] of [['cash', 'clock'], ['cash', 'stick'], ['iw', 'gap'], ['iw', 'stick'], ['gap', 'tr'], ['gap', 'clock']]) if (hit(o[a], o[c])) bad.push([width, mad, a, c, o[a], o[c]].join(' '));
      for (const k of ['cash', 'gap', 'iw']) if (o[k][0] < 0 || o[k][1] < 0 || o[k][2] > width || o[k][3] > height || o[k][2] - o[k][0] < 10) bad.push([width, mad, k, 'off screen', o[k]].join(' ')); if (o.cut > 0) bad.push(width + ' cut');
    }
  }
  assert.deepEqual(bad, []);
});
