// The icons of every button.
import {
  $, G,
} from '../all.js';

const svg=q=>`<svg viewBox="0 0 48 48" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${q}</svg>`,eyes=(x,y)=>`<g fill="#fff" stroke="none"><circle cx="${x-4}" cy="${y}" r="2.6"/><circle cx="${x+4}" cy="${y}" r="2.6"/></g>`;
const IC={
 run:svg('<circle cx="33" cy="7" r="5" fill="#fff" stroke="none"/><path d="M28 17l-5 13" stroke-width="7"/><path d="M27 17l-9 1-5 7M29 18l6 6 7-2M23 30l-6 7-10-1M24 30l9 5-2 10" stroke-width="4.500"/><path d="M3 14h7M1 22h6"/>'),
 bag:svg('<path d="M11 19h26l3 25H8zM17 19v-6a7 7 0 0 1 14 0v6"/>'),
 lamp:svg('<rect x="2" y="19" width="16" height="10" rx="2.500"/><path d="M18 19l8-5v20l-8-5zM33 24h12M32 15l10-6M32 33l10 6M8 19v-2h4v2"/>'),
 peel:svg('<path d="M31 4l5 1-1 6c8 12 0 30-20 32-6 .5-9-1-9-4 16-1 24-12 23-28z"/><path d="M32 14c3 11-2 20-13 25"/>'),
 horn:svg('<path d="M5 41l5 2L43 20C45 13 38 4 30 5z"/><path d="M30 5c-3 5 4 16 13 15M22 15l9 13M15 25l7 10"/><path d="M45 5l-3 3M39 2l-1 3M47 12l-3 1"/>'),
 back:svg('<path d="M9 21C10 7 38 6 40 20M3 14l6 8 8-6"/><path d="M6 35c8-10 28-10 36 0-8 9-28 9-36 0z"/><circle cx="24" cy="35" r="4" fill="#fff" stroke="none"/>'),
 cab:svg('<rect x="7" y="4" width="34" height="37" rx="2"/><path d="M12 41v4M36 41v4M17 4v37M31 4v37"/>'+eyes(24,19)),
 bed:svg('<path d="M4 9v34M44 21v22M4 29h40M4 21h40"/><rect x="8" y="14" width="11" height="7" rx="2"/>'+eyes(26,37)),
 ride:svg('<circle cx="24" cy="21" r="15"/><circle cx="24" cy="21" r="3"/><path d="M24 6v12M24 24v12M9 21h12M27 21h12M13.400 10.400l8.400 8.400M26.200 23.200l8.400 8.400M34.600 10.400l-8.400 8.400M21.800 23.200l-8.400 8.400M22 24l-8 20M26 24l8 20"/>'),
 bell:svg('<path d="M12 33V21a12 12 0 0 1 24 0v12l4 5H8zM20 43h8M24 9V5"/>'),
 crowd:svg('<circle cx="24" cy="15" r="6"/><path d="M12 42c0-10 5-15 12-15s12 5 12 15"/><circle cx="9" cy="20" r="4"/><circle cx="39" cy="20" r="4"/><path d="M2 40c0-7 3-10 7-11M46 40c0-7-3-10-7-11"/>'),
 swap:svg('<path d="M8 19C10 7 34 5 39 17M39 7v11H28M40 29c-2 12-26 14-31 2M9 41V30h11"/>'),
 soda:svg('<path d="M20 3h8v8c0 4 6 6 6 13v17a4 4 0 0 1-4 4H18a4 4 0 0 1-4-4V24c0-7 6-9 6-13zM14 26h20M14 36h20M19 7h10"/>'),
 boy:svg('<circle cx="24" cy="24" r="9"/><path d="M31 18l10-7 1 8 5 4-13 5M17 30L7 37l-1-8-5-4 13-5M20 20q6 2 8 8"/>'),
 puno:svg('<path d="M24 45V24M24 24C11 24 4 15 4 8c10 0 19 6 20 16zM24 24c13 0 20-9 20-16-10 0-19 6-20 16z"/>'),
 npc:svg('<path d="M8 6h32a4 4 0 0 1 4 4v19a4 4 0 0 1-4 4H24L13 43V33H8a4 4 0 0 1-4-4V10a4 4 0 0 1 4-4z"/><g fill="#fff" stroke="none"><circle cx="15" cy="20" r="2.800"/><circle cx="24" cy="20" r="2.800"/><circle cx="33" cy="20" r="2.800"/></g>'),
 knock:svg('<rect x="4" y="3" width="26" height="42" rx="2"/><circle cx="24" cy="25" r="2.200" fill="#fff" stroke="none"/><path d="M36 17q4 7 0 14M42 12q7 12 0 24"/>'),
 alk:svg('<path d="M9 22c4-7 20-9 27-3l6-2-1 7 4 3v7l-5 2-4 5v4h-6v-3H18v3h-6v-5C4 35 4 28 9 22z"/><circle cx="35" cy="26" r="2" fill="#fff" stroke="none"/><circle cx="21" cy="8" r="5"/><path d="M17 23h9"/>'),
 out:svg('<path d="M24 9V4H5v40h19v-5M16 24h27M34 14l10 10-10 10"/>'),
 sayaw:svg('<circle cx="24" cy="9" r="5"/><path d="M9 7l9 13h12l9-13M18 20v11h12V20M20 31l-7 13M28 31l8 6-3 8"/>'),fan:svg('<path d="M24 42L5 21a26 26 0 0 1 38 0zM24 42V13M24 42L13 16M24 42l11-26"/>'),
 breath:svg('<circle cx="24" cy="24" r="20"/><g fill="#fff" stroke="none"><circle cx="16.500" cy="19" r="2.800"/><circle cx="31.500" cy="19" r="2.800"/></g><rect x="13" y="28" width="22" height="11" rx="5"/><path d="M20.300 28v6M27.700 28v6"/>')};
const BI={full:'<path d="M6 17V6h11M31 6h11v11M42 31v11H31M17 42H6V31"/>',small:'<path d="M17 6v11H6M42 17H31V6M31 42V31h11M6 31h11v11"/>',play:'<path d="M14 7l26 17-26 17z" fill="currentColor"/>',gear:'<path d="M24 16.500a7.500 7.500 0 1 0 0 15 7.500 7.500 0 0 0 0-15z"/><path d="M20.500 4h7l1.200 5.600 4.300 1.800 4.900-3.100 4.900 4.900-3.100 4.900 1.800 4.300L47 23.500v0 1l-5.500 1.200-1.800 4.300 3.100 4.900-4.900 4.900-4.900-3.100-4.300 1.800L27.500 44h-7l-1.200-5.500-4.300-1.800-4.900 3.100-4.900-4.900 3.100-4.900-1.800-4.300L1 24.500v-1l5.500-1.200 1.800-4.300-3.100-4.900 4.900-4.900 4.900 3.100 4.300-1.800z"/>',cup:'<path d="M14 6h20v13a10 10 0 0 1-20 0zM14 10H5c0 8 4 12 10 12M34 10h9c0 8-4 12-10 12M24 29v8M15 42h18M19 37h10"/>',home:'<path d="M5 23L24 6l19 17M11 19v23h26V19M20 42V29h8v13"/>',redo:'<path d="M40 24a16 16 0 1 1-5-11.600M41 5v10H31"/>',copy:'<rect x="16" y="16" width="26" height="26" rx="4"/><path d="M10 32H9a4 4 0 0 1-4-4V9a4 4 0 0 1 4-4h19a4 4 0 0 1 4 4v1"/>',next:'<path d="M6 24h34M28 11l13 13-13 13"/>',ok:'<path d="M7 25l11 12L41 11"/>',x:'<path d="M10 10l28 28M38 10L10 38"/>',phone:'<rect x="4" y="13" width="40" height="22" rx="4"/><path d="M38 24h.1M15 5c5-2 12-2 17 1M32 1v6h-6"/>',talk:'<path d="M8 6h32a4 4 0 0 1 4 4v19a4 4 0 0 1-4 4H24L13 43V33H8a4 4 0 0 1-4-4V10a4 4 0 0 1 4-4z"/>',vol:'<path d="M5 18v12h8l11 9V9l-11 9zM32 17a10 10 0 0 1 0 14M38 11a19 19 0 0 1 0 26"/>',mus:'<path d="M17 37V10l24-5v27"/><circle cx="11" cy="37" r="6"/><circle cx="35" cy="32" r="6"/>',look:'<path d="M4 24c9-15 31-15 40 0-9 15-31 15-40 0z"/><circle cx="24" cy="24" r="6"/>',ear:'<path d="M13 19a11 11 0 0 1 22 0c0 9-8 9-8 16 0 5-3 8-7 8-3 0-5-2-6-4M19 20a5 5 0 0 1 10 0c0 3-3 4-4 6"/>',fire:'<path d="M25 4c2 9 13 13 13 25a14 14 0 0 1-28 0c0-6 3-9 6-13 1 4 3 6 5 6 3-4 1-11 4-18z"/>',user:'<circle cx="24" cy="15" r="9"/><path d="M6 43c1-11 8-16 18-16s17 5 18 16"/>',sun:'<circle cx="24" cy="24" r="9"/><path d="M24 3v5M24 40v5M3 24h5M40 24h5M9 9l4 4M35 35l4 4M39 9l-4 4M13 35l-4 4"/>',moon:'<path d="M41 28A18 18 0 1 1 20 7a15 15 0 0 0 21 21z"/>'};
const bi=k=>`<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${BI[k]}</svg>`,put=(e,k)=>{const t=e.textContent;e.innerHTML=bi(k)+'<span></span>';e.lastChild.textContent=t};
for(const[i,k]of[['start','play'],['gear','gear'],['fsb','full'],['scoreb','cup'],['score2','cup'],['tohome','home'],['again','redo'],['next','next'],['copy','copy'],['setx','ok'],['scrx','x'],['turned','phone'],['sg','talk'],['edb','phone'],['hx','play']])put($(i),k);
for(const[m,k]of[['score','cup'],['again','redo'],['hint','talk'],['home','home']])put(document.querySelector(`#menu [data-m=${m}]`),k);
{const L=(e,k)=>{const n=e.firstChild,w=document.createElement('b');w.className='ti';w.innerHTML=bi(k);w.append(n.textContent);n.replaceWith(w)};for(const[i,k]of[['vol','vol'],['mus','mus'],['sen','look'],['nm','user']])L(document.querySelector(`label[for=${i}]`),k);L($('hr').previousElementSibling,'ear');L($('lv').previousElementSibling,'fire');L($('fs').previousElementSibling,'full')}
for(const[k,i]of[['run','run'],['lamp','lamp'],['swap','swap'],['back','back'],['breath','breath']])$(k).insertAdjacentHTML('afterbegin',IC[i]);
const short=q=>q.t=='hide'&&q.o.t=='ride'?'Sumakay':q.t=='hide'&&q.o.t=='sayaw'?'Sumayaw':({out:'Lumabas',hide:'Magtago',npc:'Kausapin',knock:'Kumatok',bell:'Kalembangin',alk:'Basagin',boy:`Kendi ×${G.candy}`})[q.t];

export {
  bi, IC, put, short,
};
