// The home screen: your name and the rounds.
import {
  $, cr, lab, mmss, MS, newMs, owe, peso, reset, RK, RS, setBeat, setCr, setMode, store, SV, world,
} from '../all.js';

const lockI='<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="4" aria-hidden="true"><rect x="9" y="21" width="30" height="22" rx="4"/><path d="M15 21v-6a9 9 0 0 1 18 0v6"/></svg>',sunI='<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" aria-hidden="true"><circle cx="24" cy="24" r="9"/><path d="M24 3v5M24 40v5M3 24h5M40 24h5M9 9l4 4M35 35l4 4M39 9l-4 4M13 35l-4 4"/></svg>';
$('nm').value=(()=>{try{return localStorage.getItem('nena-name')||''}catch(e){return''}})();$('nm').oninput=()=>store('nena-name',$('nm').value);
/* while the keyboard is out, the phone keeps its own bar out too. So let go of the name when you press Enter, when Settings closes, and when the keyboard is put away */
{const n=$('nm');let h=innerHeight;n.addEventListener('keydown',e=>{if(e.key=='Enter')n.blur()});new MutationObserver(()=>{if($('set').hidden)n.blur()}).observe($('set'),{attributes:true,attributeFilter:['hidden']});
addEventListener('resize',()=>{if(innerHeight>h+80&&document.activeElement==n)n.blur();h=innerHeight})}
const PLN=['Barangay','Palengke','Eskwelahan','Perya','Sayawan'];
function drawNg(){
  $('rds').innerHTML=RS.map((q,i)=>`<button aria-label="Round ${i+1}: ${PLN[i]}, ${i==4&&SV.tb<5?'???':q.nm}${i>SV.tb?', naka-lock':''}" style="--a:${['#2b4a8f','#c25a2e','#71819b','#a83474','#6a3fb0'][i]}" aria-pressed="${i==cr}" ${i>SV.tb?'disabled':''}><span class="rt"><b>${i+1}</b>${i>SV.tb?lockI:`<i>${'★'.repeat(SV.st[i]||0)+'☆'.repeat(3-(SV.st[i]||0))}</i>`}</span><span class="rp">${PLN[i]}</span><span class="rn">${i>SV.tb?'Naka-lock':i==4&&SV.tb<5?'???':q.nm}</span></button>`).join('');
  [...$('rds').children].forEach((b,i)=>b.onclick=()=>{if(i==cr)return $('start').click();setCr(i);world();reset();$('hud').hidden=true;setMode('title');setBeat(0);drawNg()});
  if(!SV.ms||SV.ms.some(m=>!MS[m.k]))newMs();{const b=SV.best[cr],e=$('nd');e.textContent=`${peso(owe())} ang utang mo. Magtago ng 3 minuto! `;const q=document.createElement('span');q.id='best';q.textContent=RK[SV.rk]+(b&&b<180?' · Record '+mmss(b):'');e.append(q)}lab('start').textContent='Simulan'}

export {
  drawNg, PLN,
};
