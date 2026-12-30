const { test, before, after } = require('node:test'), assert = require('node:assert'), { serve, launch, open } = require('./helper');
let s, b; before(async () => { s = await serve(); b = await launch() }); after(async () => { await b.close(); s.close() });
const page = async () => { const p = await open(b, s.url, { width: 480, height: 270, phone: false, tb: 5 });
  await p.evaluate(() => { window.requestAnimationFrame = () => 0 }); await p.waitForTimeout(150);
  await p.evaluate(() => { let n = 11; Math.random = () => (n = n * 16807 % 2147483647) / 2147483647 }); return p };   // same play every run
const R = ['Bagong Taon', 'Sweldo', 'Kuwentahan', 'Araw ng Puso', 'Bagyo'];
// how deep a character's real body is inside a wall or cabinet
const DEEP = `const v=new T.Vector3(),walls=solids.filter(s=>s.see&&!s.door&&!(s.z0<-17&&s.x1<4&&s.x0>-4&&s.z0>-20.9)),skip=new Set([nm.cone]);nm.li.traverse(o=>skip.add(o));
 const deep=root=>{root.updateMatrixWorld(true);let mx=0;root.traverse(o=>{if(!o.isMesh||skip.has(o)||o.material.transparent)return;for(let q=o;q&&q!=sc;q=q.parent)if(!q.visible)return;if(o.isSkinnedMesh)o.skeleton.update();const n=o.geometry.attributes.position,st=Math.max(1,n.count/(o.isSkinnedMesh?300:90)|0);for(let i=0;i<n.count;i+=st){v.fromBufferAttribute(n,i);if(o.isSkinnedMesh)o.boneTransform(i,v);v.applyMatrix4(o.matrixWorld);if(v.y>2.3||v.y<.02)continue;for(const s of walls)if(v.x>s.x0&&v.x<s.x1&&v.z>s.z0&&v.z<s.z1)mx=Math.max(mx,Math.min(v.x-s.x0,s.x1-v.x,v.z-s.z0,s.z1-v.z))}});return mx};`;
// plays a whole round with a runner, and checks the real body of each character against walls and cabinets
const sim = r => `(()=>{cr=${r};world();reset();mode='play';G.intro=false;${DEEP}
 const out={},add=(k,d)=>{const q=out[k]=out[k]||{n:0,clip:0,max:0};q.n++;if(d>.03){q.clip++;q.max=Math.max(q.max,+d.toFixed(2))}},D={x:P.x,z:P.z,yaw:0,path:[],re:0};let goal=pick(POINTS),jump=0,lx=null,lz=0,far=0,still=0;
 for(let i=0;i<5400;i++){const dt=1/30;walkTo(D,goal[0],goal[1],5,dt);if(hyp(D.x-goal[0],D.z-goal[1])<1)goal=pick([...POINTS,...houses.map(h=>[h.X(2.4),h.cz+1.2])]);P.x=D.x;P.z=D.z;if(i%450==449&&A.stun<=0)stun('slip',3.4);if(nd()<1.3){const q=pick(POINTS);D.x=P.x=q[0];D.z=P.z=q[1];D.path=[];goal=pick(POINTS)}
  G.done=false;hidden=null;const ax=A.x,az=A.z;tick(dt);if(mode!='play'){mode='play';$('end').hidden=true}const mv=hyp(A.x-ax,A.z-az);still=A.stun<=0&&A.wait<=0&&mv<.001?still+1:0;far=Math.max(far,still);
  if(lx!=null)jump=Math.max(jump,hyp(nm.position.x-lx,nm.position.z-lz)-mv);lx=nm.position.x;lz=nm.position.z;
  if(i%4==0){add(G.sagad?'sagad':A.stun>0?A.sk:A.st,deep(nm));if(BO.g.visible)add('buboy',deep(BO.g));if(npcs[4].g.visible)add('marites',deep(npcs[4].g))}}
 return JSON.stringify({out,jump:+jump.toFixed(2),stuck:far})})()`;
const runs = {};
for (let r = 0; r < 5; r++) test(`${R[r]}: nobody's body goes through a wall in a full round`, { concurrency: false }, async t => {
  let n = 0, c = 0;   // three rounds together: one unlucky last minute beside a stall says little
  await Promise.all([1, 2, 3].map(async () => { const p = await page(), o = JSON.parse(await p.evaluate(q => __e(q), sim(r))); await p.context().close(); for (const k in o.out) { n += o.out[k].n; c += o.out[k].clip } t.diagnostic(JSON.stringify(o));
    assert.ok(o.stuck < 90, 'Mars stood still for ' + o.stuck + ' frames'); assert.ok(o.jump < .45, 'her picture jumped ' + o.jump + ' m') }));
  t.diagnostic(`${c}/${n} checks inside a wall`); assert.ok(c / n <= .01, `${c} of ${n} checks were inside a wall`);
});
test('body fitting: open street, wall, corner, SAGAD size, tight gap, inside furniture', async () => {
  const p = await page(), r = JSON.parse(await p.evaluate(() => __e(`(()=>{cr=0;world();const h=houses[1],gap=(x,z)=>Math.min(...solids.filter(firm).map(s=>hyp(x-clamp(x,s.x0,s.x1),z-clamp(z,s.z0,s.z1)))),f=(x,z,r)=>{const q=fit(x,z,r);return{gap:gap(...q),moved:hyp(q[0]-x,q[1]-z),same:sees(x,z,...q)}};
   const wx=h.X(4.6);let worst={moved:0,same:true};for(let x=-18.7;x<18.7;x+=.21)for(let z=-20.7;z<20.7;z+=.21)if(!blocked[cj(z)*GX+ci(x)]&&gap(x,z)>.02&&sees(x,z,x,z)){const q=f(x,z,.66);worst.moved=Math.max(worst.moved,q.moved);worst.same=worst.same&&q.same}
   return JSON.stringify({street:f(0,0,.66),wall:f(wx+.12,h.cz+2.2,.44),sagad:f(wx+.12,h.cz+2.2,.66),corner:f(h.X(4.25),h.cz+3.75,.44),door:f(wx-.1,h.cz+.05,.66),worst})})()`)));
  assert.equal(r.street.moved, 0); for (const k of ['wall', 'corner']) assert.ok(r[k].gap >= .3, k + ' ' + r[k].gap); assert.ok(r.wall.gap >= .43); assert.ok(r.sagad.gap >= .5, 'sagad ' + r.sagad.gap);
  assert.ok(r.door.gap >= .6 && r.door.moved < .1, 'fits the door ' + JSON.stringify(r.door)); assert.ok(r.worst.same, 'never moved to the other side of a wall'); assert.ok(r.worst.moved < 1, 'moved ' + r.worst.moved);
});
for (const c of [0, 4]) test(`slipping in ${R[c]}: 400 falls from random spots, normal and SAGAD size${c ? ', umbrella dropped' : ''}`, async t => {
  const p = await page(), r = JSON.parse(await p.evaluate(q => __e(q), `(()=>{cr=${c};world();reset();mode='play';${DEEP}let n=0,bad=0;while(n<400){const i=R()*GX*GZ|0;if(blocked[i])continue;n++;nm.scale.setScalar(n%4?1.08:1.6);A.x=px(i%GX);A.z=pz(i/GX|0);A.yaw=R()*6.28;A.st='chase';A.stun=0;A.bx=null;P.x=A.x+6;P.z=A.z;stun('slip',3.4);for(let q=0;q<30;q++){T0+=1/30;nenaTick(1/30);animNena(T0,0)}if(deep(nm)>.03)bad++}return JSON.stringify({n,bad})})()`));
  t.diagnostic(`${r.bad}/${r.n} falls touch a wall`); assert.ok(r.bad / r.n <= .03, JSON.stringify(r));
});
test('every hiding spot, house and corner can still be reached in every round', async () => {
  const p = await page(), r = JSON.parse(await p.evaluate(() => __e(`(()=>{const bad=[];for(let k=0;k<5;k++){cr=k;world();const to=[...hides.filter(hon).map(h=>[h.n,h.ox,h.oz]),...POINTS.map(q=>['point',...q]),...houses.map(h=>[h.name,h.X(2.4),h.cz+1.2])];for(const[n,x,z]of to){const q=path(0,2.9,x,z),e=q[q.length-1];if(!e||hyp(e[0]-x,e[1]-z)>1)bad.push([k,n,x,z])}}return JSON.stringify(bad)})()`)));
  assert.deepEqual(r, []);
});
test('a noise from inside an object, a locked house or beyond the wall never leaves her standing there', async t => {
  const p = await page(), r = JSON.parse(await p.evaluate(() => __e(`(()=>{const out=[];for(let k=0;k<5;k++){cr=k;world();let worst=0,n=0;const L=[...solids.filter(s=>!s.door&&Math.min(s.x1-s.x0,s.z1-s.z0)>1.2).map(s=>[(s.x0+s.x1)/2,(s.z0+s.z1)/2]),...houses.map(h=>[h.cx,h.cz]),[30,0],[0,-30]];for(const[x,z]of L){reset();mode='play';G.intro=false;A.first=false;G.pl=[];G.sn=G.fire=G.amp=G.kd=1e9;nav();A.x=0;A.z=0;A.st='roam';A.list=[];A.wait=0;if(!noise(x,z,99))continue;n++;const l=A.list;let still=0,mx=0;for(let i=0;i<30*25&&A.list===l&&l.length;i++){P.x=x>0?-17:17;P.z=z>0?-19.5:19.5;A.dis=9;A.see=0;A.vis=false;const ax=A.x,az=A.z;nenaTick(1/30);still=A.wait<=0&&A.stun<=0&&hyp(A.x-ax,A.z-az)<.001?still+1:0;mx=Math.max(mx,still)}worst=Math.max(worst,mx)}out.push([k+1,n,worst])}return JSON.stringify(out)})()`)));
  t.diagnostic(JSON.stringify(r)); for (const q of r) { assert.ok(q[1] >= 4); assert.ok(q[2] < 45, 'round ' + q[0] + ': stood still for ' + q[2] + ' frames') } await p.context().close();
});
test('she is still caught-up-close dangerous: catching works beside a wall', async () => {
  const p = await page(); const m = await p.evaluate(() => __e(`(()=>{cr=0;world();reset();mode='play';G.intro=false;hidden=null;const h=houses[1],x=h.X(4.6)+.35;P.x=x;P.z=h.cz+3;A.x=x;A.z=h.cz+1.6;A.yaw=0;A.st='chase';A.stun=0;A.wait=0;for(let i=0;i<40&&mode=='play';i++)tick(1/30);return mode})()`)); assert.equal(m, 'caught');
});
/* she is stopped: startled, out of breath, picking up candy, hit, or fallen */
const KINDS = ['react', 'tired', 'pick', 'hit', 'slip'];
const STOP = r => `cr=${r};world();reset();mode='play';G.intro=false;G.pl=[];hidden=null;${DEEP}const show=n=>{for(let i=0;i<n;i++){T0+=1/30;if(A.stun>0)nenaTick(1/30);animNena(T0,0)}},put=(x,z,y,k=1.08)=>{nm.scale.setScalar(k);A.x=x;A.z=z;A.yaw=y;A.st='look';A.stun=0;A.sk='';A.bx=null;A.fo=null;A.ox=A.oz=0;P.x=x+(x>0?-9:9);P.z=z;show(6)};`;
for (let r = 0; r < 5; r++) test(`stopped in ${R[r]}: her whole body stays out of things from the first frame until she stands up again`, async t => {
  const p = await page(), o = await p.evaluate(q => __e(q), `(()=>{${STOP(r)}let n=0,f=0,bad=0,step=0,slid=0,thru=0;while(n<240){const i=R()*GX*GZ|0;if(blocked[i])continue;put(px(i%GX),pz(i/GX|0),R()*6.28,n%2?1.08:1.6);const k=${JSON.stringify(KINDS)}[n++%5],[x,z]=fit(A.x,A.z,marsR());stun(k,1.5);if(A.fo){slid=Math.max(slid,hyp(...A.fo));for(let q=1;q<=20;q++){const a=x+A.fo[0]*q/20,b=z+A.fo[1]*q/20;if(solids.some(s=>firm(s)&&a>s.x0&&a<s.x1&&b>s.z0&&b<s.z1)){thru++;break}}}let lx=nm.position.x,lz=nm.position.z;for(let q=0;q<54;q++){show(1);step=Math.max(step,hyp(nm.position.x-lx,nm.position.z-lz));lx=nm.position.x;lz=nm.position.z;if(q%3==0){f++;if(deep(nm)>.03)bad++}}}return{n,f,bad,step,slid,thru}})()`);
  t.diagnostic(JSON.stringify(o)); await p.context().close(); assert.ok(o.bad / o.f <= .01, `${o.bad} of ${o.f} frames`); assert.ok(o.step < .2, 'slides, never jumps: ' + o.step); assert.ok(o.slid <= 1.01); assert.equal(o.thru, 0, 'never slides through something');
});
test('stopped in the open: she does not slide or turn at all, except to fall', async () => {
  const p = await page(), o = await p.evaluate(q => __e(q), `(()=>{${STOP(0)}const out=[];for(const k of ${JSON.stringify(KINDS)})for(const z of[1.08,1.6]){put(0,0,1,z);const L=[...solids];solids.length=0;stun(k,1.5);show(20);out.push([hyp(nm.position.x,nm.position.z),Math.abs(A.yaw-1)]);solids.push(...L)}return out})()`); await p.context().close(); for (const q of o) assert.ok(q[0] < .001 && q[1] < .001, JSON.stringify(o));
});
test('stopped face-first at a wall: every pose clears it, she holds the spot, then eases back', async () => {
  const p = await page(), o = await p.evaluate(q => __e(q), `(()=>{${STOP(0)}const h=houses[1],wx=h.X(4.6),out=[];for(const k of ${JSON.stringify(KINDS)})for(const big of[1.08,1.6]){const m=wx>0?-1:1,x=wx+m*.3;put(x,h.cz+2.2,m<0?PI/2:-PI/2,big);stun(k,1.5);show(15);const d=deep(nm),a=nm.position.x,c=nm.position.z;show(12);const held=hyp(nm.position.x-a,nm.position.z-c),d2=deep(nm);show(60);const[fx,fz]=fit(A.x,A.z,marsR());out.push([k,big,+d.toFixed(3),+d2.toFixed(3),+held.toFixed(3),+hyp(nm.position.x-fx,nm.position.z-fz).toFixed(3),A.x==x&&A.z==h.cz+2.2])}return out})()`); await p.context().close();
  for (const q of o) { assert.ok(q[2] <= .03 && q[3] <= .03, 'clear ' + JSON.stringify(q)); assert.ok(q[4] < .05, 'holds ' + JSON.stringify(q)); assert.ok(q[5] < .02, 'back ' + JSON.stringify(q)); assert.equal(q[6], true, 'only the picture moves') }
});
test('stopped close to you: she never slides into your face', async () => {
  const p = await page(), o = await p.evaluate(q => __e(q), `(()=>{${STOP(2)}let n=0,bad=0,w=9;while(n<250){const i=R()*GX*GZ|0;if(blocked[i])continue;put(px(i%GX),pz(i/GX|0),0,n%2?1.08:1.6);const y=R()*6.28;P.x=A.x+Math.sin(y)*1.3;P.z=A.z+Math.cos(y)*1.3;A.yaw=y;n++;const[x,z]=fit(A.x,A.z,marsR()),d0=hyp(P.x-x,P.z-z);stun(${JSON.stringify(KINDS)}[n%5],1.5);if(A.fo&&(A.fo[0]||A.fo[1])){const d=hyp(P.x-x-A.fo[0],P.z-z-A.fo[1]);w=Math.min(w,d);if(d<Math.min(1.1,d0)-.02)bad++}}return{bad,w}})()`); await p.context().close(); assert.equal(o.bad, 0, JSON.stringify(o));
});
test('stopped in a scene or caught: no slide is left over; finding a spot is quick', async t => {
  const p = await page(), o = await p.evaluate(q => __e(q), `(()=>{${STOP(0)}const h=houses[1],m=h.X(4.6)>0?-1:1;put(h.X(4.6)+m*.3,h.cz+2.2,m<0?PI/2:-PI/2,1.6);stun('pick',1.5);show(10);const on=hyp(A.ox,A.oz);mode='caught';A.stun=0;animNena(T0+=1/30,0);const c=hyp(A.ox,A.oz);mode='wakas';stun('tired',9);animNena(T0+=1/30,0);const w=[A.fo,hyp(A.ox,A.oz),hyp(nm.position.x-A.x,nm.position.z-A.z)];mode='play';let T_=0,mx=0,n=0;while(n<300){const i=R()*GX*GZ|0;if(blocked[i])continue;n++;A.x=px(i%GX);A.z=pz(i/GX|0);A.yaw=R()*6;const a=performance.now();stun('slip',1);const e=performance.now()-a;T_+=e;mx=Math.max(mx,e)}return{on,c,w,avg:T_/n,mx}})()`); t.diagnostic(JSON.stringify(o)); await p.context().close();
  assert.ok(o.on > .1); assert.equal(o.c, 0); assert.deepEqual(o.w, [null, 0, 0]); assert.ok(o.avg < 3, 'ms ' + o.avg);
});
