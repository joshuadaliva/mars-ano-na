// The story shown before each round.
import {
  $, A, AC, animNena, audio, batch, BO, calm, cam, candle, clamp, CO_, cr, fovB, fsGo, G, go, guhit, hand, hangTick,
  inPic, kapit, kaway, kilos, lerp, litP, mode, N, nm, pahinga, PLN, ready, reset, S, sc, setFace, setInPic, setLamp,
  setMode, SH, size, SW, T, tapos, torch, vLen, vm, VN, vo, VP, vUna,
} from '../all.js';

/* ---------- story: two short shots, then the one where she looks for you. Tap for the next one, Laktawan goes straight to the game ---------- */
// c: camera from and look-at, m: how far the camera moves, a: where she stands and what she looks at, w: where she walks to, own: your right hand is in the picture
const SHOT=[
 [{c:[-2.3,1.5,-8.6,-.5,1.45,-14],m:[.5,0,-.5],a:[-.2,-12.6,0]},{c:[.7,1.6,-10.5,-.15,1.4,-12.6],m:[-.15,0,-.25],a:[-.2,-12.6,.25]}],
 [{c:[0,1.6,11,0,1.35,2],m:[0,0,-1.6],own:1},{c:[0,1.6,9.4,0,1.35,6.9],m:[0,0,0],a:[.1,7,0],own:1,f:'mad'}],
 [{c:[0,1.6,13,0,1.5,3],m:[0,0,-1.4],own:1},{c:[0,1.6,11.6,0,1.35,9],m:[0,0,0],a:[.1,9,0],own:1,f:'mad'}],
 [{c:[0,1.6,14,0,2,0],m:[0,0,-1.6],own:1},{c:[0,1.6,12.4,0,1.35,9.8],m:[0,0,0],a:[.1,9.8,0],own:1,f:'mad'}],
 [{c:[0,1.6,14,0,1.6,0],m:[0,0,-1.6],own:1},{c:[0,1.6,12.4,0,1.35,9.8],m:[0,0,0],a:[.1,9.8,0],own:1,f:'mad'}]];
// who and what is in the story picture: her bag of vegetables, your child and Buboy, your date
const PROP=[],kasama=()=>{if(PROP[cr]!==undefined)return PROP[cr];const g=new T.Group(),pr=(id,x,z,ry)=>{const m=kapit[id]();m.position.set(x,0,z);m.rotation.y=ry;g.add(m);return m},b=batch();let n=0;
  if(cr==1){for(let i=0;i<5;i++)b.ball((i%2-.5)*.13+.5,.62+i*.045,7.16+(i%3-1)*.06,.12,['#4f9d50','#ffd84d','#ff8a3d','#4f9d50','#e0344a'][i],8);b.box(.5,.98,7.16,.025,.3,.1,'#ffffff');n=1}
  if(cr==2)pr('anak',-.47,9.35,.25);if(cr==3)pr('date',-1.15,10.7,.75);
  if(n)g.add(b.mesh(litP));sc.add(g);return PROP[cr]=cr>0&&cr<4?g:null},showProps=i=>{if(inPic)inPic.visible=false;setInPic(null);BO.g.visible=false;if(i<0)return;const g=kasama();if(g){g.visible=cr!=1||i==1;setInPic(g)}if(cr==2){BO.g.visible=i==1;BO.g.position.set(1,0,9.25);BO.g.rotation.y=-.1}};
const readT=s=>Math.max(2.9,1.1+s.length*.052),
 shotText=i=>{const[w,s]=N.story[i];$('sw').textContent=w||(i?'':PLN[cr]);$('sw').hidden=!$('sw').textContent;$('sy').textContent=s;$('sw').style.color=CO_[w]||'';vo(w,s,1.2);G.cl=Math.max(readT(s),vLen(w,s)+.4);G.wt=0;const n=N.story[i+1];if(n)vUna(n[0],n[1])},
 story=()=>{reset();$('title').hidden=$('hud').hidden=true;setMode('story');G.si=-1;G.vw=5;size();nextShot()},
 nextShot=()=>{$('sv').hidden=true;G.ct=0;const q=SHOT[cr][++G.si];$('story').hidden=false;shotText(G.si);setLamp(!!(q&&q.own));vm.visible=!!(q&&q.own);hand.visible=guhit.m.visible=false;nm.visible=!q||!!q.a;showProps(q?G.si:-1);if(!q){setFace('calm');setMode('cut');return}setFace(q.f||'calm');if(q.own&&q.a)S.spot()};
/* the picture and its voice start together: it waits for a late voice, at most five seconds in one story */
const vHuli=()=>VP||!!VN&&!!AC&&AC.state!='running';
const buhayPic=(dt,t)=>{const c=[cam.position.x,cam.position.y,cam.position.z];if(inPic)inPic.traverse(g=>{if(!g.B||!g.o)return;if(!g.o.hR)kaway(g,dt);kapit.buhay(g,t,dt,{at:c,mood:'saya'})});if(BO.g.visible){const g=BO.g;pahinga(g,'ra',dt);pahinga(g,'la',dt);kilos(g,dt,0,{la:false,ra:false});kapit.buhay(g,t,dt,{at:c,mood:'saya'})}};
function storyTick(dt,t){buhayPic(dt,t);if(G.vw>0&&vHuli()){G.vw-=dt;G.wt+=dt;$('sv').hidden=G.wt<.6||G.vw<=0;dt=0}else if(!$('sv').hidden)$('sv').hidden=true;
 const q=SHOT[cr][G.si],k=clamp(G.ct/G.cl,0,1),c=q.c,m=calm?[0,0,0]:q.m,wk=!calm&&q.own&&!q.a?1:0,b=wk?Math.sin(G.ct*7)*.018:0;G.ct+=dt;cam.fov=fovB;cam.updateProjectionMatrix();cam.position.set(c[0]+m[0]*k,c[1]+m[1]*k+b,c[2]+m[2]*k);cam.lookAt(c[3],c[4]+b*.5,c[5]);
  if(q.a){A.x=q.a[0];A.z=q.a[1];A.yaw=q.a[2];A.wait=0;animNena(t,0);candle.position.set(lerp(q.a[0],c[0],.55)+.5,1.9,lerp(q.a[1],c[2],.55));candle.intensity=1}
  if(q.own){torch.visible=true;vm.position.set(SW>SH?.225:.15,(vm.hang?-.05:-.1)+Math.sin(G.ct*(wk?7:1.7))*(wk?.008:.003),-.4);vm.rotation.set(.07,.25,-.04);hangTick(dt,wk?Math.sin(G.ct*3.5)*.16:0)}
  if(G.ct>G.cl)nextShot()}
$('story').onclick=()=>{if(G.ct+(G.wt||0)>.35)mode=='story'?nextShot():mode=='cut'&&go()};$('skip').onclick=e=>{e.stopPropagation();if(mode=='story'||mode=='cut')go()};$('lakt').onclick=()=>tapos();
const play=()=>{audio();ready(go)};
window.gameSound=()=>{audio();fsGo()};

export {
  play, story, storyTick,
};
