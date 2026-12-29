// Aling Maria's look: about 40, grumpy and a little scary, bun and three curlers
const { test, before, after } = require('node:test'), assert = require('node:assert'), fs = require('fs'), path = require('path');
const { serve, launch, open } = require('./helper');
const ROOT = process.env.GAME_ROOT || path.join(__dirname, '..');
let s, b, p; const ev = (q, g = p) => g.evaluate(q => __e(q), q);
before(async () => { s = await serve(); b = await launch(); p = await open(b, s.url, { tb: 5 }); await ev(`window.requestAnimationFrame=()=>0;0`) });
after(async () => { await b.close(); s.close() });
const FACES = { calm: ['browC', 'eyes', 'lidC', 'mouF'], calmB: ['browC', 'lidB', 'mouF'], calmT: ['browC', 'eyes', 'lidC', 'mouT'], mad: ['browM', 'eyesM', 'lidM', 'mouS'], madT: ['browM', 'eyesM', 'lidM', 'mouG'] };
const COLORS = `(m=>{const c=m.geometry.attributes.color,o={};for(let i=0;i<c.count;i++)o[[0,1,2].map(j=>c.array[i*3+j]).join()]=1;return Object.keys(o)})`;

test('model: every part arrived whole, with the size the loading bar expects', async () => {
  const o = await ev(`(()=>{let n=0,bad=[];nm.traverse(m=>{if(!m.isMesh||!m.material.vertexColors||m.material.transparent||!m.geometry.index)return;n++;const a=m.geometry.attributes.position,x=m.geometry.index;for(let i=0;i<a.array.length;i++)if(!isFinite(a.array[i])||Math.abs(a.array[i])>3){bad.push('pos');break}for(let i=0;i<x.count;i++)if(x.getX(i)>=a.count){bad.push('idx');break}});return{n,bad}})()`);
  assert.ok(o.n > 25); assert.deepEqual(o.bad, []); assert.deepEqual(p.errors, []);
  const h = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8'), m = h.match(/id="marsb" type="text\/plain">([^<]*)</)[1];
  assert.equal(+h.match(/MODEL=(\d+)/)[1], m.length);
});
for (const f in FACES) test(`face "${f}": only its own pieces show, and none is hidden inside her head`, async () => {
  const o = await ev(`(()=>{nm.position.set(0,0,0);nm.rotation.set(0,0,0);nm.hd.rotation.set(0,0,0);nm.bd.rotation.set(0,0,0);setFace('calm');putFace('${f}');nm.updateMatrixWorld(true);const on=Object.keys(nm.fx).filter(k=>nm.fx[k].visible).sort(),r=new T.Raycaster(),skin=nm.hd.children[0],hid={};
    for(const k of on.filter(k=>/brow|mou/.test(k))){const m=nm.fx[k],a=m.geometry.attributes.position,v=new T.Vector3();let seen=0,all=0;for(let i=0;i<a.count;i+=3){v.fromBufferAttribute(a,i).applyMatrix4(m.matrixWorld);r.set(new T.Vector3(v.x,v.y,3),new T.Vector3(0,0,-1));const h=r.intersectObject(skin)[0];all++;if(!h||h.point.z<v.z)seen++}hid[k]=seen/all}setFace('calm');return{on,hid}})()`);
  assert.deepEqual(o.on, FACES[f]); for (const k in o.hid) assert.ok(o.hid[k] > .3, `${k} is ${Math.round(o.hid[k] * 100)}% in front of the skin`);
});
test('not old: no folds, mole or gray hair; dark hair', async () => {
  const c = await ev(`${COLORS}(nm.hd.children[1])`); assert.ok(!c.includes('105,71,49') && !c.includes('74,35,24'), 'old lines are gone');
  assert.ok(c.includes('51,32,27'), 'dark hair'); for (const q of c) { const [r, g, b] = q.split(',').map(Number); assert.ok(!(Math.max(r, g, b) - Math.min(r, g, b) < 14 && r > 110), 'gray: ' + q) }
});
test('still her: three curlers, red glasses, earrings', async () => {
  const c = await ev(`${COLORS}(nm.hd.children[1])`); for (const q of ['255,134,184', '111,198,245', '255,210,63', '214,40,58']) assert.ok(c.includes(q), q);
});
test('grumpy: her brows slant down to the nose when calm, and more when mad', async () => {
  const [c, m] = await ev(`['browC','browM'].map(k=>{const a=nm.fx[k].geometry.attributes.position;let i=[0,0],o=[0,0];for(let j=0;j<a.count;j++){const x=Math.abs(a.getX(j)),y=a.getY(j);if(x<.05){i[0]+=y;i[1]++}if(x>.13){o[0]+=y;o[1]++}}return o[0]/o[1]-i[0]/i[1]})`);
  assert.ok(c > .03, 'calm ' + c); assert.ok(m > c + .03, 'mad ' + m);
});
test('the frown goes away when she smiles and comes back after', async () => {
  assert.deepEqual(await ev(`(()=>{const f=()=>[nm.kun.visible,nm.fx.mouF.scale.y];const a=f();smile(true);const b=f();smile(false);return[a,b,f()]})()`), [[true, 1], [false, -1], [true, 1]]);
});
test('a normal, grown shape: arms outside the dress, head smaller than before', async () => {
  const o = await ev(`(()=>{const w=(m,lo,hi)=>{const a=m.geometry.attributes.position;let q=0;for(let i=0;i<a.count;i++)if(a.getY(i)>lo&&a.getY(i)<hi)q=Math.max(q,Math.abs(a.getX(i)));return q},dr=nm.bd.children.find(m=>m.isMesh);return{waist:w(dr,1.0,1.12),arm:Math.abs(nm.la.position.x),sym:nm.la.position.x+nm.ra.position.x,hd:nm.hd.scale.x}})()`);
  assert.ok(o.arm > o.waist - .02, JSON.stringify(o)); assert.equal(o.sym, 0); assert.equal(o.hd, .9);
});
for (const [name, width, height] of [['tall phone', 360, 661], ['wide phone', 740, 360]]) test(`caught: her whole face is on the screen in all five places (${name})`, async () => {
  const g = await open(b, s.url, { tb: 5, width, height }); await ev(`window.requestAnimationFrame=()=>0;0`, g);
  for (let r = 0; r < 5; r++) {
    const o = await ev(`(()=>{cr=${r};setLv(1);world();reset();for(const i of['title','hint','story','talk','end','sing'])$(i).hidden=true;mode='play';P.x=0;P.z=0;A.x=0;A.z=-2;caught();for(let i=0;i<60;i++)tick(1/30,9+i/30);cam.updateMatrixWorld(true);nm.updateMatrixWorld(true);const v=new T.Vector3(),q=[[0,-.02,.2],[-.2,.27,.2],[.2,.27,.2],[0,.45,.2]].map(a=>{v.set(...a);nm.hd.localToWorld(v);v.project(cam);return[v.x,v.y,v.z]});return{mode,q,face:Object.keys(nm.fx).filter(k=>nm.fx[k].visible).includes('browM')}})()`, g);
    assert.equal(o.mode, 'caught'); assert.ok(o.face, 'mad face'); for (const [x, y, z] of o.q) assert.ok(Math.abs(x) < 1 && Math.abs(y) < 1 && z < 1, `place ${r}: ${x.toFixed(2)},${y.toFixed(2)}`);
  }
  assert.deepEqual(g.errors, []); await g.context().close();
});
test('logo: a see-through picture that shows on the home screen', async () => {
  const o = await p.evaluate(async () => { const i = new Image; i.src = 'img/mars-logo.webp'; await i.decode(); const c = document.createElement('canvas'); c.width = i.width; c.height = i.height; const x = c.getContext('2d'); x.drawImage(i, 0, 0); const a = (u, v) => x.getImageData(u * i.width | 0, v * i.height | 0, 1, 1).data[3]; return { w: i.width, corner: a(.02, .02), mid: a(.42, .6) } });
  assert.ok(o.w >= 400); assert.equal(o.corner, 0); assert.equal(o.mid, 255);
});
test('her voice did not change: every one of her lines still plays the same recordings', async () => {
  const f = fs.readFileSync(path.join(ROOT, 'snd/boses.bin')), n = f.readUInt32LE(0), m = JSON.parse(f.subarray(4, 4 + n)), k = Object.keys(m).filter(q => q.startsWith('Aling Maria|')).sort(), h = require('crypto').createHash('sha256');
  for (const q of k) h.update(q).update(f.subarray(4 + n + m[q][0], 4 + n + m[q][0] + m[q][1]));
  assert.equal(k.length + ' ' + h.digest('hex').slice(0, 16), '159 353bde9abe86292c');
});
