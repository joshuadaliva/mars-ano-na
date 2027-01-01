// The score screen.
import {
  $, cnt, G, lvM, mmss, mode, msText, peso, PT, RK, score, SV,
} from '../all.js';

const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e},num=v=>v.toLocaleString('en-US');
function openScore(){const live=mode!='title'&&G&&(G.t>0||G.fs),end=mode=='end',now_=$('now'),bd=end?G.bd:PT.map(q=>[q[1],cnt(q[0]),cnt(q[0])*q[2]]).filter(q=>q[1]);now_.innerHTML='';
  if(live){now_.append(el('h3','',end?'Score mo ngayong round':'Score mo ngayon'),el('b','',num(end?G.fs:score())));for(const q of bd){const p=el('p');p.append(el('span','',q[0]+(q[0].startsWith('Segundo')?` (${mmss(q[1])})`:q[1]>1?` ×${q[1]}`:'')),el('em','','+'+num(q[2])));now_.append(p)}const x=end?G.mx:lvM(),p=el('p');p.append(el('span','','Hirap at tubo'),el('em','','×'+x.toFixed(1)));now_.append(p);}
  else{now_.append(el('h3','','Pinakamataas mo'),el('b','',SV.top.length?num(SV.top[0].s):'0'));const p=el('p');p.append(el('span','',SV.top.length?'Subukang lampasan!':'Maglaro muna para magka-score.'));now_.append(p)}
  now_.append(el('h3','','Ranggo: '+RK[SV.rk]));for(const q of msText())now_.append(el('p','',q));
  const R0=$('rows');R0.innerHTML='';if(!SV.top.length)R0.append(el('p','','Wala pang score. Ikaw ang mauna!'));SV.top.forEach((q,i)=>{const d=el('div','rw'+(live&&end&&q.id==G.id?' me':'')),n=el('span','',q.n);n.append(el('small','',`${q.m} · ${q.l} · ${peso(q.u)} · ${q.d}`));d.append(el('b','',i+1),n,el('span','',q.t>=180?'3:00':mmss(q.t)),el('u','',num(q.s)));R0.append(d)});
  const tt=$('tot');tt.innerHTML='';for(const[a,b]of[['Laro',SV.tot.r],['Nakalusot',SV.tot.w],['Kabuuang lusot',SV.tot.l],['Natapos na round',Math.min(5,SV.tb)+'/5']]){const x=el('span','',a+': ');x.append(el('b','',b));tt.append(x)}
  $('scr').scrollTop=0;$('scr').hidden=false}
$('scrx').onclick=()=>$('scr').hidden=true;$('scoreb').onclick=$('score2').onclick=openScore;

export {
  openScore,
};
