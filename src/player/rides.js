// The Ferris wheel, the parade, and hiding in the bed or the dancing crowd.
import {
  $, A, banner, BO, bunot, buzz, clamp, farP, G, hidden, hyp, inH, inp, leave, lerp, mode, N, nd, nena, now, npcs,
  open_, P, perya, PI, PY, riding, S, say, sees, setFace, stun, tone,
} from '../all.js';

// the Ferris wheel: one turn, out of her reach. If she saw you get on, she waits below; then the wheel needs a rest
const RIDE=12,REST=30;function board(){const w=PY;let k=0,m=9;for(let i=0;i<8;i++){const a=w.ang+i*PI/4,q=Math.atan2(Math.sin(a),Math.cos(a));if(Math.abs(q)<Math.abs(m)){m=q;k=i}}G.rt={t:0,i:k,a:w.ang,l:PI*2-m,n:9,x:P.x,z:P.z};G.bh=1;A.lg=G.dz=null;S.coin();buzz(40);banner(A.saw?'Nakita ka niyang sumakay!':'Sakay na!',1.6,A.saw?'#ff6b6b':'#ffd84d');say('','Hanapin mo siya mula sa taas!',2.6)}
function rideTick(dt){const w=PY,q=G.rt;G.rd=Math.max(0,(G.rd||0)-dt);if(!q||!riding()){G.rt=null;w.ang+=dt*.1;return}
  q.t+=dt;const k=Math.min(1,q.t/RIDE);w.ang=q.a+q.l*(k-Math.sin(k*PI*2)/(PI*2)*.7);const n=Math.ceil(RIDE-q.t);if(n<=6&&n>0&&n<q.n){q.n=n;say('',`Bababa ka na. ${n} segundo pa.`,1.3);if(n<4)tone(700,now(),.08,.12,'sine')}
  if(k<1)return;const e=w.outs.filter(o=>open_(o[0],o[1])).sort((a,b)=>Math.min(3,hyp(b[0]-A.x,b[1]-A.z))-Math.min(3,hyp(a[0]-A.x,a[1]-A.z)))[0],seen=A.saw||nd()<7&&sees(A.x,A.z,e[0],e[1]);w.ang%=PI*2;G.rt=null;G.rd=REST;leave(e[0],e[1]);P.yaw=PI;P.pitch=0;P.sta=1;P.wind=0;S.door();
  if(seen&&!G.full){A.st='chase';A.saw=false;A.see=0;A.lost=0;A.run=0;A.re=0;A.path=[];A.lx=P.x;A.lz=P.z;setFace('mad');stun('react',G.sagad?.8:1.5);banner('Inabangan ka niya! Takbo!',1.6,'#ff6b6b')}else{A.saw=false;say('','Nakababa ka na. Lumipat agad ng taguan!',2.4)}}
// the parade: walk in the middle of it and she looks right past you. Running gives you away
const parada=()=>{G.ps=0;G.pt=0;PY.para.visible=true;PY.rope.visible=false;say('','Pumasok ang mga maskot sa gate. Sumabay sa lakad nila!',3.6)};
function paraTick(dt,t){const w=PY,v=G.sagad?4.4:2.1;G.ps+=v*dt;if(w.rope.visible==(G.ps<14))w.rope.visible=G.ps>=14;const from=(x,z,r,m)=>{const e=hyp(m[0]-x,m[1]-z);if(e<r&&e>.01){m[0]=x+(m[0]-x)/e*r;m[1]=z+(m[1]-z)/e*r}};
  w.men.forEach((m,i)=>{const[x,z,a,b]=w.way(G.ps+2+m.v),p=[x-b*m.u,z+a*m.u],o=[...p];from(P.x,P.z,1.05,p);from(A.x,A.z,1.15,p);if(N.boy)from(BO.x,BO.z,.8,p);if(N.mar)from(npcs[4].x,npcs[4].z,.9,p);m.dx=lerp(m.dx,p[0]-o[0],Math.min(1,dt*7));m.dz=lerp(m.dz,p[1]-o[1],Math.min(1,dt*7));const h=t*(G.sagad?15:7.5)+i*1.9;m.m.position.set(o[0]+m.dx,Math.abs(Math.sin(h))*.07,o[1]+m.dz);m.m.rotation.set(0,Math.atan2(a,b),Math.sin(h)*.09)});
  let e=9;if(!hidden)for(let q=-2.2;q<2.3;q+=.2){const p=w.way(G.ps+2+q);e=Math.min(e,hyp(p[0]-P.x,p[1]-P.z))}const c=w.way(G.ps+2),d=hyp(c[0]-P.x,c[1]-P.z),in_=e<(G.pin?1.4:1.05);G.po=in_?0:(G.po||0)+dt;const on=(in_||G.pin&&G.po<.35)&&!P.run&&!G.sagad&&mode=='play';
  if(on!=!!G.pin&&!hidden){G.pin=on;$('hide').className=on?'para':'';$('hide').style.opacity=on?1:0;if(on&&!G.ph_){G.ph_=1;say('','Hindi ka niya mapapansin dito. Huwag tumakbo!',2.8)}else if(!on&&!G.sagad&&nd()<14)say('','Lumabas ka sa parada!',1.4)}if(hidden)G.pin=false;
  if(G.pin&&A.st!='chase'&&A.say<0&&nd()<6){A.say=9;nena(bunot(['Parang may kilala ako riyan, ah…','Ang cute ng mga maskot! Pero nasaan si Mars?','Anim lang ba talaga sila?']))}
  if((G.pt-=dt)<0){G.pt=G.sagad?.19:.3;const n=G.pn=(G.pn||0)+1,g=clamp(1-d/30,.06,1);S.para(n,g)}}
// inside the horror house it is dark: with your light off she has to come close to see you
const dark=()=>{const h=perya()&&inH();return!!h&&!!h.dark};
// in the dancing crowd she stops beside a dancer she is not sure about. Dance while she looks and she leaves; stand still and she grabs you
const CHK=3,abed=()=>!!hidden&&hidden.t=='sayaw';
function bedTick(dt){G.bd=Math.max(0,(G.bd||0)-dt);if(abed()&&inp.breath&&P.breath>0){if((G.zs=(G.zs||0)-dt)<0){G.zs=.94;S.palak()}}else G.zs=0;const q=G.bc;
  if(!abed()||A.st=='chase'||A.saw||G.sagad||G.full){G.bc=null;return}
  if(!q){if(G.bd>0||A.first||G.intro||A.stun>0||A.su||G.toot||nd()>4.2||!sees(A.x,A.z,hidden.ox,hidden.oz))return;const L=[[hidden.ox,hidden.oz]];G.bc={ph:0,t:5,L};A.st='look';A.list=L;A.sp=1;A.path=[];A.re=0;A.wait=0;return}
  if(q.L!==A.list||A.stun>0||(q.t-=dt)<0&&!q.ph){G.bc=null;G.bd=4;return}   // something else called her
  if(!q.ph){if(hyp(A.x-hidden.ox,A.z-hidden.oz)<.85){q.ph=1;q.t=CHK;A.say=6;nena(bunot(['Parang kilala ko ang sumasayaw na ito…','Sino\'ng nasa gitna?','Bakit hindi sumasayaw ang isang \'to…?']));S.heart(.7);buzz(30)}return}
  A.wait=.5;A.yaw+=(((Math.atan2(hidden.x-A.x,hidden.z-A.z)-A.yaw+PI*3)%(PI*2)+PI*2)%(PI*2)-PI)*Math.min(1,dt*7);
  if(q.t<0){G.bc=null;G.bd=14;A.list=[farP()];A.path=[];A.re=0;A.wait=0;A.say=5;nena(bunot(['Ay, hindi. Ang galing sumayaw!','Hindi si Mars ito. Sige, sayaw lang!','Parehong kaliwa ang paa ni Mars. Hindi siya \'to.']))}}

export {
  abed, bedTick, board, dark, parada, paraTick, RIDE, rideTick,
};
