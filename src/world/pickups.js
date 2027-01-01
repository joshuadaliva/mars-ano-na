// Coins and other things to pick up.
import {
  batch, glowM, PI, sc, T,
} from '../all.js';

/* ---------- pickups ---------- */
const COIN=[[-16,16],[-16,3],[-16,-10],[16,16],[15.5,1.5],[16,-14],[-9,6.8],[9.5,6.5],[-9.5,-6.4],[9,-7],[2,18],[-2.2,-15.5],[-4.3,9],[4.2,1],[-16.5,-18],[11,-19.5]];
const pickMesh=k=>{const b=batch(),g=new T.Group();if(k=='salamin'){for(const x of[-.14,.14]){b.cyl(x,0,0,.12,.12,.04,'#ff5a7a',PI/2,0,0,12);b.cyl(x,0,.01,.085,.085,.04,'#dff6ff',PI/2,0,0,12)}b.box(0,0,0,.08,.03,.03,'#ff5a7a')}else if(k=='sopdrinks'){b.cyl(0,0,0,.09,.1,.3,'#c1121f');b.cyl(0,.21,0,.035,.07,.14,'#c1121f');b.cyl(0,.3,0,.04,.04,.03,'#fff');b.cyl(0,0,0,.103,.103,.1,'#fff')}else if(k=='saging'){for(const q of[-.42,0,.42])b.put(new T.TorusGeometry(.24,.052,7,12,1.75),q?'#f2c230':'#ffd84d',-.17,.0,0,0,q,-.87,.72);b.put(new T.CylinderGeometry(.03,.045,.12,8),'#7a6a2c',.0,.2,0,0,0,.7,0)}else if(k=='kendi'){b.ball(0,0,0,.13,'#ff5fa2',10);for(const x of[-.2,.2])b.box(x,0,0,.14,.16,.03,'#ffd0e4')}else if(k=='ampao'){b.box(0,0,0,.42,.6,.05,'#e01e37');b.box(0,.2,.03,.42,.03,.02,'#ffd84d');b.cyl(0,.02,.03,.1,.1,.03,'#ffd84d',PI/2,0,0,12);g.scale.setScalar(1.15)}else if(k=='tsinelas'){const H=[['#ffd84d',.03,.045],['#e8364a',.045,.065],['#ffd84d',.065,.09],['#37b7e8',.09,.12],['#e8364a',.12,.155]];H.forEach(([c,a,d],i)=>b.put(new T.CylinderGeometry(d,a,.1,14,1,true),c,-.2+i*.0707+.035,-.2+i*.0707+.035,0,0,0,-.785,0));b.put(new T.CylinderGeometry(.03,.022,.09,10),'#fff4d6',-.23,-.23,0,0,0,-.785,0);for(let i=0;i<9;i++)b.box(.15+Math.cos(i*.7)*.02,.15+Math.sin(i*.7)*.02,(i-4)*.03,.05,.05,.02,['#fff','#ffd84d','#ff8fc0'][i%3],0,0,-.785)}else if(k=='kandila'){for(const x of[-.09,0,.09])b.cyl(x,0,0,.035,.035,.34,'#fff4d6')}else{b.ball(0,.02,0,.2,'#ff8fb5',10);b.box(0,.02,.2,.12,.09,.06,'#e0668f');for(const x of[-.09,.09]){b.box(x,.2,.06,.07,.09,.04,'#e0668f');b.box(x,-.17,.05,.07,.1,.07,'#e0668f')}b.box(.06,.1,.19,.03,.03,.03,'#222');b.box(-.06,.1,.19,.03,.03,.03,'#222')}
  g.add(b.mesh(glowM));sc.add(g);return g};
let items=[];

// other files change these with a function, because an import can only be read
function setItems(v) { return items = v }

export {
  COIN, items, pickMesh, setItems,
};
