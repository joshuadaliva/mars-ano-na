// The pupils at the flag ceremony, the statue in the school yard, and the man with the guitar at the carnival: round style, moving, and light for phones
const test = require('node:test'), assert = require('node:assert'), { serve, launch, open } = require('./helper');
let s, b, p; test.before(async () => { s = await serve(); b = await launch(); p = await open(b, s.url, { width: 750, height: 340, phone: true, tb: 5 }); await p.evaluate(() => { window.requestAnimationFrame = () => 0 }) }); test.after(async () => { await b.close(); s.close() });
const run = (q, r = 2) => p.evaluate(q => window.__e(q), `(()=>{cr=${r};setLv(1);world();reset();for(const i of['title','story','hint','talk','end','sing'])$(i).hidden=true;mode='play';hidden=null;G.intro=false;A.first=false;G.pl=[];G.sn=G.fire=G.amp=1e9;A.wait=1e9;A.x=-17;A.z=-17;const W=cr==2?SK:PY,kinds=()=>W.kit.g.children.filter(m=>m.base),count=()=>{W.draw();return kinds().reduce((n,m)=>n+m.count,0)},step=(n=1)=>{for(let i=0;i<n;i++){tick(1/60);W.draw()}},all=()=>{SK.lines.forEach(q=>SK.line(q,1));nav()};${q}})()`);

test('three lines of eight pupils, two by two, facing the flag side, nobody beside a twin', async () => {
  const o = await run(`all();return SK.lines.map(q=>[q.who.length,new Set(q.who.map(m=>m.ty)).size,q.who.every(m=>m.fy==PI&&Math.abs(m.x-q.x)<.75&&Math.abs(m.z-q.z)<1.85),q.who.every(m=>q.who.every(n=>n==m||hyp(m.x-n.x,m.z-n.z)>1.1||m.ty!=n.ty||!m.sh.equals(n.sh)))])`);
  assert.deepEqual(o, [[8, 4, true, true], [8, 4, true, true], [8, 4, true, true]]);
});

test('no pupil is seen before their line arrives; the statue is always there', async () => {
  const o = await run(`cam.position.set(0,1.6,15);cam.rotation.set(0,0,0);cam.updateMatrixWorld();const seen=()=>{W.draw();const L=[];for(const m of kinds())for(let i=0;i<m.count;i++)L.push(m.instanceMatrix.array[i*16+13]>1);return[L.filter(q=>!q).length,L.filter(q=>q).length]},a=seen();SK.line(SK.lines[0],1);const c=seen();all();const d=seen();SK.reset();return[a,c,d,seen()]`);
  assert.deepEqual(o, [[0, 1], [8, 1], [24, 1], [0, 1]]);
});

test('they stand on the ground at a child\'s height, the statue on its stone, and the far ones are light', async () => {
  const one = r => run(`const K=kinds(),n=W.kit.IDS.length,k=K.length/n;return W.kit.IDS.map((id,i)=>{const L=K.slice(i*k,i*k+k),g=L[0].geometry;g.computeBoundingBox();return{id,low:g.boundingBox.min.y,top:g.boundingBox.max.y,t:L.map(m=>m.geometry.index.count/3)}})`, r), o = [...await one(2), ...await one(3)];
  assert.deepEqual(o.map(q => q.id), ['totoy', 'dodong', 'ineng', 'neneng', 'rizal', 'gitarista']);
  for (const q of o) { assert.ok(Math.abs(q.low) < .03, JSON.stringify(q)); assert.ok(q.top > 1.55 && q.top < (/rizal|git/.test(q.id) ? 2.15 : 1.9), JSON.stringify(q)); assert.ok(q.t[0] < 7500 && q.t[1] < 2950 && q.t[2] < 1200, JSON.stringify(q)) }
  const s_ = await run(`const m=SK.PP.find(m=>m.bato);return[m.x,m.z,m.y>1.85&&m.y<2]`); assert.deepEqual(s_, [0, 5.2, true]);
});

test('they sing: small moves only, the hand stays on the heart, and nobody leaves the line', async () => {
  const o = await run(`all();cam.position.set(0,1.6,1);let far=0,arm=0,turn=0,up=0,mv=new Set(),near=new Set();const at=SK.PP.map(m=>[m.x,m.z,m.y]);for(let i=0;i<60*20;i++){T0+=1/60;SK.draw();SK.PP.forEach((m,k)=>{far=Math.max(far,hyp(m.x-at[k][0],m.z-at[k][1]));if(!m.bato&&i>60&&i%9==0&&m.fr<8){const u=SK.kit.su[m.ty],q=palad(m,u,0),h=labas(m,[u.sx*.32,u.sy-.15,u.d*.8]);arm=Math.max(arm,hyp(q[0]-h[0],q[1]-h[1],q[2]-h[2]));near.add(k)}if(m.bato){if(m.y!=at[k][2]||m.rz||m.h[0])mv.add('bato')}else{turn=Math.max(turn,Math.abs(m.ry-m.fy));up=Math.max(up,m.y);if(Math.abs(m.ry-m.fy)>.3||m.y>.01)mv.add(k)}})}return{far,arm,turn,up,near:near.size,n:mv.size,bato:mv.has('bato')}`);
  assert.equal(o.far, 0); assert.ok(o.near >= 6, 'near ' + o.near); assert.ok(o.arm < .16, 'hand from the heart ' + o.arm); assert.ok(o.turn > .5 && o.turn < 1, 'turn ' + o.turn); assert.ok(o.up > .01 && o.up < .05, 'up ' + o.up); assert.equal(o.n, 24); assert.ok(!o.bato);
});

test('hiding in a line: they make room, and step back after', async () => {
  const o = await run(`all();const out=[];for(const q of SK.lines){const h=q.h;hidden=null;mode='play';P.x=h.ox;P.z=h.oz;push3();P.yaw=Math.atan2(-(h.x-P.x),-(h.z-P.z));step();target=findTarget();act();const was=hidden==h;step(150);const near=Math.min(...q.who.map(m=>hyp(m.x-cam.position.x,m.z-cam.position.z)));act();const off=hidden;step(250);out.push([was,near>.85,!off,q.who.every(m=>hyp(m.x-m.x0,m.z-m.z0)<.01)])}return out`);
  assert.deepEqual(o, [[true, true, true, true], [true, true, true, true], [true, true, true, true]]);
});

test('the man at the carnival plays: his hand strums, he sways, and he keeps his spot', async () => {
  const o = await run(`const h=PY.harana,a=[];let y=0;for(let i=0;i<240;i++){T0+=1/60;PY.draw();a.push(h.e[0]);y=Math.max(y,Math.abs(h.rz))}cam.position.set(-6,1.6,11.4);cam.rotation.set(0,Math.atan2(-1.5,3),0);cam.updateMatrixWorld();return{w:Math.max(...a)-Math.min(...a),y,at:[h.x,h.z],n:count(),b:!!solids.some(s=>s.x0<h.x&&s.x1>h.x&&s.z0<h.z&&s.z1>h.z)}`, 3);
  assert.ok(o.w > .15 && o.w < .5, 'strum ' + o.w); assert.ok(o.y > .02 && o.y < .06); assert.deepEqual([o.at, o.n, o.b], [[-4.5, 8.4], 1, true]); assert.deepEqual(p.errors, []);
});
