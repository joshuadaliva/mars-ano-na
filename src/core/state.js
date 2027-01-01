// The state of the running round (G, P, A), difficulty and her hearing.
import {
  bulbs, lamps,
} from '../all.js';

/* ---------- game state ---------- */
let G,P,A,hidden=null;
const LVS=[{s:.87,v:.78,n:180,c:1,pal:2},{s:1,v:1,n:180,c:2,pal:1},{s:1.1,v:1.18,n:180,c:3,pal:0}];let lv=1,LV=LVS[1];try{lv=+(localStorage.getItem('nena-lv')??1)}catch(e){}
const setLv=i=>{lv=LVS[i]?i:1;LV=LVS[lv];document.querySelectorAll('#lv button').forEach((b,k)=>b.setAttribute('aria-pressed',k==lv));try{localStorage.setItem('nena-lv',lv)}catch(e){}};setLv(lv);document.querySelectorAll('#lv button').forEach((b,k)=>b.onclick=()=>setLv(k));
// how far she hears: w = walking, r = running, in meters; tiptoeing is always silent
const HRS=[{w:0,r:8,s:1},{w:4.5,r:13,s:1},{w:8,r:19,s:1.25}];let HR=HRS[1];const setHr=i=>{i=HRS[i]?i:1;HR=HRS[i];document.querySelectorAll('#hr button').forEach((b,k)=>b.setAttribute('aria-pressed',k==i));try{localStorage.setItem('nena-hr',i)}catch(e){}};{let i=1;try{i=+(localStorage.getItem('nena-hr')??1)}catch(e){}setHr(i)}document.querySelectorAll('#hr button').forEach((b,k)=>b.onclick=()=>setHr(k));
const power=v=>{bulbs.visible=v;lamps.forEach(l=>l.visible=v)},buzz=v=>{try{navigator.vibrate&&navigator.vibrate(v)}catch(e){}};

// other files change these with a function, because an import can only be read
function setG(v) { return G = v }
function setP(v) { return P = v }
function setA(v) { return A = v }
function setHidden(v) { return hidden = v }

export {
  A, buzz, G, hidden, HR, lv, LV, P, power, setA, setG, setHidden, setP,
};
