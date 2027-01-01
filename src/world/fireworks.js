// Fireworks.
import {
  calm, cam, hemi, moon, N, PI, pick, R, S, sc, SKY, T,
} from '../all.js';

/* ---------- fireworks ---------- */
const FN=8,FP=70,fp=new Float32Array(FN*FP*3),fc=new Float32Array(FN*FP*3),fw=[];
const fg=new T.BufferGeometry();fg.setAttribute('position',new T.BufferAttribute(fp,3));fg.setAttribute('color',new T.BufferAttribute(fc,3));
const fpt=new T.Points(fg,new T.PointsMaterial({size:3.4,sizeAttenuation:false,vertexColors:true,transparent:true,blending:T.AdditiveBlending,depthWrite:false,fog:false}));fpt.frustumCulled=false;sc.add(fpt);
for(let i=0;i<FN;i++)fw.push({t:9});let fi=0,flash=0;const flashC=new T.Color(1,1,1),hemiC=new T.Color(0x8aa8e6);
function burst(near){const b=fw[fi=(fi+1)%FN];const a=near?cam.rotation.y+PI/2*3+(R()-.5)*1.5:R()*PI*2;b.t=0;const d=30+R()*18;b.x=cam.position.x+(near?-Math.sin(cam.rotation.y+(R()-.5)*1.1):Math.cos(a))*d;b.z=cam.position.z+(near?-Math.cos(cam.rotation.y+(R()-.5)*1.1):Math.sin(a))*d;b.y=17+R()*12;b.c=new T.Color(pick([0xff4d5a,0xffd84d,0x57e0b0,0x7fb0ff,0xff8fd0,0xfff0c9]));b.r=6+R()*4;
  b.v=[];for(let i=0;i<FP;i++){const u=R()*2-1,q=R()*PI*2,s=Math.sqrt(1-u*u),k=.8+R()*.2;b.v.push(s*Math.cos(q)*k,u*k,s*Math.sin(q)*k)}flash=calm?.35:1;flashC.copy(b.c).lerp(new T.Color(1,1,1),.35);
  const rx=Math.cos(cam.rotation.y),rz=-Math.sin(cam.rotation.y);S.boom(.5,((b.x-cam.position.x)*rx+(b.z-cam.position.z)*rz)/40)}
function fireTick(dt){flash=Math.max(0,flash-dt*1.5);fpt.visible=fw.some(b=>b.t<2.1);if(fpt.visible)fw.forEach((b,n)=>{b.t+=dt;const k=Math.max(0,1-b.t/1.9),e=b.r*(1-Math.exp(-b.t*3));for(let i=0;i<FP;i++){const o=(n*FP+i)*3;if(!b.v||k<=0){fc[o]=fc[o+1]=fc[o+2]=0;continue}fp[o]=b.x+b.v[i*3]*e;fp[o+1]=b.y+b.v[i*3+1]*e-b.t*b.t*1.3;fp[o+2]=b.z+b.v[i*3+2]*e;const w=k*(R()<.12?1.4:.95);fc[o]=b.c.r*w;fc[o+1]=b.c.g*w;fc[o+2]=b.c.b*w}});fg.attributes.position.needsUpdate=fg.attributes.color.needsUpdate=true;
  SKY.dome.material.color.setScalar(N.rain&&!calm?1+Math.min(1,flash)*2.2:1);hemi.intensity=N.hemi+flash*.75;hemi.color.copy(hemiC).lerp(flashC,flash*.7);moon.intensity=N.sun+flash*.4}

// other files change these with a function, because an import can only be read
function setFlash(v) { return flash = v }

export {
  burst, fireTick, flash, flashC, fw, hemiC, setFlash,
};
