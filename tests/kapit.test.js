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
