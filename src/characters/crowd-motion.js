// How the people in a crowd stand, look and move.
import {
  A, batch, cam, clamp, G, hidden, hyp, kapit, lerp, litM, mode, P, PI, pk, T, T0,
} from '../all.js';

/* ---------- round 5: the fiesta dance party in your own yard. Daylight while they set up, then dusk, then the night of dancing ---------- */
const court=()=>pk()==4,SM=(a,b,x)=>{const k=clamp((x-a)/(b-a),0,1);return k*k*(3-2*k)};
/* whoever is right in front of you makes a little room while you hide with them */
const tabi=m=>{const cx=m.x0-cam.position.x,cz=m.z0-cam.position.z,D=hyp(cx,cz),o=hidden&&D<.95&&D>.01?.95/D-1:0;m.o+=(o-m.o)*.12;m.x=m.x0+cx*m.o;m.z=m.z0+cz*m.o};
/* three parts of a colour in one number; and how much the knees bend when a leg is lifted: the shin hangs down */
const kulay=(r,g,b)=>{const q=v=>Math.round(clamp(v,0,1)*255);return q(r)*65536+q(g)*256+q(b)},TU_=[0,0,0,0],tuhod=(l,e)=>{TU_[0]=e?e[0]:0;TU_[1]=e?e[1]:0;TU_[2]=e&&e[2]!=null?e[2]:Math.max(0,-l[0])*1.25;TU_[3]=e&&e[3]!=null?e[3]:Math.max(0,-l[1])*1.25;return TU_},
  /* a walking step for them: ph is where in the step they are, h how long their legs are */
  lakadM=(m,ph,A,arms=1)=>{const K=kapit.hakbang(ph,A),s=Math.sin(ph),e=m.e||(m.e=[]);let up=-9;K.forEach(([h,k],i)=>{m.l[i]=h;e[2+i]=k;up=Math.max(up,.33*Math.cos(h)+.3*Math.cos(h+k)-.63)});m.y=up;m.rz=Math.cos(ph)*.02*A;if(arms){m.a[0]=s*.55*A;m.a[2]=-s*.55*A;m.a[1]=m.a[3]=0;e[0]=-.35-.3*A*(.5-.5*s);e[1]=-.35-.3*A*(.5+.5*s)}};
/* ---- the crowd's own life ----
 what a face can show: eyes open, brows up, brows turned, mouth high, mouth wide, corners down */
const MUK={calm:[.76,0,0,.02,.8,.35,.1],saya:[.76,.35,0,.4,1.02,1,.45],tawa:[.12,.6,-.1,.8,1.08,1,1],gulat:[1.06,1,-.18,.95,.5,-.05,0],kaba:[.98,.7,-.5,.16,.74,-.75,0],inis:[.62,-.5,.45,.02,.74,-.8,0],pikit:[.1,.3,-.1,.05,.86,.9,1],duda:[.6,.3,.25,.03,.66,-.25,0]},
 hsh=(a,b=0)=>{const v=Math.sin(a*12.9898+b*78.233)*43758.5453;return v-Math.floor(v)},lihis=(a,b)=>((a-b+PI*3)%(PI*2)+PI*2)%(PI*2)-PI,
 F0=(()=>[kulay(.9/1.5,.5,.5),kulay(.5,.17,.9/1.5),kulay(.85,.5,.2)])(),F_=[0,0,0],
 /* the face, a little closer to how they feel each frame. m.md: the mood, m.tk: talking, m.lx m.ly: where the eyes point */
 mukha=(m,near,dt)=>{if(!near||m.bato)return F0;const M=MUK[m.md]||MUK.calm,f=m.mk||(m.mk=[...M,0,0]),k=1-Math.exp(-dt*12),p=m.p||0;for(let i=0;i<7;i++)f[i]+=(M[i]-f[i])*k;f[7]+=((m.lx||0)-f[7])*k;f[8]+=((m.ly||0)-f[8])*k;
  const u=(T0+p*3.7)%(2.6+hsh(p)*2.4),bl=u<.15?1-Math.sin(u/.15*PI):1;let y=f[3],x=f[4],z=f[5];if(m.tk){const w=Math.sin(T0*13.3+p)+Math.sin(T0*8.7+p*2)*.8;y=.1+Math.max(0,w)*.34;x*=w>.7?.78:.95;z=z*.6}else if(m.md=='tawa')y+=Math.sin(T0*15+p)*.12;
  F_[0]=kulay(f[0]*bl/1.5,f[7]/2+.5,f[1]/2+.5);F_[1]=kulay(f[2]/2+.5,y/1.5,x/1.5);F_[2]=kulay(z/2+.5,f[8]/2+.5,f[6]);return F_},
 /* lay the palm of arm i (0 left, 1 right) on a point x y z seen from the person: gives the two turns of the shoulder and the elbow */
 AB=[0,0,0],abot0=(su,i,x,y,z,H_,tw=0)=>{const q=su.br[i],E=q.E,H=H_||q.H,dx=x-q.S[0],dy=y-q.S[1],dz=z-q.S[2],D=hyp(dx,dy,dz);let a=-2.75,b=0,py,pz;const px=E[0]+H[0],at=e=>{const c=Math.cos(e),s=Math.sin(e);py=E[1]+c*H[1]-s*H[2];pz=E[2]+s*H[1]+c*H[2];return hyp(px,py,pz)};
  for(let n=0;n<11;n++){const e=(a+b)/2;if(at(e)>D)b=e;else a=e}const e=(a+b)/2;at(e);const ct=Math.cos(tw),st=Math.sin(tw),qx=ct*px+st*pz;pz=ct*pz-st*px;const r=hyp(qx,py)||1,t=Math.asin(clamp(dx/r,-1,1))-Math.atan2(qx,-py),yy=Math.sin(t)*qx+Math.cos(t)*py;AB[0]=Math.atan2(dz,dy)-Math.atan2(pz,yy);AB[0]=((AB[0]+PI*3)%(PI*2)+PI*2)%(PI*2)-PI;if(AB[0]>1.3)AB[0]-=PI*2;AB[1]=t;AB[2]=e;return AB},
 /* the same, but the forearm never goes through the body: while it would, the hand moves out and forwards */
 tiyan_=(su,x,y)=>{x=Math.min(Math.abs(x)/.05,10.99);y=Math.max(0,y/.08);const i=Math.floor(x),j=Math.floor(y),u=x-i,v=y-j,h=su.hr,k=j*12+i;return((h[k]||0)*(1-u)+(h[k+1]||0)*u)*(1-v)+((h[k+12]||0)*(1-u)+(h[k+13]||0)*u)*v},
 abot=(su,i,x,y,z)=>{const s=i?1:-1,q=su.br[i];for(let n=0;;n++){const r=abot0(su,i,x,y,z);if(n>9||y>su.hy-su.h*.4)return r;let d=0;const cb=Math.cos(r[1]),sb=Math.sin(r[1]),ca=Math.cos(r[0]),sa=Math.sin(r[0]),ce=Math.cos(r[2]),se=Math.sin(r[2]);for(let f=.25;f<1.1;f+=.25){let X=q.E[0]+f*q.H[0],Y=q.E[1]+f*(ce*q.H[1]-se*q.H[2]),Z=q.E[2]+f*(se*q.H[1]+ce*q.H[2]);[X,Y]=[cb*X-sb*Y,sb*X+cb*Y];[Y,Z]=[ca*Y-sa*Z,sa*Y+ca*Z];const h=tiyan_(su,X+q.S[0],Y+q.S[1]);if(h>.02)d=Math.max(d,h+.045-Z-q.S[2])}if(d<.004)return r;z+=d*.55+.003;x+=s*(d*.4+.002)}},
 lagay=(m,i,q,k=1)=>{if(k>.3)(m.hl||(m.hl=[-1,-1]))[i]=T0;m.a[i*2]=lerp(m.a[i*2],q[0],k);m.a[i*2+1]=lerp(m.a[i*2+1],q[1],k);m.e[i]=lerp(m.e[i]||0,q[2],k)},
 /* any spot of the forearm or hand of arm i, in the world; w: only a direction. v is seen from the elbow, with the arm hanging as it was drawn */
 dulo=(m,su,i,v,w)=>{const q=su.br[i],e=m.e?m.e[i]||0:0,c=Math.cos(e),s=Math.sin(e),k=w?0:1;let x=q.E[0]*k+v[0],y=q.E[1]*k+c*v[1]-s*v[2],z=q.E[2]*k+s*v[1]+c*v[2];const w_=m.tw&&m.tw[i]||0;if(w_){const c=Math.cos(w_),s=Math.sin(w_);[x,z]=[c*x+s*z,c*z-s*x]}const A=m.a[i*2],B=m.a[i*2+1],cb=Math.cos(B),sb=Math.sin(B),ca=Math.cos(A),sa=Math.sin(A);[x,y]=[cb*x-sb*y,sb*x+cb*y];[y,z]=[ca*y-sa*z,sa*y+ca*z];x+=q.S[0]*k;y+=q.S[1]*k;z+=q.S[2]*k;return labas(m,[x,y,z],w)},
 /* from the person to the world, and back */
 labas=(m,[x,y,z],w)=>{const k=w?0:1,cr=Math.cos(m.rz),sr=Math.sin(m.rz),cx=Math.cos(m.rx),sx=Math.sin(m.rx),cy=Math.cos(m.ry),sy=Math.sin(m.ry);[x,y]=[cr*x-sr*y,sr*x+cr*y];[y,z]=[cx*y-sx*z,sx*y+cx*z];return[(m.x+(m.ix||0))*k+cy*x+sy*z,m.y*k+y,(m.z+(m.iz||0))*k-sy*x+cy*z]},
 loob=(m,[x,y,z])=>{x-=m.x+(m.ix||0);y-=m.y;z-=m.z+(m.iz||0);const cr=Math.cos(m.rz),sr=Math.sin(m.rz),cx=Math.cos(m.rx),sx=Math.sin(m.rx),cy=Math.cos(m.ry),sy=Math.sin(m.ry);[x,z]=[cy*x-sy*z,sy*x+cy*z];[y,z]=[cx*y+sx*z,-sx*y+cx*z];[x,y]=[cr*x+sr*y,-sr*x+cr*y];return[x,y,z]},
 /* put the closed hand (or the palm) of arm i on a spot of the world. The shoulder turns inwards just enough to keep the elbow and the forearm outside the body; ax: a stick the hand holds, the fist turns to it. Gives how far the hand still is from the spot */
 O3=[0,0,0],humawak=(m,su,i,p,palm,dt=.033,ax,new_)=>{(m.hl||(m.hl=[-1,-1]))[i]=T0;const B=su.br[i],H=palm?B.H:B.G,sg=i?1:-1,[x,y,z]=loob(m,p),W=m.tw||(m.tw=[0,0]),lay=w=>{const r=abot0(su,i,x,y,z,H,w);m.a[i*2]=r[0];m.a[i*2+1]=r[1];m.e[i]=r[2];W[i]=w},er=()=>{const q=dulo(m,su,i,H);return hyp(q[0]-p[0],q[1]-p[1],q[2]-p[2])};
  const cost=w=>{lay(w);const e=er();let c=loobng(m,su,i)*4+(e>.004?e*3:0)+Math.abs(w)*.005;if(ax){const v=dulo(m,su,i,B.X,1);c+=.10*(1-Math.abs(v[0]*ax[0]+v[1]*ax[1]+v[2]*ax[2]))}if(w*sg>0)c+=w*sg*.02;if(y<su.sy-.05){const E=dulo(m,su,i,O3)[1]-m.y;c+=Math.max(0,E-su.sy+.13)*.5}return c};
  const was=W[i],lo=ax?-1.2:0,cl=n=>clamp(n,lo,1.5);let best=0,bc=9;const go=n=>{const w=-sg*cl(n),c=cost(w);if(c<bc-1e-4){bc=c;best=w}};
  if(new_)for(let n=0;n<=15;n++){go(n*.1);if(ax&&n&&n<13)go(-n*.1);if(!ax&&bc<.006+n*.0005)break}else{const n=-was*sg;go(n);if(bc>.01||Math.abs(n)>.02){go(n-.1);go(n+.1);if(bc>.03){go(n-.3);go(n+.3)}}}
  const to=new_?best:was+clamp(best-was,-dt*9,dt*9);lay(to);return er()},
 /* how deep an arm is inside its own body (0: not at all) */
 lapad=su=>su.wd||(su.wd=Array.from({length:30},(_,k)=>{let x=0;while(x<11&&su.hr[k*12+x])x++;return Math.max(0,x-.6)*.05})),
 loobng=(m,su,i)=>{let D=0;const w=lapad(su),b=su.br[i],E=dulo(m,su,i,[0,0,0]),Q=dulo(m,su,i,b.W),S=labas(m,b.S),t=(a,c,f,r)=>{const q=loob(m,[a[0]+(c[0]-a[0])*f,a[1]+(c[1]-a[1])*f,a[2]+(c[2]-a[2])*f]);if(q[1]<su.ly-.04||q[1]>su.sy)return;const h=tiyan_(su,q[0],q[1]);D=Math.max(D,Math.min((w[Math.round(q[1]/.08)]||0)+r-Math.abs(q[0]),h+r-q[2],q[2]+h+r))};t(S,E,.8,.0);t(S,E,1,.012);t(E,Q,.33,.012);t(E,Q,.66,.015);t(E,Q,1,.015);return Math.max(0,D)},
 /* a leg (0 1) with its foot on a spot in front of or behind the hip: y up from the ground, z forwards. Knees always bend forwards */
 paa=(m,su,i,hip,z,y)=>{const q=su.bi[i],a=q.a,b=q.b,dy=y-hip,D=clamp(hyp(dy,z),Math.abs(a-b)+.02,a+b-.001),k=Math.acos(clamp((D*D-a*a-b*b)/(2*a*b),-1,1)),t=Math.atan2(-z,-dy)-Math.acos(clamp((a*a+D*D-b*b)/(2*a*D),-1,1));m.l[i]=t-m.rx;m.e[2+i]=k},
 L3_=(a,b,k)=>[a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k,a[2]+(b[2]-a[2])*k],O_=(()=>({x:0,y:0,z:0}))(),
 /* q: {hip:[x,h,z],ry,rx,rz,f:[ankle,ankle]}, all in the world: the body stands there with both feet where they are */
 tindig=(m,su,q)=>{if(!m.e)m.e=[0,0,0,0];m.ry=q.ry;m.rx=q.rx||0;m.rz=q.rz||0;const x=q.hip[0],z=q.hip[2];let h=q.hip[1];const put=()=>{O_.ry=m.ry;O_.rx=m.rx;O_.rz=m.rz;const o=labas(O_,[0,su.ly,0]);m.x=x-o[0];m.y=h-o[1];m.z=z-o[2]};put();
  for(let n=0;n<3;n++){let lo=0;for(let i=0;i<2;i++){const b=su.bi[i],s=labas(m,b.S),R=b.a+b.b-.0006,d=hyp(s[0]-q.f[i][0],s[2]-q.f[i][2]);lo=Math.max(lo,s[1]-q.f[i][1]-Math.sqrt(Math.max(.01,R*R-d*d)))}if(lo<.0005)break;h-=lo;put()}yapak(m,su,0,q.f[0]);yapak(m,su,1,q.f[1])},
 yapak=(m,su,i,p)=>{const b=su.bi[i],q=loob(m,p),x=q[0]-b.S[0],z=q[2]-b.S[2],y=q[1]-b.S[1],a=b.a,c=b.b,D=clamp(hyp(x,y,z),Math.abs(a-c)+.02,a+c-.0005),k=Math.acos(clamp((D*D-a*a-c*c)/(2*a*c),-1,1)),Y=a+c*Math.cos(k),r=Math.asin(clamp(x/Y,-.32,.32));m.l[i]=Math.atan2(-z,-y)-Math.atan2(c*Math.sin(k),Y*Math.cos(r));m.e[2+i]=k;(m.lr||(m.lr=[0,0]))[i]=r},
 /* two feet side by side at a spot, and a whole stand there */
 paa_2=(x,z,ry,o=.0855)=>{const c=Math.cos(ry),s=Math.sin(ry);return[-1,1].map(k=>[x+c*o*k,.075,z-s*o*k])},
 tayo_=(su,x,z,ry,ex)=>({hip:[x,su.ly-.0002,z],ry,rx:0,rz:0,f:paa_2(x,z,ry),...ex}),
 /* going from one stand to another, step by step: A, B: {x,z,ry}, u from 0 to 1. Every foot stays where it lands. o.g: sideways, so the feet never cross; o.h: they keep facing the same way */
 lakbayin=(su,A,B,u,o={})=>{const dx=B.x-A.x,dz=B.z-A.z,L=hyp(dx,dz),dr=lihis(B.ry,A.ry),dir=Math.atan2(dx,dz),far=L>.5&&!o.h,st=o.st||.4,N=Math.max(2,Math.ceil(Math.max(L/st*(o.g?2:1),Math.abs(dr)/.6))),na=o.una??(o.g?+(lihis(dir,A.ry)<0):+(dr<0)),
   yw=q=>{if(!far)return A.ry+dr*q;const k=Math.min(.42,.5/L);return q<k?A.ry+lihis(dir,A.ry)*SM(0,k,q):q>1-k?dir+lihis(B.ry,dir)*SM(1-k,1,q):dir},pt=j=>j<=0?0:Math.min(1,o.g?Math.ceil(j/2)*2/N:j/N),s=u*(N+1),w=o.w||.0855,f=[],pr=[];
  for(let i=0;i<2;i++){let j=Math.floor(s)+1;if((j+na)%2!=i)j--;const a=pt(j-2),b=pt(j),r=clamp(s-(j-1),0,1),e=SM(.08,.92,r),q=j<1?0:a+(b-a)*e,mv=j>=1&&(b>a);pr.push(j<1?0:a+(b-a)*r);const y=yw(q),c=Math.cos(y)*w,n=Math.sin(y)*w,k=i?1:-1;f.push([A.x+dx*q+c*k,.075+(mv?Math.sin(r*PI)*(L<.2?.045:.08):0),A.z+dz*q-n*k])}
  const h=(pr[0]+pr[1])/2,sw=Math.sin((s+na)*PI)*(u>0&&u<1?1:0),ry=yw(h),run=far?SM(0,.12,u)*(1-SM(.88,1,u)):0;return{hip:[A.x+dx*h,su.ly-.012-Math.cos(s*PI*2)*.007*run,A.z+dz*h],ry,rx:.05*run,rz:-sw*.024,f,ph:s*PI+na*PI,amp:run}},
 /* an even pace for as long as they like: st: how many steps so far, L: how long a step is */
 lakadT=(su,x,z,ry,st,L)=>{const f=[],w=.0855,c=Math.cos(ry),n=Math.sin(ry),q=clamp(L/.5,.6,1.3);for(let i=0;i<2;i++){const v=(st+i)/2,k=Math.floor(v),r=v-k,g=Math.max(0,(r-.5)*2),at=(2*k-i+.5+2*SM(0,1,g)-st)*L,o=i?1:-1;f.push([x+c*w*o+n*at,.075+Math.sin(g*PI)*.08*q,z-n*w*o+c*at])}return{hip:[x,su.ly-.02-Math.cos(st*PI*2)*.008,z],ry,rx:.04*q,rz:Math.sin(st*PI)*.02,f,ph:st*PI,amp:1}},
 /* the same for somebody who is on the way somewhere: m.sp: how fast. The body leans into it and the arms swing */
 lakadW=(m,su,dt)=>{const v=m.sp||0,L=clamp(.27+v*.145,.3,.68)*(su.ly/.68),x=m.x,z=m.z;m.ls=(m.ls??(m.p||0))+v*dt/L;const P=lakadT(su,x,z,m.ry,m.ls,L),k=clamp(v/2.6,.35,1.15),s=Math.sin(P.ph+PI/2);P.rx=.03+.05*k;tindig(m,su,P);m.ix=m.iz=0;m.x=x;m.z=z;m.h[0]=-.03*k;m.h[1]=0;m.a[0]=s*.42*k;m.a[2]=-s*.42*k;m.a[1]=-.1;m.a[3]=.1;m.e[0]=-.3-.75*Math.max(0,k-.5)-.2*k*(.5-.5*s);m.e[1]=-.3-.75*Math.max(0,k-.5)-.2*k*(.5+.5*s)},
 /* halfway between two stands: a foot that has to move is lifted */
 gitna=(A,B,k)=>{const e=SM(0,1,k);return{hip:L3_(A.hip,B.hip,e),ry:A.ry+lihis(B.ry,A.ry)*e,rx:lerp(A.rx||0,B.rx||0,e),rz:lerp(A.rz||0,B.rz||0,e),f:[0,1].map(i=>{const d=hyp(A.f[i][0]-B.f[i][0],A.f[i][2]-B.f[i][2],A.f[i][1]-B.f[i][1]);if(d<.02)return L3_(A.f[i],B.f[i],e);const g=clamp(k*2-(B.una==i?0:1),0,1),q=L3_(A.f[i],B.f[i],SM(0,1,g));q[1]+=Math.sin(g*PI)*Math.min(.09,d*.3);return q})}},
 /* the hands: every pose is worked out by itself, and the arm swings from one to the next at the joints. L[i]: [spot, how much, name, palm, how far the elbow swings out, stick] */
 kamayan=(m,su,dt,base,L)=>{const T_=m.TW||(m.TW={}),er=m.er||(m.er=[0,0]);m.tw=m.tw||[0,0];for(const i of[0,1]){const one=(w,key,palm,ax)=>{const o=T_[key];m.tw[i]=o??0;const e=humawak(m,su,i,w,palm,dt,ax,o===undefined);T_[key]=m.tw[i];return[m.a[i*2],m.a[i*2+1],m.e[i],m.tw[i],e]};let q=null,n0=0;for(let n=0;n<L[i].length;n++)if(L[i][n][1]>.999)n0=n+1;if(!n0)q=one(base[i],'h'+i);
   for(let n=Math.max(0,n0-1);n<L[i].length;n++){const[w,k,key,palm,bu,ax]=L[i][n],p=one(w,key,palm,ax);if(!q||k>.999)q=p;else{q=q.map((v,n)=>n==4?0:v+(p[n]-v)*k);if(bu)q[1]+=(i?1:-1)*bu*2*Math.sin(k*PI)}}
   for(const key in T_)if(key[0]!='h'&&key.endsWith('_'+i)&&!L[i].some(l=>l[2]==key))delete T_[key];m.a[i*2]=q[0];m.a[i*2+1]=q[1];m.e[i]=q[2];m.tw[i]=q[3];er[i]=q[4]}return er},
 /* the head turns first, towards a place, and settles; the eyes are quicker */
 lingon=(m,su,L,dt,tilt=0,k=.75)=>{const n=m.ln||(m.ln={}),H=labas(m,[0,su.hy,0]),dx=L[0]-H[0],dy=L[1]-H[1],dz=L[2]-H[2],yw=clamp(lihis(Math.atan2(dx,dz),m.ry),-1.05,1.05),pt=clamp(Math.atan2(-dy,hyp(dx,dz))-m.rx,-.5,.62);bigat(n,'yw',yw*k,6,dt);bigat(n,'pt',pt*.62,7,dt);n.ro=(n.ro||0)+(tilt-(n.ro||0))*(1-Math.exp(-dt*7));m.h[0]=n.pt[0];m.h[1]=n.ro;m.h[2]=n.yw[0];m.lx=clamp((yw-n.yw[0])*2.2,-1,1);m.ly=clamp(-(pt-n.pt[0])*1.6,-1,1)},
 /* standing around. y: where they would like to face. The head is already there; the body follows, and when it has turned too far the feet step after it, one at a time. In between the weight goes from one leg to the other, and now and then they move a foot. m.ux m.uz: where they would rather stand, next to their own spot */
 paso=(m,su,x,y,z)=>{const s=m.pl,c=Math.max(.001,s.dt);for(let i=0;i<2;i++){m.l[i]=s.v[i]+clamp(m.l[i]-s.v[i],-c*11,c*11);m.e[2+i]=s.v[2+i]+clamp(m.e[2+i]-s.v[2+i],-c*14,c*14)}m.y=s.v[4]+clamp(m.y-s.v[4],-c*1.6,c*1.6);m.ix=s.v[5]+clamp(m.ix-s.v[5],-c*1.2,c*1.2);m.iz=s.v[6]+clamp(m.iz-s.v[6],-c*1.2,c*1.2);if(m.lr)for(let i=0;i<2;i++)m.lr[i]=(s.v[7+i]||0)+clamp(m.lr[i]-(s.v[7+i]||0),-c*3,c*3)},
 itala=(m,dt)=>{const s=m.pl||(m.pl={v:[]});s.dt=dt;s.t=T0;s.v[0]=m.l[0];s.v[1]=m.l[1];s.v[2]=m.e[2]??Math.max(0,-m.l[0])*1.25;s.v[3]=m.e[3]??Math.max(0,-m.l[1])*1.25;s.v[4]=m.y;s.v[5]=m.ix||0;s.v[6]=m.iz||0;s.v[7]=m.lr?m.lr[0]:0;s.v[8]=m.lr?m.lr[1]:0;const v=m.pv;if(v){v[4]=s.v[0];v[5]=s.v[1];v[8]=s.v[2];v[9]=s.v[3];v[12]=m.y;v[13]=m.rz;v[14]=m.rx}},
 ayusin=(m,su,P,dt)=>{const x=m.x,z=m.z,sg=m.pl&&T0-m.pl.t<.3;m.ix=m.iz=0;tindig(m,su,P);m.ix=m.x-x;m.iz=m.z-z;m.x=x;m.z=z;if(sg){m.pl.dt=dt;paso(m,su)}itala(m,dt)},
 bitaw=(m,dt)=>{if(m.ix||m.iz){const k=Math.exp(-dt*7);m.ix*=k;m.iz*=k;if(hyp(m.ix,m.iz)<.001)m.ix=m.iz=0}if(m.tw){const k=Math.exp(-dt*8);m.tw[0]*=k;m.tw[1]*=k}if(m.lr){const k=Math.exp(-dt*10);m.lr[0]*=k;m.lr[1]*=k}},
 /* arms that would sink into a round belly are held a little wider */
 ilayo=(m,su,dt,i0=0)=>{const w=m.ow||(m.ow=[0,0]);for(let i=i0;i<2;i++){const s=i?1:-1;m.a[i*2+1]+=s*w[i];const d=loobng(m,su,i),o=w[i];w[i]=clamp(d>.006?o+d*2.4*Math.min(1,dt*12):o-dt*.12,0,.6);m.a[i*2+1]+=s*(w[i]-o)}},
 tumayo=(m,su,y,dt)=>{const p=m.p||0,te=.75+hsh(p,21)*.6;let q=m.tp;if(!q||Math.abs(T0-q.t)>.35){q=m.tp={A:null,B:{ry:m.ry,x:m.ix||0,z:m.iz||0,a:0,b:0,w:0},k:1,n:0,nx:T0+1+hsh(p,3)*5,w:hsh(p,5)<.5?-1:1,wt:T0+hsh(p,6)*4,by:m.ry};m.hs=null}q.t=T0;m.ux=clamp(m.ux||0,-.3,.3);m.uz=clamp(m.uz||0,-.3,.3);
  const S=s=>{const c=Math.cos(s.ry),n=Math.sin(s.ry),w=su.bi[1].S[0]*.88+s.w,X=m.x+s.x,Z=m.z+s.z;return{hip:[X,su.ly-.0025,Z],ry:s.ry,f:[[X-c*w+n*s.a,.075,Z+n*w+c*s.a],[X+c*w+n*s.b,.075,Z-n*w+c*s.b]]}},d=lihis(y,q.B.ry);
  if(q.k>=1){const far=hyp(m.ux-q.B.x,m.uz-q.B.z)>.045,tn=Math.abs(d)>.40;if(tn||far||T0>q.nx){q.n++;const r=j=>hsh(q.n*5+j,p),idle=!tn&&!far;q.A=q.B;q.B={ry:q.A.ry+(idle?clamp(d,-.3,.3):clamp(d,-1.15,1.15)),x:m.ux,z:m.uz,a:(r(1)-.5)*.10,b:(r(2)-.5)*.10,w:r(3)*.022};q.una=tn?+(d>0):+(r(4)>.5);q.k=0;q.du=(tn?.40+Math.abs(d)*.14:.5)/Math.min(1.15,te);q.nx=T0+(3.5+r(5)*7)/te}}
  let P;if(q.k<1){q.k=Math.min(1,q.k+dt/q.du);const a=S(q.A),b=S(q.B);b.una=q.una;P=gitna(a,b,q.k)}else P=S(q.B);
  if(T0>q.wt){q.w=-q.w*(hsh(q.n,T0)>.15?1:-1);q.wt=T0+(2.2+hsh(Math.floor(T0),p)*5)/te}
  const sup=q.k<1?((q.k<.5)==(q.una==1)?-1:1)*1.1:q.w,hs=bigat(m,'hs',sup*.030,4.2*te,dt),c=Math.cos(P.ry),n=Math.sin(P.ry);
  /* the body: it comes after the head, and may turn a little further than the feet */
  const g=P.ry+clamp(lihis(y,P.ry),-.42,.42),B0=m.by||(m.by=[m.ry,0]),by=bigat(m,'by',B0[0]+lihis(g,B0[0]),5.2*te,dt);
  P.hip[0]+=c*hs;P.hip[2]-=n*hs;P.hip[1]-=Math.abs(hs)*.03-Math.min(0,(m.y||0)-(m.y0||0));P.hip[1]+=m.y0||0;for(const f of P.f)f[1]+=m.y0||0;P.ry=by;P.rx=m.rx||0;P.rz=(m.rz||0)-hs*.9;if((m.y||0)>(m.y0||0)+.001)P.hip[1]-=.014-Math.min(.014,m.y-(m.y0||0));m.fp=P.f;m.fp.t=T0;ayusin(m,su,P,dt)},
 /* dancing on two feet: a step for every beat, the knees give on the beat, and a foot that carries weight stays where it is. k: which dance, o: how much music there is */
 sayaw_=(m,su,ry,b,o,k,dt)=>{const p=m.p||0,a=(.75+hsh(p,13)*.6)*o,y0=m.y0||0,tb=k==0||k==4,
   /* which foot goes on this beat, which one carries the weight after it (step, touch, step, touch; or one after the other), and where it goes */
   fu=n=>tb?[1,0,0,1][n&3]:n&1,W=n=>(tb?(n&3)<2:n&1)?1:-1,S=n=>{const h=(n&3)<2?1:-1;return k==0?[a*.10*h,0,0]:k==1?[(n&1?1:-1)*.03*a,0,(n&1?1:-1)*.24*a]:k==2?[0,0,[0,.62,0,-.62][n&3]*a]:k==3?[0,0,0]:[a*.085*h,[-.03,.05,.03,-.05][n&3]*a,.10*h*a]},
   n=Math.floor(b),r=b-n,F=m.Fd??m.fy,u_=fu(n),sf=m.sf&&T0-m.sf.t<.3&&n>=m.sf.n&&n-m.sf.n<2?m.sf:(m.sf={n,p:[null,null]}),w=su.bi[1].S[0]*.92+.016*a,f=[],pt=(s,i)=>{const c=Math.cos(F+s[2]),q=Math.sin(F+s[2]),C=Math.cos(F),Q=Math.sin(F),X=m.x+C*s[0]+Q*s[1],Z=m.z-Q*s[0]+C*s[1],u=i?w:-w;return[X+c*u,y0+.075,Z-q*u]};
  for(const i of[0,1])if(!sf.p[i]){let j=n-1;while(fu(j)!=i)j--;sf.p[i]=m.fp&&T0-m.fp.t<.3?[...m.fp[i]]:pt(S(j),i)}if(n>sf.n){sf.p[sf.i]=sf.to;sf.n=n;sf.A=sf.B;sf.v=sf.V}if(!sf.A){sf.A=S(n-1);sf.v=W(n-1)}sf.B=S(n);sf.V=W(n);sf.t=T0;sf.i=u_;sf.to=pt(S(n),u_);
  for(const i of[0,1]){const mv=u_==i,e=mv?SM(.0,.62,r):1,v=mv?L3_(sf.p[i],sf.to,e):[...sf.p[i]];if(mv)v[1]+=Math.sin(Math.min(1,r/.62)*PI)*(k==3?.17:.06)*(a+.02);f.push(v)}
  /* the hips go over the leg that carries, the chest leans the other way and turns against them */
  const A=sf.A,B=sf.B,e=SM(.05,.9,r),l=lerp(sf.v,sf.V,SM(.3,1,r)),hi=(.8+hsh(p,15)*.6)*o,sx=lerp(A[0],B[0],e)+l*.034*hi,sz=lerp(A[1],B[1],e),C=Math.cos(F),Q=Math.sin(F),dn=.5+.5*Math.cos((r-.08)*PI*2);
  const i0=m.ik&&T0-m.ik[1]<.2?m.ik[0]:0,ik=i0+clamp((k==2?0:l*.15*hi)-i0,-dt*3,dt*3);const z0=m.ik&&T0-m.ik[1]<.2?m.ik[2]:m.pv?m.pv[13]||0:0,iz_=z0+clamp(l*.075*hi-z0,-dt*2.4,dt*2.4);m.ik=[ik,T0,iz_];if(m.pl)m.by=null;ayusin(m,su,{hip:[m.x+C*sx+Q*sz,y0+su.ly-.006-o*(.030+.030*a)*dn,m.z-Q*sx+C*sz],ry:ry-ik,rx:m.rx,rz:iz_,f},dt)},
 /* what is drawn follows what was worked out: arms on a spring, sudden jumps of the body spread over a moment. ibalik_ gives the worked out pose back after the drawing */
 pino=(m,dt)=>{const e=m.e||(m.e=[]),w=m.tw||(m.tw=[0,0]),a=m.a,q=m.Q_||(m.Q_={s:Array.from({length:8},()=>[0,0]),b:[],v:[],o:Array(11).fill(0),t:-9,r:[]}),G_=q.r,nw=T0-q.t>.3||T0<q.t,tr=m.ky=='trabaho';for(let i=0;i<4;i++)G_[i]=a[i];G_[4]=e[0]||0;G_[5]=e[1]||0;G_[6]=w[0]||0;G_[7]=w[1]||0;const B=q.v,b=q.b;B[0]=m.x;B[1]=m.z;B[2]=m.y;B[3]=m.ry;B[4]=m.rx;B[5]=m.rz;B[6]=m.h[0];B[7]=m.h[1];B[8]=m.h[2]||0;B[9]=m.l[0];B[10]=m.l[1];q.t=T0;
  if(nw){for(let i=0;i<8;i++){q.s[i][0]=G_[i];q.s[i][1]=q.s[i][2]=0;q.s[i][3]=G_[i]}q.o.fill(0);for(let i=0;i<11;i++)b[i]=B[i];return}
  const ilapat=()=>{const o=q.o;for(let i=0;i<4;i++)a[i]=q.s[i][0];e[0]=q.s[4][0];e[1]=q.s[5][0];w[0]=q.s[6][0];w[1]=q.s[7][0];m.x+=o[0];m.z+=o[1];m.y+=o[2];m.ry+=o[3];m.rx+=o[4];m.rz+=o[5];m.h[0]+=o[6];m.h[1]+=o[7];m.h[2]=(m.h[2]||0)+o[8];m.l[0]+=o[9];m.l[1]+=o[10]};if(dt<=0){ilapat();return}
  const n=Math.max(1,Math.ceil(dt/.017)),h=dt/n;for(let i=0;i<8;i++){const s=q.s[i],g=i==0||i==2?s[0]+lihis(G_[i],s[0]):G_[i];if(tr){const o_=s[2]||0,g0=s[3]??G_[i],d=i==0||i==2?lihis(G_[i],g0):G_[i]-g0;s[3]=G_[i];s[2]=(Math.abs(d)>11*dt?o_-d+Math.sign(d)*11*dt:o_)*Math.exp(-dt*8);if(Math.abs(s[2])<1e-3)s[2]=0;const v=G_[i]+s[2];s[1]=clamp((i==0||i==2?lihis(v,s[0]):v-s[0])/dt,-12,12);s[0]=v;continue}s[2]=0;s[3]=G_[i];for(let j=0;j<n;j++){s[1]+=(620*(g-s[0])-45*s[1])*h;s[0]+=s[1]*h}}
  const D=(i,l)=>{const d=i==3||i==8?lihis(B[i],b[i]):B[i]-b[i];b[i]=B[i];return Math.abs(d)>l?d:0},o=q.o,dx=B[0]-b[0],dz=B[1]-b[1],L=hyp(dx,dz);b[0]=B[0];b[1]=B[1];if(L>5.2*dt+.01&&L<1.7){o[0]-=dx;o[1]-=dz}for(let i=2;i<11;i++){const l=i==2?2.2:i==3?6:i<6?2.4:i<9?8:12,d=D(i,l*dt+.004);if(d)o[i]-=d-Math.sign(d)*l*dt}
  const k=Math.exp(-dt*7);for(let i=0;i<11;i++)o[i]=Math.abs(o[i])<5e-4?0:o[i]*k;if(hyp(o[0],o[1])>2)o[0]=o[1]=0;ilapat()},
 ibalik_=m=>{const G_=m.Q_.r,B=m.Q_.v,a=m.a;for(let i=0;i<4;i++)a[i]=G_[i];m.e[0]=G_[4];m.e[1]=G_[5];m.tw[0]=G_[6];m.tw[1]=G_[7];m.x=B[0];m.z=B[1];m.y=B[2];m.ry=B[3];m.rx=B[4];m.rz=B[5];m.h[0]=B[6];m.h[1]=B[7];m.h[2]=B[8];m.l[0]=B[9];m.l[1]=B[10]},
 /* what the hands do by themselves. A hand that holds or points closes; one that touches something stays straight; a free one is never stiff: the fingers are a little curled, the wrist gives way to its own weight and comes after the arm, and a raised hand shows its palm. w: the wrist, t: how far the hand is turned, c: how closed, p: pointing, f: spread */
 kamayin=(m,su,dt)=>{const K=m.K_||(m.K_=[0,1].map(()=>({w:[0,0],t:[0,0],c:.3,p:0,f:.1}))),nw=!m.Kt||T0-m.Kt>.4||T0<m.Kt;m.Kt=T0;if(m.fr>7&&!nw)return;const p=m.p||0;
  for(let i=0;i<2;i++){const k=K[i],e=m.e&&m.e[i]||0,h=m.hk&&m.hk[i]||0,ct=m.hl&&T0-m.hl[i]<.04,wv=m.wv&&m.wv[i]>T0-.06,v=nw||dt<=0?0:clamp((e-(k.e??e))/dt,-9,9);k.e=e;k.v=nw?0:lerp(k.v||0,v,Math.min(1,dt*14));let w=0,t=0,c=.27+.07*Math.sin(T0*.8+p*7+i*2),q=0,f=.12,st=11;
   if(h==1)[c,f,st]=[1,0,18];else if(h==2)[c,q,f,st]=[1.35,1,0,18];
   else{const y=dulo(m,su,i,su.br[i].Z,1)[1];w=clamp(k.v*-.07,-.5,.5);
    if(wv){t=1.25;c=.05;f=.7;w=clamp(w,-.2,.2)}
    else if(ct){w*=.45;c=.17+.05*Math.sin(T0*2+p+i);if(m.tk){c=.2+.13*Math.sin(T0*3.1+p*3+i*2);f=.3}if(m.md=='gulat'){c=.04;f=.6}}
    else{const up=SM(.15,.85,y);w+=.34*(1-y*y)*(1-up)-.10*up;t=lerp(.30,1.15,up);if(m.ny=='sayaw'&&m.so>.3){const d=m.sk_;c=d==1||d==4?.95:d==2?.35:.12;f=d==0||d==3?.55:.1;if(hsh(p,41)<.3&&(d==0||d==3)){c=1.35;f=0}if(d==1||d==4)w*=.5}else if(m.lk)c=.5}
   }
   if(nw){k.w[0]=w;k.w[1]=0;k.t[0]=t;k.t[1]=0;k.c=c;k.p=q;k.f=f;continue}bigat(k,'w',w,st+3,dt);bigat(k,'t',t,st,dt);const r=1-Math.exp(-dt*st);k.c+=(c-k.c)*r;k.p+=(q-k.p)*r;k.f+=(f-k.f)*r}},
 /* a value that follows its goal like something with weight: it speeds up, slows down and settles */
 bigat=(o,k,to,w,dt)=>{let v=o[k];if(!v)return(o[k]=[to,0])[0];const n=Math.max(1,Math.ceil(dt/.017)),h=dt/n;for(let i=0;i<n;i++){v[1]+=(w*w*(to-v[0])-1.7*w*v[1])*h;v[0]+=v[1]*h}return v[0]},
 /* where the palm is now, in the world */
 PL=[0,0,0],palad=(m,su,i)=>{const q=su.br[i],e=m.e?m.e[i]||0:0,c=Math.cos(e),s=Math.sin(e);let x=q.E[0]+q.H[0],y=q.E[1]+c*q.H[1]-s*q.H[2],z=q.E[2]+s*q.H[1]+c*q.H[2];const A=m.a[i*2],B=m.a[i*2+1],cb=Math.cos(B),sb=Math.sin(B),ca=Math.cos(A),sa=Math.sin(A);[x,y]=[cb*x-sb*y,sb*x+cb*y];[y,z]=[ca*y-sa*z,sa*y+ca*z];x+=q.S[0];y+=q.S[1];z+=q.S[2];const cr=Math.cos(m.rz),sr=Math.sin(m.rz),cx=Math.cos(m.rx),sx=Math.sin(m.rx);[x,y]=[cr*x-sr*y,sr*x+cr*y];[y,z]=[cx*y-sx*z,sx*y+cx*z];const cy=Math.cos(m.ry),sy=Math.sin(m.ry);PL[0]=m.x+(m.ix||0)+cy*x+sy*z;PL[1]=m.y+y;PL[2]=m.z+(m.iz||0)-sy*x+cy*z;return PL},
 /* a cup, a fan and a stick of barbecue for whoever holds one. m.hw: 1 2 3, m.hi: which hand, m.it: how far it is tipped */
 dalaKit=g=>{const f=(L,n)=>{const b=batch();L(b);const m=b.mesh(litM).geometry,q=new T.InstancedMesh(m,litM,n);q.frustumCulled=false;q.count=0;q.instanceMatrix.setUsage(T.DynamicDrawUsage);q.dala=n;g.add(q);return q};return[f(b=>{b.cyl(0,.03,0,.04,.03,.12,'#e0344a',0,0,0,10);b.cyl(0,.072,0,.041,.041,.022,'#fff4e0',0,0,0,10);b.cyl(.012,.12,0,.005,.005,.09,'#ffd23f',.15,0,.2,5)},24),f(b=>{b.cyl(0,.17,0,.115,.115,.012,'#e6c890',PI/2,0,0,14);b.cyl(0,.17,0,.122,.122,.007,'#2f9c74',PI/2,0,0,14);b.cyl(0,.02,0,.011,.011,.14,'#8f6b3e',0,0,0,6)},24),f(b=>{b.cyl(0,.06,0,.006,.006,.26,'#e6c890',0,0,0,5);for(let i=0;i<3;i++)b.box(0,.09+i*.045,0,.05,.036,.036,i%2?'#a34a22':'#7e3216',0,i*.4)},24)]},
 hE=new T.Euler(0,0,0,'YXZ'),hQ=new T.Quaternion(),hV=new T.Vector3(),hS=new T.Vector3(1,1,1),
 hawakin=(D,m,su,M)=>{const d=D[m.hw-1];if(!d||d.count>=d.dala)return;const p=m.ip||dulo(m,su,m.hi??1,su.br[m.hi??1].G);M.compose(hV.set(p[0],p[1],p[2]),hQ.setFromEuler(hE.set((m.it||0)+m.rx,m.ry,0)),hS).toArray(d.instanceMatrix.array,d.count++*16)},
 /* no jumps: when somebody starts something else, the old pose melts into the new one */
 KP=17,kopya=(m,o)=>{const e=m.e||(m.e=[0,0,null,null]);for(let i=0;i<4;i++)o[i]=m.a[i];o[4]=m.l[0];o[5]=m.l[1];o[6]=e[0]||0;o[7]=e[1]||0;o[8]=e[2]!=null?e[2]:Math.max(0,-m.l[0])*1.25;o[9]=e[3]!=null?e[3]:Math.max(0,-m.l[1])*1.25;o[10]=m.h[0];o[11]=m.h[1];o[12]=m.y;o[13]=m.rz;o[14]=m.rx;return o},
 ibalik=(m,o)=>{const e=m.e;for(let i=0;i<4;i++)m.a[i]=o[i];m.l[0]=o[4];m.l[1]=o[5];for(let i=0;i<4;i++)e[i]=o[6+i];m.h[0]=o[10];m.h[1]=o[11];m.y=o[12];m.rz=o[13];m.rx=o[14]},
 K1=[],halo_=(a,b,k,o)=>{for(let i=0;i<15;i++)o[i]=a[i]+(b[i]-a[i])*k;return o},
 bago=(m,key)=>{if(m.ky===key)return;if(m.ky!==undefined&&m.pv){const o=m.s0||(m.s0=[]);for(let i=0;i<15;i++)o[i]=m.pv[i];m.bl=0;m.bd=0}m.ky=key},
 tuloy=(m,dt)=>{kopya(m,K1);if((m.bl??1)<1){if(!m.bd){let d=0;for(let i=0;i<8;i++)d=Math.max(d,Math.abs(K1[i]-m.s0[i]));m.bd=clamp(d*.24,.28,.7)}m.bl+=dt/m.bd;halo_(m.s0,K1,SM(0,1,m.bl),K1)}const v=m.pv;if(!v){m.pv=[...K1];return}if(dt>0){const c=dt*(m.ky=='lakad'?11:7.5);for(let i=0;i<8;i++)K1[i]=v[i]+clamp(K1[i]-v[i],-c,c)}for(let i=0;i<15;i++)v[i]=K1[i];ibalik(m,K1)},
 /* eyes and head towards a place. With nothing to look at they look around now and then */
 titig=(m,p,dt,o=1)=>{let a=0;if(p){a=lihis(Math.atan2(p[0]-m.x,p[1]-m.z),m.ry);if(Math.abs(a)>2.1)a=0}else{const w=T0/2.7+(m.p||0),n=Math.floor(w),r=hsh(n,m.p||0);a=r>.45?(hsh(n,(m.p||0)+3)-.5)*1.7:0}const h=clamp(a,-.8,.8)*o,n_=m.ln||(m.ln={});m.h[2]=bigat(n_,'yw',h,4.2+hsh(m.p||0,31)*1.6,dt);m.lx=clamp((a-m.h[2])*1.6,-1,1);m.ly=p&&p[2]?clamp(p[2],-1,1):0},
 /* what is going on around them. m.rk: how much they are startled by the chase (0 to 1); m.sn: 1 the chase, 2 she is close by, 3 you are close by, 0 nothing */
 pansin=(m,dt)=>{const pl=mode=='play'&&!G.intro,x=m.x+(m.dx||0),z=m.z+(m.dz||0),dA=hyp(A.x-x,A.z-z),dP=hyp(P.x-x,P.z-z),hot=pl&&A.st=='chase'&&!hidden&&A.stun<=0;let r=hot?1-SM(3.4,5.4,Math.min(dA,dP)):0;if(r>.05){m.rd=(m.rd??hsh(m.p||0)*.35)-dt;if(m.rd>0)r=0}else m.rd=undefined;m.rk=(m.rk||0)+(r-(m.rk||0))*(1-Math.exp(-dt*(r>(m.rk||0)?8:1.5)));if(m.rk<.01)m.rk=0;
  const nr=pl&&!hidden&&dP<2.7&&!hot;if(nr&&!m.nr&&T0>(m.nb||0)){m.kw=T0+1.9;m.nb=T0+14}m.nr=nr;return m.sn=m.rk>.2?1:pl&&dA<3.2&&A.stun<=0?2:nr?3:0},
 /* the shock when the chase goes by: they turn to it, point, hold their cheeks, cover their mouth or lean away. one: only this arm is free */
 gulatM=(m,su,k,dt,one)=>{const w=Math.floor(hsh(m.p||0,7)*4),i=one??(w==0?+(lihis(Math.atan2(A.x-m.x,A.z-m.z),m.ry)<0):1),H=su.hy,b=y=>(su.bu[Math.floor(y/.08)]||.2),j=Math.sin(T0*13+(m.p||0));m.md=w==3?'kaba':'gulat';m.tk=false;m.hw=0;
  if(w==0){const a=clamp(lihis(Math.atan2(A.x-m.x,A.z-m.z),m.ry),-1.1,1.1);lagay(m,i,abot(su,i,(i?1:-1)*su.sx+Math.sin(a)*.6,su.sy+.04+j*.012,Math.cos(a)*.6),k);if(k>.5&&m.hk)m.hk[i]=2}
  else if(w==1){for(const i of one!=null?[one]:[0,1])lagay(m,i,abot(su,i,(i?1:-1)*(su.w*.5+.045),H-su.h*.16,su.d*.62+.03),k)}
  else if(w==2)lagay(m,i,abot(su,i,(i?1:-1)*.02,H-su.h*.27,su.d+.085),k);
  else for(const i of one!=null?[one]:[0,1])lagay(m,i,abot(su,i,(i?1:-1)*(su.sx+.03),su.sy+.06+j*.015,b(su.sy)+.26),k);
  m.rx=lerp(m.rx,w==0?.05:-.07,k);m.h[0]=lerp(m.h[0],0,k)};

export {
  abot, bago, bigat, bitaw, court, dalaKit, dulo, gitna, gulatM, hawakin, hsh, humawak, ibalik_, ilayo, itala, kamayan,
  kamayin, kopya, kulay, L3_, labas, lagay, lakadT, lakadW, lakbayin, lihis, lingon, mukha, palad, pansin, pino,
  sayaw_, SM, tabi, tayo_, tindig, titig, tiyan_, tuhod, tuloy, tumayo,
};
