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
test('grip: each item is inside a closed fist, stands up out of it, and nothing else shows', async () => {
  const o = await run(`at();const out=[];for(let k=0;k<4;k++){hold(k);step(20);hc.updateMatrixWorld(true);const f=wp(hand.pose[k]),bx=new T.Box3().setFromObject(hand.it[k]);out.push([hand.it.map(m=>+m.visible).join(''),[...new Set(hand.pose)].filter(q=>q.visible).length,hand.pose[k].visible,hand.open.visible,bx.containsPoint(f)||bx.distanceToPoint(f)<.02,bx.max.y-f.y>.03,bx.max.y-f.y>f.y-bx.min.y])}return out`);
  o.forEach((q, k) => assert.deepEqual(q, ['0000'.slice(0, k) + '1' + '0000'.slice(k + 1), 1, true, false, true, true, true], 'item ' + k));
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
  let n = 0; for (let r = 0; r < 5; r++) { const o = await run(`ren.setPixelRatio(1);ren.setSize(370,180,false);const gl=ren.getContext(),px_=()=>{draw();const a=new Uint8Array(370*180*4);gl.readPixels(0,0,370,180,gl.RGBA,gl.UNSIGNED_BYTE,a);return a};const bad=[];let n=0;const L=solids.filter(s=>s.see&&!s.door&&!s.off&&s.x1-s.x0>.6);for(let i=0;i<L.length&&n<9;i+=Math.max(1,L.length/14|0)){const q=L[i],x=(q.x0+q.x1)/2;P.x=x;P.z=q.z1+.31;P.yaw=0;if(q.z1>BZ-1||blocked[cj(q.z1+.7)*GX+ci(x)])continue;hold(n%4);step(12);P.x=x;P.z=q.z1+.31;away();tick(0);vm.children[0].traverse(o=>{if(o.isSprite)o.visible=false});if(!hand.visible)continue;n++;const F=px_();sc.visible=false;const H=px_();hand.visible=vm.visible=false;const Z=px_();hand.visible=true;sc.visible=true;const on=k=>Math.abs(H[k]-Z[k])+Math.abs(H[k+1]-Z[k+1])+Math.abs(H[k+2]-Z[k+2])>60;let m=0,d=0;/* the soft outline blends with what is behind it, so only the inside counts */for(let k=1480*2;k<H.length-1480*2;k+=4)if([0,4,-4,1480,-1480].every(o=>on(k+o))){m++;if(Math.abs(F[k]-H[k])+Math.abs(F[k+1]-H[k+1])+Math.abs(F[k+2]-H[k+2])>40)d++}if(m<800||d>m*.02)bad.push([q.k,m,d])}size();return{n,bad}`, r); n += o.n; assert.deepEqual(o.bad, [], 'round ' + (r + 1)); assert.ok(o.n >= 4, 'round ' + (r + 1) + ' ' + o.n) } t.diagnostic(n + ' places');
});
test('walls: hands draw back a little when a wall is close, and come out again', async () => {
  const o = await run(`at();run_(false,0);const z=()=>hand.position.z;step(30);const far=z();const q=solids.find(s=>s.see&&!s.door&&s.x1-s.x0>1&&!blocked[cj(s.z1+.7)*GX+ci((s.x0+s.x1)/2)]);P.x=(q.x0+q.x1)/2;P.z=q.z1+.31;step(40);const near=z(),v=vm.position.z;at();step(40);return[near-far,z()-far,v]`); assert.ok(o[0] > .02 && o[0] < .08, o[0]); assert.ok(Math.abs(o[1]) < .004);
});

/* the swing */
const SW = `const fist=()=>{hc.updateMatrixWorld(true);const l=wp(hand.pose[sel]),el=new T.Vector3(-.13,-.2,.36).applyMatrix4(hand.pose[sel].matrixWorld),r=new T.Vector3(0,0,.06).applyMatrix4(vm.matrixWorld);return[l.x,l.y,l.z,r.x,r.y,r.z,el.x,el.y]};
const swing=n=>{const F=[];let steps=0,ft=P.ft,dip=0,yy=[];for(let i=0;i<n;i++){step();if(P.ft!=ft){ft=P.ft;steps++}F.push(fist());yy.push(cam.position.y-P.fh)}for(let i=1;i<n-1;i++)if(yy[i]<=yy[i-1]&&yy[i]<yy[i+1])dip++;const c=k=>F.map(f=>f[k]),r=a=>Math.max(...a)-Math.min(...a),mid=a=>(Math.max(...a)+Math.min(...a))/2,L=c(1),V=c(4),ml=mid(L),mv=mid(V);let opp=0,cross=0;for(let i=0;i<n;i++){if(i&&(L[i]-L[i-1])*(V[i]-V[i-1])<=0)opp++;if(i&&(L[i]-ml)*(L[i-1]-ml)<0)cross++}const hi=F[L.indexOf(Math.max(...L))],lo=F[L.indexOf(Math.min(...L))];return{l:r(L),v:r(V),opp:opp/(n-1),cross,steps,dip,inward:hi[0]-lo[0],elbow:Math.max(...F.map(f=>f[7]-f[1])),side:r(c(6)),flash:r(c(3))}};`;
test('swing: running lifts one fist while the other drops, once per step', async () => {
  const o = await run(SW + `at();hold(0);run_(true);step(30);return swing(120)`);
  assert.ok(o.l > .1 && o.v > .1, JSON.stringify(o)); assert.ok(o.opp > .93, 'opposite ' + o.opp); assert.ok(Math.abs(o.cross - o.steps) <= 1, JSON.stringify(o)); assert.ok(o.steps >= 5 && o.steps <= 6, 'jogging rhythm ' + o.steps);
});
test('swing: like jogging: the elbow stays below the fist, the fist comes in toward the chest, the arm does not sweep sideways', async t => {
  for (const k of [0, 1, 2, 3]) { const o = await run(SW + `at();hold(${k});run_(true);step(30);return swing(90)`); if (!k) t.diagnostic(JSON.stringify(o)); assert.ok(o.elbow < -.03, 'elbow ' + o.elbow); assert.ok(o.inward > .02 && o.inward < .16, 'inward ' + o.inward); assert.ok(o.side < .16, 'sideways ' + o.side) }
});
test('swing: the view dips once for each step, walking and running', async () => {
  const o = await run(SW + `const one=on=>{at();hold(0);run_(on);step(40);const q=swing(110);return[q.dip,q.steps]};return[one(false),one(true)]`); for (const q of o) assert.ok(Math.abs(q[0] - q[1]) <= 1 && q[1] >= 4, JSON.stringify(o));
});
test('swing: small when walking, smaller when tiptoeing, none when standing or hiding', async () => {
  const o = await run(SW + `const one=(on,m)=>{at();hold(0);run_(on,m);step(40);return swing(70).l};const r=one(true,1),w=one(false,1),q=one(false,.4),z=one(false,0);const h=hides[0];hidden=h;uiHide();step(3);return{r,w,q,z,hid:hand.visible||vm.visible}`);
  assert.ok(o.w < o.r * .45 && o.w > .012, JSON.stringify(o)); assert.ok(o.q < o.w); assert.ok(o.z < .002); assert.equal(o.hid, false);
});
test('swing: smooth when you start, stop and change between walking and running', async () => {
  const o = await run(`at();hold(0);step(20);let mx=0,y=0,z=hand.position.z;for(let i=0;i<360;i++){const k=i/40|0;run_(k%3==1,k%3==2?0:1);if(i%120==0)at();const yy=hand.position.y;step();if(i>2){mx=Math.max(mx,Math.abs(hand.position.z-z));y=Math.max(y,Math.abs(hand.position.y-yy))}z=hand.position.z}return[mx,y]`); assert.ok(o[0] < .03 && o[1] < .025, o);
});
test('swing: the hand that throws or drinks stops swinging, the other one goes on', async () => {
  const o = await run(`at();hold(3);run_(true);step(40);useItem();step(25);const f=hand.f,V=[];for(let i=0;i<30;i++){step();V.push(vm.position.y)}step(60);return{f,v:Math.max(...V)-Math.min(...V),back:hand.f,left:G.soda}`); assert.ok(o.f < .05); assert.ok(o.v > .07); assert.ok(o.back > .9); assert.equal(o.left, 2);
});
test('swing: hands stay on the screen and away from the middle, on four phone sizes', async () => {
  await Promise.all([[568, 320], [640, 360], [740, 360], [932, 430]].map(async ([width, height]) => { const q = await still(await open(b, s.url, { width, height, tb: 5 }));
    const o = await run(`const n=()=>{hc.fov=cam.fov;hc.aspect=cam.aspect;hc.updateProjectionMatrix();return[wp(hand.pose[sel]).applyMatrix4(hc.projectionMatrix),new T.Vector3(0,0,0).applyMatrix4(vm.matrixWorld).applyMatrix4(hc.projectionMatrix)]};const bad=[];for(let k=0;k<4;k++){at();P.boost=9;hold(k);run_(true);step(30);for(let i=0;i<40;i++){step();const[l,r]=n();if(l.x<-1||l.x>-.1||l.y>.1||l.y<-1.25)bad.push(['L',k,+l.x.toFixed(2),+l.y.toFixed(2)]);if(r.x>1||r.x<.1||r.y>.1||r.y<-1.25)bad.push(['R',k,+r.x.toFixed(2),+r.y.toFixed(2)])}}return bad.slice(0,4)`, 0, q); assert.deepEqual(o, [], width + 'x' + height); await q.context().close() }));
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
  const code = SW + `at();hold(0);P.boost=9;run_(true);step(30);const o=swing(60);return[o.l,guhit.m.material.opacity]`, a = await run(code), d = await run(code, 0, q);
  assert.ok(d[0] < a[0] * .5 && d[1] < a[1] * .5, JSON.stringify([a, d])); assert.deepEqual(q.errors, []); await c.close();
});

/* speed */
test('speed: hands and lines add very little to draw, and nothing when they are not there', async t => {
  const o = await run(`at();hold(1);P.boost=9;run_(true);step(20);draw();ren.shadowMap.needsUpdate=false;ren.info.autoReset=false;const m=f=>{ren.info.reset();f();return[ren.info.render.calls,ren.info.render.triangles]};m(draw);const a=m(()=>ren.render(sc,cam)),c=m(draw);hidden=hides[0];uiHide();step(2);const d=m(()=>ren.render(sc,cam)),e=m(draw);ren.info.autoReset=true;return{calls:c[0]-a[0],tris:c[1]-a[1],hid:e[0]-d[0]}`); t.diagnostic(JSON.stringify(o)); assert.ok(o.calls > 5 && o.calls < 80); assert.ok(o.tris < 45000); assert.equal(o.hid, 0);
});
