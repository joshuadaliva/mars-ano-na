// Dodging at the last moment.
import {
  $, A, anger, banner, bunot, buzz, calm, clamp, clearLine, clip, ctV, G, hidden, hiss, hyp, inp, lv, mode, nd, nena,
  now, P, push3, S, solids, stuckIn, stun, SW, ui,
} from '../all.js';

/* ---------- Iwas!: one last-second sidestep per chase ---------- */
// how far you could step that way before something solid
function room(l){for(let d=.15;d<=1.85;d+=.15){const x=P.x+l[0]*d,z=P.z+l[1]*d;for(const b of solids)if(!b.open&&hyp(x-clamp(x,b.x0,b.x1),z-clamp(z,b.z0,b.z1))<.3)return d-.15}return 1.8}
function sides(){const d=nd()||1,u=[(P.x-A.x)/d,(P.z-A.z)/d];return{u,s:[1,-1].map(k=>{const l=[u[1]*k,-u[0]*k];return{l,r:room(l)}})}}
const IWT=()=>[.8,.7,.6,.5][G.al]*[1.2,1,.9][lv];
function iwas(){const z=G.dz;if(mode!='play'||!z||hidden)return false;const{u,s:[a,b]}=sides(),k=inp.k,mx=inp.mx+(k.d||k.arrowright?1:0)-(k.a||k.arrowleft?1:0),mz=inp.mz+(k.s||k.arrowdown?1:0)-(k.w||k.arrowup?1:0),s=Math.sin(P.yaw),c=Math.cos(P.yaw),w=(mx*c+mz*s)*a.l[0]+(-mx*s+mz*c)*a.l[1];
  let q=Math.abs(w)>.25?w>0?a:b:a.r>=b.r?a:b;if(q.r<.9)q=q==a?b:a;G.dz=null;G.iw++;P.ds={t:.27,x:q.l[0],z:q.l[1]};A.lg={t:.3,x:u[0],z:u[1]};if(!calm)P.roll-=Math.sign(q.l[0]*c-q.l[1]*s)*.16;clip('iwas',.95)||hiss(now(),.25,.4,1400,.6);buzz(35);banner('IWAS!',1.1,'#ffd84d');iwUI();return true}
function dash(dt){const q=P.ds;if(!q)return;const e=Math.min(dt,q.t);q.t-=dt;for(let i=0;i<4;i++){const ox=P.x,oz=P.z;P.x+=q.x*6.4*e/4;P.z+=q.z*6.4*e/4;push3();if(stuckIn(ox,oz)){P.x=ox;P.z=oz}}if(q.t<=0)P.ds=null}
// she grabs, misses and falls on her back
function lunge(dt){const q=A.lg,x=A.x+q.x*9*dt,z=A.z+q.z*9*dt;q.t-=dt;if(clearLine(A.x,A.z,x,z)){A.x=x;A.z=z}A.yaw=Math.atan2(q.x,q.z);A.v=6;if(q.t<=0){A.lg=null;stun('slip',G.sagad?1.3:2.2);S.slip();buzz(60);nena(bunot(['AY! Nasaan na?!','Ang dulas mo, Mars!','ARAAAY!']),2.2);A.say=3;anger(8)}}
// time slows while the ring closes; the ring itself runs on real time
function slow(dt){if(mode!='play')return dt;const z=G.dz;if(z){if(hidden||A.stun>0||A.st!='chase')G.dz=null;else if(nd()>2.6){G.dz=null;A.dg=0}else if((z.t-=dt)<=0)G.dz=null;else return dt*.3}return A.lg?dt*.55:dt}
function iwUI(){const z=mode=='play'&&G.dz,b=$('iw');if(b.hidden==!!z){b.hidden=!z;b.classList.toggle('l',82+ctV('stick')[0]>=SW/ui/2);$('hud').classList.toggle('dz',!!z)}if(z)b.style.setProperty('--r',(1+.6*z.t/z.w).toFixed(3))}

export {
  dash, iwas, IWT, iwUI, lunge, sides, slow,
};
