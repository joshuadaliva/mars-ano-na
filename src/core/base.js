// Small helpers every file uses, and the size of the map.

window.gameArrived=true;   // from here on a failure is about the phone, not the internet (see main.js)
const lab=i=>{const b=document.getElementById(i);return b.querySelector('span')||b},$=i=>document.getElementById(i),T=window.THREE;
const R=Math.random,PI=Math.PI,clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),lerp=(a,b,t)=>a+(b-a)*t,hyp=Math.hypot,pick=a=>a[R()*a.length|0];
const BX=19,BZ=21;
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;

export {
  $, BX, BZ, calm, clamp, hyp, lab, lerp, PI, pick, R, T,
};
