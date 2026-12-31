// The shoppers in the market: three groups of five in the round style, who talk, stay in their place, and stay light for phones
const test = require('node:test'), assert = require('node:assert'), { serve, launch, open } = require('./helper');
let s, b, p; test.before(async () => { s = await serve(); b = await launch(); p = await open(b, s.url, { width: 750, height: 340, phone: true, tb: 5 }); await p.evaluate(() => { window.requestAnimationFrame = () => 0 }) }); test.after(async () => { await b.close(); s.close() });
const run = q => p.evaluate(q => window.__e(q), `(()=>{cr=1;setLv(1);world();reset();for(const i of['title','story','hint','talk','end','sing'])$(i).hidden=true;mode='play';hidden=null;G.intro=false;A.first=false;G.pl=[];G.sn=G.fire=G.amp=1e9;A.wait=1e9;A.x=-15;A.z=14;const step=(n=1)=>{for(let i=0;i<n;i++){tick(1/60);MK.draw()}},kinds=()=>MK.kit.g.children.filter(m=>m.base);${q}})()`);

test('three groups of five different people stand around each meeting spot, and everybody is somebody else than the one beside', async () => {
  const o = await run(`return{n:MK.PP.length,g:crowdS.map(q=>{const x=(q.x0+q.x1)/2,z=(q.z0+q.z1)/2,L=MK.PP.filter(m=>hyp(m.x-x,m.z-z)<1.3);return[L.length,new Set(L.map(m=>m.ty)).size,L.every(m=>Math.cos(m.fy-Math.atan2(x-m.x,z-m.z))>.99)]}),all:new Set(MK.PP.map(m=>m.ty)).size}`);
  assert.deepEqual(o, { n: 15, g: [[5, 5, true], [5, 5, true], [5, 5, true]], all: 8 });
});

test('they stand on the ground, with a sensible height, and the far ones are light', async () => {
  const o = await run(`const K=kinds(),n=MK.kit.IDS.length,k=K.length/n;return MK.kit.IDS.map((id,i)=>{const L=K.slice(i*k,i*k+k),g=L[0].geometry;g.computeBoundingBox();return{id,low:g.boundingBox.min.y,top:g.boundingBox.max.y,t:L.map(m=>m.geometry.index.count/3)}})`);
  assert.equal(o.length, 8); for (const q of o) { assert.ok(Math.abs(q.low) < .03, JSON.stringify(q)); assert.ok(q.top > 1.6 && q.top < 2.15, JSON.stringify(q)); assert.ok(q.t[0] < 7500 && q.t[1] < 2950 && q.t[2] < 1200, JSON.stringify(q)) }
});

test('they talk: hands move, everyone gets a turn, and nobody leaves their place', async () => {
  const o = await run(`const said=new Set(),at=MK.PP.map(m=>[m.x,m.z]);let far=0,turn=0;for(let i=0;i<60*20;i++){T0+=1/60;MK.draw();for(const[k,m]of MK.PP.entries()){if(m.e[0]<-.8)said.add(k);far=Math.max(far,hyp(m.x-at[k][0],m.z-at[k][1]));turn=Math.max(turn,Math.abs(m.ry-m.fy))}}return{said:said.size,far,turn}`);
  assert.ok(o.said >= 14, 'spoke: ' + o.said); assert.equal(o.far, 0); assert.ok(o.turn > .15 && o.turn < .5, 'turn ' + o.turn);
});

test('hiding with a group: they make room, no head fills the picture, and they step back after', async () => {
  const o = await run(`const out=[];for(const h of hides.filter(h=>h.t=='crowd')){hidden=null;mode='play';P.x=h.ox;P.z=h.oz;push3();P.yaw=Math.atan2(-(h.x-P.x),-(h.z-P.z));step();target=findTarget();act();const was=hidden==h;step(120);const near=Math.min(...MK.PP.map(m=>hyp(m.x-cam.position.x,m.z-cam.position.z)));act();const off=hidden;step(200);out.push([was,near>.85,!off,MK.PP.every(m=>hyp(m.x-m.x0,m.z-m.z0)<.01)])}return out`);
  assert.deepEqual(o, [[true, true, true, true], [true, true, true, true], [true, true, true, true]]);
});

test('from every side of the market: everyone in view is drawn once, and only a few in full', async () => {
  const o = await run(`const out=[];for(const q of[...POINTS,[2.9,-.8],[-3.4,.9]])for(let k=0;k<6;k++){cam.position.set(q[0],1.6,q[1]);cam.rotation.set(0,k*PI/3,0);cam.updateMatrixWorld(true);MK.draw();const f=new T.Frustum().setFromProjectionMatrix(new T.Matrix4().multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse)),at=[];let t=0;for(const m of kinds()){t+=m.count*m.geometry.index.count/3;for(let i=0;i<m.count;i++)at.push(m.instanceMatrix.array[i*16+12].toFixed(3)+','+m.instanceMatrix.array[i*16+14].toFixed(3))}const S=new Set(at);out.push([at.length-S.size,MK.PP.filter(m=>hyp(m.x-q[0],m.z-q[1])>.4&&f.containsPoint(new T.Vector3(m.x,1.2,m.z))&&!S.has(Math.fround(m.x+(m.ix||0)).toFixed(3)+','+Math.fround(m.z+(m.iz||0)).toFixed(3))).length,t])}return out`);
  for (const q of o) { assert.equal(q[0], 0); assert.equal(q[1], 0); assert.ok(q[2] < 45000, 'triangles ' + q[2]) } assert.deepEqual(p.errors, []);
});
