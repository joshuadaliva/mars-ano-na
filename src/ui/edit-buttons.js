// Move and resize the buttons.
import {
  $, desk, hyp, IC, pt, rot, SH, st, store, SW, ui, uiHide,
} from '../all.js';

/* ---------- controls editor: drag to move, sliders for size and clearness ---------- */
const CT={stick:['#stick','Joystick'],run:['#pad #run','Takbo'],use:['#pad #use','Item'],swap:['#pad #swap','Palit item'],back:['#pad #back','Lingon'],act:['#pad:not(.hid) #act','Magtago'],lamp:['#lamp','Ilaw, plastic o pamaypay'],act2:['#pad.hid #act','Lumabas'],breath:['#pad #breath','Pigil-hininga']},TAB=[['stick','run','use','swap','back','act','lamp'],['stick','act2','breath']];
let ctl={o:100,k:{}},ed=null;try{const q=JSON.parse(localStorage.getItem('nena-ctl')||'null');if(q&&q.k)ctl=q}catch(e){}
const ctCss=document.createElement('style');document.head.prepend(ctCss);
const ctEl=k=>$(k=='act2'?'act':k),ctV=k=>ctl.k[k]||[0,0,1];
function ctApply(){ctCss.textContent=desk?'':Object.keys(ctl.k).filter(k=>CT[k]).map(k=>{const[x,y,z]=ctV(k).map(v=>+v||0);return`${CT[k][0]}{translate:${x}px ${y}px;scale:${z||1}}`}).join('')+`#pad button:not(:disabled),#lamp,#stick{opacity:${ctl.o/100}}`}
// rectangle in stage pixels, also when the page itself is turned
const box=e=>{const b=e.getBoundingClientRect();return rot?{l:b.top,r:b.bottom,t:innerWidth-b.right,b:innerWidth-b.left}:{l:b.left,r:b.right,t:b.top,b:b.bottom}};
function ctFit(k){for(let i=0;i<2;i++){const b=box(ctEl(k)),v=ctV(k).slice(),dx=b.l<2?2-b.l:b.r>SW-2?SW-2-b.r:0,dy=b.t<2?2-b.t:b.b>SH-2?SH-2-b.b:0;if(!dx&&!dy)return;v[0]+=dx/ui;v[1]+=dy/ui;ctl.k[k]=v;ctApply()}}
function edShow(){const t=TAB[ed.tab],H=$('hud');$('pad').className=ed.tab?'hid':'';for(const k of['run','use','swap','back','lamp'])$(k).hidden=!!ed.tab;$('breath').hidden=!ed.tab;const a=$('act');a.disabled=false;a.innerHTML=IC[ed.tab?'out':'cab']+'<span></span>';a.lastChild.textContent=ed.tab?'Lumabas':'Magtago';a.dataset.k='';
  H.querySelectorAll('.ex').forEach(e=>e.classList.remove('ex','sel','hit'));const B=t.map(k=>[k,ctEl(k),box(ctEl(k))]);for(const[k,e,b]of B){e.classList.add('ex');if(k==ed.k)e.classList.add('sel');if(B.some(([j,,c])=>j!=k&&b.l<c.r-2&&c.l<b.r-2&&b.t<c.b-2&&c.t<b.b-2))e.classList.add('hit')}
  const hit=H.querySelector('.hit');$('edn').textContent=ed.k?CT[ed.k][1]+(hit?': may nagkakapatong':''):hit?'May nagkakapatong (pula)':'I-drag ang button para ilipat';$('eds').disabled=!ed.k;$('eds').value=ed.k?ctV(ed.k)[2]*100:100;$('edo').value=ctl.o;[...$('edt').children].forEach((b,i)=>b.setAttribute('aria-pressed',i==ed.tab))}
function edOpen(){ed={tab:0,k:null,hud:$('hud').hidden,title:$('title').hidden};$('set').hidden=true;$('title').hidden=true;$('hud').hidden=false;$('hud').classList.add('edit');$('hide').style.opacity=0;$('ed').hidden=false;st.style.cssText='';ctApply();TAB.flat();edShow()}
function edClose(){store('nena-ctl',JSON.stringify(ctl));$('ed').hidden=true;$('hud').classList.remove('edit');$('hud').querySelectorAll('.ex').forEach(e=>e.classList.remove('ex','sel','hit'));$('hud').hidden=ed.hud;$('title').hidden=ed.title;ed=null;uiHide();$('act').disabled=true;$('act').innerHTML='';$('act').dataset.k='';$('set').hidden=false}
$('edb').onclick=edOpen;$('edx').onclick=edClose;$('edr').onclick=()=>{ctl={o:100,k:{}};ed.k=null;ctApply();edShow()};[...$('edt').children].forEach((b,i)=>b.onclick=()=>{ed.tab=i;ed.k=null;edShow()});
$('eds').oninput=()=>{if(!ed.k)return;const v=ctV(ed.k).slice();v[2]=$('eds').value/100;ctl.k[ed.k]=v;ctApply();ctFit(ed.k);edShow()};$('edo').oninput=()=>{ctl.o=+$('edo').value;ctApply()};
{const E=$('ed');E.addEventListener('pointerdown',e=>{if(e.target!=E||ed.id!=null)return;e.preventDefault();const p=pt(e);let k=null,d=1e9;for(const q of TAB[ed.tab]){const b=box(ctEl(q)),m=8;if(p.x>b.l-m&&p.x<b.r+m&&p.y>b.t-m&&p.y<b.b+m){const h=hyp((b.l+b.r)/2-p.x,(b.t+b.b)/2-p.y);if(h<d){d=h;k=q}}}ed.k=k;if(k){ed.id=e.pointerId;ed.p=p;ed.v=ctV(k).slice();try{E.setPointerCapture(e.pointerId)}catch(_){}}edShow()});
 E.addEventListener('pointermove',e=>{if(!ed||e.pointerId!==ed.id)return;const p=pt(e);ctl.k[ed.k]=[Math.round(ed.v[0]+(p.x-ed.p.x)/ui),Math.round(ed.v[1]+(p.y-ed.p.y)/ui),ed.v[2]];ctApply();ctFit(ed.k);edShow()});
 for(const v of['pointerup','pointercancel'])E.addEventListener(v,e=>{if(ed&&e.pointerId===ed.id)ed.id=null})}
ctApply();

export {
  ctFit, ctl, ctV, ed, edClose, TAB,
};
