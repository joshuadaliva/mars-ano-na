// The six neighbours in the round style: they stand on the ground, their joints move the right parts, and they stay light enough for phones
const test = require('node:test'), assert = require('node:assert'), { serve, launch, open } = require('./helper');
let s, b, p; test.before(async () => { s = await serve(); b = await launch(); p = await open(b, s.url, { width: 900, height: 404, tb: 5 }); await p.evaluate(() => { window.requestAnimationFrame = () => 0 }) }); test.after(async () => { await b.close(); s.close() });
// where a point of a mesh really is, also when bones move it
const AT = `const at_p=(o,i,v)=>{v.fromBufferAttribute(o.geometry.attributes.position,i);if(o.isSkinnedMesh)o.boneTransform(i,v);return v.applyMatrix4(o.matrixWorld)},bones=g=>{g.updateMatrixWorld(true);g.traverse(o=>{if(o.isSkinnedMesh)o.skeleton.update()})};`;
const run = q => p.evaluate(q => window.__e(q), `(()=>{cr=0;world();reset();${AT}const ALL=[['buboy',BO.g],...npcs.map(n=>[n.id,n.g])];${q}})()`);

test('all six are there, on the ground, with a sensible height, and light', async () => {
  const o = await run(`return ALL.map(([id,g])=>{g.position.set(0,0,0);g.rotation.y=0;kilos(g,9,0);for(const n of['la','ra'])if(!g.o[n=='la'?'hL':'hR'])pahinga(g,n,9);bones(g);const b=new T.Box3(),v=new T.Vector3();let t=0,m=0;g.traverse(o=>{if(!o.isMesh)return;m++;t+=o.geometry.index.count/3;if(o.material.transparent||o.parent==g.santa)return;const q=o.geometry.attributes.position;for(let i=0;i<q.count;i++)b.expandByPoint(at_p(o,i,v))});return{id,low:b.min.y,top:b.max.y,wide:Math.max(b.max.x,-b.min.x),t,m}})`);
  assert.deepEqual(o.map(q => q.id), ['buboy', 'lola', 'ninong', 'jun', 'berto', 'marites']);
  for (const q of o) { assert.ok(Math.abs(q.low) < .02, 'feet: ' + JSON.stringify(q)); assert.ok(q.id == 'buboy' ? q.top > 1.2 && q.top < 1.5 : q.top > 1.55 && q.top < 2.1, 'height: ' + JSON.stringify(q)); assert.ok(q.wide < .66, JSON.stringify(q)); assert.ok(q.t < 26000 && q.m < 7, 'weight: ' + JSON.stringify(q)) }
});

// the lowest, highest and most forward point that a bone (and the ones after it) carries
const PART = `const part=(g,root)=>{bones(g);const S=new Set();root.traverse(b=>{if(b.isBone)S.add(b)});const c=new T.Box3(),v=new T.Vector3();g.traverse(m=>{if(!m.isSkinnedMesh)return;const B=m.skeleton.bones,I=m.geometry.attributes.skinIndex,W=m.geometry.attributes.skinWeight,n=m.geometry.attributes.position.count;for(let i=0;i<n;i++)if(S.has(B[I.getX(i)])&&W.getX(i)>.5||S.has(B[I.getY(i)])&&W.getY(i)>.5)c.expandByPoint(at_p(m,i,v))});return c};`;
test('Buboy and Marites really point at you: a straight arm, one finger out, on the line from the shoulder to you', async () => {
  const o = await run(`${PART}return[BO.g,npcs[4].g].flatMap(g=>[[2,3],[-1,4],[0,1.6]].map(([x,z])=>{g.position.set(0,0,0);g.rotation.y=Math.atan2(x,z);turo(g,9,x,1.3,z);bones(g);const w=b=>b.getWorldPosition(new T.Vector3()),a=w(g.ra),e=w(g.ra.f),h=w(g.ra.h),u=e.clone().sub(a).normalize(),f=h.clone().sub(e).normalize(),c=part(g,g.B['ra:turo']),t=new T.Vector3(x,1.3,z).sub(a).normalize(),tip=c.getCenter(new T.Vector3()).sub(a).normalize();return{straight:u.dot(f),aim:tip.dot(t),others:['luwag','bukas'].map(k=>g.B['ra:'+k].scale.x)}}))`);
  for (const q of o) { assert.ok(q.straight > .97, 'elbow straight ' + JSON.stringify(q)); assert.ok(q.aim > .93, 'aims at you ' + JSON.stringify(q)); assert.ok(q.others.every(v => v < .01), 'one hand at a time ' + JSON.stringify(q)) }
});

test('walking and running: a foot is always on the ground and never in it, and the knees bend', async () => {
  const o = await run(`${PART}return ALL.map(([id,g])=>{g.position.set(0,0,0);g.rotation.y=0;let lo=9,hi=-9,knee=0;for(const A of[1,1.5])for(let i=0;i<16;i++){kapit.lakad(g,i*PI/8,A,{k:1});const y=Math.min(part(g,g.ll).min.y,part(g,g.rl).min.y);lo=Math.min(lo,y);hi=Math.max(hi,y);knee=Math.max(knee,g.ll.f.rotation.x)}kilos(g,9,0);kapit.lakad(g,0,0,{});return{id,lo,hi,knee}})`);
  for (const q of o) { assert.ok(q.lo > -.05 && q.hi < .07, 'feet: ' + JSON.stringify(q)); assert.ok(q.knee > .7, JSON.stringify(q)) }
});

test('no arm or hand goes into their own body, standing, waving, telling, pointing, walking or running', async () => {
  const o = await run(`const inn=(by,x,y,z)=>{if(y<by[0][0]||y>by[by.length-1][0]-.12)return 0;let i=0;while(i<by.length-2&&by[i+1][0]<y)i++;const A=by[i],B=by[i+1],k=(y-A[0])/(B[0]-A[0]),m=j=>(A[j]||0)*(1-k)+(B[j]||0)*k;z-=m(3)*(z>0?1:.3);const r=(Math.abs(x/m(1))**2.3+Math.abs(z/m(2))**2.3)**(1/2.3);return r<1?(1-r)*Math.min(m(1),m(2)):0},v=new T.Vector3(),out=[];
    for(const[id,g]of ALL.filter(q=>q[0]!='ninong'&&q[0]!='berto'||1)){g.scale.setScalar(1);g.position.set(0,0,0);g.rotation.y=0;const F=[()=>pahinga(g,'ra',9),()=>kaway(g,9),()=>kwento(g,9),()=>turo(g,9,.5,1.4,5)];if(['buboy','marites'].includes(id))for(let i=0;i<8;i++)for(const A of[1,1.5])F.push(()=>kapit.lakad(g,i*PI/4,A,{k:1}));let mx=0;for(const f of F){f();g.B.tb.rotation.set(0,0,0);g.B.ug.position.y=0;bones(g);const S=new Set();for(const j of['la','ra'])g[j].f.traverse(b=>S.add(b));g.traverse(m=>{if(!m.isSkinnedMesh)return;const B=m.skeleton.bones,I=m.geometry.attributes.skinIndex,W=m.geometry.attributes.skinWeight,n=m.geometry.attributes.position.count;for(let i=0;i<n;i+=2)if(S.has(B[I.getX(i)])||W.getY(i)>.9&&S.has(B[I.getY(i)])){at_p(m,i,v);mx=Math.max(mx,inn(g.o.body,v.x,v.y,v.z))}})}out.push([id,+mx.toFixed(3)])}BO.g.scale.setScalar(1.08);return out`);
  for (const [id, d] of o) assert.ok(d < .02, `${id}: an arm is ${d} m inside the body`);
});

test('faces: they blink, look at you, open their mouth when they talk, and look surprised when they find you', async () => {
  const o = await run(`return ALL.map(([id,g])=>{g.position.set(0,0,0);g.rotation.y=0;const go=(q,n=50)=>{let lid=-9,x=0;const open=new Set;for(let i=0;i<n;i++){kapit.buhay(g,i/30,1/30,q);open.add(g.bb);lid=Math.max(lid,g.B.l1.rotation.x-g.B.l1.r0.x);x=g.hd.rotation.y}return{open:[...open],lid,x,brow:g.B.b1.position.y-g.B.b1.p0.y}};const a=go({},240),l=go({at:[2,1.4,3]}),r=go({at:[-2,1.4,3]}),k=go({talk:1}),s=go({mood:'gulat'});const ga=go({mood:'galit'}),ta=go({mood:'tawa'}),oh=s.open.at(-1);go({});return{id,sad:ga.open.at(-1),ha:ta.open.at(-1),oh,blink:a.lid,quiet:a.open,talk:k.open,turn:l.x-r.x,brow:s.brow,rest:g.bb}})`);
  for (const q of o) { assert.ok(q.blink > .7, JSON.stringify(q)); assert.deepEqual(q.quiet, ['ng']); assert.ok(q.talk.length >= 3, JSON.stringify(q)); assert.deepEqual([q.sad, q.ha, q.oh], ['si', 'ha', 'oh']); assert.ok(q.turn > .4, JSON.stringify(q)); assert.ok(q.brow > .01, JSON.stringify(q)); assert.equal(q.rest, 'ng') }
});

test('each one looks different, and the page has no errors', async () => {
  const o = await run(`return ALL.map(([id,g])=>{const s=new Set();g.traverse(o=>{const c=o.isMesh&&o.geometry.attributes.color;if(c)for(let i=0;i<c.count;i+=3)s.add([c.getX(i),c.getY(i),c.getZ(i)].map(v=>v.toFixed(2)).join())});return[...s].sort().join('|')})`);
  assert.equal(new Set(o).size, 6); assert.deepEqual(p.errors, []);
});

test('your child, your date and Aling Nenang: on the ground, right height, light, and the date holds the flowers', async () => {
  const o = await run(`return[['anak',kapit.anak()],['date',kapit.date()],['nenang',kapit.nenang()]].map(([id,g])=>{g.position.set(0,0,0);bones(g);const b=new T.Box3(),v=new T.Vector3();let t=0;g.traverse(o=>{if(!o.isMesh)return;for(let q=o;q;q=q.parent)if(!q.visible)return;t+=o.geometry.index.count/3;if(o.material.transparent)return;const q=o.geometry.attributes.position;for(let i=0;i<q.count;i++)b.expandByPoint(at_p(o,i,v))});sc.remove(g);return{id,low:b.min.y,top:b.max.y,t,front:b.max.z}})`);
  const H = { anak: [1.1, 1.4], date: [1.65, 1.9], nenang: [1.8, 2.05] };
  for (const q of o) { assert.ok(Math.abs(q.low) < .02, JSON.stringify(q)); assert.ok(q.top > H[q.id][0] && q.top < H[q.id][1], JSON.stringify(q)); assert.ok(q.t < 26500, JSON.stringify(q)) } assert.ok(o[1].front > .35, 'flowers in front of her');
});

test('Aling Nenang shows one face at a time, and the three are not the same', async () => {
  const o = await run(`const g=mkNe(),see=()=>Object.keys(g.F).filter(k=>g.F[k].every(m=>m.visible)),sum=k=>{let s=0;for(const m of g.F[k])for(const v of m.geometry.attributes.position.array)s+=v*v;return s.toFixed(3)};const a=[see()];for(const k of['mad','shut','calm']){g.face(k);a.push(see())}let q=g.fan;while(q&&q!=g.ra.h)q=q.parent;const n=new Set(Object.keys(g.F).map(sum)).size;sc.remove(g);return{a,n,fan:q==g.ra.h}`);
  assert.deepEqual(o, { a: [['calm'], ['mad'], ['shut'], ['calm']], n: 3, fan: true });
});

test('in the stories you can see your child and your date, not hidden behind anything', async () => {
  for (const [r, h] of [[2, 1.05], [3, 1.5]]) for (const shot of [0, 1]) {
    const o = await p.evaluate(q => window.__e(q), `(()=>{cr=${r};world();$('title').hidden=true;story();if(${shot}){G.ct=1;nextShot()}for(let i=0;i<40;i++)tick(1/60);sc.updateMatrixWorld(true);cam.updateMatrixWorld(true);const m=inPic.children[0],v=new T.Vector3(m.position.x,${h},m.position.z),s=v.clone().project(cam),d=v.clone().sub(cam.position),l=d.length(),rc=new T.Raycaster(cam.position.clone(),d.normalize(),0,l-.35);const own=o=>{for(;o;o=o.parent)if(o==inPic||o==hand||o==vm)return true};const L=[];sc.traverseVisible(o=>{if(o.isMesh&&!o.isInstancedMesh&&!o.material.transparent&&!own(o))L.push(o)});return{x:s.x,y:s.y,hit:rc.intersectObjects(L,false).length}})()`);
    assert.ok(Math.abs(o.x) < .95 && Math.abs(o.y) < .8 && o.hit == 0, `round ${r + 1} shot ${shot}: ` + JSON.stringify(o));
  }
});
