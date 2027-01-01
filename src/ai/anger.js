// How angry she is.
import {
  $, banner, buzz, clamp, cr, G, lerp, lv, nm, now, tone,
} from '../all.js';

/* ---------- how angry she is: every escape, trick and noise adds up; candy calms her ---------- */
const AN=['Kalmado','Naiinis','Galit na','Sukdulan'],ANT=[0,25,55,85],AS=[1,1.03,1.06,1.1],AH=[1,1.1,1.2,1.3];
function anger(v){if(G.intro||G.full||G.done)return;G.ang=clamp(G.ang+(v>0&&v<100?v*[.75,1,1.2][lv]*(cr?1:.8):v),0,100);let l=0;while(l<3&&G.ang>=ANT[l+1])l++;if(l<G.al&&G.ang>ANT[G.al]-6)l=G.al;
  if(l>G.al&&!G.sagad){G.alb=l;tone(150+l*30,now(),.5,.3,'sawtooth',90+l*30);buzz(40);const e=$('ang');e.classList.remove('up');void e.offsetWidth;e.classList.add('up')}G.al=l}
function angerTick(dt){anger(dt*.1);G.an-=dt;if(G.alb&&G.ban<=0){banner(['','NAIINIS NA SI ALING MARIA!','GALIT NA GALIT NA SIYA!','SUKDULAN NA ANG GALIT NIYA!'][G.alb],1.5,'#ff8468');G.alb=0}
  if(!G.sagad){const k=[1.08,1.1,1.14,1.22][G.al],c=nm.scale.x;if(Math.abs(c-k)>.001)nm.scale.setScalar(lerp(c,k,Math.min(1,dt*3)))}}
function angerUI(){const e=$('ang');e.dataset.l=G.al;$('angt').textContent=AN[G.al];e.querySelectorAll('u').forEach((u,i)=>{const a=ANT[i],b=ANT[i+1]||100;u.style.width=clamp((G.ang-a)/(b-a),0,1)*100+'%'})}

export {
  AH, anger, angerTick, angerUI, AS,
};
