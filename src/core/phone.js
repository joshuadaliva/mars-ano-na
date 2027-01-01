// Inside the Android app: the phone's back button, and calls or other apps that need the sound.
import {
  $, AC, ed, edClose, hintBack, home, inApp, mode, pause, setMode, shutSet, tapos, updBack,
} from '../all.js';

// quiet: a call, an alarm or another app has the sound. frozen: a story, song or ending stands still until you tap or the sound is back
let quiet=false,frozen=false,askSound=null;

/* false: there is nothing left to close, so leave the app */
function goBack(){
  const open=id=>!$(id).hidden;
  if($('boot'))return false;
  {const u=updBack();if(u!=null)return u}
  if(open('scr')){$('scr').hidden=true;return true}
  if(ed){edClose();return true}
  if(open('hint')){$('hint').hidden=true;if(!hintBack)home();return true}
  if(open('set')){shutSet();return true}
  if(mode=='title')return false;
  if(open('talk')){const a=$('opts').children;if(a.length==1)a[0].click();else{$('talk').hidden=true;setMode('play')}return true}   // one answer: give it. More: walk away
  if(mode=='play')pause();
  else if(mode=='wakas')tapos();
  else if(['story','cut','end'].includes(mode))home();
  return true;   // while she catches you, or while you sing, it does nothing
}

function phoneSound(on){
  quiet=!on;
  if(on)frozen=false;else{pause();frozen=['story','cut','sing','caught','wakas'].includes(mode)}
  if(AC)on&&!document.hidden?AC.resume():AC.suspend();
}
// another app may keep the sound for good (music from the notification bar): a tap asks for it back
for(const e of['touchend','click'])addEventListener(e,()=>{frozen=false;if(quiet&&askSound)askSound()},true);

if(inApp)(async()=>{
  const[{App},{registerPlugin}]=await Promise.all([import('@capacitor/app'),import('@capacitor/core')]);
  await App.addListener('backButton',()=>{if(!goBack())App.minimizeApp()});
  const Sound=registerPlugin('PhoneSound');askSound=()=>Sound.ask();
  await Sound.addListener('sound',q=>phoneSound(q.on));
})().catch(e=>console.error(e));

export {
  goBack, frozen, phoneSound, quiet,
};
