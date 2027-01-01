// The materials almost everything in the world shares.
import {
  lerp, R, T,
} from '../all.js';

/* ---------- batched geometry ---------- */
const litM=new T.MeshLambertMaterial({vertexColors:true}),glowM=new T.MeshBasicMaterial({vertexColors:true}),litP=new T.MeshLambertMaterial({vertexColors:true});
const grainT=(()=>{const n=64,d=new Uint8Array(n*n*4),L=(c,g)=>{const a=Array.from({length:c*c},R),q=v=>v*v*(3-2*v);return(x,y)=>{const u=x/g,v=y/g,i=u|0,j=v|0,f=q(u-i),h=q(v-j),k=(p,o)=>a[(o%c)*c+p%c];return lerp(lerp(k(i,j),k(i+1,j),f),lerp(k(i,j+1),k(i+1,j+1),f),h)}},A=L(8,8),B=L(16,4);for(let y=0;y<n;y++)for(let x=0;x<n;x++){const v=(A(x,y)*.55+B(x,y)*.45)*255;d.set([v,v,v,255],(y*n+x)*4)}const t=new T.DataTexture(d,n,n,T.RGBAFormat);t.wrapS=t.wrapT=T.RepeatWrapping;t.magFilter=T.LinearFilter;t.minFilter=T.LinearMipmapLinearFilter;t.generateMipmaps=true;t.needsUpdate=true;return t})();
litM.onBeforeCompile=q=>{q.uniforms.grain={value:grainT};q.vertexShader=q.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vG;').replace('#include <begin_vertex>','#include <begin_vertex>\nvec3 wp_=(modelMatrix*vec4(position,1.)).xyz;vG=vec3(wp_.x*.42+wp_.y*.05,wp_.z*.42+wp_.y*.09,wp_.y);');
  q.fragmentShader=q.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vG;uniform sampler2D grain;').replace('#include <color_fragment>','#include <color_fragment>\ndiffuseColor.rgb*=.8+.34*texture2D(grain,vG.xy).r-.16*smoothstep(.5,0.,vG.z);')};

export {
  glowM, litM, litP,
};
