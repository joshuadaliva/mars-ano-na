// The 3D renderer, camera, screen size, sun, moon, flashlight and candle.
import {
  $, clamp, PI, T,
} from '../all.js';

/* ---------- renderer, sky, lights ---------- */
const ren=new T.WebGLRenderer({canvas:$('c'),antialias:true,powerPreference:'high-performance'});
const ph_=matchMedia('(pointer:coarse)').matches,PR=Math.min(devicePixelRatio||1,ph_?1.75:2);let pr=Math.min(PR,ph_?1.5:1.7);ren.setPixelRatio(pr);
const sc=new T.Scene();sc.fog=new T.Fog(0x16253d,14,62);
const cam=new T.PerspectiveCamera(70,1,.05,160);cam.rotation.order='YXZ';sc.add(cam);
let ui=1,SW=1,SH=1,rot=false,force=false,gate=false,pending=null,fovB=64,mode='title';
const touch=matchMedia('(pointer:coarse)').matches||(navigator.maxTouchPoints>0&&!matchMedia('(hover:hover)').matches);
function size(){const w=innerWidth,h=innerHeight,port=w<h;rot=port&&touch&&force;SW=rot?h:w;SH=rot?w:h;const g=$('stage').style;const sh_=SH<SW?clamp(SH/350,.6,1):1;ui=sh_;$('stage').style.setProperty('--u',sh_);g.width=SW+'px';g.height=SH+'px';g.transform=rot?`translateX(${w}px) rotate(90deg)`:'none';$('stage').classList.toggle('rot',rot);
  ren.setSize(SW,SH,false);cam.aspect=SW/SH;fovB=SW<SH?78:Math.min(69,2*Math.atan(1.33/cam.aspect)*180/PI);cam.fov=fovB;cam.updateProjectionMatrix();
  gate=touch&&port&&!force&&(mode!='title'||!!pending);$('gate').hidden=!gate;if(!gate&&pending){const f=pending;pending=null;f()}}
addEventListener('resize',size);size();
const hemi=new T.HemisphereLight(0x8aa8e6,0x3a2c3a,.62);sc.add(hemi);
const moon=new T.DirectionalLight(0xa9c2ff,.62);moon.position.set(-14,24,10);sc.add(moon);
ren.shadowMap.enabled=true;ren.shadowMap.type=T.VSMShadowMap;ren.shadowMap.autoUpdate=false;moon.castShadow=true;{const q=Math.min(ph_?2048:4096,ren.capabilities.maxTextureSize);moon.shadow.mapSize.set(q,q)}{const c=moon.shadow.camera;c.left=c.bottom=-28;c.right=c.top=28;c.near=1;c.far=70}moon.shadow.bias=-.0006;moon.shadow.radius=3;moon.shadow.blurSamples=10;moon.shadow.normalBias=.05;
const torch=new T.SpotLight(0xffeec8,1.5,21,.54,.7,1.05);torch.position.set(.25,-.2,0);torch.target.position.set(0,-.12,-5);cam.add(torch,torch.target);
const candle=new T.PointLight(0xff9d45,1.1,9,1.4);sc.add(candle);
const face={intensity:0};

// other files change these with a function, because an import can only be read
function setPrTo(v) { return pr = v }
function setForce(v) { return force = v }
function setPending(v) { return pending = v }
function setMode(v) { return mode = v }

export {
  cam, candle, face, fovB, gate, hemi, mode, moon, ph_, pr, PR, ren, rot, sc, setForce, setMode, setPending, setPrTo,
  SH, size, SW, torch, touch, ui,
};
