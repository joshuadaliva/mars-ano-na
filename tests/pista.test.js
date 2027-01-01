// The fiesta crowd in the round style: every kind of person comes, stands on the ground, dances, stays light for phones, and nobody covers Aling Maria when you are caught
const test = require('node:test'), assert = require('node:assert'), { serve, launch, open } = require('./helper');
let s, b, p; test.before(async () => { s = await serve(); b = await launch(); p = await open(b, s.url, { width: 750, height: 340, phone: true, tb: 5 }); await p.evaluate(() => { window.requestAnimationFrame = () => 0 }) }); test.after(async () => { await b.close(); s.close() });
const run = q => p.evaluate(q => window.__e(q), `(()=>{cr=4;setLv(1);world();for(const i of['title','story','hint','talk','end','sing'])$(i).hidden=true;$('hud').hidden=false;const fresh=t=>{reset();mode='play';hidden=null;G.intro=false;A.first=false;G.pl=[];G.pal=1;G.sn=G.fire=G.amp=1e9;A.wait=1e9;G.t=t;CC.loud=t>50;for(let i=0;i<340;i++)CC.move(.05,t)},kinds=()=>CC.kit.g.children.filter(m=>m.isInstancedMesh&&m.base);${q}})()`);

test('eleven kinds of people come: feet on the ground, sensible heights, all different, and lighter the farther they are', async () => {
  const o = await run(`fresh(100);const K=kinds(),n=CC.kit.IDS.length;return CC.kit.IDS.map((id,i)=>{const L=K.slice(i*3,i*3+3),g=L[0].geometry;g.computeBoundingBox();const b=g.boundingBox;return{id,low:b.min.y,top:b.max.y,t:L.map(m=>m.geometry.index.count/3),here:CC.PP.filter(m=>m.on&&m.ty==i).length,n}})`);
  assert.equal(o.length, 11); assert.equal(new Set(o.map(q => q.t.join())).size, 11);
  for (const q of o) { assert.ok(Math.abs(q.low) < .03, JSON.stringify(q)); assert.ok(q.top > 1.6 && q.top < 2.15, JSON.stringify(q)); assert.ok(q.t[0] < 7000 && q.t[1] < q.t[0] * .5 && q.t[2] < 1000, JSON.stringify(q)); assert.ok(q.here > 0, q.id + ' is not at the fiesta') }
});

// where a person is drawn: their place, a step aside for you (dx dz), the smoothing (Q_) and the sway (ix iz)
test('everyone who should be in the picture is drawn, once, and the crowd stays light from every side', async () => {
  const o = await run(`fresh(100);const out=[];for(const[x,z]of[[.3,7.9],[.4,-7.1],[-4.1,1.7],[0,17],[-9,2.5]])for(let k=0;k<8;k++){P.x=x;P.z=z;P.yaw=k*PI/4;push3();tick(1/60);cam.updateMatrixWorld(true);CC.draw();const f=new T.Frustum().setFromProjectionMatrix(new T.Matrix4().multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse)),K=kinds(),at=[];let t=0;for(const m of K){t+=m.count*m.geometry.index.count/3;for(let i=0;i<m.count;i++)at.push(m.instanceMatrix.array[i*16+12].toFixed(3)+','+m.instanceMatrix.array[i*16+14].toFixed(3))}const S=new Set(at),miss=CC.PP.filter(m=>m.on&&hyp(m.x-cam.position.x,m.z-cam.position.z)>.4&&f.containsPoint(new T.Vector3(m.x,m.y+1.2,m.z))&&!S.has(Math.fround(m.x+(m.st=='tulak'?0:m.dx)+(m.Q_&&m.Q_.t==T0?m.Q_.o[0]:0)+(m.ix||0)).toFixed(3)+','+Math.fround(m.z+(m.st=='tulak'?0:m.dz)+(m.Q_&&m.Q_.t==T0?m.Q_.o[1]:0)+(m.iz||0)).toFixed(3))).length;out.push({n:at.length,twice:at.length-S.size,miss,t,all:CC.kit.n()})}return out`);
  assert.ok(Math.max(...o.map(q => q.n)) > 60); for (const q of o) { assert.equal(q.twice, 0); assert.equal(q.miss, 0); assert.equal(q.n, q.all); assert.ok(q.t < 125000, 'triangles ' + q.t) }
});

test('they really dance: with the music on, arms and bodies move from beat to beat', async () => {
  const o = await run(`const shot=()=>{CC.draw();const rt=new T.WebGLRenderTarget(375,170),d=new Uint8Array(375*170*4);ren.setRenderTarget(rt);ren.render(sc,cam);ren.readRenderTargetPixels(rt,0,0,375,170,d);ren.setRenderTarget(null);rt.dispose();return d},diff=(a,b)=>{let n=0;for(let i=0;i<a.length;i+=4)n+=Math.abs(a[i]-b[i])+Math.abs(a[i+1]-b[i+1])+Math.abs(a[i+2]-b[i+2])>40;return n};
    fresh(100);P.x=.4;P.z=-7.1;P.yaw=3.2;push3();tick(1/60);beams.visible=false;const a=CC.PP.map(m=>[...m.a]),x=shot();const same=diff(x,shot());for(const m of CC.PP){m.Q_=null;for(let i=0;i<4;i++)m.a[i]=0}const arms=diff(x,shot());/* everyone does the same dance for 16 beats: look at a few of them */let up=0;for(let i=0;i<7;i++){CC.bt+=16;for(let k=0;k<12;k++)tick(1/60);up=Math.max(up,CC.PP.filter(m=>Math.min(m.a[0],m.a[2])<-1.8).length)}return{same,arms,up}`.replace('beams.visible=false;', ''));
  assert.equal(o.same, 0); assert.ok(o.arms > 800, 'arms ' + o.arms); assert.ok(o.up > 12, 'arms up ' + o.up); assert.deepEqual(p.errors, []);
});

test('caught among the dancers: no guest, not even a raised arm, covers her face', async t => {
  const o = await run(`const W=375,H=170,rt=new T.WebGLRenderTarget(W,H),shot=()=>{const d=new Uint8Array(W*H*4);ren.setRenderTarget(rt);ren.render(sc,cam);ren.readRenderTargetPixels(rt,0,0,W,H,d);ren.setRenderTarget(null);return d},v=new T.Vector3(),out=[];const kg=CC.kit?CC.kit.g:null;
    for(let i=0;i<36;i++){fresh(90+R()*70);let x,z;do{x=(R()-.5)*11;z=(R()-.5)*11}while(blocked[cj(z)*GX+ci(x)]);P.x=x;P.z=z;P.yaw=R()*6.28;push3();A.x=P.x+.7;A.z=P.z;caught();for(let k=0;k<200&&mode=='caught';k++)tick(1/60);for(let k=0;k<(i%5)*7;k++)tick(1/60);CC.loud=1;cam.updateMatrixWorld(true);CC.draw();const c=shot();kg.visible=false;const a=shot();nm.visible=false;const b=shot();nm.visible=true;kg.visible=true;
      v.set(nm.position.x,1.42,nm.position.z).project(cam);const y0=(v.y+1)/2*H,cx=(v.x+1)/2*W;let n=0,bad=0;for(let y=Math.max(0,y0|0);y<H;y++)for(let q=Math.max(0,cx-45|0);q<Math.min(W,cx+45);q++){const j=(y*W+q)*4,e=(m,l)=>Math.abs(m[j]-l[j])+Math.abs(m[j+1]-l[j+1])+Math.abs(m[j+2]-l[j+2])>30;if(e(a,b)){n++;bad+=e(a,c)}}out.push([n,bad]);sg.p=sg.c;note();for(let k=0;k<110;k++)tick(1/60)}return out`);
  t.diagnostic(o.map(q => q.join('/')).join(' ')); for (const [n, bad] of o) { assert.ok(n > 300, 'her face is in the picture: ' + n); assert.ok(bad / n < .02, `covered ${bad} of ${n}`) } assert.deepEqual(p.errors, []);
});
