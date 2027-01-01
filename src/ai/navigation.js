// Finding a way around walls, fitting into space, and who can see whom.
import {
  A, BX, BZ, clamp, hidden, hyp, lerp, nm, P, PI, solids,
} from '../all.js';

/* ---------- navigation ---------- */
const GS=.5,GX=BX*2/GS,GZ=BZ*2/GS,blocked=new Uint8Array(GX*GZ),ci=x=>clamp(((x+BX)/GS)|0,0,GX-1),cj=z=>clamp(((z+BZ)/GS)|0,0,GZ-1),px=i=>-BX+(i+.5)*GS,pz=j=>-BZ+(j+.5)*GS;
const nav=()=>{blocked.fill(0);for(let j=0;j<GZ;j++)for(let i=0;i<GX;i++){const x=px(i),z=pz(j);for(const s of solids)if((!s.door||s.cw&&!s.open)&&x>s.x0-.31&&x<s.x1+.31&&z>s.z0-.31&&z<s.z1+.31){blocked[j*GX+i]=1;break}}};nav();
const freeCell=(x,z)=>{const a=ci(x),b=cj(z);for(let r=0;r<9;r++){let best=-1,bd=99;for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++){const p=a+i,q=b+j;if(p<0||q<0||p>=GX||q>=GZ||blocked[q*GX+p])continue;const d=hyp(px(p)-x,pz(q)-z);if(d<bd){bd=d;best=q*GX+p}}if(best>=0)return best}return b*GX+a};
const from=new Int32Array(GX*GZ),que=new Int32Array(GX*GZ),N8=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]];
function path(ax,az,bx,bz){const s=freeCell(ax,az),t=freeCell(bx,bz);from.fill(-1);let h=0,n=0;que[n++]=t;from[t]=t;
  while(h<n&&from[s]<0){const c=que[h++],i=c%GX,j=(c/GX)|0;for(const[a,b]of N8){const p=i+a,q=j+b;if(p<0||q<0||p>=GX||q>=GZ)continue;const k=q*GX+p;if(blocked[k]||from[k]>=0||(a&&b&&(blocked[j*GX+p]||blocked[q*GX+i])))continue;from[k]=c;que[n++]=k}}
  const r=[];if(from[s]<0)return r;let c=s;while(c!=t&&r.length<400){c=from[c];r.push([px(c%GX),pz((c/GX)|0)])}return r}
/* Bodies are wider than the paths they follow, so everyone is drawn at the nearest spot where the whole body fits. Only the picture moves: paths, sight and catching still use x and z. */
const firm=s=>!s.open&&(!s.door||s.cw);
function fit(x,z,r0){for(let r=r0;r>.2;r*=.88){let a=x,b=z,ok=false;for(let n=0;n<12&&!ok;n++){ok=true;for(const s of solids){if(!firm(s)||a<s.x0-r||a>s.x1+r||b<s.z0-r||b>s.z1+r)continue;const qx=clamp(a,s.x0,s.x1),qz=clamp(b,s.z0,s.z1),dx=a-qx,dz=b-qz,e=hyp(dx,dz);if(e>=r-.002)continue;ok=false;
    if(e>1e-4){a=qx+dx/e*r;b=qz+dz/e*r}else{const g=[a-s.x0,s.x1-a,b-s.z0,s.z1-b],i=g.indexOf(Math.min(...g));if(i==0)a=s.x0-r;if(i==1)a=s.x1+r;if(i==2)b=s.z0-r;if(i==3)b=s.z1+r}}}
  if(ok&&sees(x,z,a,b))return[a,b]}return[x,z]}   // a gap too tight for the body: squeeze a little and try again
function body(o,r,dt){const[a,b]=fit(o.x,o.z,r),k=o.bx==null||dt>.11||hyp(o.x-o.lx_,o.z-o.lz_)>1?1:1-Math.exp(-dt*22);{const u=(a-o.x-(o.bx||0))*k,w=(b-o.z-(o.bz||0))*k,m=k<1?Math.min(1,7*dt/(hyp(u,w)||1)):1;o.bx=(o.bx||0)+u*m;o.bz=(o.bz||0)+w*m}o.lx_=o.x;o.lz_=o.z;const x=o.x+o.bx,z=o.z+o.bz,[u,w]=hyp(a-o.x,b-o.z)<1e-3&&hyp(o.bx,o.bz)<1e-3?[x,z]:fit(x,z,r-.004);const e=hyp(u-x,w-z);if(e>1e-4&&e<.35){const q=Math.min(1,.1/e);o.bx+=(u-x)*q;o.bz+=(w-z)*q}return[o.x+o.bx,o.z+o.bz]}
const marsR=()=>Math.min(.44*nm.scale.x,.66);   // the widest that still fits a 1.4 m door
/* Standing still she leans, bends or lies down, and reaches past her own feet: find the nearest spot, or the smallest turn, where all of her fits. */
const REACH={react:[.47,.4,.64],tired:[.4,.34,.74],pick:[.4,.34,1.04],hit:[.51,.38,.79],slip:[.52,2.12,.5]},SPOTS=[];   // half width, behind, in front (at size 1)
for(let t=0;t<13;t++)for(let d=0;d<11;d++)for(let i=0;i<(d?16:1);i++){const y=(t+1>>1)*(t%2?1:-1)*PI/12;SPOTS.push([Math.sin(i*PI/8)*d*.1,Math.cos(i*PI/8)*d*.1,y,d*.1+Math.abs(y)*.45])}SPOTS.sort((a,b)=>a[3]-b[3]);
const shut=s=>firm(s)||s.door&&!s.open&&!s.sc;
function clearBox(x,z,y,[w,bk,fr],k,L){const fx=Math.sin(y),fz=Math.cos(y),hl=(bk+fr)/2*k,hw=w*k,m=(fr-bk)/2*k,cx=x+fx*m,cz=z+fz*m,ex=Math.abs(fx)*hl+Math.abs(fz)*hw,ez=Math.abs(fz)*hl+Math.abs(fx)*hw;
  for(const s of L){const sx=(s.x1-s.x0)/2,sz=(s.z1-s.z0)/2,dx=(s.x0+s.x1)/2-cx,dz=(s.z0+s.z1)/2-cz;if(Math.abs(dx)>=sx+ex||Math.abs(dz)>=sz+ez)continue;if(Math.abs(dx*fx+dz*fz)<hl+Math.abs(fx)*sx+Math.abs(fz)*sz&&Math.abs(dx*fz-dz*fx)<hw+Math.abs(fz)*sx+Math.abs(fx)*sz)return false}return true}
/* you, as something she must not lean into when she stops: about an arm's length around your eyes */
const youBox=()=>hidden?null:{x0:P.x-ARM,x1:P.x+ARM,z0:P.z-ARM,z1:P.z+ARM},ARM=.46;
function poseSpot(q,turns=[0]){const[x,z]=fit(A.x,A.z,marsR()),k=nm.scale.x,far=(q[0]+Math.max(q[1],q[2]))*k+1.1,L=solids.filter(s=>shut(s)&&hyp(x-clamp(x,s.x0,s.x1),z-clamp(z,s.z0,s.z1))<far),me=youBox(),near=me?Math.min(1.1,hyp(P.x-x,P.z-z)):0,ok=(a,b)=>{if(hyp(P.x-a,P.z-b)<near-.01)return false;for(let i=1;i<=5;i++){const u=lerp(x,a,i/5),v=lerp(z,b,i/5);if(L.some(s=>u>s.x0-.15&&u<s.x1+.15&&v>s.z0-.15&&v<s.z1+.15))return false}return true};
  for(const S of me&&near<1.1||me&&hyp(P.x-x,P.z-z)<far+1.2?[[me,...L],L]:[L])for(const g of[1,.9])for(const t of turns)for(const[a,b,y]of SPOTS)if(clearBox(x+a,z+b,A.yaw+t+y,[q[0]*g,q[1]*g,q[2]*g],k,S)&&(!a&&!b||ok(x+a,z+b))){A.fo=[a,b];return A.yaw+t+y}return null}
// lying down she is two meters long: fall where there is floor for it
function fallYaw(){const y0=poseSpot(REACH.slip,[0,PI]);if(y0!=null)return y0;const[x,z]=fit(A.x,A.z,marsR()),k=nm.scale.x,len=2.2*k;let best=A.yaw,bl=-1;A.fo=null;const nearS=solids.filter(s=>hyp(x-clamp(x,s.x0,s.x1),z-clamp(z,s.z0,s.z1))<len+1),me=youBox(),d0=hyp(P.x-x,P.z-z);for(const S of me&&d0<len+1?[[me,...nearS],nearS]:[nearS])for(const w of[.47,.36,.26])for(const o of[0,.12,-.12,.24,-.24])for(let i=0;i<48;i++){const y=A.yaw+(i+1>>1)*(i%2?1:-1)*PI/24,sx=-Math.sin(y),sz=-Math.cos(y);if(o&&me&&hyp(P.x-x-sz*o,P.z-z+sx*o)<Math.min(1.1,d0)-.01)continue;let l=0;for(let d=o?0:.2;d<=len;d+=.1){const a=x+sx*d+sz*o,b=z+sz*d-sx*o;if(S.some(s=>(s==me||firm(s)||s.door&&!s.open&&!s.cw&&!s.sc)&&hyp(a-clamp(a,s.x0,s.x1),b-clamp(b,s.z0,s.z1))<Math.min(w,.3+d)*k))break;l=d}if(l>=len-.11){A.fo=[sz*o,-sx*o];return y}if(!o&&l>bl+.01){bl=l;best=y}}return best}   // full room first, then a tighter squeeze
const clearLine=(ax,az,bx,bz)=>{const d=hyp(bx-ax,bz-az),n=Math.ceil(d/.18);for(let i=1;i<=n;i++){const t=i/n;if(blocked[cj(lerp(az,bz,t))*GX+ci(lerp(ax,bx,t))])return false}return true};
function sees(ax,az,bx,bz){const dx=bx-ax,dz=bz-az;for(const s of solids){if(!s.see||s.open)continue;let a=0,b=1;const f=(o,d,l,h)=>{if(Math.abs(d)<1e-6)return o>l&&o<h;let p=(l-o)/d,q=(h-o)/d;if(p>q)[p,q]=[q,p];a=Math.max(a,p);b=Math.min(b,q);return a<=b};if(f(ax,dx,s.x0,s.x1)&&f(az,dz,s.z0,s.z1))return false}return true}

export {
  blocked, body, ci, cj, clearLine, fallYaw, freeCell, GX, GZ, marsR, nav, path, poseSpot, px, pz, REACH, sees,
};
