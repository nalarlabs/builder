// Layout study "wonder": furniture shop. 7 pictures.
import { T, mat, mesh, boot, rr } from '../kit.js';
import { put } from '../models/home.js';
import { plasterMat, wall, windowLight, ballFlower, poster } from '../models/home-extra.js';
import { group, at, timber } from '../models/c-new.js';
import * as F from '../models/ref-gallery-floor.js';
const PI=Math.PI,fl=(m,s=60)=>{const g=new T.PlaneGeometry(s,s),u=g.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,u.getX(i)*s,u.getY(i)*s);const x=mesh(g,m,[0,0,0],[-PI/2,0,0]);x.userData.skip=true;return x};
// studio sheet: two rows of three on one floor, seen from far away. Cell = 3.2 wide.
const TA=12*PI/180,DI=78,sheet=(L)=>({wall:'#e9e7e3',backdrop:false,leaves:false,cam:[0,Math.sin(TA)*DI,Math.cos(TA)*DI],look:[0,0,0],focus:[0,0,0],fStop:900,fov:4.7,sun:[-1.1,2.1,1.5],sunPower:330,fill:.8,exposure:.8,build(S){S.add(fl(mat({color:'#e6e3de',roughness:.95}),90));L.forEach(([o,ry,s=1],i)=>put(S,o(),(i%3-1)*(i<3?3.2:2.7),i<3?-2.6:11.4,0,ry,i<3?s:s*.85))}});
const room={backdrop:false,leaves:false,fStop:9};
const SC={
 'ref-gallery-floor-a-wide':sheet([[()=>F.tub('#d6ccbc'),-.35,1.15],[()=>F.curveSofa('#24386f'),.0,.86],[()=>F.plank(),-.6,1.12],[()=>F.glassTable(),0,1.25],[()=>F.lilac('#75659a'),-.4,1.15],[()=>F.chest(),-.28,1.05]]),
 'ref-gallery-floor-b-wide':sheet([[()=>F.stump(),.5,1.35],[()=>F.rollChair(),-.3,1.2],[()=>F.mushroom('#dccfb8'),0,1.45],[()=>F.slipper(),.42,1.15],[()=>F.pedestal('#dcd6cb'),0,1.02],[()=>F.bed(),-.4,.78]]),
 'ref-gallery-floor-sofa-wide':{wall:'#f0edea',backdrop:false,leaves:false,cam:[0,2.9,17],look:[0,.86,0],focus:[0,.9,.9],fStop:14,fov:12.6,sun:[-1.1,2.2,1.6],sunPower:330,fill:.8,exposure:.8,build(S){S.add(fl(mat({color:'#e9e5df',roughness:.95})));S.add(F.bigSofa('#b5361a'))}},
 'ref-gallery-floor-hero-wide':{...room,wall:'#a4401f',cam:[-.8,1.75,12.5],look:[-.8,1.75,0],focus:[.9,1,.6],fov:22,sun:[-1.5,1.15,1.35],sunPower:900,fill:.36,exposure:.9,build(S){
  S.add(put(new T.Group(),F.niche(1.75,1.75,.55,plasterMat('#a8421f',5,.9),plasterMat('#8e3518',5,.6),-2.2),2.95,0));S.add(fl(plasterMat('#b98d6c',4,.8)));S.add(put(S,F.rug(7.6,7.6,'#cdb08c'),1.4,.6));
  put(S,F.loungeRolls(),.95,.2,.05,.42,1.05);put(S,F.ottoman(),3.5,1.15,.05,-.2,1.0);put(S,F.floorLamp(3.7),-3.0,-.9,0,.1);put(S,F.stump('#b59a78'),-1.75,.7,0,.4,.62);put(S,F.vase('#e9dcc6',.8,.24),-1.7,.7,.96);
  put(S,F.sideboard(2.6,.95),4.9,-1.35);put(S,F.vase('#2a1b15',.9,.3),4.3,-1.3,1.25);S.add(windowLight([.6,1.9,-1],[-1.5,1.15,1.35],{cols:2,rows:2,w:2.3,h:1.7,dist:11,roll:.05,edge:3}))}},
 'ref-gallery-floor-olive-wide':{...room,wall:'#cdbfa6',cam:[.2,2.7,9.6],look:[.1,1.35,0],focus:[-.6,1,1],fov:24,sun:[-1.7,1.15,1.0],sunPower:780,fill:.34,exposure:.88,build(S){
  S.add(wall(plasterMat('#cbbb9e',5,.7),-3.2));S.add(fl(plasterMat('#a68c6c',4,.6)));S.add(put(S,F.rug(9,7,'#cfc2aa',false),0,1));
  put(S,F.modular('#5f5c2a',{n:4,w:1.2,corner:false}),-1.65,.55,0,.32,1.1);put(S,F.sideboard(5.4,1.35),2.3,-2.4);put(S,F.mushroom('#e6dcc8',1.2),1.0,-2.35,1.65,0,.95);put(S,F.books(),3.0,-2.3,1.65,0,1);put(S,F.vase('#5a3424',.5,.36),3.05,-2.3,2.02,0,.8);put(S,F.vase('#d9c9ad',1.1,.3),4.1,-2.35,1.65);
  put(S,F.pedestal('#cdb99b',1.5,F.stone('#c9b595')),2.35,1.9,-.55,0,1);put(S,F.vase('#241812',.35,.42),2.2,1.9,.91,0,.9);put(S,F.books(['#e6dfd2','#94785a'],.8),2.95,1.7,.91,.5,.9);S.add(windowLight([0,1.8,-2],[-1.7,1.15,1.0],{cols:2,rows:2,w:2.3,h:1.7,dist:7,edge:3}))}},
 'ref-gallery-floor-room-wide':{...room,wall:'#d9d3cb',cam:[0,2.5,13.5],look:[0,1.75,0],focus:[0,1,.5],fov:23,sun:[1.7,1.3,1.1],sunPower:620,fill:.8,exposure:.9,build(S){
  S.add(wall(plasterMat('#d6cfc6',5,.5),-3));S.add(fl(plasterMat('#6d5a4c',4,.6)));S.add(put(S,F.rug(7.4,7.4,'#d9d0c2'),-1.6,2.2));put(S,F.curtain(3.6,6.2,'#e9e4da',15),-4.3,-2.7);
  put(S,poster({frame:'#2a1c14',paper:'#efe6d6',c:['#8c4a2c','#c9a04e','#5f6a4a','#2a211c']}),.75,-2.86,2.15,0,.92);put(S,F.curveSofa('#24386f'),.35,-.7,0,0,1.32);put(S,F.glassTable(),-1.75,1.5,.05,0,.75);put(S,F.vase('#8c4a2c',.45,.2),-1.75,1.5,1.3,0,.9);
  put(S,F.stump('#c2a884'),-3.0,-1.2,0,.3,.85);put(S,F.mushroom('#dccfb8'),-3.0,-1.2,1.3,0,.95);put(S,F.rollChair(),3.35,1.3,0,-.7,1.1);
  const m=F.metal('#c9b79a',.3,.9);for(const[x,z,y]of[[-2.15,.2,3.0],[-1.8,.35,2.7]]){S.add(mesh(new T.CylinderGeometry(.012,.012,5,10),m,[x,y+2.9,z]));S.add(mesh(new T.CylinderGeometry(.05,.05,.8,30),m,[x,y,z]))}
  put(S,F.floorLamp(3.4),3.3,-2.0,0,PI);S.add(windowLight([.5,2.2,-2.5],[1.7,1.3,1.1],{cols:3,rows:2,w:1.6,h:1.9,dist:7,edge:3}))}},
 'ref-gallery-floor-dining-wide':{...room,wall:'#b7c2c6',cam:[1.6,3.1,12],look:[.25,1.55,0],focus:[0,1.5,1.5],fov:24,sun:[1.5,1.6,1.3],sunPower:560,fill:.5,exposure:.84,build(S){
  S.add(wall(plasterMat('#c2ccd0',5,1),-4.6));S.add(fl(plasterMat('#bfb4a4',4,1)));put(S,F.curtain(7.2,7.5,'#b5872f',22,{amp:.2}),-2.6,-4.1);put(S,F.dining(5.6),0,-.2,0,0);
  for(let i=0;i<4;i++)for(const s of[-1,1])put(S,F.diner('#4b1f2c'),s*1.28,-2.15+i*1.3,0,-s*PI/2,1);put(S,F.vase('#2f4a58',.85,.34),0,-.9,1.55);for(let i=0;i<9;i++){const a=i/9*7,f=ballFlower({H:1.25+.12*(i%3),r:.17,color:['#b8452a','#fbf0d8','#8c2f2a'][i%3],lx:.42*Math.cos(a),lz:.3*Math.sin(a)});put(S,f,0,-.9,1.75)}put(S,F.vase('#eee6d8',.28,.36),.1,.9,1.55)}},
};
window.SC=SC;window.T3=T;boot(SC);
