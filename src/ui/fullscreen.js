// Full screen, and the start button.
import {
  $, AC, audio, back2, clip, desk, load, mode, now, openSet, pause, put, ready, setForce, size, store, story, tone,
  touch,
} from '../all.js';

/* every menu button answers with a small pop; the buttons of the game itself have their own sounds */
addEventListener('click',e=>{const q=e.target.closest&&e.target.closest('button');if(!q||q.disabled||!AC||mode=='play'&&!q.closest('#set,#scr,#ed')||!q.closest('#title,#set,#scr,#ed,#hint,#end,#story,#talk,#lakt,#gate'))return;clip('pindot',.55)||tone(520,now(),.06,.12,'sine',360)},true);
$('turned').onclick=()=>{setForce(true);size()};
$('start').onclick=()=>{audio();ready(story)};
/* ---------- full screen: hides the browser's bars and the taskbar. It is on unless you turn it off, and it comes back with every button that starts or continues a round ---------- */
const DE=document.documentElement,fsReq=DE.requestFullscreen||DE.webkitRequestFullscreen,fsCan=!!fsReq&&(document.fullscreenEnabled??document.webkitFullscreenEnabled)!==false,fsMq=matchMedia('(display-mode:fullscreen)'),
 iOS=/iP(hone|ad|od)/.test(navigator.userAgent)||navigator.platform=='MacIntel'&&navigator.maxTouchPoints>1,inApp=!!(window.Capacitor&&Capacitor.isNativePlatform&&Capacitor.isNativePlatform()),fsApp=()=>inApp||navigator.standalone===true||!fsCan&&matchMedia('(display-mode:standalone)').matches,   // inApp: the Android app, which is always full screen. fsApp: that, or opened from the icon on the phone's home screen
 fsEl=()=>document.fullscreenElement||document.webkitFullscreenElement,fsOn=()=>!!fsEl()||fsMq.matches||fsApp();
let fsWant=load('nena-fs',1)!=0,fsNo=false,fsWas=false;
function fsGo(land,ask){if(!fsWant)return;const side=()=>{if(land&&touch&&fsEl())try{const q=screen.orientation&&screen.orientation.lock&&screen.orientation.lock('landscape');q&&q.catch&&q.catch(()=>{})}catch(e){}};if(fsOn())return side();if(!fsCan)return;
  const no=()=>{if(ask){fsNo=true;fsShow()}};try{const q=fsReq.call(DE,{navigationUI:'hide'});q&&q.then?q.then(side,no):setTimeout(side,300)}catch(e){no()}}
function fsSet(v){fsWant=v;fsNo=false;store('nena-fs',v?1:0);if(v)fsGo(mode!='title',true);else if(fsEl())try{const q=(document.exitFullscreen||document.webkitExitFullscreen).call(document);q&&q.catch&&q.catch(()=>{})}catch(e){}fsShow()}
function fsShow(){const on=fsOn();[...$('fs').children].forEach((b,i)=>b.setAttribute('aria-pressed',on==!i));put($('fsb'),on?'small':'full');$('fsb').setAttribute('aria-pressed',on);$('fsb').hidden=$('fsw').hidden=fsApp();$('fs').hidden=!fsCan&&!on;
  $('fsn').textContent=on?!fsEl()?'Pindutin ang F11 para lumabas.':desk?'Pindutin ang Esc para lumabas.':'':!fsCan?iOS?'Sa iPhone: pindutin ang Share, tapos “Add to Home Screen”. Buksan ang laro mula sa icon para mawala ang mga bar.':'Hindi kaya ng browser na ito. Buksan ang laro sa Chrome.':fsNo?'Ayaw ng browser na ito. '+(desk?'Pindutin ang F11.':'Buksan ang laro sa Chrome.'):''}
function fsChange(){const on=fsOn(),was=fsWas;fsWas=on;if(on)fsNo=false;fsShow();if(was&&!on)pause()}   // Esc or a swipe took you out: the round waits for you
for(const v of['fullscreenchange','webkitfullscreenchange'])document.addEventListener(v,fsChange);if(fsMq.addEventListener)fsMq.addEventListener('change',fsChange);
[...$('fs').children].forEach((b,i)=>b.onclick=()=>fsSet(!i));$('fsb').onclick=()=>{audio();if(!fsCan&&!fsOn())return openSet(false);if(fsOn()&&!fsEl())return openSet(false);fsSet(!fsOn())};fsWas=fsOn();fsShow();
addEventListener('click',e=>{const q=e.target.closest&&e.target.closest('#start,#hx,#again,#next,#turned,#setx');if(q&&!q.disabled&&(q.id!='setx'||back2))fsGo(true)},true);

export {
  fsGo,
  inApp,
};
