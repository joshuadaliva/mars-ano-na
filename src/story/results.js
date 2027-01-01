// The end screen and the score behind it.
import {
  $, A, arms, beat, bilog, burst, CC, clip, cnt, cr, ev, G, gulat, her, lab, lv, LV, lvM, mkNe, mmss, msText, N, NE,
  need, nen, newMs, now, owe, peso, PI, pk, PT, R, RK, rName, RW, S, score, setBeat, setEndT, setMode, setNE,
  setShareText, setWdt, SH, store, SV, SW, T0, twinkle, warmUp, WK, wLook,
} from '../all.js';

/* behind the score: she is home, or still running */
function endShot(dt,t){twinkle(t);setWdt(dt);if(cr==4&&CC){setNE(NE||mkNe());if(!WK.ring)bilog(.2);G.ce=((G.ce||0)+dt)%(PI*4/2.16);const T=G.ce;A.x=Math.sin(T*2.16)*2.5;const f=(q)=>[Math.sin(q)*2.5,.4+Math.cos(q)*2.5],q=T*2.16,[x,z]=f(q),[u,w]=f(q-1.15);her(x,z,q+PI/2,5.4,{noit:1});gulat();arms([-2.3+Math.sin(t*19)*.3,0,-.4],[-2.3-Math.sin(t*19)*.3,0,.4],-.5,-.5);nen(u,w,q-1.15+PI/2,5.4,{ra:-2.5+Math.sin(t*15)*.35,rz:.15});NE.face('mad');WK.st=Math.floor(T0*13.5/PI);const wd=SW>SH;wLook(wd?.4:0,2.7,wd?-5.6:-6.4,wd?2:0,wd?1.2:.2,.4,1);return}
  A.x=0;A.z=-15.9;her(0,-15.9,Math.sin(t*.6)*.35,0,{});if((setBeat(beat-(dt)))<0){if(N.k=='taon')burst(1);setBeat(.35+R()*.4)}wLook(SW>SH?-.6:0,1.6,-11.9,SW>SH?-.6:0,1.76,-15.9)}
function finish(k){setMode('end');setEndT(now()+(k=='win'?.9:2.3));if(k!='win')clip('sayang',.7,null,1,.15);setTimeout(warmUp,700);$('hud').hidden=true;$('end').hidden=false;const w=k=='win',t=w?'3:00':mmss(G.t),lf=Math.ceil(LV.n-G.t),lvN=['Chill','Normal','High blood'][lv],u0=owe(),u1=owe(1),sc1=score(),hi=SV.top.length?SV.top[0].s:0;
  G.bd=PT.map(q=>[q[1],cnt(q[0]),cnt(q[0])*q[2]]).filter(q=>q[1]);if(w)G.bd.push(['Pinalampas ka',1,1000]);G.mx=lvM();G.fs=sc1;{const d=new Date(),e={n:($('nm').value||'').trim()||'Walang pangalan',s:sc1,t:Math.min(180,G.t|0),u:u0,l:lvN,d:d.getMonth()+1+'/'+d.getDate(),m:rName(),id:Date.now()};G.id=e.id;SV.top=[...SV.top,e].sort((a,b)=>b.s-a.s).slice(0,10);SV.tot.r++;SV.tot.w+=w;SV.tot.l+=G.lus}
  const st=w?1+(G.pal>=LV.pal)+(G.lus>=3):0,b=SV.best[pk()]||0,rec=!w&&G.t>b;ev('sec',Math.min(180,G.t|0));
  const kk=pk();SV.lus[kk]=Math.max(SV.lus[kk]||0,G.lus);if(w){SV.st[kk]=Math.max(SV.st[kk]||0,st);SV.best[kk]=180;if(cr==SV.tb)SV.tb++}else if(rec)SV.best[kk]=G.t;
  $('et').textContent=w?N.h:`Tumagal ka ng ${t}`;
  $('ep').textContent=w?`${N.p}${cr<4?` May tubo na: ${peso(u0)} → ${peso(u1)}.`:''}`:lf<=30?`Sayang! ${lf} segundo na lang sana!`:`Pinaghugas ka niya ng ${20+G.t/3|0} plato. ${b>G.t&&b<180?`Kulang ka ng ${Math.ceil(b-G.t)} segundo sa record mo!`:lf<=90?'Lampas kalahati ka na!':'Subukan mong lumipat agad ng taguan.'}`;
  $('rate').textContent=w?'★'.repeat(st)+'☆'.repeat(3-st):'';$('stats').textContent=`Score ${sc1.toLocaleString('en-US')}${sc1>hi&&hi?' · BAGONG HIGH SCORE!':''} · ${lvN} · ${G.lus} lusot · ${G.chases} habulan${rec&&b?' · Bagong record!':''}`;
  const up=SV.ms.every(m=>m.v>=need(m)),list=msText();let h=`<b>${RK[SV.rk]}</b>`;if(up){if(SV.rk<RK.length-1){SV.rk++;h=`<b class="up">Bagong ranggo: ${RK[SV.rk]}!</b><span>${RW[SV.rk]}</span>`}else h='<b class="up">Lahat ng misyon, tapos!</b>';newMs();S.tada()}else h+=list.map(q=>`<span${q[0]=='✓'?' class="ok"':''}>${q}</span>`).join('')+(SV.rk<RK.length-1?`<i>Tapusin lahat para maging ${RK[SV.rk+1]}</i>`:'');$('ms').innerHTML=h;
  store('nena-save2',JSON.stringify(SV));
  setShareText(w?`${peso(u1)} na ang utang ko kay Aling Maria at hindi pa rin niya ako nahuhuli! Score: ${sc1.toLocaleString('en-US')} (${lvN}). Ikaw, magkano na ang utang mo?`:`Tumagal ako ng ${t} bago nahuli ni Aling Maria. Score: ${sc1.toLocaleString('en-US')}, utang: ${peso(u1)}. Ikaw?`);
  $('next').hidden=!w||cr>3;lab('next').textContent=`Round ${cr+2}: ${peso(u1)}`;$('again').hidden=w&&cr<4;lab('again').textContent=w?'Ulitin':'Isa pa!';lab('copy').textContent='Kopyahin'}

export {
  endShot, finish,
};
