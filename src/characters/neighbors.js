// The neighbours who stand in the barangay.
import {
  houses, kapit, npcs, PI, solid,
} from '../all.js';

const npc=(id,name,x,z,ry)=>{const g=kapit[id]();g.position.set(x,0,z);g.rotation.y=ry;if(id!='marites')solid(x,z,.5,.5,false);const n={id,name,x,z,g,ry,hx:x,hz:z,tz:-13};npcs.push(n);return n};
{const h=houses;npc('lola','Lola Ising',h[1].X(3.4),h[1].cz-2,.3);npc('ninong','Ninong Ed',h[2].X(3.4),h[2].cz-2,.3);npc('jun','Jun',h[5].X(3.4),h[5].cz-2,-.3);npc('berto','Mang Berto',4,15.6,-PI/2);npc('marites','Marites',-2.5,6.2,PI)}
