// The start of everything: shows the loading screen, fetches three.js and Aling Maria's 3D model, then loads the game (all.js).
/* The bar follows what has really arrived: her model (45), three.js (40), then building the barangay (15). */
const $=i=>document.getElementById(i),B=$('boot'),MODEL=445552,LIB=607784;
const TIPS=['Marahan ang tulak sa joystick para tahimik ang yapak.','Lumipat ng taguan bago ka mainitan sa loob.','Mag-iwan ng balat ng saging para madulas si Aling Maria.','Ihagis ang torotot sa malayo para doon siya pumunta.'];
let model=0,lib=0,built=0,shown=0,moved=Date.now(),state='load',retry=null;
const tip=()=>$('bpm').textContent=TIPS[Date.now()%TIPS.length];tip();
function draw(){const p=Math.min(100,Math.floor(model*45+lib*40+built*15));if(p>shown){shown=p;moved=Date.now()}$('bpp').textContent=shown+'%';$('bpb').setAttribute('aria-valuenow',shown);$('bpb').firstChild.style.transform=`scaleX(${shown/100})`;
  if(state=='load'&&Date.now()-moved>20000)fail('Mabagal ang internet. Naglo-load pa rin…',()=>location.reload(),true)}
function fail(msg,again,slow){state=slow?'slow':'bad';retry=again;B.classList.toggle('bad',!slow);$('bpm').textContent=msg;$('bpx').hidden=false}
$('bpx').onclick=()=>{const f=retry;retry=null;state='load';moved=Date.now();B.classList.remove('bad');$('bpx').hidden=true;tip();f&&f()};
const tag=set=>new Promise((ok,no)=>{const s=document.createElement('script');s.onload=ok;s.onerror=()=>{s.remove();no(new Error('three.js'))};set(s);document.head.append(s)});
/* download a file and tell how much of it is here */
async function get(url,size,tell){const r=await fetch(url);if(!r.ok||!r.body)throw new Error('fetch');
  const rd=r.body.getReader(),parts=[];let n=0;for(;;){const{done,value}=await rd.read();if(done)break;parts.push(value);n+=value.length;tell(Math.min(.98,n/size))}
  return new Blob(parts)}
/* the same without fetch, for a browser that blocks it */
const oldGet=url=>new Promise((ok,no)=>{const x=new XMLHttpRequest();x.open('GET',url);x.responseType='arraybuffer';x.onload=()=>x.response&&x.response.byteLength&&(x.status==200||!x.status)?ok(x.response):no(new Error(url));x.onerror=()=>no(new Error(url));x.send()});
async function getModel(){if(window.marsModel)return;const url='models/aling-maria.bin';let b;
  try{b=await(await get(url,MODEL,v=>model=v)).arrayBuffer()}catch(e){b=await oldGet(url)}
  if(b.byteLength!=MODEL)throw new Error('model');window.marsModel=b}
async function getLib(){if(window.THREE)return;
  try{const code=await(await get('lib/three.min.js',LIB,v=>lib=v)).text(),s=document.createElement('script');s.textContent=code;document.head.append(s)}catch(e){}
  if(!window.THREE)await tag(s=>s.src='lib/three.min.js');   // opened as a file, or fetch is blocked
  if(!window.THREE)throw new Error('three.js')}
async function run(){lib=model=0;try{await Promise.all([getModel().then(()=>model=1),getLib().then(()=>lib=1)])}catch(e){return fail('Hindi ma-load ang laro. Tingnan ang internet mo.',run)}
  state='build';built=.35;B.classList.remove('bad');$('bpx').hidden=true;$('bps').textContent='Inaayos ang barangay…';draw();
  setTimeout(async()=>{   // let the bar paint first: building blocks the page
    try{await import('./all.js')}catch(e){console.error(e);window.gameArrived?fail('Hindi mabuksan ang 3D sa phone o browser na ito.',()=>location.reload()):fail('Naputol ang pag-load ng laro.',()=>location.reload())}},80)}
const iv=setInterval(draw,100);
window.bootReady=()=>{state='done';built=1;draw();clearInterval(iv);B.classList.add('tap');$('bpx').hidden=true;$('bpg').hidden=$('bpn').hidden=false;dispatchEvent(new Event('game-ready'));
  /* browsers allow no sound before the first tap or key: this tap opens the home screen together with its music */
  let gone=false;const enter=()=>{if(gone||!B.isConnected)return;gone=true;removeEventListener('keydown',key);window.gameSound();B.classList.add('out');setTimeout(()=>B.remove(),400)},key=e=>{if(!e.repeat&&!e.ctrlKey&&!e.altKey&&!e.metaKey&&!['Tab','Shift','Control','Alt','Meta','CapsLock','Escape'].includes(e.key)){e.preventDefault();enter()}};
  B.onclick=enter;addEventListener('keydown',key)};
run();
