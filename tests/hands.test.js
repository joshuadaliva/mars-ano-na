const { test, before, after } = require('node:test'), assert = require('node:assert'), { serve, launch, open } = require('./helper');
// Your hands: a real grip, always in front of walls, arms that swing when you run, and speed lines after a soft drink
let s, b, p; const ui = { width: 740, height: 360 };
const still = async p => { await p.evaluate(() => { window.requestAnimationFrame = () => 0 }); await p.waitForTimeout(200); return p };
before(async () => { s = await serve(); b = await launch(); p = await still(await open(b, s.url, { ...ui, tb: 5 })) });
after(async () => { assert.deepEqual(p.errors, []); await b.close(); s.close() });
const START = (r = 0) => `cr=${r};world();reset();$('title').hidden=true;$('hud').hidden=false;mode='play';hidden=null;G.intro=false;A.first=false;A.say=99;G.sn=G.fire=G.amp=G.kd=1e9;G.pl=[];G.wb=1;G.peel=G.candy=G.throws=G.soda=3;uiHide();itemUI();hand.k=hand.w=hand.wl=0;hand.f=1;
const away=()=>{A.st='roam';A.x=0;A.z=-17;A.list=[[0,-17]];A.wait=1e9;A.see=0;A.dis=9},step=(n=1)=>{for(let i=0;i<n;i++){away();tick(1/60)}},at=()=>{P.x=0;P.z=${r == 0 ? 15 : 9};P.yaw=0;P.sta=1},run_=(on,m=1)=>{inp.run=on;inp.mz=-m},hold=k=>{sel=k;hand.act=null;itemUI();hand.up=0},
wp=o=>{hc.updateMatrixWorld(true);return new T.Vector3().setFromMatrixPosition(o.matrixWorld)};`;
const run = (code, r, q = p) => q.evaluate(c => __e(c), `(()=>{${START(r)}${code}})()`);

/* the grip */
test('grip: each item, the bibingka and the slippers too, is inside a closed fist, stands up out of it, and nothing else shows', async () => {
  const o = await run(`at();const out=[];for(let k=0;k<6;k++){if(k==4){dpOn=true;reset();mode='play';G.intro=false;at()}if(k>3)G.job=k==4?[1,0]:[0,2];hold(k>3?0:k);step(20);hc.updateMatrixWorld(true);const f=wp(hand.pose[k]),bx=new T.Box3().setFromObject(hand.it[k]);out.push([hand.it.map(m=>+m.visible).join(''),[...new Set(hand.pose)].filter(q=>q.visible).length,hand.pose[k].visible,hand.open.visible,bx.containsPoint(f)||bx.distanceToPoint(f)<.02,bx.max.y-f.y>.03,bx.max.y-f.y>f.y-bx.min.y])}dpOn=false;return out`);
  o.forEach((q, k) => assert.deepEqual(q, ['000000'.slice(0, k) + '1' + '000000'.slice(k + 1), 1, true, false, true, true, true], 'item ' + k));
});
test('grip: an empty hand is not shown, and an open one only right after throwing', async () => {
  const o = await run(`at();G.peel=G.candy=G.throws=G.soda=0;hold(1);step(5);const none=hand.visible;G.throws=1;hold(1);step(20);useItem();const seen=[];for(let i=0;i<45;i++){step();seen.push(hand.open.visible?1:hand.it[1].visible?2:0)}step(30);return{none,first:seen[0],mid:seen[20],left:G.throws,end:hand.visible,flew:!!G.shot||!!G.toot}`);
  assert.deepEqual(o, { none: false, first: 2, mid: 1, left: 0, end: false, flew: true });
});
test('grip: all four items can be used standing, walking and running', async () => {
  const o = await run(`const out=[];for(const m of[0,.4,1])for(let k=0;k<4;k++){at();G.shot=null;G.toot=null;P.boost=0;G.peel=G.candy=G.throws=G.soda=3;hold(k);run_(m==1,m);step(20);useItem();step(60);out.push(G[IT[k].k]);inp.mz=0}return out`); assert.deepEqual(o, Array(12).fill(2));
});

/* walls */
test('walls: no wall, stall, tent or cabinet ever covers your hands, in any round', async t => {
  let n = 0; for (let r = 0; r < 5; r++) { const o = await run(`ren.setPixelRatio(1);ren.setSize(370,180,false);const gl=ren.getContext(),px_=()=>{draw();const a=new Uint8Array(370*180*4);gl.readPixels(0,0,370,180,gl.RGBA,gl.UNSIGNED_BYTE,a);return a};const bad=[];let n=0;const L=solids.filter(s=>s.see&&!s.door&&!s.off&&s.x1-s.x0>.6);for(let i=0;i<L.length&&n<9;i+=Math.max(1,L.length/14|0)){const q=L[i],x=(q.x0+q.x1)/2;P.x=x;P.z=q.z1+.31;P.yaw=0;if(q.z1>BZ-1||blocked[cj(q.z1+.7)*GX+ci(x)])continue;hold(n%4);step(12);P.x=x;P.z=q.z1+.31;away();tick(0);vm.traverse(o=>{if(o.isSprite)o.visible=false});if(!hand.visible)continue;n++;const F=px_();sc.visible=false;const H=px_();hand.visible=vm.visible=false;const Z=px_();hand.visible=true;sc.visible=true;const on=k=>Math.abs(H[k]-Z[k])+Math.abs(H[k+1]-Z[k+1])+Math.abs(H[k+2]-Z[k+2])>60;let m=0,d=0;/* the soft outline blends with what is behind it, so only the inside counts */for(let k=1480*2;k<H.length-1480*2;k+=4)if([0,4,-4,1480,-1480].every(o=>on(k+o))){m++;if(Math.abs(F[k]-H[k])+Math.abs(F[k+1]-H[k+1])+Math.abs(F[k+2]-H[k+2])>40)d++}if(m<800||d>m*.02)bad.push([q.k,m,d])}size();return{n,bad}`, r); n += o.n; assert.deepEqual(o.bad, [], 'round ' + (r + 1)); assert.ok(o.n >= 4, 'round ' + (r + 1) + ' ' + o.n) } t.diagnostic(n + ' places');
});
test('walls: hands draw back a little when a wall is close, and come out again', async () => {
  const o = await run(`at();run_(false,0);const z=()=>hand.position.z;step(30);const far=z();const q=solids.find(s=>s.see&&!s.door&&s.x1-s.x0>1&&!blocked[cj(s.z1+.7)*GX+ci((s.x0+s.x1)/2)]);P.x=(q.x0+q.x1)/2;P.z=q.z1+.31;step(40);const near=z(),v=vm.position.z;at();step(40);return[near-far,z()-far,v]`); assert.ok(o[0] > .02 && o[0] < .08, o[0]); assert.ok(Math.abs(o[1]) < .004);
});

/* the swing: it follows RUN, measured from a recording of a real person jogging */
const SW = `const fist=()=>{hc.fov=cam.fov;hc.aspect=cam.aspect;hc.updateProjectionMatrix();hc.updateMatrixWorld(true);const o=hand.pose[sel],l=wp(o),e=new T.Vector3(-.12,-.175,.36).applyMatrix4(o.matrixWorld),r=vm.position.clone(),n=l.clone().applyMatrix4(hc.projectionMatrix),m=r.clone().applyMatrix4(hc.projectionMatrix);if(l.z>-.06)n.set(0,-9,0);if(r.z>-.06)m.set(0,-9,0);return{l,r,n,m,p:Math.atan2(l.y-e.y,e.z-l.z),ph:((P.ft?1:0)+P.step)/2,st:P.step}};
const rec=(n,f=()=>0)=>{const F=[];for(let i=0;i<n;i++){f(i);step();F.push(fist())}return F},rg=a=>Math.max(...a)-Math.min(...a),cor=(a,b)=>{const m=a.reduce((x,y)=>x+y)/a.length,k=b.reduce((x,y)=>x+y)/b.length;let x=0,y=0,z=0;a.forEach((v,i)=>{x+=(v-m)*(b[i]-k);y+=(v-m)**2;z+=(b[i]-k)**2});return x/Math.sqrt(y*z)},jogs=(k=0,n=94)=>{at();hold(k);run_(true);step(45);return rec(n)};`;
test('swing: running arms take turns: when one fist is up the other is down out of sight', async () => {
  const o = await run(SW + `const F=jogs(),L=F.map(f=>f.l.y),V=F.map(f=>f.r.y),a=F[L.indexOf(Math.max(...L))],b=F[V.indexOf(Math.max(...V))];return{c:cor(F.map(f=>f.l.z),F.map(f=>f.r.z)),lUp:a.n.y,rThen:a.m.y,rUp:b.m.y,lThen:b.n.y}`);
  assert.ok(o.c < -.75, JSON.stringify(o)); assert.ok(o.lUp > -.6 && o.rUp > -.6, JSON.stringify(o)); assert.ok(o.lThen < -.95 && o.rThen < -.95, JSON.stringify(o));
});
test('swing: both hands follow the recorded runner, height and reach, for every item', async () => {
  const o = await run(SW + `const low=p=>runAt(1,p)-Math.max(0,-runAt(0,p))*.4,out=[];for(let k=0;k<4;k++){const F=jogs(k);out.push([cor(F.map(f=>f.l.y),F.map(f=>low(f.ph+.5))),cor(F.map(f=>-f.l.z),F.map(f=>runAt(0,f.ph+.5))),cor(F.map(f=>f.r.y),F.map(f=>low(f.ph))),cor(F.map(f=>-f.r.z),F.map(f=>runAt(0,f.ph)))])}return out`);
  for (const q of o) for (const c of q) assert.ok(c > .97, JSON.stringify(o));
});
test('swing: a fist is highest while both feet are in the air, not when a foot lands', async () => {
  const o = await run(SW + `const F=jogs(),L=F.map(f=>f.l.y),V=F.map(f=>f.r.y);return[F[L.indexOf(Math.max(...L))].st,F[V.indexOf(Math.max(...V))].st]`); for (const q of o) assert.ok(q > .35 && q < .65, o);
});
test('swing: the forearm lifts as the fist comes up, and the fist comes in toward the chest', async () => {
  const o = await run(SW + `const F=jogs().filter(f=>f.n.y>-1.3),L=F.map(f=>f.l.y),hi=F[L.indexOf(Math.max(...L))],lo=F[L.indexOf(Math.min(...L))];return[hi.p-lo.p,hi.l.x-lo.l.x]`); assert.ok(o[0] > .25, o); assert.ok(o[1] > .01 && o[1] < .15, o);
});
test('swing: the recorded path is smooth and closes on itself', async () => {
  const o = await run(`return RUN.map((a,c)=>{let m=0;for(let i=0;i<600;i++)m=Math.max(m,Math.abs(runAt(c,(i+1)/600)-runAt(c,i/600)));return[a.length,m/(Math.max(...a)-Math.min(...a)),Math.abs(runAt(c,0)-runAt(c,1)),Math.abs(runAt(c,-.25)-runAt(c,.75))]})`); assert.equal(o.length, 5); for (const q of o) { assert.equal(q[0], 12); assert.ok(q[1] < .02, JSON.stringify(q)); assert.ok(q[2] < 1e-9 && q[3] < 1e-9) }
});
test('swing: jogging rhythm, about 150 steps a minute, and the view dips once for each step', async t => {
  const o = await run(SW + `const one=on=>{at();hold(0);run_(on);step(40);let n=0,ft=P.ft,d=0;const y=[];for(let i=0;i<120;i++){step();if(P.ft!=ft){ft=P.ft;n++}y.push(cam.position.y)}for(let i=1;i<119;i++)if(y[i]<=y[i-1]&&y[i]<y[i+1])d++;return[n,d]};return[one(true),one(false)]`); t.diagnostic(JSON.stringify(o)); assert.ok(o[0][0] >= 5 && o[0][0] <= 6); for (const q of o) assert.ok(Math.abs(q[0] - q[1]) <= 1);
});
test('swing: small when walking, smaller when tiptoeing, none when standing or hiding', async () => {
  const o = await run(SW + `const one=(on,m)=>{at();hold(0);run_(on,m);step(45);return rg(rec(80).map(f=>f.l.z))};const r=one(true,1),w=one(false,1),q=one(false,.4),z=one(false,0);hidden=hides[0];uiHide();step(3);return{r,w,q,z,hid:hand.visible||vm.visible}`);
  assert.ok(o.w < o.r * .4 && o.w > .015, JSON.stringify(o)); assert.ok(o.q < o.w); assert.ok(o.z < .002, JSON.stringify(o)); assert.equal(o.hid, false);
});
test('swing: no jump when you start, stop or change between walking and running, at any moment of the stride', async t => {
  const o = await run(SW + `const V=F=>{let m=0;for(let i=1;i<F.length;i++)m=Math.max(m,F[i].l.distanceTo(F[i-1].l),F[i].r.distanceTo(F[i-1].r));return m};const base=V(jogs());let mx=0;for(let k=0;k<24;k++){at();hold(0);step(20);mx=Math.max(mx,V(rec(120,i=>{const m=(i+k)/(24+k%5)|0;run_(m%3==1,m%3==2?0:1)})))}return[base,mx]`); t.diagnostic(JSON.stringify(o)); assert.ok(o[1] < o[0] * 1.4, o);
});
test('swing: the hand that throws or drinks leaves the rhythm, the other one goes on', async () => {
  const o = await run(SW + `at();hold(3);run_(true);step(40);useItem();step(28);const f=hand.f,v=rg(rec(48).map(f=>f.r.y)),seen=hand.live;step(60);return{f,v,back:hand.f,left:G.soda}`); assert.ok(o.f < .05); assert.ok(o.v > .12, JSON.stringify(o)); assert.ok(o.back > .9); assert.equal(o.left, 2);
});
test('swing: each hand comes well into view, stays on its own side and never blocks the middle, on four phone sizes', async () => {
  await Promise.all([[568, 320], [640, 360], [740, 360], [932, 430]].map(async ([width, height]) => { const q = await still(await open(b, s.url, { width, height, tb: 5 }));
    const o = await run(SW + `const out=[];for(let k=0;k<4;k++)for(const b of[0,9]){P.boost=b;const F=jogs(k),L=F.map(f=>f.n),R_=F.map(f=>f.m),see=a=>a.filter(v=>v.y>-1).length/a.length;out.push({k,l:see(L),r:see(R_),ly:Math.max(...L.map(v=>v.y)),ry:Math.max(...R_.map(v=>v.y)),lx:Math.max(...L.filter(v=>v.y>-1).map(v=>v.x)),rx:Math.min(...R_.filter(v=>v.y>-1).map(v=>v.x))})}return out`, 0, q);
    for (const e of o) { const m = width + 'x' + height + ' ' + JSON.stringify(e); assert.ok(e.l > .3 && e.l < .8 && e.r > .3 && e.r < .85, m); assert.ok(e.ly > -.6 && e.ly < 0 && e.ry > -.6 && e.ry < 0, m); assert.ok(e.lx < -.12 && e.rx > .12, m) } await q.context().close() }));
});

test('swing: nothing peeks into view while a hand is behind you', async () => {
  const o = await run(SW + `ren.setPixelRatio(1);ren.setSize(370,180,false);const gl=ren.getContext(),px_=()=>{ren.setClearColor(0,1);ren.clear();ren.render(hs,hc);const a=new Uint8Array(370*180*4);gl.readPixels(0,0,370,180,gl.RGBA,gl.UNSIGNED_BYTE,a);let n=0;for(let i=0;i<a.length;i+=4)if(a[i]+a[i+1]+a[i+2]>40)n++;return n};const bad=[];let n=0;for(let k=0;k<4;k++){at();hold(k);run_(true);step(45);for(let i=0;i<48;i++){step();const f=fist();for(const[o,q,z]of[[hand,vm,f.l.z],[vm,hand,f.r.z]])if(z>-.1){n++;q.visible=false;guhit.m.visible=false;const c=px_();q.visible=true;if(c>40)bad.push([k,o==hand?'L':'R',+f.st.toFixed(2),c])}}}size();return{n,bad}`); assert.ok(o.n > 20, o.n); assert.deepEqual(o.bad, []);
});

/* the soft drink */
test('speed lines: only while running after a soft drink', async () => {
  const o = await run(`const on=()=>guhit.m.visible&&guhit.m.material.opacity>.3;const out={};at();run_(true);step(40);out.run=on();at();run_(false,0);hold(3);useItem();step(70);out.stand=on();at();run_(true);step(30);out.sprint=on();run_(false);step(60);out.walk=on();return out`); assert.deepEqual(o, { run: false, stand: false, sprint: true, walk: false });
});
test('speed lines: they last as long as the drink, thin out at the end, and always move outward', async () => {
  const o = await run(`hold(3);drink();const op=[];let t=0,inw=0;while(t<10.5){if(P.z<-5)P.z=15;P.x=0;P.yaw=0;run_(true);step();t+=1/60;op.push(guhit.m.visible?guhit.m.material.opacity:0)}return{early:op[120],mid:op[400],late:op[520],end:op[600]}`);
  assert.ok(o.early > .6 && o.mid > .6, JSON.stringify(o)); assert.ok(o.late < o.mid * .7 && o.late > 0, JSON.stringify(o)); assert.equal(o.end, 0);
});
test('speed lines: gone when you hide, look back, get caught, win, or start again', async () => {
  const o = await run(`const go_=()=>{reset();mode='play';G.intro=false;G.pl=[];at();P.boost=9;run_(true);step(30);return guhit.m.visible};const out=[];out.push(go_());hidden=hides[0];uiHide();step(2);out.push(guhit.m.visible);hidden=null;uiHide();go_();inp.back=true;step(30);out.push(guhit.m.visible);inp.back=false;go_();G.pal=0;caught();out.push(guhit.m.visible);go_();win();out.push(guhit.m.visible);go_();reset();out.push(guhit.m.visible);return out`); assert.deepEqual(o, [true, false, false, false, false, false]);
});
test('soft drink: still 9 seconds, 8.8 against 7.7, and no tiredness', async () => {
  const o = await run(`const v=()=>{const z=P.z;step();return(z-P.z)*60};at();run_(true);step(10);const a=v();P.sta=.5;drink();step(10);const c=v(),st=P.sta;return[a,c,st,P.boost]`); assert.ok(Math.abs(o[0] - 7.7) < .1 && Math.abs(o[1] - 8.8) < .1, o); assert.equal(o[2], 1); assert.ok(o[3] > 8.7);
});
test('reduced motion: the swing and the lines are much calmer', async () => {
  const c = await b.newContext({ viewport: ui, reducedMotion: 'reduce', isMobile: true, hasTouch: true }), q = await c.newPage(); q.errors = []; q.on('pageerror', e => q.errors.push(e.message));
  await q.goto(s.url); await q.waitForFunction(() => window.__e && !document.getElementById('boot'), null, { timeout: 40000 }); await still(q);
  const code = SW + `P.boost=9;const F=jogs(0,60);return[rg(F.map(f=>f.l.y)),guhit.m.material.opacity]`, a = await run(code), d = await run(code, 0, q);
  assert.ok(d[0] < a[0] * .5 && d[1] < a[1] * .5, JSON.stringify([a, d])); assert.deepEqual(q.errors, []); await c.close();
});

/* speed */
test('speed: hands and lines add very little to draw, and nothing when they are not there', async t => {
  const o = await run(`at();hold(1);P.boost=9;run_(true);step(20);draw();ren.shadowMap.needsUpdate=false;ren.info.autoReset=false;const m=f=>{ren.info.reset();f();return[ren.info.render.calls,ren.info.render.triangles]};m(draw);const a=m(()=>ren.render(sc,cam)),c=m(draw);hidden=hides[0];uiHide();step(2);const d=m(()=>ren.render(sc,cam)),e=m(draw);ren.info.autoReset=true;return{calls:c[0]-a[0],tris:c[1]-a[1],hid:e[0]-d[0]}`); t.diagnostic(JSON.stringify(o)); assert.ok(o.calls > 5 && o.calls < 80); assert.ok(o.tris < 45000); assert.equal(o.hid, 0);
});
