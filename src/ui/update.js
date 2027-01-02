// Live update, only in the Android app: new versions of the game come from our website, without installing the app again.
// The website makes them: tools/make-update.mjs. The plugin downloads, unpacks and switches; if a new version never says it is ready, it goes back to the one before.
import {
  $, ed, inApp, mode, store,
} from '../all.js';

const SITE='https://mars-ano-na.vercel.app/update/',TRY='nena-update';
/* now: the version that runs. next: the one on the website. bundle: it is on the phone already.
   updS: '' nothing, offer, load, ready, bad (the download broke), old (this update needs a new app) */
let plug=null,appV='',now=null,next=null,bundle=null,updS='',pct=0,asked=0;
const mb=n=>(n/1048576).toFixed(1)+' MB',older=(a,b)=>{const p=s=>(String(s).match(/\d+/g)||[0]).map(Number),x=p(a),y=p(b);for(let i=0;i<3;i++)if((x[i]||0)!=(y[i]||0))return(x[i]||0)<(y[i]||0);return false};
const json=async(u,ms)=>{const r=await fetch(u,{cache:'no-store',signal:AbortSignal.timeout(ms)});if(!r.ok)throw new Error(u+' '+r.status);return r.json()};
const tried=()=>{try{return JSON.parse(localStorage.getItem(TRY))||{}}catch(e){return{}}};
const SAY={offer:['May bagong update!',()=>`Laki: ${mb(next.size)}. Hindi mawawala ang pangalan at mga score mo.`,'I-download','Mamaya na'],
  load:['Dina-download…',()=>pct<100?`${pct}% ng ${mb(next.size)}`:'Inaayos ang update…','','Maglaro muna'],
  ready:['Handa na ang update!',()=>'Magbubukas ulit ang laro.','Buksan','Mamaya na'],
  bad:['Naputol ang update',()=>'Tingnan ang internet mo, tapos subukan ulit.','Subukan ulit','Mamaya na'],
  old:['May bagong app!',()=>'Kailangan mong i-install ang bagong app para sa susunod na update. Hindi mawawala ang mga score mo.','','Sige']};
function updDraw(){const q=SAY[updS];if(!q){$('upd').hidden=true;return}
  $('uph').textContent=q[0];$('upt').textContent=q[1]();$('upg').textContent=q[2];$('upg').hidden=!q[2];$('upl').textContent=q[3];$('upl').hidden=!!(next&&next.must)&&updS!='old';
  $('upb').hidden=updS!='load';$('upb').setAttribute('aria-valuenow',pct);$('upb').firstChild.style.transform=`scaleX(${pct/100})`}
// it only shows on the home screen, never in a round or over another page
const calmNow=()=>mode=='title'&&!$('boot')&&$('set').hidden&&$('scr').hidden&&$('hint').hidden&&!ed;
let wait=0;const updShow=()=>{clearInterval(wait);const f=()=>{if(!updS)return clearInterval(wait);if(!calmNow())return;clearInterval(wait);updDraw();$('upd').hidden=false};wait=setInterval(f,500);f()};

async function updCheck(){
  if(updS||!now)return;asked=Date.now();let q;try{q=await json(SITE+'latest.json',15000)}catch(e){return}   // no internet: play on
  if(!(q.version>now.version)||q.id==now.id||!q.size||!q.sha256)return;
  const t=tried();if(t.id==q.id&&t.n>1)return;   // this one did not open, twice. Wait for a better one
  next=q;if(older(appV,q.needsApp||'0')){if(t.old==q.id)return;store(TRY,JSON.stringify({...t,old:q.id}));updS='old'}else updS='offer';updShow()}
async function updGet(){
  updS='load';pct=0;updDraw();
  try{const q=await json(SITE+'latest.json',15000);if(q.version>now.version&&!older(appV,q.needsApp||'0'))next=q;   // perhaps there is an even newer one by now
    const v=String(next.version),have=(await plug.list()).bundles.find(b=>b.version==v&&['success','pending'].includes(b.status));
    bundle=have||await plug.download({url:new URL(next.zip,SITE).href,version:v,checksum:next.sha256});pct=100}
  catch(e){console.warn('update',e);updS='bad';return $('upd').hidden?updShow():updDraw()}
  if($('upd').hidden){updS='ready';updShow()}else updOpen()}
async function updOpen(){
  updS='load';pct=100;updDraw();const t=tried();store(TRY,JSON.stringify({...t,id:next.id,n:t.id==next.id?(t.n||0)+1:1}));
  try{await plug.set({id:bundle.id})}catch(e){console.warn('update',e);bundle=null;updS='bad';updDraw()}}
$('upg').onclick=()=>updS=='ready'?updOpen():updGet();
$('upl').onclick=()=>{$('upd').hidden=true;if(updS!='load')updS=''};
/* the back button. null: no update page is open. false: you cannot go around this update, so leave the app */
function updBack(){if($('upd').hidden)return null;if($('upl').hidden)return false;if(updS=='load'&&pct==100)return true;$('upl').onclick();return true}

async function startUpdates(p,version){
  plug=p;appV=version;
  if(now&&tried().id==now.id)store(TRY,'{}');   // the new version works
  await p.addListener('download',e=>{const n=Math.min(99,Math.floor(e.percent));if(updS=='load'&&pct<100&&n>pct){pct=n;updDraw()}});
  document.addEventListener('visibilitychange',()=>{if(!document.hidden&&Date.now()-asked>36e5)updCheck()});
  await updCheck()}
// which version this is, in Settings and on the home screen. The number is the time it was made
const made=json('build.json',15000).then(q=>{now=q;$('ver').textContent=$('kver').textContent='Bersyon: '+new Date(q.version*1000).toLocaleString('en-PH',{month:'short',day:'numeric',year:'numeric',hour:'numeric',minute:'2-digit'})}).catch(()=>{});
if(inApp)addEventListener('game-ready',async()=>{
  try{const[{CapacitorUpdater:p},{App}]=await Promise.all([import('@capgo/capacitor-updater'),import('@capacitor/app')]);
    await p.notifyAppReady();   // the game is on the screen: keep this version
    await made;await startUpdates(p,(await App.getInfo()).version)}catch(e){console.error(e)}},{once:true});

export {
  startUpdates, updBack, updCheck,
};
