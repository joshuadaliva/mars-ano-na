const { test, before, after } = require('node:test'), assert = require('node:assert'), { serve, launch, open } = require('./helper');
// What Aling Maria carries in each place, her flashlight beam, and what she shouts before the dancing starts
let s, b, p; const PL = ['Barangay', 'Palengke', 'Eskwelahan', 'Perya', 'Sayawan'], K = ['taon', 'sweldo', 'hamog', 'puso', 'pista'], A5 = [0, 1, 2, 3, 4];
before(async () => { s = await serve(); b = await launch(); p = await open(b, s.url, { width: 740, height: 360, tb: 5 }); await p.evaluate(() => { window.requestAnimationFrame = () => 0 }); await p.waitForTimeout(150) });
after(async () => { assert.deepEqual(p.errors, []); await b.close(); s.close() });
const START = r => `cr=${r};setLv(1);world();const fresh=()=>{reset();$('title').hidden=$('story').hidden=$('hint').hidden=$('talk').hidden=true;$('hud').hidden=false;mode='play';hidden=null;G.intro=false;A.first=false;G.pl=[];G.pal=1;G.sn=G.fire=G.amp=1e9;A.wait=1e9;A.x=17;A.z=-12;A.path=[];A.list=[[17,-12]];if(CC&&court())CC.move(.01,0)},step=(n=1)=>{for(let i=0;i<n;i++)tick(1/60)},item=()=>nm.it.visible?props.filter(q=>q[0].parent==nm.it&&q[0].visible).map(q=>q[1].join()).join():'',list=()=>nm.li.visible,beam=()=>[nLamp.visible,nGl.visible,nm.cone.visible];fresh();const[X0,Z0]=[[0,2],[0,6],[4,-2],[0,8],[0,10]][cr];`;
const run = (r, q) => p.evaluate(q => __e(q), `(()=>{${START(r)}${q}})()`);

test('item: one for each place, always the right one, also when you go back and forth', async () => {
  for (const r of [0, 1, 2, 3, 4, 2, 0, 4, 1, 3]) assert.deepEqual(await run(r, `step(2);return[item(),list()]`), [K[r], false], PL[r]);
});
test('list: hidden while she looks for you and chases you, out when she catches you, away again after a palusot', async () => {
  for (const r of A5) {
    const o = await run(r, `const out=[],see=()=>out.push([item(),list()]);step(2);see();P.x=0;P.z=14;A.x=0;A.z=8;A.st='chase';A.wait=0;step(5);see();caught();let hid=0;for(let i=0;i<200&&mode=='caught';i++){tick(1/60);hid+=!list()||nm.it.visible}out.push([mode,hid]);step(5);see();sg.p=sg.c;note();for(let i=0;i<150&&mode=='sing';i++)step();step(2);see();return out`);
    assert.deepEqual(o, [[K[r], false], [K[r], false], ['sing', 0], ['', true], [K[r], false]], PL[r]) }
});
test('list: on the first screen she still holds it; in her story and in the talk at the end she has her item', async () => {
  for (const r of A5) {
    const o = await run(r, `const out=[];mode='title';step(2);out.push([item(),list()]);hintOk=false;story();G.ct=1;nextShot();step(3);out.push([item(),list()]);fresh();if(cr<4){A.x=0;A.z=-11.6;meet();step(3);out.push([item(),list()])}return out`); assert.deepEqual(o, [['', true], [K[r], false], ...(r < 4 ? [[K[r], false]] : [])], PL[r]) }
});
test('beam: only in the Barangay, near and far, calm and chasing', async () => {
  for (const r of [0, 1, 2, 3, 4, 0]) {
    const o = await run(r, `const out=[];for(const[st,d]of[['roam',4],['roam',16],['chase',4],['chase',16]]){A.st=st;A.stun=0;cam.position.set(0,1.6,12);A.x=0;A.z=12-d;T0+=.02;animNena(T0,1);out.push(beam())}return out`);
    assert.deepEqual(o, r ? Array(4).fill([false, false, false]) : [[true, true, false], [true, true, true], [true, true, false], [true, true, true]], PL[r]) }
});
test('item: never covers her face, stays above the ground and close to her, standing, walking and running', async () => {
  for (const r of A5) {
    const o = await run(r, `const bad=[],rc=new T.Raycaster(),bx=new T.Box3(),v=new T.Vector3();rc.camera=cam;let far=0,low=9,top=0;for(const[st,v_]of[['roam',0],['roam',1.6],['chase',5]]){A.stun=0;A.st=st;A.x=X0;A.z=Z0;A.bx=null;A.yaw=0;for(let i=0;i<120;i++){T0+=1/40;animNena(T0,v_);if(i<30||i%6)continue;nm.updateMatrixWorld(true);for(const[x,y]of[[0,1.62],[-.12,1.66],[.12,1.66],[0,1.5]]){cam.position.set(X0,1.6,Z0+3);v.set(X0+x*1.08,y*1.08,Z0+.2).sub(cam.position);rc.set(cam.position,v.clone().normalize());rc.far=v.length();if(rc.intersectObject(nm.it,true).some(h=>{let g=h.object;while(g!=nm.it){if(!g.visible)return false;g=g.parent}return true}))bad.push([st,v_,x,y])}for(const q of nm.it.children)if(q.visible)q.traverse(m=>{if(!m.isMesh)return;const a=m.geometry.attributes.position;for(let k=0;k<a.count;k+=3){v.fromBufferAttribute(a,k).applyMatrix4(m.matrixWorld);far=Math.max(far,hyp(v.x-X0,v.z-Z0));low=Math.min(low,v.y);top=Math.max(top,v.y)}})}}return{bad,far,low,top}`);
    assert.deepEqual(o.bad, [], PL[r]); assert.ok(o.low > .08, `${PL[r]} low ${o.low}`); assert.ok(o.far < 1, `${PL[r]} far ${o.far}`) }
});
test('item: near a wall she pulls it in, and it comes back to full size in the open', async () => {
  for (const r of A5) {
    const o = await run(r, `let bad=0,n=0,pull=0;const v=new T.Vector3(),W_=solids.filter(q=>q.see&&!q.off);while(n<150){const i=R()*GX*GZ|0;if(blocked[i])continue;n++;A.stun=0;A.x=px(i%GX);A.z=pz(i/GX|0);A.yaw=R()*6.28;A.bx=null;A.st=n%2?'chase':'roam';P.x=0;P.z=14;if(n%5==0)stun(['slip','pick','react','tired','hit'][n/5%5],3);for(let k=0;k<14;k++){T0+=1/30;animNena(T0,n%2?5:1)}nm.updateMatrixWorld(true);pull+=nm.it.scale.x<.95;let d=0;if(nm.it.scale.x>.01)for(const g of nm.it.children)if(g.visible)g.traverse(m=>{if(!m.isMesh)return;const a=m.geometry.attributes.position;for(let q=0;q<a.count;q+=2){v.fromBufferAttribute(a,q).applyMatrix4(m.matrixWorld);for(const s of W_)if(v.x>s.x0&&v.x<s.x1&&v.z>s.z0&&v.z<s.z1)d=Math.max(d,Math.min(v.x-s.x0,s.x1-v.x,v.z-s.z0,s.z1-v.z))}});if(d>.03)bad++}fresh();A.stun=0;A.x=0;A.z=r_();for(let k=0;k<30;k++){T0+=1/30;animNena(T0,0)}return{bad,pull,back:nm.it.scale.x};function r_(){return[6,10,14,12,14][cr]}`);
    assert.ok(o.bad <= 1, `${PL[r]} ${JSON.stringify(o)}`); assert.equal(o.back, 1, PL[r]) }
});
test('item: she carries it in her hand, and it is big enough to see from far away', async () => {
  for (const r of A5) {
    const o = await run(r, `A.stun=0;A.st='roam';A.x=X0;A.z=Z0;A.bx=null;A.yaw=0;for(let i=0;i<60;i++){T0+=1/40;animNena(T0,0)}nm.updateMatrixWorld(true);const h=new T.Vector3(0,-.36,.03).applyMatrix4(nm.la.f.matrixWorld),b=new T.Box3();nm.it.children.filter(q=>q.visible).forEach(q=>b.expandByObject(q));const z=b.getSize(new T.Vector3());let t=0;nm.it.children.filter(q=>q.visible).forEach(q=>q.traverse(m=>{if(m.isMesh)t+=m.geometry.attributes.position.count/3}));return[b.distanceToPoint(h),Math.max(z.x,z.y,z.z),t]`);
    assert.ok(o[0] < .06, `${PL[r]} hand ${o[0]}`); assert.ok(o[1] > .24, `${PL[r]} size ${o[1]}`); assert.ok(o[2] < 1500, `${PL[r]} triangles ${o[2]}`) }
});

/* the afternoon at the party */
const DANCE = /sumasayaw|sayawan mo|susunod sa sayaw!|tapos na ang sayaw/i;
test('afternoon: until the dancing starts she never talks as if people are dancing', async () => {
  const o = await run(4, `const L=t=>{G.t=t;CC.move(.01,t);const l=ln();return[...l.look,...l.hoy,...l.run,...l.ex]};const out={};for(const t of[0,20,43.9,44,90,170])out[t]=L(t);fresh();out.again=L(0);return out`);
  for (const t of ['0', '20', '43.9', 'again']) { assert.ok(o[t].length >= 12); for (const q of o[t]) assert.doesNotMatch(q, DANCE, t) } for (const t of ['44', '90', '170']) assert.ok(o[t].some(q => DANCE.test(q)), t);
});
test('afternoon: what she really shouts when she sees you, before and after the dancing starts', async () => {
  const o = await run(4, `const go=t=>{const S_=new Set();for(let i=0;i<60;i++){G.t=t;CC.move(.01,t);A.say=0;A.see=1;A.st='roam';A.lost=0;nena(pick(ln().hoy));S_.add($('sub').textContent)}return[...S_]};return[go(10),go(80)]`); for (const q of o[0]) assert.doesNotMatch(q, DANCE); assert.ok(o[0].some(q => /Nagse-set up pa lang/.test(q))); assert.ok(o[1].some(q => DANCE.test(q)));
});
test('afternoon: the other places keep their own lines, and no line is used twice', async () => {
  const o = await run(0, `return[LN.map(q=>!!q.pm),LN.flatMap(q=>[...q.look,...q.hoy,...q.run,...(q.pm?[...q.pm.look,...q.pm.hoy,...q.pm.run]:[])])]`); assert.deepEqual(o[0], [false, false, false, false, true]); assert.equal(new Set(o[1]).size, o[1].length); for (const q of o[1]) assert.doesNotMatch(q, /\bpo\b/);
  for (const r of [0, 1, 2, 3]) assert.equal(await run(r, `return ln()==LN[${r}]`), true, PL[r]);
});
test('afternoon: Jun talks about dancing later, so his line fits at any time', async () => { assert.match(await run(4, `chat(npcs.find(q=>q.id=='jun'));return $('say').textContent`), /susunod sa sayaw mamaya/) });
