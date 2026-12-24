// Food set. Products and props come from ../models/food.js.
import { boot, mat, mesh, stoneN, RoundedBoxGeometry } from '../kit.js';
import { sambal, kacang, kopi, keripik, chilli, shallot, sambalDish, peanuts, shellNut, beans, crackers } from '../models/food.js';
const at=(o,x,y,z,ry=0,s=1)=>{o.position.set(x,y,z);o.rotation.y=ry;o.scale.setScalar(s);return o};
const outOf=(...cs)=>(v,q)=>{for(const [x,z,r] of cs){const dx=v.x-x,dz=v.z-z,l=Math.hypot(dx,dz)||1e-6;if(l<r+q){v.x=x+dx/l*(r+q);v.z=z+dz/l*(r+q)}}};

boot({
 'food-1':{wall:'#f0c36a',cam:[0,2.5,8.4],look:[0,.6,.15],fov:21,build(S){S.add(at(sambal(),-.12,0,-.1,.1,1.12));S.add(at(sambalDish(),.64,0,.82,0,.8));
  S.add(at(chilli(1,.07,.5),-.62,0,.98,.25));S.add(at(chilli(.9,.064,-.45,'#d0200e'),-.4,0,1.3,-.12));S.add(at(shallot(1.05,.5,1),.9,0,.1));S.add(at(shallot(.9,2.4,3),-1.0,0,.35))}},
 'food-2':{wall:'#a9cdbd',cam:[0,2.3,8.6],look:[0,.78,.1],fov:21,build(S){S.add(at(kacang(),-.1,0,-.1,.08,1.1));S.add(peanuts(.46,.95,38,.36,outOf([-.1,-.1,.65])));S.add(at(shellNut(1),-.7,0,.8,.5));S.add(at(shellNut(2.3,.95),-.98,0,.38,-.5))}},
 'food-3':{wall:'#e9b09a',cam:[0,2.2,8.8],look:[0,1.0,.1],fov:21,build(S){S.add(at(kopi(),-.05,0,-.15,.16));S.add(beans(.36,.95,50,.38,(v,q)=>{if(v.z<.4+q&&v.x<.78)v.z=.4+q}))}},
 'food-4':{wall:'#a9cfe0',cam:[0,2.1,8.8],look:[0,1.0,.1],fov:21,build(S){const p=keripik();S.add(at(p,0,0,-.1,-.12));p.rotation.x=-.05;S.add(crackers([[-.5,.03,.75,0,0,0],[-.46,.1,.72,.05,1,-.04],[-.52,.17,.75,-.05,2.2,.05,.25],[.42,.03,.85,0,2,0],[.6,.11,.72,.1,.2,.18],[.02,.03,1.12,0,0,0,.24]]))}},
 'food':{wall:'#f3cfa4',cam:[0,3.1,12],look:[0,1.3,.1],fov:21,build(S){S.add(mesh(new RoundedBoxGeometry(2.9,.62,1.2,8,.04),mat({color:'#efd3ac',roughness:.88,normalMap:stoneN()}),[0,.31,-.7]));S.add(at(kopi(),-.68,.62,-.72,.12));S.add(at(keripik(),.7,.62,-.72,-.1));S.add(at(sambal(),-.62,0,.62,.1,.86));S.add(at(kacang(),.68,0,.6,-.08,.72))
  S.add(at(chilli(.62,.05,.5),-.02,0,1.2,.3));S.add(peanuts(1.05,1.12,9,.16));S.add(at(shallot(.7,.5,1),-1.3,0,.78))}},
 'food-wide':{wall:'#f3cfa4',cam:[0,2.7,11.2],look:[0,.98,.1],fov:19.6,build(S){S.add(at(sambal(),-1.8,0,.3,.18,.98));S.add(at(kopi(),-.68,0,-.35,.1));S.add(at(keripik(),.68,0,-.4,-.08));S.add(at(kacang(),1.82,0,.2,-.16,.95))
  S.add(at(chilli(.8,.06,.5),-1.0,0,1.05,.2));S.add(at(shallot(.85,.5,1),-2.6,0,.6));S.add(beans(-.15,.75,22,.24));S.add(crackers([[.62,.03,.75,0,0,0],[.66,.1,.72,.05,1,-.04]]));S.add(peanuts(1.45,1.1,14,.22))}},
});
