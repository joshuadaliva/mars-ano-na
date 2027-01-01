// Rain.
import {
  AC, cam, gRain, ins, N, R, sc, T,
} from '../all.js';

/* rain follows the camera; it hides while you are indoors */
const rain=(()=>{const p=[];for(let i=0;i<420;i++){const x=(R()-.5)*22,y=R()*10,z=(R()-.5)*22;for(const o of[0,10])p.push(x,y+o,z,x+.04,y+o+.42,z)}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));const m=new T.LineSegments(g,new T.LineBasicMaterial({color:0xcfe0f8,transparent:true,opacity:.7,fog:false,depthWrite:false}));m.frustumCulled=false;m.visible=false;sc.add(m);return m})();
function rainTick(t){const c=cam.position,in_=ins(c.x,c.z);rain.visible=!!N.rain&&!in_;rain.position.set(c.x,-(t*15%10),c.z);if(AC&&gRain)gRain.gain.setTargetAtTime(N.rain?(in_?.07:.17):0,AC.currentTime,.2)}

export {
  rainTick,
};
