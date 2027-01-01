// Aling Maria's arms never go into her body or her face: every gesture of the endings, the dance, walking, running and what happens to her.
const { test, before, after } = require('node:test'), assert = require('node:assert'); const { serve, launch, open } = require('./helper');
let s, b; before(async () => { s = await serve(); b = await launch() }); after(async () => { await b.close(); s.close() });
// how deep her hands and forearms are inside the real triangles of her dress and head, in centimetres: rays from the middle of the body through each point
const MEAS = `window.LALIM=()=>{nm.updateMatrixWorld(true);let w=0;const v=new T.Vector3(),o=new T.Vector3(),d=new T.Vector3(),rc=new T.Raycaster();for(const a of[nm.la,nm.ra]){for(const m of[a.f.children.find(q=>q.isMesh),a.h.children.find(q=>q.visible)]){const g=m.geometry.attributes.position,n=Math.max(1,g.count/26|0);for(let i=0;i<g.count;i+=n){if(m.parent==a.f&&g.getY(i)>-.12)continue;v.fromBufferAttribute(g,i).applyMatrix4(m.matrixWorld);
  for(const[M,h]of[[nm.bd.children.find(q=>q.isMesh),0],[nm.sk.children[0],0],[nm.hd.children[0],1]]){o.copy(v);M.worldToLocal(o);if(h)o.set(0,.27,0);else o.set(0,o.y,0);M.localToWorld(o);d.copy(v).sub(o);const l=d.length();if(l<.001)continue;rc.set(o,d.normalize());const q=M.material.side;M.material.side=T.DoubleSide;const hit=rc.intersectObject(M,false).pop();M.material.side=q;if(hit)w=Math.max(w,hit.distance-l)}}}}return w*100}`;
const page = async cr => { const p = await open(b, s.url, { tb: 5, width: 240, height: 200, phone: false }); p.E = q => p.evaluate(q => __e(q), q); await p.evaluate(() => { window.requestAnimationFrame = () => 0 }); await p.waitForTimeout(80); await p.E(MEAS + `;cr=${cr};setLv(1);world();reset();for(const i of['title','hint','story'])$(i).hidden=true;mode='play';G.intro=false;0`); return p };
const LIM = 3.5;
for (const [cr, end, what] of [[0, 16, 'hands on the hips'], [1, 12.4, 'hands on the cheeks'], [2, 15, 'counting, then a headache'], [3, 13, 'hands on the hips at midnight'], [4, 66, 'the whole dance and the chase']]) test(`ending ${cr + 1}: ${what}`, async () => {
  const p = await page(cr); await p.E('G.t=LV.n;wakas();0'); const o = await p.E(`(()=>{let w=[0,0],n=0;while(mode=='wakas'&&G.ct<${end}){tick(1/30);if(!nm.visible)continue;kamay();if(++n%${cr == 4 ? 9 : 5}==0&&G.ct>.4){const l=LALIM();if(l>w[0])w=[+l.toFixed(1),+G.ct.toFixed(1)]}}return[w,n]})()`);
  assert.ok(o[1] > 100); assert.ok(o[0][0] < LIM, `${o[0][0]} cm inside at ${o[0][1]} s`); assert.deepEqual(p.errors, []); await p.close();
});
test('in the game: standing, walking, chasing in every place, and slipping, tired, hit, picking up candy', async () => {
  for (const cr of [0, 1, 2, 3, 4]) { const p = await page(cr); const o = await p.E(`(()=>{const o=[];nm.position.set(0,0,0);for(const[n,st,v,k]of[['stand','roam',0,''],['walk','roam',1.6,''],['chase','chase',5,'']].concat(cr?[]:['slip','react','pick','tired','hit'].map(k=>[k,'roam',0,k]))){let w=0;for(let i=0;i<70;i++){A.st=st;A.sk=k;A.stun=k?2:0;A.s0=3;A.wait=0;T0+=1/30;animNena(T0,v);kamay();if(i>25&&i%3==0)w=Math.max(w,LALIM())}o.push([n,+w.toFixed(1)])}return o})()`); for (const [n, w] of o) assert.ok(w < LIM, `place ${cr + 1} ${n}: ${w} cm`); await p.close() }
});
test('the correction is smooth, quick, does nothing twice, and leaves a free arm alone', async () => {
  const p = await page(0); const o = await p.E(`(()=>{mode='wakas';let pr=null,j=0;const q=()=>[...nm.la.quaternion.toArray(),...nm.ra.quaternion.toArray()];for(let i=0;i<300;i++){T0+=1/60;A.st='roam';A.stun=0;animNena(T0,1.6);kamay();const c=q();if(pr&&i>30)j=Math.max(j,...c.map((v,k)=>Math.abs(v-pr[k])));pr=c}
    const a=q().join();kamay();kamay();const same=q().join()==a;T0+=1;arms([-2.3,0,-.6],[-2.3,0,.6],-.3,-.3);kamay();const free=nm.la.rotation.x==-2.3&&nm.ra.rotation.z==.6;const t=performance.now();for(let i=0;i<400;i++){T0+=1/60;animNena(T0,1.6);kamay()}return{j,same,free,ms:(performance.now()-t)/400}})()`);
  assert.ok(o.j < .1, 'jump ' + o.j); assert.ok(o.same && o.free, JSON.stringify(o)); assert.ok(o.ms < 2, o.ms + ' ms'); await p.close();
});
test('her hands have real fingers, one shape at a time, and the left one is closed around what she carries', async () => {
  for (const cr of [0, 1, 2, 3, 4]) { const p = await page(cr); const o = await p.E(`(()=>{const o=[];for(const[st,v]of[['roam',0],['roam',1.6],['chase',5]]){for(let i=0;i<50;i++){A.st=st;A.stun=0;A.wait=0;T0+=1/30;animNena(T0,v)}nm.updateMatrixWorld(true);
    const on=[nm.la,nm.ra].map(a=>a.h.children.filter(q=>q.visible)),L=on[0][0],g=L.geometry.attributes,c=new T.Vector3(),v3=new T.Vector3(),it=nm.it.children.find(q=>q.visible);let near=9;const B=new T.Box3().setFromObject(it);
    // the closest a fingertip comes to the thing itself
    const P=[];it.traverse(m=>{if(m.isMesh){const a=m.geometry.attributes.position;for(let i=0;i<a.count;i++)P.push(v3.fromBufferAttribute(a,i).applyMatrix4(m.matrixWorld).clone())}});B.expandByScalar(.03);let inB=0;for(let i=0;i<g.position.count;i++){c.fromBufferAttribute(g.position,i).applyMatrix4(L.matrixWorld);if(B.containsPoint(c))inB++}
    o.push([on.map(q=>q.length).join(),new Set(Array.from({length:g.kam.count},(_,i)=>g.kam.getW(i))).size,inB/g.position.count,nm.ra.k,nm.la.k])}return o})()`);
    for (const q of o) { assert.equal(q[0], '1,1'); assert.equal(q[1], 6, 'a palm and five fingers'); assert.ok(q[2] > .12, `place ${cr + 1}: ${JSON.stringify(q)}`) } assert.equal(o[0][3], 'luwag'); assert.equal(o[2][3], 'kamao'); assert.deepEqual(p.errors, []); await p.close() }
});
