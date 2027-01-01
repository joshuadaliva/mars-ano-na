// When she catches you.
import {
  $, A, at_, banner, blocked, BO, buzz, cam, canvasTex, CC, cr, DK, face, FULL, G, guhit, GX, GZ, hand, held, hidden,
  hyp, inp, lk, mode, MULTO, nm, now, npcs, owe, P, perya, peso, PI, px, PY, pz, S, sc, setChaseMix, setFace,
  setHidden, setJoy, setLamp, setLook, setMode, solids, st, stick, STR, T, tone, uiHide, vm, vo,
} from '../all.js';

/* ---------- endings ---------- */
const mmss=t=>`${t/60|0}:${String(t%60|0).padStart(2,'0')}`;let shareText='';
function stopInput(){inp.mx=inp.mz=0;inp.run=false;$('run').classList.remove('on');st.classList.remove('far');st.style.cssText='';inp.k={};inp.breath=inp.back=false;setJoy(setLook(null));lk.x=lk.y=inp.peek=0;held.clear();stick(0,0)}
function face2(d){const a=P.yaw;A.x=P.x-Math.sin(a)*d;A.z=P.z-Math.cos(a)*d;A.yaw=a}
// she needs an open spot in front of you: turn you to the nearest clear direction, or when you are cornered move the scene to the nearest open spot (a palusot puts you back)
const LINES_=[[-13.6,-5.9,6.4,6.8],[6.4,13.1,-6.7,-6.3]],MULTO_=MULTO.map(([x,z])=>[x-.4,x+.4,z-.4,z+.4]);   // clotheslines, and the ghosts hanging in the horror booth
function roomAt(yaw){const fx=-Math.sin(yaw),fz=-Math.cos(yaw),rx=Math.cos(yaw),rz=-Math.sin(yaw);for(let d=.25;d<=2.9;d+=.13)for(let w=-.95;w<=.86;w+=.15){const x=P.x+fx*d+rx*w,z=P.z+fz*d+rz*w,mid=Math.abs(w)<.5&&d>.5;for(const q of solids)if((q.see||q.door||mid)&&!(q.sc&&q.open)&&!q.off&&x>q.x0-.04&&x<q.x1+.04&&z>q.z0-.04&&z<q.z1+.04)return d;const L=at_==STR?LINES_:perya()?MULTO_:null;if(L)for(const q of L)if(x>q[0]&&x<q[1]&&z>q[2]&&z<q[3])return d}return 3}
// as a giant her head is as high as the roofs of the stalls: is there one between you and her face?
const bubong=(()=>{const rc=new T.Raycaster(),o=new T.Vector3(),v=new T.Vector3();return yaw=>{if(!G.sagad||!CC)return false;const fx=-Math.sin(yaw),fz=-Math.cos(yaw),ms=[];DK[cr].traverseVisible(m=>{if(m.isMesh&&!m.isInstancedMesh&&!m.material.transparent)ms.push(m)});o.set(P.x,1.62,P.z);
  return[[0,2.35],[0,2.65],[-.38,2.65],[.38,2.65],[0,3]].some(q=>{v.set(P.x+fx*1.2-fz*q[0],q[1],P.z+fz*1.2+fx*q[0]).sub(o);rc.far=v.length()+.05;rc.set(o,v.normalize());return rc.intersectObjects(ms,false).length>0})}})();
function clearing(){const x0=P.x,z0=P.z,L=[];for(let i=0;i<GX*GZ;i++)if(!blocked[i]){const x=px(i%GX),z=pz(i/GX|0);L.push([hyp(x-x0,z-z0),x,z])}L.sort((a,b)=>a[0]-b[0]);
  for(const q of L){P.x=q[1];P.z=q[2];for(let k=0;k<12;k++){const a=P.yaw+(k+1>>1)*(k%2?1:-1)*PI/6;if(roomAt(a)>=2.6&&!bubong(a))return[a,2.9]}}P.x=x0;P.z=z0;return[P.yaw,1.75]}
// people who stand between you and her step out of the picture
const inWay=(x,z)=>{const a=P.yaw,dx=x-P.x,dz=z-P.z,f=-dx*Math.sin(a)-dz*Math.cos(a);return f>-.8&&f<3.3&&Math.abs(dx*Math.cos(a)-dz*Math.sin(a))<1.15},cut_=()=>mode=='caught'||mode=='sing';
function makeRoom(){G.px=P.x;G.pz=P.z;const min=G.sagad?2.35:1.75;let best=null;   /* the giant of the last minute needs you to step back */
  for(let i=0;i<32;i++){const a=(i+1>>1)*(i%2?1:-1)*PI/16,l=roomAt(P.yaw+a);if(l>=min&&(!best||l>=2.6&&best[1]<2.6)&&!bubong(P.yaw+a)){best=[P.yaw+a,l];if(l>=2.6||Math.abs(a)>1.6&&best)break}}if(!best)best=clearing();P.yaw=best[0];G.c0=Math.min(2.5,best[1]-.4);for(const o of[BO.g,...npcs.map(n=>n.g),...perya()?PY.men.map(m=>m.m):[]])if(hyp(o.position.x-P.x,o.position.z-P.z)<3.4)o.visible=false}
function caught(){setMode('caught');if(G.pin)uiHide();G.ax=A.x;G.az=A.z;G.done=true;stopInput();if(hidden){P.x=hidden.ox;P.z=hidden.oz;setHidden(null);uiHide()}G.ct=0;G.sl_=0;makeRoom();setFace('mad');$('hud').className='cine';S.scare();buzz([200,60,300]);vm.visible=hand.visible=guhit.m.visible=false;vo('Aling Maria','Huli… ka!',.8);tone(74,now(),1.7,.5,'sawtooth',38);tone(77,now(),1.7,.4,'sawtooth',41);banner('HULI KA!',2.9,'#fff3d6');$('banner').style.top=cam.aspect>1.15?'84%':'6%';$('sub').textContent='';nm.note(FULL(),peso(owe()));P.pitch=.0;setLamp(false);face.intensity=0;setChaseMix(0);A.wait=0;P.back=0;inp.back=false}
const CWARM=new T.Color(0xff9d45);
const bab=new T.Sprite(new T.SpriteMaterial({map:canvasTex(190,230,c=>{c.fillStyle='#07090c';c.translate(30,30);c.beginPath();c.arc(65,44,29,0,7);c.arc(65,8,15,0,7);c.fill();c.beginPath();c.moveTo(46,72);c.lineTo(84,72);c.quadraticCurveTo(108,80,108,126);c.lineTo(122,200);c.lineTo(8,200);c.lineTo(22,126);c.quadraticCurveTo(22,80,46,72);c.fill();c.beginPath();c.moveTo(112,96);c.arc(112,96,44,-2.5,-.6);c.fill()}),color:0x05070a,transparent:true,fog:false}));bab.scale.set(2.1,2.5,1);bab.position.set(1.2,1.25,18.6);bab.visible=false;sc.add(bab);
const blk=v=>$('blk').style.opacity=v;

// other files change these with a function, because an import can only be read
function setShareText(v) { return shareText = v }

export {
  bab, blk, caught, cut_, CWARM, face2, inWay, mmss, roomAt, setShareText, shareText, stopInput,
};
