// Joystick, touch, mouse and keyboard.
import {
  $, AC, act, buzz, clamp, ctV, ed, edClose, findTarget, G, hidden, hyp, inp, iwas, lampKey, mode, note, P, pause,
  pickItem, quiet, rot, sens, setTarget, shutSet, SW, swapItem, tapos, ui, useItem,
} from '../all.js';

/* ---------- input ---------- */
let joy=null,look=null;const held=new Map();const st=$('stick'),kn=st.firstElementChild;
const stick=(x,y)=>{kn.style.transform=`translate(${x*36}px,${y*36}px)`};
const cv=$('c'),desk=matchMedia('(hover:hover) and (pointer:fine)').matches;if(desk)document.body.classList.add('desk');
const pt=e=>rot?{x:e.clientY,y:innerWidth-e.clientX}:{x:e.clientX,y:e.clientY};
cv.addEventListener('pointerdown',e=>{if((mode=='cut'||mode=='story')&&G.ct>.35)return $('story').onclick();if(mode!='play')return;const p0=pt(e);if(e.pointerType=='mouse'){if(e.button)return;if(document.pointerLockElement!=cv){look={id:e.pointerId,x:p0.x,y:p0.y};try{const p=cv.requestPointerLock();p&&p.catch&&p.catch(()=>{lockNo=true})}catch(_){lockNo=true}}return}
  try{cv.setPointerCapture(e.pointerId)}catch(_){}
  if((82+ctV('stick')[0]<SW/ui/2?p0.x<SW*.45:p0.x>SW*.55)&&!joy){joy={id:e.pointerId,x:p0.x,y:p0.y};st.style.cssText=`left:${p0.x/ui}px;top:${p0.y/ui}px;bottom:auto;transform:none;translate:none`}else if(!look)look={id:e.pointerId,x:p0.x,y:p0.y}});
addEventListener('pointermove',e=>{if(mode!='play')return;if(document.pointerLockElement==cv){turn(e.movementX*.0023,e.movementY*.0023);return}
  const q=pt(e);if(joy&&e.pointerId==joy.id){let x=(q.x-joy.x)/50,y=(q.y-joy.y)/50;const l=hyp(x,y);if(!joy.run&&l>1.75&&y<-.9&&P.wind<=0){joy.run=true;inp.run=true;$('run').classList.add('on');buzz(18)}else if(joy.run&&l<1.25){joy.run=false;inp.run=false;$('run').classList.remove('on')}st.classList.toggle('far',!!joy.run);if(l>1){x/=l;y/=l}{const g=l<.12?0:(l<.55?.46:Math.min(1,.46+(l-.55)*2.7))/Math.min(1,l);inp.mx=x*g;inp.mz=y*g}stick(x,y)}
  else if(look&&e.pointerId==look.id)swipe(look,q,e.timeStamp)});
let lockNo=false,dn=null;document.addEventListener('pointerlockerror',()=>lockNo=true);
// Android turns a resting thumb into a right click that never ends: ignore every mouse event that came from a finger
let lastP='touch';for(const v of['pointerdown','pointermove'])addEventListener(v,e=>{lastP=e.pointerType},true);
for(const q of[cv,$('pad'),$('lamp'),$('iw')])q.addEventListener('touchstart',e=>{if(e.cancelable)e.preventDefault()},{passive:false});
addEventListener('mousedown',e=>{if(lastP!='mouse'||mode!='play'||(e.target!=cv&&document.pointerLockElement!=cv))return;if(e.button==2){e.preventDefault();inp.back=true}else if(e.button==0){if(document.pointerLockElement==cv)useItem();else dn=[e.clientX,e.clientY]}});
addEventListener('mouseup',e=>{if(lastP!='mouse')return;if(e.button==2)inp.back=false;else if(e.button==0&&dn){const m=hyp(e.clientX-dn[0],e.clientY-dn[1]);dn=null;if(lockNo&&m<6)useItem()}}); // where the mouse can't be captured, drag looks and a plain click uses the item
addEventListener('wheel',e=>{if(mode=='play'&&Math.abs(e.deltaY)>4&&performance.now()-(G.wh||0)>160){G.wh=performance.now();swapItem(e.deltaY>0?1:-1)}},{passive:true});
// a slow drag aims finely, a quick flick turns you around; the last bit is eased so it never jumps
const lk={x:0,y:0},swipe=(o,q,ts)=>{const dx=q.x-o.x,dy=q.y-o.y,ms=clamp(ts-(o.t||ts-16),4,60),v=hyp(dx,dy)/ms,g=clamp(.7+v*.55,.7,1.75)*clamp(780/SW,.8,1.2);lk.x+=dx*.0088*g;lk.y+=dy*.0062*g;o.x=q.x;o.y=q.y;o.t=ts},
 ease=dt=>{if(!lk.x&&!lk.y)return;const k=Math.abs(lk.x)+Math.abs(lk.y)<.0004?1:1-Math.exp(-dt*42),x=lk.x*k,y=lk.y*k;lk.x-=x;lk.y-=y;turn(x,y)};
const turn=(x,y)=>{P.yaw-=x*sens;P.pitch=clamp(P.pitch-y*sens,-1.1,1.1)};
for(const v of['touchmove','gesturestart'])document.addEventListener(v,e=>{if(mode=='play'&&e.cancelable)e.preventDefault()},{passive:false});
const up=e=>{if(joy&&e.pointerId==joy.id){if(joy.run){inp.run=false;$('run').classList.remove('on')}st.classList.remove('far');joy=null;inp.mx=inp.mz=0;stick(0,0);st.style.cssText=''}if(look&&e.pointerId==look.id)look=null};addEventListener('pointerup',up);addEventListener('pointercancel',up);
const tap=(id,f)=>{const b=$(id);b.addEventListener('pointerdown',e=>{e.preventDefault();if(e.pointerType!='mouse'&&mode=='play'){const p=pt(e);held.set(e.pointerId,{x:p.x,y:p.y,x0:p.x,y0:p.y,b});try{b.setPointerCapture(e.pointerId)}catch(_){}b.classList.add('dn')}f(e)});
  b.addEventListener('pointermove',e=>{const o=held.get(e.pointerId);if(!o||mode!='play'||o.b.id=='back')return;const q=pt(e);if(!o.go){if(hyp(q.x-o.x0,q.y-o.y0)<9)return;o.go=1;o.x=q.x;o.y=q.y;o.t=e.timeStamp;return}swipe(o,q,e.timeStamp)});
  for(const v of['pointerup','pointercancel','lostpointercapture'])b.addEventListener(v,e=>{held.delete(e.pointerId);b.classList.remove('dn')})};
tap('act',act);tap('iw',iwas);$('sg').addEventListener('pointerdown',e=>{e.preventDefault();note()});tap('use',useItem);tap('swap',()=>swapItem());tap('lamp',lampKey);tap('run',()=>{inp.run=!inp.run;P.idle=0;$('run').classList.toggle('on',inp.run)});
tap('breath',e=>{inp.breath=true;$('breath').classList.add('on');try{$('breath').setPointerCapture(e.pointerId)}catch(_){}});tap('back',e=>{if(inp.peek>0){inp.peek=0;inp.back=false;inp.bk=null;return}inp.back=true;inp.peek=0;inp.b0=performance.now();inp.bk=e.pointerId});// the release is caught anywhere on the screen, so the view can never stay stuck behind you
for(const v of['pointerup','pointercancel'])addEventListener(v,e=>{held.delete(e.pointerId);if(inp.bk!==e.pointerId)return;inp.bk=null;if(performance.now()-inp.b0<300)inp.peek=1.1;else inp.back=false});for(const v of['pointerup','pointercancel'])$('breath').addEventListener(v,()=>{inp.breath=false;$('breath').classList.remove('on')});
addEventListener('keydown',e=>{const k=e.key.toLowerCase();if(k=='escape'&&!e.repeat){if(!$('scr').hidden){$('scr').hidden=true;return}if(ed){edClose();return}if(!$('set').hidden){shutSet();return}}if(mode=='sing'){if(k==' '||k=='e'){e.preventDefault();if(!e.repeat)note()}return}if(mode=='wakas'&&!e.repeat&&k=='escape')return tapos();if((mode=='story'||mode=='cut')&&!e.repeat&&[' ','enter','e','escape'].includes(k)&&document.activeElement!=$('skip')){e.preventDefault();return k=='escape'?$('skip').click():$('story').click()}if(mode!='play')return;if([' ','arrowup','arrowdown','arrowleft','arrowright'].includes(k))e.preventDefault();inp.k[k]=true;if(e.repeat)return;if(k=='escape')return pause();if(k=='e'){setTarget(findTarget());act()}if(k=='f')lampKey();if(k=='q')swapItem();if(k=='x')useItem();if('1234'.includes(k)&&k)pickItem(k-1);if(k=='c')inp.back=true;if(k==' ')hidden?inp.breath=true:iwas()});
addEventListener('keyup',e=>{const k=e.key.toLowerCase();inp.k[k]=false;if(k==' ')inp.breath=false;if(k=='c')inp.back=false});addEventListener('blur',()=>{inp.k={}});addEventListener('contextmenu',e=>e.preventDefault());
/* a phone may put the sound to sleep: any tap wakes it */
for(const e of['touchend','click','keydown'])addEventListener(e,()=>{if(AC&&!quiet&&AC.state!='running'&&!document.hidden&&AC.resume)AC.resume()},true);
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause();if(!AC)return;document.hidden||quiet?AC.suspend():AC.resume()});

// other files change these with a function, because an import can only be read
function setJoy(v) { return joy = v }
function setLook(v) { return look = v }

export {
  desk, ease, held, joy, lk, pt, setJoy, setLook, st, stick,
};
