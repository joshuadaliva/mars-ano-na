// The fiesta crew and their jobs.
import {
  A, batch, blocked, cam, ci, cj, clamp, dulo, gitna, GX, hsh, hyp, kamayan, kopya, L3_, labas, lakadT, lakbayin, lerp,
  lingon, litM, mode, P, pansin, PI, SM, T, T0, tayo_, tindig,
} from '../all.js';

/* ---- the fiesta crew. Everything they do is worked out from one clock, so it looks the same however often the picture is drawn: where they stand, where the feet are, what the hands hold, and the things they work with */
const mkTrabaho=(g,kit,U)=>{const PR_=new T.Group();g.add(PR_);const V3=a=>new T.Vector3(a[0],a[1],a[2]),LMc=c=>new T.MeshLambertMaterial({color:c}),wala=[0,-50,0],
  gamit=f=>{const b=batch();f(b);const m=b.mesh(litM);PR_.add(m);return m},s_=(a,b,t)=>SM(a,b,t),
  /* a rope: laid along any row of points */
  tubo=(n,r,c)=>{const k=6,G_=new T.BufferGeometry(),A=new Float32Array(n*k*3),I=[],t=new T.Vector3(),u=new T.Vector3(),v=new T.Vector3(),w=new T.Vector3();for(let i=0;i<n-1;i++)for(let j=0;j<k;j++){const a=i*k+j,b=i*k+(j+1)%k;I.push(a,b,a+k,b,b+k,a+k)}G_.setAttribute('position',new T.BufferAttribute(A,3));G_.setIndex(I);const q=new T.Mesh(G_,LMc(c));PR_.add(q);
   q.lay=p=>{u.set(0,1,0);for(let i=0;i<n;i++){t.copy(p[Math.min(n-1,i+1)]).sub(p[Math.max(0,i-1)]).normalize();v.copy(u).addScaledVector(t,-u.dot(t));if(v.lengthSq()<1e-6)v.set(1,0,0).addScaledVector(t,-t.x);v.normalize();u.copy(v);w.crossVectors(t,v);for(let j=0;j<k;j++){const a=j/k*PI*2,c=Math.cos(a)*r,s=Math.sin(a)*r,o=(i*k+j)*3;A[o]=p[i].x+v.x*c+w.x*s;A[o+1]=p[i].y+v.y*c+w.y*s;A[o+2]=p[i].z+v.z*c+w.z*s}}G_.attributes.position.needsUpdate=true;G_.computeVertexNormals();G_.computeBoundingSphere()};return q},
  kurba=(P,n)=>new T.CatmullRomCurve3(P.map(V3),false,'centripetal').getPoints(n),
  /* one frame of a worker. P: how they stand, put(arm, spot, name, from, until, away from, away until, palm, elbow, stick) */
  galawin=(m,P,dt,o)=>{const su=kit.su[m.ty],S=su.sy,t=o.t,b=Math.sin(T0*1.7+m.p);P.rx=(P.rx||0)+b*.006;m.ix=m.iz=0;tindig(m,su,P);const sw=P.amp?Math.sin(P.ph+PI/2)*.17*P.amp:0,hang=(i,f)=>labas(m,[(i?1:-1)*(su.sx+.055),S-.555+Math.abs(f)*.10,.03+f]),L=[[],[]],
    put=(i,w,k,a,b,c=1e9,d=1e9,palm=false,bu=0,ax)=>{const v=s_(a,b,t)*(1-s_(c,d,t));if(v>0)L[i].push([w,v,k+'_'+i,palm,bu,ax]);if(v>.5&&k.startsWith('kaway'))(m.wv||(m.wv=[-1,-1]))[i]=T0};m.hk=m.hk||[0,0];m.hk[0]=m.hk[1]=0;m.tk=false;m.md='calm';o.f(put,(x,y,z)=>labas(m,[x,y,z]),su);
    kamayan(m,su,dt,[hang(0,-sw),hang(1,sw)],m.L=L);const n=pansin(m,dt);let to=o.tingin(su),ti=o.tilt||0;if(m.rk>.15){to=[A.x,1.5,A.z];m.md=hsh(m.p)<.5?'gulat':'kaba';m.tk=false}else if(n==3&&!o.busy){to=[P_().x,1.5,P_().z];if(m.md=='calm')m.md='saya'}lingon(m,su,to||labas(m,[Math.sin(Math.floor(T0/2.3+m.p)*2.4)*.7,su.hy-.05,2]),dt,ti);m.pv=kopya(m,m.pv||[]);m.ky='trabaho';m.bl=1;m.on=true;m.hw=0;m.ip=null;m.s0=m.s0||[]},
  P_=()=>P,
  /* a row of places: [from, until, x, z, turn, extra]. Between them they walk or step */
  landas=(su,K,t)=>{let a=K[0];if(t<=a[1])return tayo_(su,a[2],a[3],a[4]);for(let i=1;i<K.length;i++){const b=K[i];if(t<b[0])return tayo_(su,a[2],a[3],a[4]);if(t<b[1])return lakbayin(su,{x:a[2],z:a[3],ry:a[4]},{x:b[2],z:b[3],ry:b[4]},(t-b[0])/(b[1]-b[0]),b[5]);a=b}return tayo_(su,a[2],a[3],a[4])},
  /* the weight goes from one leg to the other while they stand */
  bigatin=(P,m,k=1)=>{const w=Math.sin(T0*.9+m.p*3)*.6+Math.sin(T0*.37+m.p)*.4,c=Math.cos(P.ry),s=Math.sin(P.ry);P.hip=[P.hip[0]+c*w*.026*k,P.hip[1],P.hip[2]-s*w*.026*k];P.rz=(P.rz||0)-w*.018*k;return P};
 const G0=[],DJ=[0,1.95,-9.9];
 /* ---------- the man at the cable, at the outer side of the speakers ---------- */
 const kable=(()=>{const m=U.kable,CX=-6.88,CZ=-8.1,R=.18,cR=Math.cos(R),sR=Math.sin(R),C=(x,y,z)=>[CX+cR*x-sR*z,y,CZ-sR*x-cR*z],HAP=PI/2+R,BX_=[-.81,-.30],SK=[-.81,.355,-.24],Rk=.15,N_=46,Q0=C(0,0,0);
  const kahon=gamit(b=>{const q=(x,y,z,w,h,d,c)=>{const p=C(x,y,z);b.box(p[0],p[1],p[2],w,h,d,c,0,R)};q(BX_[0],.18,BX_[1],.28,.32,.34,'#e0a526');q(BX_[0],.345,BX_[1],.30,.02,.36,'#2b2d38');q(BX_[0]-.145,.2,BX_[1],.012,.17,.24,'#2b2d38');for(const z of[-.12,.12])q(BX_[0],.012,BX_[1]+z,.26,.024,.05,'#1a1b22');for(const z of[-.24,-.38]){q(SK[0],.357,z,.075,.012,.075,'#f4efe4');for(const o of[-.014,.014])q(SK[0]+o,.3645,z,.007,.003,.018,'#1a1b22')}q(-.632,.56,-.16,.018,.12,.12,'#3b3e4a')});
  {const w=tubo(14,.012,'#15151c');w.lay(kurba([C(-.70,.30,-.34),C(-.665,.40,-.30),C(-.64,.52,-.22),C(-.615,.55,-.18)],13))}
  const ilaw=new T.Mesh(new T.SphereGeometry(.024,10,8),new T.MeshBasicMaterial({color:'#ff3b2f'}));ilaw.position.copy(V3(C(BX_[0]-.155,.24,BX_[1]+.07)));PR_.add(ilaw);
  const cable=tubo(N_,.0125,'#ff6a2a'),buntot=tubo(40,.0125,'#ff6a2a'),coil=gamit(b=>{for(let i=0;i<5;i++)b.put(new T.TorusGeometry(.15+(i%3-1)*.009,.0125,7,26),i%2?'#ff6a2a':'#f25c1e',(i%2)*.006,(i%3)*.004,(i-2)*.017)}),plug=gamit(b=>{b.cyl(0,-.035,0,.021,.027,.075,'#22242e',0,0,0,10);b.cyl(0,.02,0,.013,.019,.04,'#22242e',0,0,0,8);for(const o of[-.011,.011])b.box(o,-.083,0,.005,.024,.012,'#d9dde6')}),PT=Array.from({length:N_},()=>new T.Vector3()),X90=new T.Quaternion().setFromAxisAngle(new T.Vector3(1,0,0),-PI/2),Y_=new T.Vector3(0,1,0);
  let S,ko={},done=false;const handa=su=>{const b=su.bi[1].b,kh=su.bi[1].a+.062,D=(x,z)=>{const q=C(x,0,z);return{x:q[0],z:q[2]}},A_=D(-1.9,-2.9),B=D(-1.42,.02),W=Math.atan2(B.x-A_.x,B.z-A_.z),st=(x,z,ry,e)=>{const q=D(x,z);return tayo_(su,q.x,q.z,ry,e)};
   S={A:{...A_,ry:W},B:{...B,ry:W},harap:st(-1.42,.02,HAP,{una:0}),dating:st(-1.42,.02,W),KN:{hip:C(-1.34,kh,.0),ry:HAP,rx:.13,rz:0,f:[C(-1.34-b*Math.cos(.27),.062+b*Math.sin(.27),-.0855),C(-1.34+.30,.075,.0855)],una:0},tayo:st(-1.36,.02,HAP,{una:0}),lapit:{...st(-1.06,.1,HAP,{una:0}),rx:.05},atras:{...st(-1.36,.12,HAP,{una:1}),rx:-.05}}};
  /* the blows on the side of the speaker: how close the fist is to it */
  const TAP=[14.05,14.55,15.1],palo=(t,T_)=>{let h=0;for(const a of T_)h=Math.max(h,t<a?SM(a-.2,a,t):1-SM(a+.05,a+.3,t));return h},kamao=(h,sd=-.05)=>C(lerp(-.90,-.625-.052,h),1.06+(1-h)*.10,sd+(1-h)*.10);
  /* the cable: through the fists, over the ground, never through a leg */
  const kurdon=(t,co)=>{const su=kit.su[m.ty],g_=j=>dulo(m,su,1-j,su.br[1-j].G),X=j=>{const v=dulo(m,su,1-j,su.br[1-j].X,1);return v[1]<0?v.map(q=>-q):v},add=(a,b,k)=>[a[0]+b[0]*k,a[1]+b[1]*k,a[2]+b[2]*k],g1=g_(1),g0=g_(0);let K,pl;const fc=SM(4.35,4.62,t);
   if(t<4.42){const x=X(1);coil.position.set(g1[0],g1[1]-Rk+.004,g1[2]);const f=Math.atan2(x[0],x[2])-PI/2;coil.rotation.set(0,f,0);ko.f=f;ko.p=coil.position.toArray()}else{const e=SM(4.42,4.7,t),p=ko.p||[co[0],.2,co[2]];coil.position.set(lerp(p[0],co[0],e),lerp(p[1],.02,e*e),lerp(p[2],co[2],e));coil.rotation.set(0,ko.f||0,0);coil.rotateX(-PI/2*e)}coil.scale.setScalar(t>4.8?lerp(1,.86,s_(4.8,7.3,t)):1);
   if(t<4.62){const c=coil.position,q=[c.x+Math.cos(-coil.rotation.y)*Rk*.7,Math.max(.03,c.y-Rk*.75),c.z];K=[[c.x,c.y+Rk*(1-fc)+.02,c.z],[q[0],q[1]+.05,q[2]],[q[0]+.01,Math.max(.03,q[1]-.08),q[2]]];pl=K[2]}
   else if(t<7.45){const u1=X(1),u0=X(0),st=C(-1.13,.05,-.52+Rk*.85),lo=g1[1]<g0[1]?[g1,u1]:[g0,u0],hi=g1[1]<g0[1]?[g0,u0]:[g1,u1],top=add(hi[0],hi[1],.07),en=C(-.99,.30,-.13);K=[st,add(L3_(st,lo[0],.45),[0,-1,0],.05),add(lo[0],lo[1],-.05),lo[0],add(lo[0],lo[1],.05),add(hi[0],hi[1],-.05),hi[0],top,add(L3_(top,en,.35),[0,1,0],.03),en];pl=en}
   else{const st=C(-1.13,.05,-.52+Rk*.7),e=SM(7.45,7.75,t),top=C(SK[0],SK[1]+.085,SK[2]),hold=[g1[0],g1[1]-.034,g1[2]],b=t<8.44?L3_(C(-.99,.30,-.16),hold,e):t<9.8?hold:top,o=C(-.03,0,-.075),q=[b[0]+o[0]-Q0[0],b[1]+.115,b[2]+o[2]-Q0[2]];K=[st,C(-1.09,.02,-.60),C(-1.02,.05,-.565),C(-.97,.28,-.50),q,[b[0],b[1]+.085,b[2]],[b[0],b[1]+.035,b[2]]];pl=b}
   kurba(K,N_-1).forEach((v,i)=>{PT[i].copy(v);PT[i].y=Math.max(PT[i].y,.018)});cable.lay(PT);
   {const e=SM(4.42,4.8,t),c=coil.position,a=[c.x,Math.max(.02,c.y-Rk*(1-e)),c.z],b=C(-1.13,.018,-.66),w=L3_(labas(m,[-.36,0,-.34]),C(-1.4,.018,-.80),e),w2=L3_(labas(m,[-.30,0,-.62]),C(-1.62,.018,-.90),e);w[1]=w2[1]=.018;const p=kurba([L3_(a,b,e),w,w2,C(-2.15,.018,-.84),C(-2.7,.018,-.70),C(-3.4,.018,-.95)],39);for(const v of p)v.y=Math.max(.018,v.y);buntot.lay(p)}
   plug.position.set(...pl)};
  const pagod=(m,t,t0,put,B,su,dt)=>{};
  return{m,via:[[-8.05,-6.7]],hanggang:21.2,C,palo:0,
   kilos(T_,dt){const su=kit.su[m.ty],t=clamp(T_-.8,0,20.99);if(!S)handa(su);const q=S;let P;
    if(t<2.7)P=lakbayin(su,q.A,q.B,s_(0,2.7,t)*.3+t/2.7*.7);else if(t<3.45)P=gitna(q.dating,q.harap,(t-2.7)/.75);else if(t<4.4)P=gitna(q.harap,q.KN,(t-3.45)/.95);else if(t<10.1)P={...q.KN};else if(t<11.1)P=gitna(q.KN,q.tayo,t-10.1);else if(t<13.4)P={...q.tayo};else if(t<14)P=gitna(q.tayo,q.lapit,(t-13.4)/.6);else if(t<15.6)P={...q.lapit};else if(t<16.1)P=gitna(q.lapit,q.atras,(t-15.6)/.5);else P={...q.atras};P.hip=[...P.hip];
    /* the whole body takes part: it leans into the pull, the push and the blow */
    if(t>3.45&&t<10.1){const p=s_(4.4,4.8,t)*(1-s_(7.2,7.6,t)),s=s_(7.9,8.4,t)*(1-s_(9.7,10.1,t)),c=s_(3.6,4.15,t)*(1-s_(4.5,4.9,t));P.rx+=p*(.10+Math.sin((t-4.6)/.95*PI*2)*.05*s_(4.6,4.9,t))+s*.19+c*.16;P.rz+=s*.05+c*.13}else if(t>10.1&&t<11.1)P.rz+=0;
    if(t>11.1&&t<13.4||t>16.1){const w=Math.sin((t-11.1)*1.5)*s_(0,.5,Math.min(Math.abs(t-11.1),Math.abs(t-13.4),t>16.1?t-16.1:9)),o=C(0,0,w*.028);P.hip[0]+=o[0]-Q0[0];P.hip[2]+=o[2]-Q0[2];P.rz+=w*.02}
    const hit=palo(t,TAP);this.palo=t>13.9&&t<15.5?hit:0;if(t>13.6&&t<15.5)P.rx+=hit*.05;if(t>16.4&&t<19.4)P.hip[1]-=Math.max(0,Math.sin((t-16.4)*7))*.014*s_(16.4,16.9,t)*(1-s_(19,19.4,t));
    const co=C(-1.13,0,-.52);galawin(m,P,dt,{t,busy:t>3,tilt:t>11.3&&t<13.2?-.1:0,f:(put,B,su)=>{const S_=su.sy,O=(i,x,y,z)=>B((i?1:-1)*x,y,z),knee=B(.0855,su.ly+.115,.27);
      put(0,[co[0],.42,co[2]],'coil',3.5,4.2,4.5,4.8);put(1,knee,'tuhod',3.8,4.4,4.5,4.8);
      const hh=i=>{const w=(t-4.7)/.95+(i?0:.5),r=w-Math.floor(w),e=SM(0,1,r<.55?r/.55:1-(r-.55)/.45),u=r>.55?Math.sin((r-.55)/.45*PI):0;return[C(lerp(-.90,-.96,e),lerp(.53,.78,e)+.05*u,-.13+(i?-.02:.05)+(i?-.05:.05)*u),r<.6||r>.94]},h1=hh(1),h0=hh(0);put(0,h1[0],'hila',4.5,4.8,7.2,7.6);put(1,h0[0],'hila',4.5,4.8,7.2,7.6);
      put(0,C(SK[0]+(t>8.7&&t<9.7?Math.sin((t-8.7)*22)*.008:0),SK[1]+.119+lerp(.17,0,SM(8.1,8.45,t)),SK[2]),'saksak',7.3,7.75,9.75,10.15);put(1,knee,'tuhod2',7.5,8,9.75,10.15);
      const kz=t>11.6&&t<13.1?Math.sin((t-11.6)*13):0;put(0,O(0,su.w*.5+.028,su.hy+su.h*.20+kz*.016,-.02+kz*.012),'kamot',11.15,11.65,13.1,13.5,true);put(1,O(1,su.sx+.10,su.ly+.13,.07),'baywang',11.2,11.8,13.2,13.6,true,.12);
      put(0,kamao(hit),'palo',13.3,13.72,15.5,15.75);
      put(1,O(1,su.sx+.07,S_+.11,.25),'gulat',15.5,15.75,16.1,16.5,true);put(0,O(0,su.sx+.07,S_+.11,.25),'gulat',15.35,15.65,16.1,16.5,true);
      const wv=Math.sin((t-16.6)*8.5);put(0,O(0,su.sx+.235+wv*.085,su.hy+su.h*.30-Math.abs(wv)*.02,.13),'kaway',16.3,16.8,19.1,19.6,true);put(1,O(1,su.sx+.10,su.ly+.13,.07),'baywang2',16.5,17,19.1,19.6,true,.08);
      const cl=Math.sin((t-19.6)*15);for(const i of[0,1])put(i,O(i,.034,S_-.27+(i?-1:1)*cl*.03,.36),'pagpag',19.5,19.85,20.6,20.95,true);
      m.hk[1]=t>4.65&&t<7.45&&h0[1]?1:0;m.hk[0]=t<4.42||t>4.7&&t<7.3&&h1[1]||t>=7.3&&t<9.8||t>13.6&&t<15.45?1:0;m.md=t<8.6?'calm':t<9.9?'inis':t<13.4?'duda':t<15.15?'inis':t<15.95?'gulat':t<17.6?'tawa':'saya';m.tk=t>17.7&&t<19},
     tingin:su=>t<2.6?C(-1,.5,-.1):t<4.5?co:t<7.4?C(-1,.45,-.35):t<9.9?C(...SK):t<11.4?C(-.6,.9,-.1):t<13.4?t<12.3?C(-.7,.4,-.2):C(-.4,1.1,.5):t<15.6?C(-.5,1.05,0):t<16.3?C(-.5,.9,0):t<19.5?DJ:dulo(m,su,0,su.br[0].H)});kurdon(t,co);done=t>10.4},
   /* the music is off again: he hits the speaker until it is back. e: how long he has been here, w: how long the music has been back (or null) */
   ayos(e,w,dt){const su=kit.su[m.ty];if(!S)handa(su);const t=e,T2=[];for(let i=0;i<14;i++)T2.push(.95+i*.62+(i/3|0)*.5);let P=e<.5?gitna(S.harap,S.lapit,e/.5):{...S.lapit};const h=w==null?palo(t,T2):0;this.palo=h;P.hip=[...P.hip];P.rx+=h*.05;if(w!=null&&w<.45)P=gitna(P,S.atras,w/.45);else if(w!=null)P={...S.atras};const k=w==null?0:s_(0,.25,w);
    galawin(m,P,dt,{t,busy:true,f:(put,B,su)=>{put(0,kamao(h),'ulit',.35,.8,w==null?1e9:t-w,w==null?1e9:t-w+.25);put(1,B(su.sx+.10,su.ly+.13,.07),'baywang3',.3,.9,w==null?1e9:t-w,w==null?1e9:t-w+.3,true,.08);if(w!=null){const wv=Math.sin(w*8.5);put(0,B(-(su.sx+.235+wv*.085),su.hy+su.h*.3,.13),'kaway2',t-w+.1,t-w+.5,1e9,1e9,true)}m.hk[0]=t>.6&&w==null?1:0;m.md=w==null?t<1.2?'duda':'inis':w<.4?'gulat':'tawa'},tingin:()=>w==null?C(-.5,1.05,0):DJ})},
   lugar:()=>{if(!S)handa(kit.su[m.ty]);return[S.harap.hip[0],S.harap.hip[2],HAP]},
   ilawan(on){ilaw.material.color.set(on)},kurap:t=>t>8.5&&t<9.8&&Math.sin(t*47)>.35,tapos:()=>{if(!S)handa(kit.su[m.ty]);if(!done){kurdon(20,C(-1.13,0,-.52));done=true}},ulit(){done=false;S=null;ko={}}}})();
 /* ---------- two people and a speaker: bend the knees, lift together, walk sideways, up on the stage, push ---------- */
 const mon=(()=>{const b=batch();b.box(0,.23,0,.80,.46,.42,'#24252e');b.box(0,.23,.212,.72,.38,.012,'#33353f');for(const o of[-.19,.19]){b.cyl(o,.23,.222,.15,.15,.02,'#5a5d6a',PI/2,0,0,12);b.cyl(o,.23,.23,.06,.06,.02,'#c9a030',PI/2,0,0,7)}for(const s of[-1,1]){b.box(s*.402,.27,0,.006,.13,.30,'#101118');b.box(s*.43,.27,0,.022,.022,.27,'#8a8d99');for(const o of[-.125,.125])b.box(s*.416,.27,o,.04,.022,.022,'#8a8d99')}for(const x of[-.36,.36])for(const z of[-.17,.17])b.box(x,.004,z,.05,.008,.05,'#0c0c10');const q=new T.InstancedMesh(b.mesh(litM).geometry,litM,4);q.frustumCulled=false;PR_.add(q);return q})(),
  kar=(()=>{const b=batch();b.box(0,.13,0,.92,.05,.62,'#8a5a36');for(const x of[-.38,.38])for(const z of[-.24,.24])b.cyl(x,.055,z,.055,.055,.05,'#1b1c22',0,0,PI/2,9);for(const x of[-.36,.36])b.cyl(x,.52,.36,.016,.016,.78,'#c3cad2',.12,0,0,6);b.cyl(0,.905,.407,.018,.018,.76,'#e0344a',0,0,PI/2,8);const q=new T.InstancedMesh(b.mesh(litM).geometry,litM,2);q.frustumCulled=false;PR_.add(q);return q})();
 const MB_=new T.Sphere(new T.Vector3(0,.95,-7.6),4.4),Mx=new T.Matrix4(),ilagay=(M,i,x,y,z,ry=0)=>{Mx.makeRotationY(ry);Mx.setPosition(x,y,z);M.setMatrixAt(i,Mx);M.instanceMatrix.needsUpdate=true};
 /* where a box is at the time u of its trip: X: where it goes, z0 y0: where it starts */
 const Zt=-7.42,kahonAt=(u,q)=>{const up=.57,y=u<3.2?lerp(q.y0,up,s_(2.35,3.2,u)):u<7.4?lerp(up,.81,s_(5.3,6.2,u))-.052*s_(7.05,7.35,u):.758,z=lerp(q.z0,Zt,clamp((u-3.4)/2.8,0,1)*.6+s_(3.4,6.2,u)*.4)-s_(6.25,7,u)*.30-s_(8.95,9.75,u)*.24;return[q.X,y,z]},D_=.395;
 const buhat=(m,s,q,u,dt)=>{const su=kit.su[m.ty],B=kahonAt(clamp(u,0,20),q),fy=-s*PI/2,X=q.X+s*(.40+D_);let P;const at=(x,z,ry)=>({x,z,ry}),A0=at(X,q.z0,fy),A1=at(X,-7.46,fy),F0=at(q.X+s*.27,-6.98,s*PI),F1=at(q.X+s*.27,-7.27,s*PI),H0=at(q.X+s*.43,-6.95,-s*PI/2);
   if(u<3.4)P=tayo_(su,A0.x,A0.z,A0.ry);else if(u<6.2)P=lakbayin(su,A0,A1,clamp((u-3.4)/2.8,0,1)*.6+s_(3.4,6.2,u)*.4,{g:1,h:1,st:.32});else if(u<7.65)P=tayo_(su,A1.x,A1.z,A1.ry);else if(u<8.75)P=lakbayin(su,A1,F0,(u-7.65)/1.1,{h:1});else if(u<8.95)P=tayo_(su,F0.x,F0.z,F0.ry);else if(u<9.75)P=lakbayin(su,F0,F1,(u-8.95)/.8,{h:1,st:.2});else if(u<10)P=tayo_(su,F1.x,F1.z,F1.ry);else if(u<10.8)P=lakbayin(su,F1,H0,(u-10)/.8,{h:1});else P=tayo_(su,H0.x,H0.z,H0.ry);
   P.hip=[...P.hip];/* down with the knees, not with the back */
   const dn=s_(1.3,2.15,u)*(1-s_(2.4,3.25,u)),low_=Math.max(0,su.ly-(q.y0+.33+(su.sy>1.25?-.01:.02)));P.hip[1]-=dn*low_;P.hip[0]+=s*dn*.12;P.rx+=dn*.45;const cr=s_(3,3.3,u)*(1-s_(7.3,7.6,u));P.rx+=cr*(-.01+.11*s_(6.2,6.9,u)*(1-s_(7.1,7.5,u)));P.hip[1]-=cr*.03;P.ry-=s*.34*s_(6.2,6.9,u)*(1-s_(7.4,7.65,u));
   const pu=s_(8.7,9,u)*(1-s_(9.75,10,u));P.rx+=pu*.16;
   const tawa=u>11.15&&u<13;galawin(m,P,dt,{t:u,busy:u>1&&u<10,f:(put,B_,su)=>{const hz=.11,hy=B[1]+.27,nb=1;for(const i of[0,1]){const z=(i?1:-1)*(s>0?1:-1)*hz;put(i,[B[0]+s*.452,hy,B[2]+z],'hawak',1.35,2.15,7.4,8.05,false,.12)}
     /* flat on the front of the box, and push */
     for(const i of[0,1]){const x=(i?-1:1)*.13;put(i,[q.X+s*.27+x*(s*0+1),B[1]+.27,B[2]+.21+.02],'tulak',8.1,8.75,9.75,10.05,true)}
     /* they slap hands, laugh, and wipe the sweat away */
     const pal=s_(10.55,10.95,u);put(1,[q.X+s*.022,su.sy*.5+.62+.05,-6.95-.12*s*0+.0+(s>0?-.13:-.13)],'apir',10.6,11.02,11.2,11.5,true);
     if(s>0)put(1,B_(lerp(.12,-.06,s_(11.9,12.3,u)),su.hy+su.h*.24,su.d+.10),'punas',11.4,11.9,12.2,12.68,true);else put(0,B_(-.08,su.sy-.42,su.d+.05),'tiyan',11.4,11.8,12.3,12.65,true);
     m.hk[0]=m.hk[1]=u>1.95&&u<7.45?1:0;m.md=u<1.2?'saya':u<2.3?'calm':u<3.3?'inis':u<6?'kaba':u<10?'inis':u<11.05?'saya':u<12?'tawa':'saya';m.tk=u<1.1&&(s>0)==(u<.6)||u>5&&u<5.8&&s>0||u>12.1&&s<0},
    tingin:su=>u<1.2||u>10.2&&u<12.4?[q.X-s*.5,su.sy+.35,u>10?-6.95:q.z0]:u<3?[B[0],B[1]+.35,B[2]]:u<6?[B[0]-s*.2,.9,B[2]-.7]:[B[0],B[1]+.25,B[2]]})};
 const paris=U.lift.map((L,k)=>{const sg=k?1:-1,q1={X:sg*3.72,z0:-4.9,y0:0,i:k*2},q2={X:sg*2.62,z0:-5.75,y0:.158,i:k*2+1},t0=k?.9:.3,u2=t0+12.7;
   return{L,q1,q2,hanggang:u2+1.5+11.6-1.2,kilos(T_,dt){const u=T_-t0;L.forEach((m,n)=>{const s=n?1:-1;if(u<12.7){buhat(m,s,q1,u,dt)}else if(u<14.2){/* on to the next one */const su=kit.su[m.ty],A={x:q1.X+s*.43,z:-6.95,ry:-s*PI/2},B={x:q2.X+s*(.40+D_),z:q2.z0,ry:-s*PI/2},P=lakbayin(su,A,B,(u-12.7)/1.5,{h:hyp(A.x-B.x,A.z-B.z)<.7});galawin(m,P,dt,{t:u,f:()=>{m.md='saya';m.tk=s<0},tingin:()=>[q2.X,.5,q2.z0]})}else buhat(m,s,q2,u-14.2+1.2,dt)});this.gamit(T_)},
    gamit(T_){const a=kahonAt(clamp(T_-t0,0,20),q1),b=kahonAt(clamp(T_-t0-13,0,20),q2),k_=q2.X,cz=16+k*2.5-1.8*T_;ilagay(mon,q1.i,...a);if(T_-t0-13>2.3||cz<=q2.z0)ilagay(mon,q2.i,...b);else ilagay(mon,q2.i,k_-Math.sign(k_)*.55*SM(12,18,cz),.158,cz)}}});
 /* the two who bring the last boxes on a hand cart, and take the empty cart away again */
 const karton=U.tulak.map((m,k)=>{const q=paris[k].q2,z0=16+k*2.5,v=1.8,ta=(z0-q.z0)/v,tb=(k?.9:.3)+13+3.6;return{m,k,kilos(T_,dt){const su=kit.su[m.ty],go=T_<ta,bk=T_>tb,bt=T_-tb;let z=go?z0-v*T_:q.z0;if(bk)z=q.z0+Math.max(0,bt-2.1)*1.75;const x=q.X-Math.sign(q.X)*.55*SM(12,18,z);ilagay(kar,k,x,0,z<23?z:1e3,0);if(z>22.6){m.on=false;return}
    /* he pushes it with both hands; on the way back he walks in front and pulls */
    const zh=z+.407,hy=.905,pz=z+.80,st=(go?v*T_:0)/.54;let P;if(!bk||bt<.0){const A={x,z:pz+1e-3,ry:PI};P=go?lakadT(su,x,pz,PI,st,.54):T_-ta<.4?gitna(lakadT(su,x,pz,PI,ta*v/.54,.54),tayo_(su,x,pz,PI),(T_-ta)/.4):tayo_(su,x,pz,PI);P.rx+=go?.17:.02}else if(bt<1.3)P=lakbayin(su,{x,z:q.z0+.80,ry:PI},{x,z:q.z0+.86,ry:0},bt/1.3);else P=bt<2.1?gitna(tayo_(su,x,z+.86,0),lakadT(su,x,z+.86,0,0,.52),clamp((bt-1.5)/.6,0,1)):lakadT(su,x,z+.86,0,(z-q.z0)/.52,.52);
    galawin(m,P,dt,{t:T_,f:(put,B,su)=>{if(bt<.6)for(const i of[0,1])put(i,[x+(i?-1:1)*.17,hy,zh],'tulak',-9,-8,tb,tb+.5);if(bt>.4)put(1,[x+.05,hy,zh],'hila',tb+1.25,tb+2.05);if(!bk)m.hk[0]=1;m.hk[1]=!bk||bt>1.4?1:0;m.md=go?'kaba':bk?'saya':T_-ta<1.6?'saya':'calm';m.tk=!go&&!bk&&T_-ta<1.8},tingin:()=>go||bk&&bt>1.2?[x,1.3,P.hip[2]+(go?-4:4)]:[q.X+.8,1.2,q.z0]})}}});
 /* ---------- the sweeper ---------- */
 const walis=(()=>{const m=U.walis,LW=1.10,TB=(()=>{const a=[];for(let i=0;i<13;i++)a.push([Math.sin(i*2.4)*.13,Math.cos(i*3.7)*.06,i%5]);return a})(),
   prop=gamit(b=>{b.cyl(0,.62,0,.013,.015,.78,'#c9a45c',0,0,0,7);b.cyl(0,.30,0,.02,.016,.10,'#e0344a',0,0,0,8);b.cyl(0,.26,0,.03,.022,.05,'#2f6fb0',0,0,0,8);for(let i=-4;i<=4;i++){const a=i*.115;b.box(Math.sin(a)*-.13,.13,0,.034,.27,.028,i%2?'#d9b26a':'#c79a4e',0,0,a*1.05)}}),kalat=gamit(b=>{for(const[x,z,k]of TB)b.box(x,.006,z,.05,.008,.035,['#e0344a','#ffd23f','#2fae83','#3f8fe0','#c9a47a'][k],0,x*20)}),up=new T.Vector3(0,1,0),d_=new T.Vector3(),fx=new T.Vector3(),fy=new T.Vector3(),fz=new T.Vector3(),
   SD=[-9.06,3.94],K=[[0,.6,.1,.75,-1.9],[2.6,3.4,-.4,.95,-1.9,{h:1}],[5.6,6.4,-.9,1.15,-1.9,{h:1}],[10.4,11.2,-1.4,1.35,-1.9,{h:1}],[13.4,14.2,-1.85,1.55,-1.9,{h:1}],[17.3,22.3,-9.05,3.80,-1.3]],
   /* sweeping: from side to side, with the hips */
   swp=t=>s_(0,.4,Math.min(...[[-1,6.7],[9.9,14.6],[16.9,18]].map(([a,b])=>t<a?9:t>b?9:0).map((v,i)=>v?9:0))==0?1:0),W_=t=>t<6.7||t>9.9&&t<14.6||t>16.9&&t<18;let kx=[0,0];
  const kilos=(T_,dt)=>{const t=clamp(T_,0,24),su=kit.su[m.ty];let P=landas(su,K,t);const w=s_(6.5,6.9,t)*(1-s_(9.4,10.1,t)),p=s_(14.4,14.8,t)*(1-s_(16.6,17,t)),q=1-Math.max(w,p,s_(17.8,18.3,t)),ps=Math.sin(t*4.4),ln=t>23;
   P.hip=[...P.hip];P.rx+=.14*s_(22.4,23,t)*(1-s_(23.2,23.7,t))+q*.15-w*.17*s_(7,7.6,t);const c=Math.cos(P.ry),s=Math.sin(P.ry);P.hip[0]+=c*ps*.02*q;P.hip[2]-=s*ps*.02*q;P.ry+=ps*.13*q;P.rz+=ps*-.012*q;
   /* where the broom is: sweeping, standing upright beside, or carried */
   const F=P.ry-ps*.13*q,cf=Math.cos(F),sf=Math.sin(F),lo=(x,y,z)=>[P.hip[0]+cf*x+sf*z,y,P.hip[2]-sf*x+cf*z],lift=Math.max(0,Math.cos(t*4.4))*0;
   const b1=lo(.04+ps*.27,.0,.72),t1=lo(.15,.90,.25),b2=lo(-.40,.0,.24),t2=lo(-.36,LW,.20),mv=s_(17.9,18.4,t),b3=lo(-.33,.10,.30),t3=lo(-.30,1.16,.16),sd=s_(22.4,23.1,t);let e=Math.max(w,p),B=L3_(L3_(b1,b2,e),b3,mv),Tp=L3_(L3_(t1,t2,e),t3,mv);B=L3_(B,[SD[0]-.34,.0,SD[1]+.03],sd);Tp=L3_(Tp,[SD[0]-.55,1.08,SD[1]+.07],sd);d_.set(Tp[0]-B[0],Tp[1]-B[1],Tp[2]-B[2]).normalize();const D=d_.toArray(),on=k=>[B[0]+D[0]*k,B[1]+D[1]*k,B[2]+D[2]*k];
   galawin(m,P,dt,{t,busy:q>.5,f:(put,B_,su)=>{const S=su.sy;put(0,on(lerp(.80,.86,Math.max(e,mv))),'baba',-9,-8,23.1,23.5,false,0,D);put(1,on(1.01),'taas',-9,-8,6.4,6.9,false,0,D);
     if(t>6.3&&t<10.2)put(1,B_(su.sx+.075,su.ly+.17,-.03),'likod',6.6,7.1,9.4,9.95,true,.1);if(t>9.4&&t<14.9)put(1,on(1.01),'taas2',9.9,10.5,14.3,14.7,false,0,D);const u=(t-14.9)/1.3;if(t>14.2&&t<17.3)put(1,B_(lerp(.13,-.07,s_(0,1,u%1)),su.hy+su.h*.24,su.d+.10),'punas',14.5,14.95,16.4,16.8,true);if(t>16.3)put(1,on(1.01),'taas3',16.5,16.9,17.8,18.2,false,0,D);
     m.hk[0]=t<23.15?1:0;m.hk[1]=t<6.45||t>10.4&&t<14.35||t>16.85&&t<17.85?1:0;m.md=w>.5?t<8.2?'inis':'pikit':p>.5?'kaba':t>23.2?'saya':q>.5&&t%9<4?'calm':'saya';m.tk=false},
    tingin:()=>w>.3?lo(0,2.2+su.hy*.2,1.5):p>.3?lo(.6,1.5,2):t>18&&t<22.3?[SD[0],1.2,SD[1]]:t>=22.3?[SD[0]-.3,.6,SD[1]]:B});
   prop.position.set(...B);fy.copy(d_);fx.set(cf,0,-sf);fz.crossVectors(fx,fy).normalize();fx.crossVectors(fy,fz);Mx.makeBasis(fx,fy,fz);prop.quaternion.setFromRotationMatrix(Mx);
   /* what she sweeps along: it stays a hand ahead of the broom */
   const h=t<10?K.filter(k=>k[0]<=t).pop():K[4],gx=t<18?lo(.0,0,.92):null;if(gx){if(!kx[2]){kx=[gx[0],gx[2],1]}const k=1-Math.exp(-dt*1.6*(q>.5?1:0));kx[0]+=(gx[0]-kx[0])*k;kx[1]+=(gx[2]-kx[1])*k}kalat.position.set(kx[0],0,kx[1])};
  return{m,hanggang:23.9,kilos,tapos(){d_.set(-.21,1.08,.04).normalize();prop.position.set(SD[0]-.34,0,SD[1]+.03);prop.quaternion.setFromUnitVectors(up,d_);kalat.position.set(-3.0,0,1.95)},ulit(){kx=[0,0]}}})();
 /* ---------- the flags: one climbs, one holds the ladder and hands them up ---------- */
 const sabit=(()=>{const[c,h]=U.sabit,Z=4,HK=[9.585,2.09,Z],R1=[9.005,.30],R2=[9.085,.60],
   hagdan=gamit(b=>{for(const z of[-.21,.21]){b.box(9.115,.63,Z+z,.045,1.29,.05,'#c9a45c',0,0,-.262);b.box(9.445,.63,Z+z*1.1,.035,1.28,.04,'#a8743f',0,0,.245)}for(const[x,y]of[R1,R2,[9.165,.90]])b.box(x,y-.0,Z,.09,.03,.40,'#b98a4a');b.box(9.285,1.265,Z,.16,.04,.52,'#d9b26a');b.box(9.28,.42,Z-.215,.42,.02,.02,'#8f6b3e');b.box(9.28,.42,Z+.215,.42,.02,.02,'#8f6b3e')}),
   E1=[8.93,2.30,1.97],E2=[8.93,2.30,5.72],lubid=[tubo(16,.009,'#f4efe4'),tubo(16,.009,'#f4efe4')],NF=6,fl=(()=>{const n=NF*2,G_=new T.BufferGeometry(),A=new Float32Array(n*9),K=[],c=new T.Color();for(let i=0;i<n;i++){c.set(['#e0344a','#ffd23f','#2fae83','#3f8fe0','#ff8a3d','#c95bd0'][i%6]);for(let j=0;j<3;j++)K.push(c.r,c.g,c.b)}G_.setAttribute('position',new T.BufferAttribute(A,3));G_.setAttribute('color',new T.Float32BufferAttribute(K,3));const q=new T.Mesh(G_,new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}));PR_.add(q);q.A=A;return q})();
  /* a string of flags between two places: the closer they are, the deeper it hangs; it never goes into the ground */
  let last='';const bandera=(K,taut,t)=>{const id=K.map(v=>v.toFixed(3))+taut.toFixed(2);if(id==last)return;last=id;[E1,E2].forEach((E,n)=>{const LN=lerp(2.62,2.30,taut),d=hyp(K[0]-E[0],K[1]-E[1],K[2]-E[2]),sg=Math.sqrt(Math.max(.004,(LN*LN-d*d)*.36)),p=[];for(let i=0;i<16;i++){const u=i/15,y=lerp(E[1],K[1],u)-sg*4*u*(1-u)*.92;p.push(new T.Vector3(lerp(E[0],K[0],u)-(1-Math.min(1,Math.max(0,y-.1)))*0,Math.max(.03,y),lerp(E[2],K[2],u)))}lubid[n].lay(p);for(let i=0;i<NF;i++){const u=(i+.7)/(NF+.3)*15,a=Math.floor(u),b=p[Math.min(15,a+1)],q=p[a],k=u-a,x=lerp(q.x,b.x,k),y=lerp(q.y,b.y,k),z=lerp(q.z,b.z,k),l=hyp(b.x-q.x,b.z-q.z)||1,tx=(b.x-q.x)/l*.075,tz=(b.z-q.z)/l*.075,ty=(b.y-q.y)/l*.075,dn=Math.max(.012,y-.20),o=(n*NF+i)*9,A=fl.A;A[o]=x-tx;A[o+1]=y-ty;A[o+2]=z-tz;A[o+3]=x+tx;A[o+4]=y+ty;A[o+5]=z+tz;A[o+6]=x+Math.sin(i+n)*.02;A[o+7]=dn;A[o+8]=z}});fl.geometry.attributes.position.needsUpdate=true;fl.geometry.computeVertexNormals();fl.geometry.computeBoundingSphere()};
  const XH=8.99,FX=(x,y)=>[[x,y+.09,Z-.0+.075],[x,y+.09,Z-.075]];/* left foot is on the far side */
  const kilos=(T_,dt)=>{const t=clamp(T_,0,22.4),sc=kit.su[c.ty],sh=kit.su[h.ty],E=PI/2;
   const g0=tayo_(sc,8.66,Z,E),s1={hip:[8.86,sc.ly+.30,Z],ry:E,rx:.10,rz:0,f:FX(R1[0]-.055,R1[1]),una:0},s2={hip:[9.0,sc.ly+.60,Z],ry:E,rx:.18,rz:0,f:FX(R2[0]-.055,R2[1]),una:1},b1={...s1,una:0},b0={...g0,una:1};
   let P=t<3?g0:t<3.9?gitna(g0,s1,(t-3)/.9):t<4.1?s1:t<5?gitna(s1,s2,(t-4.1)/.9):t<15.6?s2:t<16.5?gitna(s2,b1,(t-15.6)/.9):t<16.7?b1:t<17.6?gitna(b1,b0,(t-16.7)/.9):t<17.9?g0:t<18.8?lakbayin(sc,{x:8.66,z:Z,ry:E},{x:8.28,z:Z+.12,ry:E-.12},(t-17.9)/.9,{h:1}):tayo_(sc,8.28,Z+.12,E-.12);P={...P,hip:[...P.hip]};
   /* a wobble in the middle: both hold on, then they laugh */
   const wb=s_(11.6,11.75,t)*(1-s_(12.1,12.7,t))*Math.sin((t-11.6)*17),up=s_(8,8.6,t)*(1-s_(14.8,15.3,t));P.hip[2]+=wb*.022;P.rz+=wb*.05;P.rx+=up*.02;hagdan.rotation.set(0,0,0);if(t>17.7)bigatin(P,c);
   /* the place where the two strings meet: in her hand, in his, on the pole */
   const ha=[8.80,1.00,Z-.35],hb=[9.12,1.43,Z-.36],K=t<5.2?ha:t<6.2?L3_(ha,hb,s_(5.2,6.2,t)):t<6.6?hb:t<8.5?L3_(L3_(hb,[9.15,1.9,Z-.36],s_(6.6,7.7,t)),HK,s_(7.4,8.5,t)):HK;const pull=t>13.2&&t<14.4?Math.max(0,Math.sin((t-13.2)*10.4)):0;
   galawin(c,P,dt,{t,busy:t>2.6&&t<17.8,f:(put,B,su)=>{const y_=1.12+.15*(s_(4.1,5,t)-s_(15.6,16.5,t)),st=z=>[9.13+(y_-1.12)*.26,y_,Z+z],kn=Math.sin(t*7),kn2=Math.cos(t*7);put(0,st(.21),'hagdan',2.3,2.9,7.7,8.2);put(1,st(-.21),'hagdan',2.4,3,5.7,6.1);
      put(1,K,'tali',5.75,6.25,14.6,15);if(t>7.5&&t<15.4)put(0,[HK[0]-.045+kn*.012*(1-pull),HK[1]+.02+kn2*.014,HK[2]+.05],'tali',8,8.6,11.45,11.7);if(t>11.3&&t<15.4)put(0,[9.27,1.31,Z+.2],'kapit',11.4,11.75,12.5,12.9);if(t>12.3)put(0,[HK[0]-.05,HK[1]-.02-pull*.05,HK[2]+.06],'higpit',12.5,12.95,14.6,15);
      if(t>14.4)for(const i of[0,1])put(i,st(i?-.21:.21),'baba',14.7,15.2,17.3,17.8);if(t>18)for(const i of[0,1])put(i,B((i?1:-1)*(su.sx+.10),su.ly+.13,.07),'baywang',18.7,19.3,20.6,21,true,.1);if(t>20)put(1,B(su.sx*.4,su.sy+.10,.42),'apir',20.7,21.05,21.3,21.7,true);
      c.hk[0]=t>2.8&&t<17.5?1:0;c.hk[1]=t>2.8&&t<5.8||t>6.2&&t<17.5?1:0;c.md=t<2.4?'saya':t<8?'calm':t<11.6?'inis':t<12.4?'gulat':t<13.3?'tawa':t<15?'inis':'saya';if(t>20.6)c.md='tawa';c.tk=t<2.2&&t%2.2<1.2||t>18.9&&t<19.9},
     tingin:()=>t<2.4?[8.62,1.4,Z-.8]:t<4.9?[9.25,1.1,Z]:t<6.6?K:t<11.6?HK:t<12.7?[8.8,1.4,Z-.7]:t<15?HK:t<17.6?[9.05,.4,Z]:t<20?[9.4,2,Z-1]:[8.2,1.4,Z-.75]});
   /* the helper */
   const hy=-.12,H1={x:8.74,z:Z-.64,ry:.55},H2={x:8.62,z:Z-.62,ry:.3};let Q=t<17.6?tayo_(sh,H1.x,H1.z,H1.ry):t<18.6?lakbayin(sh,H1,{x:8.22,z:Z-.62,ry:1.1},t-17.6,{h:1}):t<19.9?tayo_(sh,8.22,Z-.62,1.1):t<20.6?lakbayin(sh,{x:8.22,z:Z-.62,ry:1.1},{x:8.22,z:Z-.62,ry:.1},(t-19.9)/.7):tayo_(sh,8.22,Z-.62,.1);Q={...Q,hip:[...Q.hip]};const re=s_(5.2,6,t)*(1-s_(6.5,7.2,t));Q.rx+=.05*re;Q.hip[2]+=.05*re+wb*.01;if(t<2.6||t>13||t>7&&t<11.5)bigatin(Q,h,.8);
   galawin(h,Q,dt,{t,busy:t>4.8&&t<13,f:(put,B,su)=>{const st=(y,x=9.02)=>[x+(y-.9)*.26,y,Z-.225],hm=t<4.6?B(.13,su.sy-.2,.30):K;put(0,K,'bigay',-9,-8,6.35,6.8);put(1,st(.98),'hawak',2.4,3,17,17.5);if(t>8&&t<11.4)put(0,B(-su.sx-.10,su.sy+.40+Math.sin(t*5)*.03,.30),'turo',8.4,8.9,9.8,10.4);if(t>11)put(0,B(-su.sx-.05,su.sy+.02,.30),'gulat',11.65,11.9,12.7,13.2,true);if(t>17.8){const w=Math.abs(Math.sin(t*8.5))*.09;for(const i of[0,1])put(i,B((i?1:-1)*(.025+w),su.sy-.12,.34),'palakpak',18.4,18.8,19.8,20.2,true)}if(t>20)put(1,B(su.sx*.4,su.sy+.10,.42),'apir',20.7,21.05,21.3,21.7,true);
      h.hk[0]=t<6.45?1:t>8.6&&t<10.1?2:0;h.hk[1]=t>2.8&&t<17.1?1:0;h.md=t<2.6?'saya':t<11.6?t>8.5&&t<10?'duda':'saya':t<12.4?'gulat':t<13.6?'tawa':'saya';if(t>20.6)h.md='tawa';h.tk=t<2.6&&t%2.2>1.3||t>8.6&&t<10||t>13.8&&t<14.6},
     tingin:()=>t<2.6?[8.6,1.6,Z]:t<4.6?[9.05,.9,Z]:t<6.7?K:t<17?[9.1,2,Z]:t<19.8?[9.4,2,Z-.6]:[8.3,1.6,Z]});
   /* while she waits with the flags they hang from her hand */
   bandera(t<6.35?dulo(h,sh,0,sh.br[0].G):t<14.7?dulo(c,sc,1,sc.br[1].G):HK,s_(7.8,13.4,t),t)};
  return{m:c,h,via:[],hanggang:22.3,kilos,tapos:()=>bandera(HK,1),ulit(){last=''}}})();
 /* ---------- the boss and the one with the list: they go around, he points and checks, she writes it down ---------- */
 const boss=(()=>{const[b,a]=U.turo,PZ_=[[-3.6,.5,-7.2],[3.6,.9,-7.2],[-7,1.6,-8.1],[-2.8,1.05,-7.7]],
   KB=[[0,.5,-.9,-3.3,2.9],[5.4,7.2,.1,-5.6,-2.5],[13.2,14,-.2,-5.4,2.4],[19.2,20.2,-.35,-5.25,.6]],KA=[[0,.5,.0,-3.15,-2.75],[5.8,7.8,.85,-5.1,-2.6],[13.5,14.3,.85,-5.1,-2.1],[21.4,23.1,-.6,-7.28,PI]],
   sulat=gamit(b=>{b.box(0,0,0,.21,.012,.29,'#8a5a36');b.box(0,.009,.012,.18,.006,.24,'#fffaf0');b.box(0,.014,-.128,.09,.018,.03,'#aab2bb');for(let i=0;i<6;i++)b.box(-.01-(i%2)*.012,.0135,-.07+i*.033,.13-(i%3)*.02,.001,.006,'#5a6a8a')}),lapis=gamit(b=>{b.cyl(0,0,0,.006,.006,.13,'#ffb02e',0,0,0,6);b.cyl(0,-.072,0,.001,.006,.016,'#2a1712',0,0,0,6)}),q0=new T.Quaternion(),e0=new T.Euler(0,0,0,'YXZ'),v0=new T.Vector3(),PL_=[-.6,.758,-7.86];
  const turo_=(m,su,p,sd=1)=>{const S=labas(m,[sd*su.sx,su.sy,0]),d=[p[0]-S[0],p[1]-S[1],p[2]-S[2]],l=hyp(...d)||1;return[S[0]+d[0]/l*.55,S[1]+d[1]/l*.55,S[2]+d[2]/l*.55]};
  const kilos=(T_,dt)=>{const t=clamp(T_,0,25.4),sb=kit.su[b.ty],sa=kit.su[a.ty];let P=bigatin(landas(sb,KB,t),b,t<.5||t>7.3?1:0),Q=bigatin(landas(sa,KA,t),a,t<21?1:0);
   galawin(b,P,dt,{t,tilt:0,f:(put,B,su)=>{const w=Math.sin(t*4)*.03,hp=i=>B((i?1:-1)*(su.sx+.10),su.ly+.14,.07);const tr=p=>turo_(b,su,[p[0],p[1]+w,p[2]]);
      put(1,tr([-7,1.7,-8]),'turo1',1.2,1.7,2.7,3.2);if(t>2.6)put(0,turo_(b,su,[3.6,1.2+w,-7.6],-1),'turo2',3,3.6,4.8,5.3);put(0,hp(0),'bay1',.9,1.5,2.5,3.1,true,.1);if(t>2.9)put(1,hp(1),'bay1',3.1,3.7,4.9,5.4,true,.1);
      if(t>7)for(const i of[0,1])put(i,hp(i),'bay2',7.4,8,12.9,13.4,true,.12);
      if(t>13.6)put(1,tr([3.2,1.3,-7.4]),'turo3',14.2,14.7,16.2,16.7);if(t>13.6)put(0,hp(0),'bay3',14.2,14.8,18.8,19.3,true,.1);if(t>16.2)put(1,B(.04,su.sy-.30,.30),'ok',16.6,17.1,18.8,19.3);
      if(t>19.8){const c=Math.abs(Math.sin(t*8.2))*.08;for(const i of[0,1])put(i,B((i?1:-1)*(.025+c),su.sy-.14,.36),'palakpak',20.4,20.8,24.6,25.1,true)}
      b.hk[0]=t>3.3&&t<5?2:0;b.hk[1]=t>1.4&&t<2.9||t>14.4&&t<16.4?2:t>16.8&&t<19?1:0;b.md=t<5.4?'saya':t<8?'duda':t<11?'inis':t<13.2?'duda':t<16.4?'calm':t<20?'saya':'tawa';b.tk=t>1.3&&t<4.6&&t%1.8<1.3||t>8.4&&t<10.6||t>14.4&&t<16||t>20.4&&t<21.6;
      /* no, no, no */if(t>8.6&&t<10.8)b.hx=Math.sin((t-8.6)*6.6)*.30*s_(8.6,8.9,t)*(1-s_(10.5,10.8,t));else if(t>16.6&&t<18.6)b.hx=0;else b.hx=0},
     tingin:()=>t<1.1?[.0,1.4,-3.1]:t<2.9?[-7,1.7,-8]:t<5.2?[3.6,1.2,-7.6]:t<13?[-2.62,1,-7.4]:t<19?[2.8,1,-7]:t<21.5?[.4,1.4,-3]:[-.6,1,-7.3]});b.h[2]+=b.hx||0;if(t>16.8&&t<18.4)b.h[0]+=Math.max(0,Math.sin((t-16.8)*8))*.16;
   const put_=t>22.6;galawin(a,Q,dt,{t,tilt:t<21?.05:0,f:(put,B,su)=>{const nt=t%6<3.6&&t<21,k=nt?1:0,w=Math.sin(t*11)*.022,w2=Math.sin(t*2.7)*.035,bd=B(-.10,su.sy-.36,.27),pa=B(.045+w2,su.sy-.265+w*.3,.355+w*.4);put(0,L3_(bd,[PL_[0]+.04,PL_[1]+.055,PL_[2]+.155],s_(23.2,23.9,t)),'lista',-9,-8,24.2,24.6);put(1,pa,'sulat',-9,-8,21,21.5);a.hk[0]=t<24.25?1:0;a.hk[1]=t<24.6?1:0;a.md=t>8.4&&t<11?'kaba':t>16.6?'saya':'calm';if(t>20.4&&t<22)a.md='tawa';a.tk=t>4&&t<5.2||t>11.4&&t<12.6||t>18.4&&t<19.4},
     tingin:()=>t%6<3.6&&t<21?dulo(a,sa,0,sa.br[0].G):t<21?[P.hip[0],1.55,P.hip[2]]:PL_});
   /* the list lies on her left fist, the pencil in the right one */
   if(t<24.05){const g_=dulo(a,sa,0,sa.br[0].G),k=s_(23.2,23.9,t);v0.set(.085,.03,.045).applyQuaternion(q0.setFromEuler(e0.set(lerp(.62,.0,k),a.ry,lerp(-.1,0,k))));sulat.position.set(g_[0]+v0.x*(1-k)+(PL_[0]-g_[0])*k*s_(23.5,23.9,t),g_[1]+v0.y*(1-k)+(PL_[1]-g_[1])*k*s_(23.5,23.9,t),g_[2]+v0.z*(1-k)+(PL_[2]-g_[2])*k*s_(23.5,23.9,t));sulat.quaternion.copy(q0)}else lapag();
   lapis.visible=t<24.5;const r=dulo(a,sa,1,sa.br[1].G);v0.set(-.02,-.03,.02).applyEuler(e0.set(0,a.ry,0));lapis.position.set(r[0]+v0.x,r[1]+v0.y,r[2]+v0.z);lapis.quaternion.setFromEuler(e0.set(.5,a.ry,.35))},
   lapag=()=>{sulat.position.set(...PL_);sulat.quaternion.setFromEuler(e0.set(0,PI,0))};
  return{m:b,h:a,hanggang:25.3,kilos,tapos(){lapag();lapis.visible=false},ulit(){}}})();
 /* ---------- */
 const W={t:0,g:PR_,kable,paris,walis,sabit,boss,harang:[],n:0},JB=[[kable,[kable.m]],[walis,[walis.m]],[sabit,[sabit.m,sabit.h]],[boss,[boss.m,boss.h]],...paris.map(p=>[p,p.L])];
 for(const[j,L]of JB)for(const m of L){m.gw=j;m.via0=j.via||[]}
 /* true while this person is still at work */
 W.gawa=m=>m.gw&&W.t<m.gw.hanggang;
 W.step=(dt,full,T_)=>{W.n++;if(full||T_>60)W.t=99;else if(mode!='pause')W.t=T_>0?Math.max(W.t+dt,T_):0;const t=W.t,b=W.harang;b.length=0;for(const[j,L]of JB){if(t<j.hanggang){j.tp=0;const m=L[0],d=hyp(m.x-cam.position.x,m.z-cam.position.z);if(j.nk==null||d<15||(W.n+JB.findIndex(q=>q[0]==j))%3==0){j.nk=1;j.kilos(t,d<15?dt:dt*3)}for(const q of L)b.push({x0:q.x-.1,x1:q.x+.1,z0:q.z-.1,z1:q.z+.1})}else if(!j.tp){j.tp=1;if(j.tapos)j.tapos()}}
  for(const p of paris)p.gamit(t);for(const c of karton){if(t<60){c.kilos(t,dt);if(c.m.on)b.push({x0:c.m.x-.1,x1:c.m.x+.1,z0:c.m.z-.1,z1:c.m.z+.1})}else{c.m.on=false;ilagay(kar,c.k,0,-50,0)}}
  kar.visible=t<60;if(mon.frustumCulled=t>30)mon.geometry.boundingSphere=MB_;kable.ilawan(t<15.9||T_>=U.HYPE&&!full&&!U.tugtog()?kable.kurap(t-.8)?'#ffd23f':'#ff3b2f':'#5dff7a')};
 /* small things far away are not worth drawing */
 W.tanaw=()=>{for(const q of PR_.children){if(q.isInstancedMesh)continue;const b=q.geometry.boundingSphere||(q.geometry.computeBoundingSphere(),q.geometry.boundingSphere),c=b.center,e=q.position;q.layers.mask=hyp(c.x+e.x-cam.position.x,c.z+e.z-cam.position.z)<11+b.radius*4?1:0}};
 W.reset=()=>{W.t=0;for(const[j,L]of JB){j.nk=null;j.tp=0;if(j.ulit)j.ulit();for(const m of L){m.TW={};m.ln={};m.via=null;m.bk=null;m.hk=[0,0];m.tw=[0,0];m.pv=null;m.ky=undefined}}for(const c of karton){c.m.TW={};c.m.ln={};c.m.tw=[0,0]}};
 W.iwas=o=>{for(const q of W.harang){const x=(q.x0+q.x1)/2,z=(q.z0+q.z1)/2,dx=o.x-x,dz=o.z-z,d=hyp(dx,dz);if(d>.62||d<.01)continue;const k=(.62-d)*.5,s=.35*k*(Math.sign(Math.sin(x*7+z*5))||1),nx=o.x+dx/d*k-dz/d*s,nz=o.z+dz/d*k+dx/d*s;if(!blocked[cj(nz)*GX+ci(nx)]){o.x=nx;o.z=nz}}};
 return W};

export {
  mkTrabaho,
};
