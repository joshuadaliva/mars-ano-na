// Volume, music, look speed, and the buttons of the menus.
import {
  $, AC, audio, cr, drawNg, lab, marks, mast, mode, mus, music, openSet, play, ready, reset, S, sens, setBeat,
  setChaseMix, setCr, setMode, setMus, setSens, setVol, shareText, shutSet, size, store, story, vOff, vol, world,
} from '../all.js';

$('gear').onclick=()=>{audio();openSet(false)};$('setx').onclick=shutSet;
for(const[id,key,get,f]of[['vol','nena-vol',()=>vol,v=>{setVol(v);if(AC)mast.gain.setTargetAtTime(.8*vol,AC.currentTime,.03)}],['mus','nena-mus',()=>mus,v=>setMus(v)],['sen','nena-sen',()=>sens,v=>setSens(v)]]){const e=$(id),o=$(id+'o'),show=()=>o.textContent=id=='sen'?(e.value/100).toFixed(1)+'×':e.value+'%';e.value=Math.round(get()*100);show();e.oninput=()=>{f(e.value/100);store(key,e.value);show()};if(id=='vol')e.onchange=()=>{audio();S.coin()}}
function home(){vOff();try{speechSynthesis.cancel()}catch(e){}reset();setChaseMix(0);marks.forEach(m=>m.visible=false);$('dir').style.opacity=0;$('hud').hidden=true;$('title').hidden=false;drawNg();setMode('title');setBeat(0);size()}
const pause=()=>{if(mode!='play')return;setChaseMix(0);music();openSet(true)};
$('again').onclick=play;$('next').onclick=()=>{audio();ready(()=>{setCr(Math.min(4,cr+1));world();story()})};$('home').onclick=pause;$('tohome').onclick=home;
$('copy').onclick=async()=>{try{await navigator.clipboard.writeText(shareText);lab('copy').textContent='Nakopya!'}catch(e){$('ep').textContent=shareText;lab('copy').textContent='Kopyahin ang text sa itaas'}};

export {
  home, pause,
};
