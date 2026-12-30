// The six neighbours in the round style: they stand on the ground, their joints move the right parts, and they stay light enough for phones
const test = require('node:test'), assert = require('node:assert'), { serve, launch, open } = require('./helper');
let s, b, p; test.before(async () => { s = await serve(); b = await launch(); p = await open(b, s.url, { width: 900, height: 404, tb: 5 }); await p.evaluate(() => { window.requestAnimationFrame = () => 0 }) }); test.after(async () => { await b.close(); s.close() });
const run = q => p.evaluate(q => window.__e(q), `(()=>{cr=0;world();reset();const ALL=[['buboy',BO.g],...npcs.map(n=>[n.id,n.g])];${q}})()`);

test('all six are there, on the ground, with a sensible height, and light', async () => {
  const o = await run(`return ALL.map(([id,g])=>{g.position.set(0,0,0);g.rotation.y=0;g.updateMatrixWorld(true);const b=new T.Box3(),v=new T.Vector3();let t=0,m=0;g.traverse(o=>{if(!o.isMesh)return;m++;t+=o.geometry.index.count/3;if(o.material.transparent||o.parent==g.santa)return;const q=o.geometry.attributes.position;for(let i=0;i<q.count;i++)b.expandByPoint(v.fromBufferAttribute(q,i).applyMatrix4(o.matrixWorld))});return{id,low:b.min.y,top:b.max.y,wide:Math.max(b.max.x,-b.min.x),t,m}})`);
  assert.deepEqual(o.map(q => q.id), ['buboy', 'lola', 'ninong', 'jun', 'berto', 'marites']);
  for (const q of o) { assert.ok(Math.abs(q.low) < .02, 'feet: ' + JSON.stringify(q)); assert.ok(q.id == 'buboy' ? q.top > 1.2 && q.top < 1.5 : q.top > 1.55 && q.top < 2.1, 'height: ' + JSON.stringify(q)); assert.ok(q.wide < .6, JSON.stringify(q)); assert.ok(q.t < 22000 && q.m < 12, 'weight: ' + JSON.stringify(q)) }
});

test('every joint moves its own part: legs step, the right hand points at you, the head stays on', async () => {
  const o = await run(`const far=(m,g)=>{g.updateMatrixWorld(true);const v=new T.Vector3(),c=new T.Box3();m.traverse(o=>{if(o.isMesh){const q=o.geometry.attributes.position;for(let i=0;i<q.count;i++)c.expandByPoint(v.fromBufferAttribute(q,i).applyMatrix4(o.matrixWorld))}});return c};
    return ALL.map(([id,g])=>{g.position.set(0,0,0);g.rotation.y=0;for(const k of['la','ra','ll','rl'])g[k].rotation.x=0;const r0=far(g.ra,g),l0=far(g.ll,g),h=far(g.hd,g);g.ra.rotation.x=-1.7;g.ll.rotation.x=-.7;const r1=far(g.ra,g),l1=far(g.ll,g);const out={id,arm:r1.max.z-r0.max.z,up:r1.min.y-r0.min.y,leg:l1.max.z-l0.max.z,sides:g.la.position.x<0&&g.ra.position.x>0&&g.ll.position.x<0&&g.rl.position.x>0,neck:h.min.y<g.la.position.y+.3};g.ra.rotation.x=g.ll.rotation.x=0;return out})`);
  for (const q of o) { assert.ok(q.arm > .2 && q.up > .2, JSON.stringify(q)); assert.ok(q.leg > .12, JSON.stringify(q)); assert.ok(q.sides && q.neck, JSON.stringify(q)) }
});

test('each one looks different, and the page has no errors', async () => {
  const o = await run(`return ALL.map(([id,g])=>{const s=new Set();g.traverse(o=>{const c=o.isMesh&&o.geometry.attributes.color;if(c)for(let i=0;i<c.count;i+=3)s.add([c.getX(i),c.getY(i),c.getZ(i)].map(v=>v.toFixed(2)).join())});return[...s].sort().join('|')})`);
  assert.equal(new Set(o).size, 6); assert.deepEqual(p.errors, []);
});

test('your child, your date and Aling Nenang: on the ground, right height, light, and the date holds the flowers', async () => {
  const o = await run(`return[['anak',kapit.anak()],['date',kapit.date()],['nenang',kapit.nenang()]].map(([id,g])=>{g.position.set(0,0,0);g.updateMatrixWorld(true);const b=new T.Box3(),v=new T.Vector3();let t=0;g.traverse(o=>{if(!o.isMesh)return;for(let q=o;q;q=q.parent)if(!q.visible)return;t+=o.geometry.index.count/3;if(o.material.transparent)return;const q=o.geometry.attributes.position;for(let i=0;i<q.count;i++)b.expandByPoint(v.fromBufferAttribute(q,i).applyMatrix4(o.matrixWorld))});sc.remove(g);return{id,low:b.min.y,top:b.max.y,t,front:b.max.z}})`);
  const H = { anak: [1.1, 1.4], date: [1.65, 1.9], nenang: [1.8, 2.05] };
  for (const q of o) { assert.ok(Math.abs(q.low) < .02, JSON.stringify(q)); assert.ok(q.top > H[q.id][0] && q.top < H[q.id][1], JSON.stringify(q)); assert.ok(q.t < 24000, JSON.stringify(q)) } assert.ok(o[1].front > .35, 'flowers in front of her');
});

test('Aling Nenang shows one face at a time, and the three are not the same', async () => {
  const o = await run(`const g=mkNe(),f=g.hd.children.filter(c=>c.k),see=()=>f.filter(c=>c.visible).map(c=>c.k),sum=c=>{let s=0;c.traverse(o=>{if(o.isMesh)for(const v of o.geometry.attributes.position.array)s+=v*v});return s.toFixed(3)};const a=[see()];for(const k of['mad','shut','calm']){g.face(k);a.push(see())}sc.remove(g);return{a,n:new Set(f.map(sum)).size,fan:g.fan.parent==g.ra}`);
  assert.deepEqual(o, { a: [['calm'], ['mad'], ['shut'], ['calm']], n: 3, fan: true });
});

test('in the stories you can see your child and your date, not hidden behind anything', async () => {
  for (const [r, h] of [[2, 1.05], [3, 1.5]]) for (const shot of [0, 1]) {
    const o = await p.evaluate(q => window.__e(q), `(()=>{cr=${r};world();$('title').hidden=true;story();if(${shot}){G.ct=1;nextShot()}for(let i=0;i<40;i++)tick(1/60);sc.updateMatrixWorld(true);cam.updateMatrixWorld(true);const m=inPic.children[0],v=new T.Vector3(m.position.x,${h},m.position.z),s=v.clone().project(cam),d=v.clone().sub(cam.position),l=d.length(),rc=new T.Raycaster(cam.position.clone(),d.normalize(),0,l-.35);const own=o=>{for(;o;o=o.parent)if(o==inPic||o==hand||o==vm)return true};const L=[];sc.traverseVisible(o=>{if(o.isMesh&&!o.isInstancedMesh&&!o.material.transparent&&!own(o))L.push(o)});return{x:s.x,y:s.y,hit:rc.intersectObjects(L,false).length}})()`);
    assert.ok(Math.abs(o.x) < .95 && Math.abs(o.y) < .8 && o.hit == 0, `round ${r + 1} shot ${shot}: ` + JSON.stringify(o));
  }
});
