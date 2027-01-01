// The pause menu.
import {
  $, bi, go, home, lab, openScore, setMode, showHint, stopInput,
} from '../all.js';

let back2=false;
function openSet(p){back2=!!p;if(p){setMode('talk');stopInput();if(document.exitPointerLock&&document.pointerLockElement)document.exitPointerLock()}$('lvw').hidden=!!p;$('menu').hidden=!p;{$('setx').innerHTML=bi(p?'play':'ok')+'<span></span>';lab('setx').textContent=p?'Tuloy ang laro':'Tapos na'}$('set').scrollTop=0;$('set').hidden=false}
function shutSet(){$('set').hidden=true;if(back2){back2=false;setMode('play')}}
$('menu').onclick=e=>{const q=e.target.closest('[data-m]'),m=q&&q.dataset.m;if(!m)return;if(m=='score')return openScore();if(m=='hint')return showHint(true);$('set').hidden=true;back2=false;m=='home'?home():go()};

export {
  back2, openSet, shutSet,
};
