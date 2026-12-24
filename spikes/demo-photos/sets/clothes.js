// Nalar clothes scenes. The products live in ../models/clothes.js
import { T, RoundedBoxGeometry, mat, mesh, stoneN, plinth, boot } from '../kit.js';
import { foldedTee, hangingTee, knitSet, pouch, rod } from '../models/clothes.js';
const at=(S,o,x,y,z,ry=0,s=1)=>{o.position.set(x,y,z);o.rotation.y=ry;o.scale.setScalar(s);S.add(o);return o};
const slab=(w,h,d,c,r=.05)=>mesh(new RoundedBoxGeometry(w,h,d,8,Math.min(r,h/2.1)),mat({color:c,roughness:.85,normalMap:stoneN()}),[0,h/2,0]);
const red={bg:'#f5efe3',fg:'#c4553a'};
function hang(S,o,x,y,z,ry,s=1){at(S,o,x,y,z,ry,s);const r=rod();r.position.set(0,y+o.userData.rodY*s,z);r.scale.y=1;S.add(r)}
function group(S,wide){const d={detail:1};
 const tee=hangingTee({stripe:red,tag:{lines:['Kaos garis'],fg:'#8f3521'},...d});
 if(wide){hang(S,tee,0,.62,-1.25,.06);at(S,slab(4.7,.35,2.3,'#efe0c8'),0,.175,.35);at(S,knitSet(d),-1.55,.35,.35,.16,.8);at(S,foldedTee(),.08,.35,.55,0,.74);at(S,pouch(d),1.6,.35,.6,-.2,.78)}
 else{hang(S,tee,.55,1.12,-1.3,.08);at(S,plinth(1.0,.5,'#efe0c8'),-.72,0,-.15);at(S,knitSet(d),-.72,.5,-.15,.2,.76);at(S,foldedTee(),-.42,0,1.6,.1,.74);at(S,pouch(d),.98,0,1.0,-.2,.8)}}
boot({
 'clothes-1':{wall:'#d9c3a5',cam:[0,6.5,5.25],look:[0,.15,-.02],exposure:.82,sun:[-1.5,.85,0],leaves:false,build(S){S.add(slab(2.15,.1,2.5,'#efe4d2'));at(S,foldedTee({tag:{lines:['Kaos indigo','Ukuran M'],fg:'#252c58'}}),0,.1,0,.07)}},
 'clothes-2':{wall:'#a9c4bd',cam:[0,1.55,9.2],look:[0,1.42,0],sun:[-1.5,1.15,.85],build(S){hang(S,hangingTee({stripe:red,hem:{bg:'#23262e',fg:'#f6efe2'},tag:{lines:['Kaos garis','Ukuran L'],fg:'#8f3521'}}),0,.15,0,.12)}},
 'clothes-3':{wall:'#e3b59a',cam:[0,3.9,8.2],look:[0,.42,0],fov:22,sun:[-1.4,1.05,.7],build(S){at(S,knitSet(),0,0,0,.22)}},
 'clothes-4':{wall:'#b9c7d6',cam:[0,1.9,8],look:[0,.85,0],fov:21,build(S){at(S,pouch(),0,0,0,-.15)}},
 'clothes':{wall:'#dcc6a8',cam:[0,5.0,12.2],look:[0,1.55,0],fov:24,build(S){group(S)}},
 'clothes-wide':{wall:'#dcc6a8',cam:[0,4.2,11.6],look:[0,1.5,0],fov:21,build(S){group(S,1)}},
});
