// concrete: raw concrete wall and blocks, overcast light, muted colours. Products: ../models/clothes.js and ../models/street-extra.js
import { T, mat, mesh, boot } from '../kit.js';
import { hangingTee } from '../models/clothes.js';
import { cap, foldedHoodie, tote, block, concMat, peg, fit, DIN } from '../models/street-extra.js';
const at=(S,o,x,y,z,ry=0,s=1)=>{o.position.set(x,y,z);o.rotation.y=ry;o.scale.setScalar(s);S.add(o);return o};
const N=(g,x,y,w,h,c,ls=14)=>fit(g,'NALAR',x,y,w,h,c,DIN,ls,700);
const big=c=>(g,w,h)=>{N(g,w*.03,h*.20,w*.94,h*.29,c);g.fillStyle=c;g.fillRect(w*.03,h*.555,w*.94,h*.035);g.fillRect(w*.03,h*.63,w*.30,h*.035)};
const capArt=c=>(g,w,h)=>N(g,w*.15,h*.30,w*.70,h*.40,c,24);
const toteArt=c=>(g,w,h)=>{g.fillStyle=c;g.fillRect(w*.06,h*.12,w*.88,h*.62);g.globalCompositeOperation='destination-out';N(g,w*.115,h*.30,w*.77,h*.26,'#000');g.globalCompositeOperation='source-over'};
// wall of cast panels with tie holes, plus floor
function room(S,{z=-1.5,wall='#a4a9a9',floor='#b1b5b4',px=3.3,py=2.5,x0=0,y0=0}={}){const m=concMat(wall),f=concMat(floor),hole=mat({color:'#4d5152',roughness:1});let k=3;
 for(let i=-1;i<=1;i++)for(let j=0;j<2;j++){const x=x0+i*px,y=y0+j*py,b=block(px-.014,py-.014,.3,m,{sd:k++,r:.014,chip:.5,seg:60});b.position.set(x,y+.007,z-.15);S.add(b);
  for(const a of [-1,1])for(const c of [-1,1]){const h=mesh(new T.CylinderGeometry(.052,.052,.01,40),hole,[x+a*px*.32,y+py/2+c*py*.3,z+.001],[Math.PI/2,0,0]);S.add(h)}}
 const fl=block(20,.3,14,f,{sd:40,chip:0,seg:20});fl.position.set(0,-.3,z+7);S.add(fl);S.add(mesh(new T.PlaneGeometry(40,20),mat({color:'#3a3d3e'}),[0,6,z-.32]))}
// overcast: one very large, soft skylight at the upper left
const sky=(S,o,p=15,x=-6,y=9.5,z=7)=>{const l=new T.RectAreaLight('#eaf2ff',p,6,6);l.position.set(x,y,z);l.lookAt(0,1,0);S.add(l)};
const base={wall:'#a4a9a9',backdrop:false,leaves:false,sun:[-1,1.6,1],sunPower:0,fill:.34,exposure:.82,fov:22};
const tee=(o={})=>hangingTee({color:'#c6cac9',collar:'#b4b9b8',print:(g,w,h)=>{N(g,w*.06,h*.20,w*.88,h*.24,'#23282a');g.fillStyle='#23282a';g.fillRect(w*.06,h*.50,w*.88,h*.026)},label:{bg:'#23282a',fg:'#e9eae8',name:'NALAR',font:DIN},wood:'#3a3d3d',seed:4,...o});
const hood=()=>foldedHoodie({color:'#2f3536',cordColor:'#d5d9d8',art:big('#dfe3e1'),inked:[.02,.98,.19,.67]});
const topi=()=>cap({color:'#64808d',brim:'#5a7480',curve:.3,art:capArt('#f0f2f0')});
const bag=(o={})=>tote({color:'#dcd8cc',art:toteArt('#2b3031'),inked:[.06,.94,.12,.74],...o});
const rail=(S,y,z,x0,x1)=>S.add(mesh(new T.CylinderGeometry(.04,.04,x1-x0,48),mat({color:'#33383a',metalness:.8,roughness:.4}),[(x0+x1)/2,y,z],[0,0,Math.PI/2]));
const hang=(S,t,x,y,z,ry=0,s=1)=>{at(S,t,x,y,z,ry,s);return y+t.userData.rodY*s};
const pegBag=(S,b,x,y,z,s=1)=>{at(S,b,x,y,z+.36,0,s);S.add(Object.assign(peg(.62),{}).translateX(x).translateY(y).translateZ(z))};
// a thick slab leaning on a block, with something lying on it. (x,z) = middle of its front edge
function ramp(S,o,m,x,z,ry,{w=2.2,h=.24,d=2.9,tilt=.36,s=1,oz=0}={}){const G=new T.Group(),I=new T.Group();const b=block(w,h,d,m,{sd:5});b.position.z=-d/2;I.add(b);o.position.set(0,h,-d/2+oz);o.scale.setScalar(s);I.add(o);I.rotation.x=tilt;G.add(I);
 const H=(d-.55)*Math.sin(tilt)-.01,k=block(w*.8,H,.6,m,{sd:9});k.position.z=-(d-.55)*Math.cos(tilt)-.3;G.add(k);G.position.set(x,0,z);G.rotation.y=ry;S.add(G)}
const BL='#bcc0be';
boot({
 'concrete-1':{...base,cam:[0,2.1,9.6],look:[0,1.45,0],build(S,o){room(S,{x0:.9,y0:-.35});sky(S,o);const y=hang(S,tee(),0,.12,-.75,.06,1.08);rail(S,y,-.75,-5,5)}},
 'concrete-2':{...base,cam:[0,2.1,9.6],look:[0,1.45,0],build(S,o){room(S,{x0:-.8,y0:-.35});sky(S,o);pegBag(S,bag(),0,3.12,-1.5)}},
 'concrete-3':{...base,cam:[0,2.9,9.4],look:[0,.86,0],fov:17,build(S,o){room(S,{x0:1.2,y0:-.35});sky(S,o);at(S,block(2.1,.62,1.9,concMat(BL),{sd:2}),0,0,0,.16);at(S,topi(),.12,.62,-.38,-.42)}},
 'concrete-4':{...base,cam:[0,6.3,7.6],look:[0,.42,-.42],fov:21,build(S,o){room(S,{z:-2.2,x0:-1,y0:-.35});sky(S,o);at(S,block(2.4,.3,3.4,concMat(BL),{sd:5}),0,0,-.35,.06);at(S,hood(),0,.3,.12,.06)}},
 'concrete':{...base,cam:[0,3.6,11.8],look:[0,1.86,0],fov:21,build(S,o){room(S,{x0:.7,y0:-.2});sky(S,o);const m=concMat(BL);
  const y=hang(S,tee({detail:1}),-.68,1.62,-1.0,.05,.86);rail(S,y,-1.0,-5,.28);pegBag(S,bag({detail:1}),.88,3.78,-1.5,.82);
  ramp(S,hood(),m,-.60,1.5,.12,{w:1.7,d:2.25,s:.77,oz:.16});at(S,block(1.4,.62,1.7,m,{sd:2}),.98,0,.25,-.14);at(S,topi(),1.03,.62,-.02,-.42,.88)}},
 'concrete-wide':{...base,cam:[0,3.6,11.8],look:[0,1.86,0],fov:21,build(S,o){room(S,{x0:.6,y0:-.2});sky(S,o);const m=concMat(BL);
  const y=hang(S,tee({detail:1}),.02,.98,-1.0,.05,1.06);rail(S,y,-1.0,-5.5,1.1);pegBag(S,bag({detail:1}),2.12,3.62,-1.5,1.05);
  ramp(S,hood(),m,-1.72,1.45,.18,{w:2.1,d:2.7,s:.97,oz:.2,tilt:.4});at(S,block(1.6,.5,1.9,m,{sd:2}),1.05,0,.6,-.15);at(S,topi(),1.08,.5,.28,-.42,1)}},
});
