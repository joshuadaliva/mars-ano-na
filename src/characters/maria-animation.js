// How she walks, runs, points, shouts and falls.
import {
  A, batch, body, calm, cam, clamp, cr, faceTick, fallYaw, G, HAWAK, hyp, KH, lerp, marsR, mode, nGl, nLamp, nm, PI,
  pk, poseSpot, REACH, SK, solids, T, T0, TAWAG,
} from '../all.js';

// her right arm in the opening scene, u seconds after she gets there: it moves with the sound
const sandok=(()=>{const g=new T.Group(),b=batch();b.cyl(0,-.42,.3,.018,.018,.62,'#b88a52',PI/2-.25,0,0,6);b.ball(0,-.5,.62,.075,'#c9ced3',8);g.add(b.mesh());g.visible=false;nm.ra.f.add(g);return g})();
function kamayTawag(u,t){const k=TAWAG[pk()][1],a=nm.ra,on=u<1.05;a.hawak(k=='busina'?'patag':'kamao');if(k=='knock'){a.rotation.x=-1.6+Math.sin(t*22)*.25;return}
  if(k=='busina'){const h=u<.2||u>.3&&u<.8;a.rotation.set(-1.42-(h?.1:0),0,.05);a.f.rotation.x=h?-.12:-.3}
  if(k=='bell'){a.rotation.set(-1.25+(on?Math.sin(u*PI*2/.3)*.2:0),0,-.05);a.f.rotation.x=-.35;SK.bell.g.rotation.x=Math.sin(u*PI*2/.6)*.3*Math.exp(-u*.7)}
  if(k=='kawa'){const h=on?Math.abs(Math.sin(u*PI/.32)):.55;sandok.visible=true;a.rotation.set(-.75-h*.75,0,.05);a.f.rotation.x=-.35-h*.35}}
const stun=(k,t)=>{A.su=null;A.lg=null;G.dz=null;A.sk=k;A.stun=t;A.s0=t;A.fo=null;A.fy=k=='slip'?fallYaw():REACH[k]&&mode=='play'?poseSpot(REACH[k]):null};
const VH=new T.Vector3(),QH=new T.Quaternion(),QI=new T.Quaternion();
const JT={};let jT=0,wPh=0,wRun=false;
/* how fast she really moved, so her legs never stand still while she goes, and never run on the spot */
const tulin=dt=>{const l=hyp(A.x-(A.qx??A.x),A.z-(A.qz??A.z)),v=dt>0?l/dt:0;A.qx=A.x;A.qz=A.z;return A.rv=v>14?A.rv||0:lerp(A.rv||0,v,1-Math.exp(-dt*14))};
// what she carries never goes through a wall: near one she pulls it in
let itK=1;const itP=new T.Vector3(),itB=new Map();
function itFit(it){const g=it.children.find(q=>q.visible);if(!g)return 1;let L=itB.get(g);if(!L){const b=new T.Box3();for(const m of g.children){m.geometry.computeBoundingBox();b.union(m.geometry.boundingBox)}L=[];for(const x of[b.min.x,(b.min.x+b.max.x)/2,b.max.x])for(const y of[b.min.y,(b.min.y+b.max.y)/2,b.max.y])for(const z of[b.min.z,b.max.z])L.push([x,y,z]);itB.set(g,L)}
  it.updateWorldMatrix(true,false);const x0=it.matrixWorld.elements[12],z0=it.matrixWorld.elements[14],W_=solids.filter(q=>q.see&&!q.off&&x0>q.x0-.9&&x0<q.x1+.9&&z0>q.z0-.9&&z0<q.z1+.9);if(!W_.length)return 1;
  for(const k of[1,.8,.6,.4,.2])if(L.every(q=>{itP.set(q[0]*k,q[1]*k,q[2]*k).applyMatrix4(it.matrixWorld);return!W_.some(w=>itP.x>w.x0-.01&&itP.x<w.x1+.01&&itP.z>w.z0-.01&&itP.z<w.z1+.01)}))return k;return 0}
const pigilK=[1,1,1,1],pigilB=[],pigil=(m,dt)=>{const near=solids.filter(q=>q.see&&!q.off&&!q.open&&A.x>q.x0-1.3&&A.x<q.x1+1.3&&A.z>q.z0-1.3&&A.z<q.z1+1.3);
  if(near.length){const r=m.bd.rotation,x=r.x;m.bd.updateWorldMatrix(true,false);if(x>.02&&near.some(w=>{for(const u of[-.2,0,.2]){itP.set(u,.42,.2).applyMatrix4(m.bd.matrixWorld);if(itP.x>w.x0-.03&&itP.x<w.x1+.03&&itP.z>w.z0-.03&&itP.z<w.z1+.03)return true}}))r.x=x*.15}
  ['la','ra','ll','rl'].forEach((n,i)=>{const a=m[n],r=a.rotation,f=a.f.rotation,arm=i<2,p=[r.x,r.y,r.z,f.x],h=arm?[.02,0,i?.2:-.2,-.3]:[0,0,r.z,.04],put=k=>{r.set(lerp(h[0],p[0],k),lerp(h[1],p[1],k),lerp(h[2],p[2],k));f.x=lerp(h[3],p[3],k)};if(!near.length&&pigilK[i]==1)return;
  if(!pigilB[i]){const b=new T.Box3();a.f.children.forEach(o=>{if(o.isMesh){o.geometry.computeBoundingBox();b.union(o.geometry.boundingBox)}});if(a.hb)b.union(a.hb.boundingBox);const c=b.getCenter(new T.Vector3());pigilB[i]=[[c.x,b.min.y+.02,b.min.z+.02],[c.x,b.min.y+.02,b.max.z-.01],[b.min.x,b.min.y+.06,c.z],[b.max.x,b.min.y+.06,c.z],[c.x,c.y,c.z],[c.x,b.max.y-.03,c.z]]}
  let g=0;for(const k of[1,.75,.5,.25,0]){g=k;put(k);a.f.updateWorldMatrix(true,false);if(pigilB[i].every(q=>{itP.set(...q).applyMatrix4(a.f.matrixWorld);return!near.some(w=>itP.x>w.x0-.02&&itP.x<w.x1+.02&&itP.z>w.z0-.02&&itP.z<w.z1+.02)}))break}
  const o=pigilK[i];pigilK[i]=g<o?g:Math.min(g,o+dt*3);put(pigilK[i])})};
/* her hand takes the thing by its grip: the thumb lies along it, the fingers go on from the forearm as far as they can, and the thing moves into the hand.
   lay: a flat thing leans on the open palm. The other hand does what the moment asks */
const HX=new T.Vector3(),HY=new T.Vector3(),HZ=new T.Vector3(),HM=new T.Matrix4(),HG=[['ilaw',[0,0,1],[0,0,0]],['bayong',[0,0,1],[0,-.045,0]],0,['tungkod',[0,1,0],[0,-.03,0]],['tungkod',[0,1,0],[0,-.025,0]]];
// a thing that gets smaller or bigger does so around the spot where she holds it
const HP=new T.Vector3(),HV=new T.Vector3(),hawakAt=it=>it.position.copy(HP).addScaledVector(HV,-it.scale.x);
function hawakan(m){const a=m.la,h=a.h,it=m.it.visible?m.it:m.li,g=m.it.visible&&HG[cr];
  if(g){const r=HAWAK[g[0]];a.hawak(g[0]);HX.set(...g[1]).applyQuaternion(it.quaternion);HZ.set(0,-1,0).addScaledVector(HX,HX.y).normalize();HX.multiplyScalar(a.s);HY.crossVectors(HZ,HX);h.quaternion.setFromRotationMatrix(HM.makeBasis(HX,HY,HZ));
    VH.set(0,-r-.014*KH,.078*KH).applyQuaternion(h.quaternion).add(h.position);HX.set(...g[2]).applyQuaternion(it.quaternion)}
  else{a.hawak('patag');HY.set(0,0,-1).applyQuaternion(it.quaternion);HZ.set(0,1,0).applyQuaternion(it.quaternion);HX.crossVectors(HY,HZ);h.quaternion.setFromRotationMatrix(HM.makeBasis(HX,HY,HZ));
    VH.set(0,-.02*KH,.07*KH).applyQuaternion(h.quaternion).add(h.position);HX.set(0,it==m.li?-.08:-.05,it==m.li?-.016:.004).applyQuaternion(it.quaternion)}
  HP.copy(VH);HV.copy(HX);hawakAt(it);
  const k=A.stun>0&&A.sk;m.ra.hawak(k?k=='tired'?'patag':k=='pick'?'luwag':'bukas':mode=='caught'?'turo':A.st=='chase'&&!G.full||wRun?'kamao':'luwag')}
function animNena(t0,v){const t=T0,m=nm,far=hyp(A.x-cam.position.x,A.z-cam.position.z),dt=clamp(T0-jT,0,.12);jT=T0;faceTick(T0);m.cone.visible=far>9&&pk()==0;nLamp.visible=nGl.visible=pk()==0;m.rotation.order='YXZ';
  const z={y:0,rx:0,rz:0,br:0,bz:0,hx:0,hy:0,hz:0,lx:-.42,lz:.34,lf:-1.72,rx_:.74,ry_:-.15,rz_:.71,rf:-1.82,l1:0,l2:0,k1:0,k2:0,q:12},sw=(a,b)=>Math.sin(t*a+(b||0)),
   go=v>.1,run=wRun=go&&v>(wRun?3.9:4.3),u=v/(m.scale.x/1.08),f=run?10.5+u*.5:6.2+u,ph=wPh=(wPh+dt*f)%(PI*2);   /* longer and quicker steps the faster she goes: the foot on the ground stays where it is */
  if(A.stun>0&&A.sk){const e=A.s0-A.stun;if(A.sk=='slip'){const k=Math.min(1,e*3.5),u=A.stun<.5?A.stun*2:1;z.q=30;z.rx=-PI/2*k*u;z.y=Math.sin(Math.min(1,e*2.2)*PI)*.7+.3*k*u;z.l1=-1+sw(16)*.45;z.l2=-1-sw(16)*.45;z.k1=z.k2=.7;z.lx=-2.5+sw(13)*.5;z.rx_=-2.5-sw(13)*.5;z.ry_=0;z.lz=-.5;z.rz_=.5;z.lf=z.rf=-.4;z.hx=.35}
    else if(A.sk=='hit'){z.rz=sw(9)*.12;z.hy=sw(12)*.5;z.lx=z.rx_=-2.4;z.ry_=0;z.lz=-.17;z.rz_=.17;z.lf=z.rf=-1}
    else if(A.sk=='pick'){const k=Math.min(1,e*4,A.stun*4);z.br=.95*k;z.rx_=-.9*k+sw(9)*.12;z.ry_=0;z.rz_=.05;z.rf=-.3;z.l1=z.l2=-.75*k;z.k1=z.k2=1.25*k;z.y=-.16*k;z.lx=.1;z.lf=-1.5;z.hx=-.35*k}
    else if(A.sk=='tired'){z.br=.42+sw(7)*.06;z.lx=z.rx_=-.62;z.ry_=0;z.lz=.1;z.rz_=-.1;z.lf=z.rf=-.42;z.l1=z.l2=-.34;z.k1=z.k2=.42;z.y=-.03;z.hx=-.12+sw(7)*.1}
    else{z.q=22;z.y=Math.abs(Math.sin(e*9))*.12;z.rx_=-1.75;z.ry_=.1;z.rz_=.1;z.rf=-.12;z.lx=-.2;z.lz=-.25;z.lf=-1.7;z.br=-.06}}
  else{const s=go?Math.sin(ph):0,a=go?Math.min(1,u/(run?.54:.625)/f):0;z.y=go?Math.abs(Math.cos(ph))*(run?.075:.03):Math.sin(t*2.1)*.006;z.l1=s*a;z.l2=-s*a;z.k1=go?Math.max(0,Math.cos(ph))*(run?1.15:.55):0;z.k2=go?Math.max(0,-Math.cos(ph))*(run?1.15:.55):0;z.bz=s*(run?.05:.06);z.hz=-s*.05;if(go)z.q=26;
    if(go){z.rx_=-s*(run?1:.55);z.ry_=0;z.rz_=.16;z.rf=run?-1.35:-.4;z.lx=-.42+s*.12}else{z.br=Math.sin(t*2.1)*.012;z.hy=A.wait>0?sw(2)*.55:sw(.7)*.12;z.hx=A.wait>0?sw(1.3)*.08:0}
    if(A.st=='chase'&&!G.full){z.br=run||go?.2:.1;z.hx=-.12;z.rx_=-2.35+sw(15)*.3;z.ry_=0;z.rz_=.12;z.rf=-.75+sw(15,1)*.35;z.lx=-.7+s*.35;z.lf=-1.25;z.q=26}
    if(mode=='caught'){const w=clamp((G.ct-.9)/1.2,0,1),n=G.ct>.8;z.q=n?13:9;z.br=.05+w*.05;z.hx=.05-w*.03;z.hz=.2*w;z.hy=-.1*w;z.rx_=-2.45+sw(15)*.12*(1-w);z.rz_=.42;z.rf=-.9;if(n){z.lx=-1.02;z.lz=-.72;z.lf=-1.05+sw(23)*.05*(1-w)}else{z.lx=.05;z.lz=.25;z.lf=-1.2}}
    if(mode=='cut'&&!go){z.ry_=0;z.rz_=.05;z.rf=-.55}}
  const ls_=mode=='caught'||mode=='sing'||mode=='title';if(!ls_&&!(A.stun>0&&A.sk)){const c=A.st=='chase'&&!G.full,w=go?Math.sin(ph):0;
    if(cr==0){z.lx=c?-.3+w*.1:-.16+w*.05;z.lz=.06;z.lf=c?-.85:-.8}
    else if(cr==1){z.lx=.04+w*(c?.4:.16);z.lz=-.16;z.lf=-.12}
    else if(cr==2){z.lx=-.4+w*(c?.2:.06);z.lz=-.16;z.lf=-1.2}
    else if(cr==3){z.lx=c?-2.45+sw(17)*.35:-.1+w*.1;z.lz=c?-.3:-.42;z.lf=c?-.3:-1.5;if(c){z.rx_=-w;z.rf=-1.3}}
    else if(cr==4){z.lx=c?-.42+w*.05:-.38+sw(1.7)*.03;z.lz=.3;z.lf=-1.92}}
  const K=1-Math.exp(-dt*z.q);for(const k in z)if(k!='q')JT[k]=JT[k]==null||dt>.11?z[k]:JT[k]+(z[k]-JT[k])*K;const j=JT;
  let[bx_,bz_]=mode=='play'||mode=='talk'?body(A,marsR(),dt):[A.x,A.z];{const in_=mode=='play'||mode=='talk',f=in_&&A.stun>0&&A.fo,k=!in_||dt>.11?1:1-Math.exp(-dt*(f?18:9)),w=f&&A.sk=='slip'?Math.min(1,A.stun*2):1;{const a=(f?f[0]*w:0)-(A.ox||0),b=(f?f[1]*w:0)-(A.oz||0),l=hyp(a,b),g=in_&&dt<=.11?Math.min(k,4.5*dt/(l||1)):1;A.ox=(A.ox||0)+a*g;A.oz=(A.oz||0)+b*g}bx_+=A.ox;bz_+=A.oz}m.position.set(bx_,j.y,bz_);m.rotation.set(j.rx,A.yaw,j.rz);const hp_=.8*(1-Math.cos(j.br));m.bd.rotation.set(j.br,0,j.bz);m.bd.position.set(0,hp_,-Math.sin(j.br)*.8);m.sk.rotation.set(-j.br*.8,0,-j.bz*.4);const st_=Math.abs(j.l1-j.l2)*.5;m.sk.scale.set(1+st_*.02,1,1+st_*.24);
  m.hd.rotation.set(j.hx,j.hy,j.hz);m.la.rotation.set(j.lx,0,j.lz);m.la.f.rotation.x=j.lf;m.ra.rotation.set(j.rx_,j.ry_,j.rz_);m.ra.f.rotation.x=j.rf;m.ll.rotation.x=j.l1;m.rl.rotation.x=j.l2;m.ll.f.rotation.x=j.k1;m.rl.f.rotation.x=j.k2;
  if(mode=='play'||mode=='talk')pigil(m,dt);
  m.li.rotation.set(-(j.lx+j.lf)-.22,0,-j.lz);{const c=mode=='caught'&&G.ct>.7,k=m.li.scale.x+((c?1.3:1)-m.li.scale.x)*(1-Math.exp(-dt*12));m.li.scale.setScalar(k);m.nt.visible=mode=='caught'}m.li.visible=ls_;m.it.visible=!ls_;m.it.rotation.set(-(j.lx+j.lf)*(cr==3&&A.st=='chase'?.8:1)+(cr==0?.16:cr==4?-.35:0),0,-j.lz);m.it.scale.setScalar(1);hawakan(m);if(m.it.visible){const k=itFit(m.it),o=itK;itK=k<o?k:Math.min(k,o+dt*3);m.it.scale.setScalar(Math.max(itK,.001));hawakAt(m.it)}if(mode=='caught')kamay()}
/* her hands stop at her dress and her face: after every pose, each arm turns just enough to come out of her body */
const kamay=(()=>{const NA=32,DY=.025,tab=(ms,sph)=>{const t={},p=[0,1,2].map(()=>new T.Vector3()),v=new T.Vector3();for(const m of ms){const a=m.geometry.attributes.position,x=m.geometry.index;for(let i=0;i<x.count;i+=3){for(let j=0;j<3;j++)p[j].fromBufferAttribute(a,x.getX(i+j));for(let u=0;u<=3;u++)for(let w=0;w<=3-u;w++){v.set(0,0,0).addScaledVector(p[0],u/3).addScaledVector(p[1],w/3).addScaledVector(p[2],1-(u+w)/3);const h=sph?Math.atan2(v.y-.27,hyp(v.x,v.z))*.3:v.y,r=sph?Math.hypot(v.x,v.y-.27,v.z):hyp(v.x,v.z),k=Math.round(h/DY)*NA+(Math.round(Math.atan2(v.x,v.z)/PI/2*NA)+NA)%NA;if(!(t[k]>r))t[k]=r}}}return t},
  at=(t,h,g)=>{h/=DY;g=(g/PI/2*NA+NA)%NA;const i=Math.floor(h),j=Math.floor(g),a=h-i,b=g-j;let v=0,w=0;for(let m=0;m<2;m++)for(let n=0;n<2;n++){const r=t[(i+m)*NA+(j+n)%NA];if(r){const k=(m?a:1-a)*(n?b:1-b);v+=r*k;w+=k}}return w>.05?v/w:0};
 let TB=null,TS,TH,kT=0;const DD=[[0,0,0,0],[0,0,0,0]],PT_=[],v=new T.Vector3(),w=new T.Vector3(),ma=new T.Matrix4(),mf=new T.Matrix4(),is=new T.Matrix4(),ih=new T.Matrix4(),eu=new T.Euler(),one=new T.Vector3(1,1,1),q4=new T.Quaternion(),ps=new T.Vector3();
 const init=()=>{const me=o=>o.children.filter(m=>m.isMesh);TB=tab([me(nm.bd)[0]]);TS=tab([nm.sk.children[0],nm.sk.children[2]]);TH=tab([nm.hd.children[0]],1);for(const a of[nm.la,nm.ra]){const o=[];for(const[q,n]of[[me(a)[0].geometry,0],[me(a.f)[0].geometry,1]]){const g=q.attributes.position,s=n?g.count/24:g.count/12;for(let i=0;i<g.count;i+=s){v.fromBufferAttribute(g,i|0);if(n||v.y<-.14)o.push([n,v.x,v.y,v.z])}}PT_.push(o)}},
 /* the hand as it is now: the tip of every finger, the back of every knuckle, and points all over. Kept per shape */
 kam=new Map(),bahagi=(a,s)=>{const m=a.h.children.find(q=>q.visible),g=m.geometry.attributes;let l=kam.get(m);if(!l){l=new Set();const K=g.kam,top=[];for(let i=0;i<K.count;i++){const f=K.getW(i);if(!(f in top)||K.getZ(i)>K.getZ(top[f]))top[f]=i}top.forEach(i=>l.add(i));for(let i=0;i<K.count;i+=K.count/26)l.add(i|0);l=[...l].map(i=>new T.Vector3().fromBufferAttribute(g.position,i));kam.set(m,l)}
  return PT_[s].concat(l.map(q=>{v.copy(q).applyQuaternion(a.h.quaternion).add(a.h.position);return[1,v.x,v.y,v.z]}))},
 /* how far each point is inside, for the angles p = [x, y, z of the shoulder, x of the elbow] */
 pen=(a,L,p,out)=>{eu.set(p[0],p[1],p[2]);ma.compose(ps.copy(a.position),q4.setFromEuler(eu),one);eu.set(p[3],0,0);mf.compose(ps.copy(a.f.position),q4.setFromEuler(eu),one).premultiply(ma);for(let i=0;i<L.length;i++){const l=L[i];v.set(l[1],l[2],l[3]).applyMatrix4(l[0]?mf:ma);let d=at(TB,v.y,Math.atan2(v.x,v.z))-hyp(v.x,v.z);w.copy(v).applyMatrix4(is);const g=at(TS,w.y+1.05,Math.atan2(w.x,w.z));if(g)d=Math.max(d,g-hyp(w.x,w.z));w.copy(v).applyMatrix4(ih);const y=w.y-.27,h=at(TH,Math.atan2(y,hyp(w.x,w.z))*.3,Math.atan2(w.x,w.z));if(h)d=Math.max(d,(h-Math.hypot(w.x,y,w.z))*.9);out[i]=Math.max(0,d+.006)}return out};
 return()=>{if(!TB)init();nm.sk.updateMatrix();is.copy(nm.sk.matrix).invert();nm.hd.updateMatrix();ih.copy(nm.hd.matrix).invert();
  const dt=T0-kT;kT=T0;const K=dt<0||dt>.11?1:1-Math.exp(-dt*45);
  [nm.la,nm.ra].forEach((a,s)=>{const D=DD[s],p0=[a.rotation.x,a.rotation.y,a.rotation.z,a.f.rotation.x];if(D.k==a.k&&p0.every((v,i)=>v===D[i+4]))return;/* already done, nothing moved since */D.k=a.k;const L=bahagi(a,s);const p=p0.slice(),e=pen(a,L,p,[]);
   if(Math.max(...e)>=.012)for(let k=0;k<7;k++){if(k)pen(a,L,p,e);if(k&&Math.max(...e)<.012)break;/* least squares with a small pull back to the pose */const J=[],A=[],b=[];for(let i=0;i<4;i++){const c=p.slice();c[i]+=.03;J.push(pen(a,L,c,[]).map((x,j)=>(x-e[j])/.03))}for(let i=0;i<4;i++){A.push([0,1,2,3].map(j=>J[i].reduce((q,x,n)=>q+x*J[j][n],0)+(i==j?.004:0)));b.push(-J[i].reduce((q,x,n)=>q+x*e[n],0)-.0004*(p[i]-p0[i]))}
    for(let i=0;i<4;i++)for(let r=i+1;r<4;r++){const f=A[r][i]/A[i][i];for(let c=i;c<4;c++)A[r][c]-=f*A[i][c];b[r]-=f*b[i]}for(let i=3;i>=0;i--){for(let c=i+1;c<4;c++)b[i]-=A[i][c]*b[c];b[i]/=A[i][i]}for(let i=0;i<4;i++)p[i]+=clamp(b[i],-.35,.35);p[3]=clamp(p[3],-2.5,.02)}
   const cut=p0.some((v,i)=>Math.abs(v-D[i+8])>.35)?1:K;   /* a new pose: at once */
   for(let i=0;i<4;i++){D[i+8]=p0[i];D[i]+=(p[i]-p0[i]-D[i])*cut;p[i]=p0[i]+D[i]}a.rotation.set(p[0],p[1],p[2]);a.f.rotation.x=p[3];D[4]=a.rotation.x;D[5]=a.rotation.y;D[6]=a.rotation.z;D[7]=a.f.rotation.x})}})();
// she pushes the page right in front of you, square to your eyes
function holdUp(w,c){if(w<=0)return;w=w*w*(3-2*w);const f=nm.la.f,li=nm.li,hv=Math.tan(cam.fov*PI/360),K=nm.scale.x/1.08,wide=cam.aspect>1.15,d=(wide?Math.max(.27,.6/cam.aspect):Math.max(.5,.31/cam.aspect)/K)*K/hv;if(!wide&&K>1.02)li.scale.setScalar(1.3/K);   /* her whole list shows: beside her face, or under it when the phone is held upright */cam.updateMatrixWorld();f.updateWorldMatrix(true,false);const wob=calm?0:Math.sin(c*21)*Math.max(0,1.5-c)*.02;VH.set(wide?.26*K-hv*cam.aspect*d:0,(wide?-.006:-hv*d*.46)+wob,-d);cam.localToWorld(VH);f.worldToLocal(VH);li.position.lerp(VH,w);f.getWorldQuaternion(QI).invert();QH.setFromEuler(new T.Euler(0,.12,.05+wob*2));QH.premultiply(cam.quaternion).premultiply(QI);li.quaternion.slerp(QH,w)}

export {
  animNena, holdUp, kamay, kamayTawag, sandok, stun, tulin,
};
