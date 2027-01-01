// What Aling Maria calls out, and her spoken lines.
import {
  A, any, BO, clamp, clip, gBeat, hiss, hyp, inH, now, P, pk, R, tone, wob,
} from '../all.js';

const TAWAG=[['Tok! Tok! Tok!','knock'],['BEEP! BEEP!','busina'],['KLANG! KLANG!','bell'],['Tok! Tok! Tok!','knock'],['TONG! TONG! TONG!','kawa']];
const S={
  splash(v,p){if(clip(any('basa',2),v*2.6,p,wob()))return;const t=now();hiss(t,.16,v,900,.8,'bandpass',null,p);hiss(t+.05,.2,v*.6,2600,1.2,'bandpass',null,p)},
  palak(){const t=now();for(const o of[0,.012,.025])hiss(t+o,.09,.3,1500,.8)},
  para(n,g){const t=now(),k=n%8;if(k%2)hiss(t,.05,.1*g,5200,1,'highpass');else tone(k%4?150:92,t,.16,.34*g,'sine',50);const m=[523,0,659,523,784,0,659,587][k];if(m)tone(m,t,.2,.08*g,'square')},
  bell(v=.3,p){const t=now();for(const a of[0,.3,.6])for(const[f,k,l]of[[1046,1,1.1],[1568,.6,.8],[2794,.4,.45],[523,.35,1.3]])tone(f*(1+R()*.004),t+a,l,v*k,'sine',null,null,p)},
  rooster(p,v=.2){const t=now();for(const[a,b,o,d]of[[620,760,0,.11],[760,700,.15,.1],[900,1060,.29,.34],[1040,560,.63,.42]]){tone(a,t+o,d,v,'sawtooth',b,null,p);tone(a*2.01,t+o,d,v*.35,'triangle',b*2,null,p)}},
  harana(n){const t=now(),c=[[196,247,294,392],[165,208,247,330],[220,262,330,440],[147,185,220,294]][n%4],m=[[587,494,440],[494,415,494],[523,659,587],[554,440,587]][n%4];[0,1,2,3,2,1].forEach((k,i)=>tone(c[k],t+i*.4,.9,.15,'triangle'));m.forEach((f,i)=>{tone(f,t+i*.8,.85,.1,'triangle');tone(f*1.004,t+i*.8,.85,.05,'sine')})},
  step(v,p,slap){if(slap?clip(any('ma',4),v*1.15,p,wob()):inH()?clip(any('kw',3),v*3,p,wob()):clip(any('st',4),v*3.2,p,wob()))return;const t=now();if(slap){hiss(t,.05,v*.9,1500,1.2,'bandpass',null,p);hiss(t+.055,.03,v*.6,3200,1,'bandpass',null,p)}else hiss(t,.06,v,420,1,'lowpass')},
  coin(){if(clip('ayos',.7))return;const t=now();tone(880,t,.12,.16,'triangle');tone(1175,t+.08,.26,.16,'triangle')}/* a good trick: one small ding. Something finished: ta-da! */,ding(){if(clip('ding',.6))return;tone(880,now(),.3,.12,'sine')},tada(v=.8){if(clip('tada',v))return;const t=now();for(const[f,o,d]of[[523,0,.12],[659,0,.12],[523,.16,.5],[784,.16,.5]])tone(f,t+o,d,.1,'triangle')},/* ka-ching: only when it really is about money */cash(){if(clip('kwarta',.9))return;const t=now();[523,659,784,1047].forEach((f,i)=>tone(f,t+i*.07,.25,.16,'triangle'))},
  knock(v=.7,p){if(p==null?clip('katok',.95):clip('kalampag',Math.min(1,v*1.2),p))return;const t=now();for(let i=0;i<3;i++){tone(190,t+i*.2,.09,v,'sine',90,null,p);hiss(t+i*.2,.04,v*.5,700,1,'lowpass',null,p)}},
  /* what she calls you out with: the horn of the jeepney, the school bell, the big pot. Where there is a door she knocks */
  busina(v=.5,p){const t=now();for(const[o,d]of[[0,.2],[.3,.5]]){for(const[f,k]of[[392,1],[494,.8],[587,.45]]){tone(f,t+o,d,v*.3*k,'sawtooth',f*.985,null,p);tone(f*1.007,t+o,d,v*.16*k,'square',f*.99,null,p)}hiss(t+o,.04,v*.25,2400,1,'bandpass',null,p)}},
  kawa(v=.5,p){const t=now();for(const a of[0,.32,.64]){for(const[f,k,l]of[[311,1,.55],[473,.8,.42],[742,.55,.3],[1187,.4,.2],[1905,.22,.12]])tone(f*(1+R()*.006),t+a,l,v*.6*k,'sine',f*.992,null,p);hiss(t+a,.03,v*.9,2600,1.2,'bandpass',null,p);tone(120,t+a,.08,v*.8,'sine',70,null,p)}},
  tawag(v,p){const k=TAWAG[pk()][1];k=='knock'?S.knock(v,p):k=='bell'?S.bell(v*.45,p):S[k](v*.8,p)},
  crash(){const t=now();hiss(t,.4,.7,3400,.6);for(let i=0;i<9;i++)tone(1400+R()*2600,t+.03+i*.04,.16,.09,'triangle')},
  spot(){if(clip('hoy',.85))return;const t=now();for(const f of[311,440,622,880])tone(f,t,.7,.17,'sawtooth',f*1.06);tone(70,t,.7,.8,'sine',34)},scare(){if(clip('bum',1))return;const t=now();hiss(t,.7,.55,1800,.5);for(const f of[233,330,466,700])tone(f,t,.9,.17,'sawtooth',f*.7);tone(80,t,.9,.9,'sine',30)},
  boom(v,p){const t=now();tone(95,t,.5,v,'sine',32,null,p);hiss(t,.45,v*.5,900,.5,'lowpass',null,p);for(let i=0;i<5;i++)hiss(t+.25+R()*.5,.03,v*.25,5000,1,'highpass',null,p)},
  heart(v){const t=now();tone(62,t,.13,v,'sine',40,gBeat);tone(56,t+.17,.13,v*.8,'sine',38,gBeat)},door(p){hiss(now(),.16,.16,500,3,'bandpass',null,p)},whistle(){const t=now(),v=clamp(.3-hyp(BO.x-P.x,BO.z-P.z)/60,.08,.3);tone(1900,t,.16,v,'sine',2700);tone(2700,t+.2,.34,v,'sine',1800)},toot(v,p){const t=now();for(const[f,d]of[[349,0],[466,.02]]){tone(f,t+d,.2,v*.5,'sawtooth',f*1.02,null,p);tone(f*1.06,t+.24+d,.42,v*.55,'sawtooth',f*.985,null,p)}hiss(t,.05,v*.3,2600,1,'bandpass',null,p)},lay(k){return clip(k,.9,null,wob(.04))||this.slap()},pinto(p){return clip('pinto',.55,p,wob())||this.door(p)},slip(){if(A&&clip('bagsak',clamp(1.15-hyp(A.x-P.x,A.z-P.z)/22,.2,1),clamp(((A.x-P.x)*Math.cos(P.yaw)-(A.z-P.z)*Math.sin(P.yaw))/6,-.8,.8)))return;const t=now();tone(1500,t,.45,.25,'sine',260);tone(90,t+.42,.25,.8,'sine',38);hiss(t+.42,.15,.5,600,.8)},slap(){hiss(now(),.09,.6,1300,.8)}};

export {
  S, TAWAG,
};
