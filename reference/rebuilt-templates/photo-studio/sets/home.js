// Set "home" (brand on the products: Nalar Rumah). The products live in ../models/home.js.
import { T, mat, mesh, stoneN, boot } from '../kit.js';
import { mug, plate, stack, bowl, towelHanging, towelOnBlock, sticksOnRest, beans, block, lean, put, GAP } from '../models/home.js';

boot({
 'home-1':{wall:'#e6bb92',cam:[0,3.3,8.6],look:[.02,.98,0],focus:[0,.8,.7],fov:24.5,build(S){S.add(mesh(block(2.5,.3,2.1,'#f1dfc6').geometry,mat({color:'#f1dfc6',roughness:.88,normalMap:stoneN()}),[0,.15,0]));put(S,mug(),-.14,.05,.3,-.12);beans(S,[[.72,.78,.5,0,.3],[.95,.62,2.1,1,.3],[.55,.92,1.2,1,.3],[1.45,1.2,.3,0]])}},
 'home-2':{wall:'#dfc7ae',cam:[0,2.9,9.4],look:[0,1.0,0],focus:[0,.5,.8],fov:27,build(S){const z=lean(S,plate(),-.12,-1,1.5,[-.12,.5],.2);S.add(put(S,block(1.3,1.5,.7,'#efdcc4'),-.12,z-.35,.75));const s=stack(3);put(S,s,.16,.85)}},
 'home-3':{wall:'#8fb3a8',cam:[0,3.9,9.2],look:[0,.55,.2],focus:[0,.8,.8],fov:23,build(S){put(S,bowl(),-.05,-.1,0,.05);sticksOnRest(S,.12,1.42,.3,2.3)}},
 'home-4':{wall:'#dda38a',backdrop:false,cam:[0,1.5,9],look:[0,1.42,0],focus:[0,1.2,.2],fov:23.5,sun:[-1.6,1.2,.95],leafAt:[1.5,2.6,-.3],build(S,o){const n=stoneN();n.wrapS=n.wrapT=T.RepeatWrapping;n.repeat.set(7,7);S.add(mesh(new T.PlaneGeometry(14,14),mat({color:o.wall,roughness:.92,normalMap:n}),[0,2,-.32]));put(S,towelHanging(),0,0,.4)}},
 'home':{wall:'#e4c3a0',cam:[0,3.2,12],look:[-.05,1.33,0],focus:[0,1.2,.8],fov:22,build(S){group(S,'tall')}},
 'home-wide':{wall:'#e4c3a0',cam:[0,3.0,11.5],look:[0,1.05,0],focus:[0,.9,.8],fov:19.3,build(S){group(S,'wide')}},
});
function group(S,k){const c='#dba988';
 if(k=='tall'){const h=1.15;put(S,block(2.5,h,2.2,c),.15,-.7,h/2);
  const t=towelOnBlock(.95,1.2,{W:1.35,tag:[.1,.48,.5,.7]});t.position.set(.62,h,.4);S.add(t);
  const z=lean(S,plate(),-.45,-1.3,1.0,[-.45,.35],.2,h,0,.77);put(S,block(.7,1,.3,c),-.45,z-.15,h+.5);
  put(S,stack(3),.62,-.25,h+.022,0,.77);put(S,bowl({lite:true}),.62,-.25,h+.022+.77*(2*GAP+.1),.05,.6);
  put(S,mug(),-.95,1.0,0,-.15,.68)}
 else{const h=1.3;put(S,block(1.7,h,1.3,c),1.7,-.5,h/2);const t=towelOnBlock(1.1,1.0,{W:1.3,tag:[.1,.5,.5,.72]});t.position.set(1.7,h,.15);S.add(t);put(S,mug(),1.7,-.4,h+.022,-.2,.72);
  const z=lean(S,plate(),-1.3,-1,1.4,[-1.3,.5],.2);put(S,block(1.2,1.4,.5,c),-1.3,z-.25,.7);put(S,stack(3),-1.45,.75,0,0,.95);put(S,bowl({lite:true}),.37,.85,0,.05,.68)}}
