// Singing your way out (Palusot), and the tune.
import {
  $, A, banner, BO, buzz, ev, face, face2, finish, G, hudAll, hyp, lab, ln, mode, N, nm, now, npcs, P, PI, pick, PY, R,
  roomAt, S, say, setFace, setLamp, setMode, stopInput, stun, tone, vo,
} from '../all.js';

let sg=null;
const EXC=['Bukas na, Mars, promise!','Hindi pa pumapasok ang sweldo, Mars!','Naipadala ko na, Mars! Hindi mo ba natanggap?','Mars, naiwan ko ang wallet ko sa bahay!','May sakit ang aso ko, Mars!'];
function palusot(){setMode('sing');{const big=nm.scale.x/1.08-1;face2(1.38*(1+big*.75));P.pitch=big*.52}sg={ex:pick([...EXC,...ln().ex,...ln().ex]),p:0,d:1,v:1.25+(G.t/180)*.5,w:.22,c:.3+R()*.4,cool:0,ok:false};$('sing').hidden=false;$('hud').className='cine';$('sn').textContent='Magpalusot! Itigil ang bola sa puti.';lab('sg').textContent='Palusot!';stopInput();zone()}
const zone=()=>{$('sz').style.left=(sg.c-sg.w/2)*100+'%';$('sz').style.width=sg.w*100+'%'};
function note(){if(mode!='sing'||sg.cool>0)return;sg.ok=Math.abs(sg.p-sg.c)<sg.w/2+.015;sg.cool=1.5;$('sn').textContent=(sg.ok?'“'+sg.ex+'”':'“Ah… eh… ano kasi…”');if(sg.ok){ev('pal');S.tada(.4);vo('Ikaw',sg.ex)}else{tone(180,now(),.5,.3,'sawtooth',90);buzz(120)}}
function singTick(dt){if(sg.cool>0){sg.cool-=dt;if(sg.cool<=0){$('sing').hidden=true;if(!sg.ok)return finish('huli');P.x=G.px??P.x;P.z=G.pz??P.z;P.pitch=0;if(N.boy)BO.g.visible=true;if(N.mar)npcs[4].g.visible=true;if(PY)for(const m of PY.men)m.m.visible=true;G.pal--;G.done=false;setMode('play');$('hud').className='';face.intensity=0;setLamp(true);P.sta=1;P.wind=0;P.danger=0;A.x=G.ax??A.x;A.z=G.az??A.z;{const y=hyp(P.x-A.x,P.z-A.z)>.05?Math.atan2(-(P.x-A.x),-(P.z-A.z)):P.yaw+PI;P.yaw=y;for(let i=0;i<14;i++){const a=y+(i+1>>1)*(i%2?1:-1)*PI/12;if(roomAt(a)>=2.2){P.yaw=a;break}}}P.boost=Math.max(P.boost,2);A.path=[];A.re=0;A.saw=false;A.st='chase';A.dg=0;A.lost=0;A.lx=P.x;A.lz=P.z;setFace('mad');stun('tired',G.sagad?2.5:4);banner('Naniwala siya! Takbo!',1.8,'#ffd84d');say('Aling Maria','Hay naku… limang segundo!',2.6);hudAll()}return}
  sg.p+=sg.d*sg.v*dt;if(sg.p>1){sg.p=1;sg.d=-1}if(sg.p<0){sg.p=0;sg.d=1}$('sb').style.left=sg.p*100+'%'}
function tune(){const t=now();[392,440,392,330,392,440,392,330,587,587,494,523,523,392].forEach((f,i)=>tone(f,t+i*.16,.17,.22,'square'))}

export {
  note, palusot, singTick, tune,
};
