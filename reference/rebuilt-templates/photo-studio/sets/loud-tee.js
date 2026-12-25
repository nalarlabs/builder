// loud-tee: poster-loud yellow and orange seamless, direct flash, big prints. Products: ../models/clothes.js and ../models/street-extra.js
import { T, RoundedBoxGeometry, prof, mat, mesh, boot } from '../kit.js';
import { foldedTee, hangingTee } from '../models/clothes.js';
import { cap, sock, fit, FAT } from '../models/street-extra.js';
const at=(S,o,x,y,z,ry=0,s=1)=>{o.position.set(x,y,z);o.rotation.y=ry;o.scale.setScalar(s);S.add(o);return o};
const Y='#ffc800',O='#ff4712',K='#0f0d08',W='#fff6df';
// print 1: rising sun of bars behind a huge name
const sun=(a,b)=>(g,w,h)=>{const cx=w/2,cy=h*.50,R=w*.47;g.save();g.beginPath();g.arc(cx,cy,R,0,7);g.clip();g.fillStyle=a;g.fillRect(0,0,w,h*.40);let y=h*.62;for(let i=0;i<7;i++){g.fillStyle=a;const t=h*(.075-.009*i);g.fillRect(0,y,w,t*.62);y+=t}g.restore();fit(g,'NALAR',w*.015,h*.35,w*.97,h*.255,b)};
// print 2: a jagged burst with the name knocked out in the middle
const burst=(a,b,c)=>(g,w,h)=>{g.fillStyle=a;g.beginPath();const n=18;for(let i=0;i<n*2;i++){const t=i*Math.PI/n,r=(i%2?.375:.495)*w;g[i?'lineTo':'moveTo'](w/2+Math.cos(t)*r,h/2+Math.sin(t)*r)}g.fill();g.save();g.translate(w/2,h/2);g.rotate(-.12);fit(g,'NALAR',-w*.40,-h*.17,w*.80,h*.22,b);fit(g,'CLUB',-w*.24,h*.085,w*.48,h*.12,c);g.restore()};
const lab=(bg,fg)=>({bg,fg,name:'NALAR',font:FAT,size:200});
const capArt=c=>(g,w,h)=>fit(g,'NALAR',w*.09,h*.22,w*.82,h*.52,c);
const hitam=()=>foldedTee({color:'#0f0f10',print:sun(O,Y),label:lab(Y,K)});
const oranye=()=>foldedTee({color:'#ee3d0c',print:burst(K,Y,W),label:lab(K,Y)});
const topi=()=>cap({color:'#100f0e',front:W,brim:O,btn:O,mesh:true,curve:.2,art:capArt(K),thread:'#d9cba6'});
const kaus=(o={})=>sock({color:W,heel:Y,paint:(g,w,h)=>{g.fillStyle=K;g.fillRect(0,0,w,h*.035);g.fillStyle=O;g.fillRect(0,h*.075,w,h*.035);g.fillStyle=K;g.fillRect(0,h*.125,w,h*.035);g.save();g.translate(w*.25,h*.35);g.rotate(-Math.PI/2);fit(g,'NALAR',-h*.175,-w*.11,h*.35,w*.22,K);g.restore();g.fillStyle=Y;g.fillRect(0,h*.875,w,h*.2)},...o});
const kaus2=(o={})=>sock({color:'#141311',heel:Y,seed:4,paint:(g,w,h)=>{g.fillStyle=Y;g.fillRect(0,h*.075,w,h*.035);g.fillRect(0,h*.125,w,h*.035);g.save();g.translate(w*.25,h*.35);g.rotate(-Math.PI/2);fit(g,'NALAR',-h*.175,-w*.11,h*.35,w*.22,Y);g.restore();g.fillStyle=Y;g.fillRect(0,h*.875,w,h*.2)},...o});
const box=(w,h,d,c)=>{const G=new T.Group();G.add(mesh(new RoundedBoxGeometry(w,h,d,6,.02),mat({color:c,roughness:.55}),[0,h/2,0]));return G};
const base={leaves:false,sun:[-.75,1.15,1.0],sunPower:900,fill:.36,exposure:.56,fov:22};
const top={...base,cam:[0,6.9,5.9],look:[0,.12,0]};
const railAt=(S,y,z,x0=-6,x1=6)=>S.add(mesh(new T.CylinderGeometry(.04,.04,x1-x0,48),mat({color:'#1a1712',roughness:.35,metalness:.3}),[(x0+x1)/2,y,z],[0,0,Math.PI/2]));
const hang=(o={})=>hangingTee({color:'#0f0f10',print:sun(O,Y),label:lab(Y,K),wood:'#2a241c',seed:5,detail:1,...o});
// flat paper wall close behind the products, small bend to the floor: shadows stay crisp
function paper(S,c,z=-1.5){const p=[],i=[];prof([[14,0],[z,0,.7],[z,12]],30).forEach(([x,y],k)=>{for(const s of [-14,14])p.push(s,y,x);if(k){const a=k*2;i.push(a-2,a-1,a,a,a-1,a+1)}});const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setIndex(i);g.computeVertexNormals();S.add(mesh(g,mat({color:c,roughness:.9,side:T.DoubleSide})))}
// folded tee on a wedge so that the print faces the camera
function wedge(S,o,c,x,z,ry,{w=1.75,d=2.05,tilt=.5,s=.86}={}){const G=new T.Group(),I=new T.Group(),h=.1,b=box(w,h,d,c);b.position.set(0,0,-d/2);I.add(b);o.position.set(0,h,-d/2+.02);o.scale.setScalar(s);I.add(o);I.rotation.x=tilt;G.add(I);const H=(d-.3)*Math.sin(tilt)-.01,k=box(w*.9,H,.25,c);k.position.set(0,0,-(d-.3)*Math.cos(tilt)-.13);G.add(k);G.position.set(x,0,z);G.rotation.y=ry;S.add(G)}
// sock taped to the wall
function taped(S,o,x,y,z,rz,s){const G=new T.Group(),I=new T.Group();I.rotation.x=Math.PI/2;I.add(o);G.add(I);const p=new T.PlaneGeometry(1.02,.17,90,1),q=p.attributes.position;for(let i=0;i<q.count;i++){const a=Math.min(1,Math.max(0,(.43-Math.abs(q.getX(i)))/.17));q.setZ(i,.008+.205*a*a*(3-2*a))}p.computeVertexNormals();G.add(mesh(p,mat({color:K,roughness:.45,side:T.DoubleSide}),[0,.86,0],[0,0,.05]));G.position.set(x,y,z);G.rotation.z=rz;G.scale.setScalar(s);S.add(G)}
boot({
 'loud-tee-1':{...top,wall:Y,build(S){at(S,hitam(),0,0,0,.09)}},
 'loud-tee-2':{...top,wall:Y,build(S){at(S,oranye(),0,0,0,-.08)}},
 'loud-tee-3':{...top,wall:O,cam:[0,3.9,8.2],look:[0,.38,.12],fov:18,build(S){at(S,topi(),.05,0,-.1,-.32)}},
 'loud-tee-4':{...top,wall:O,look:[0,.05,0],build(S){at(S,kaus({flip:true}),-.35,0,-.1,.36,.88);at(S,kaus2(),.37,0,-.02,-.36,.88)}},
 'loud-tee':{...base,wall:Y,backdrop:false,cam:[0,3.7,11.8],look:[0,1.9,0],fov:21,build(S){paper(S,Y);const t=hang();at(S,t,.42,1.42,-1.1,-.04,1.02);railAt(S,1.42+t.userData.rodY*1.02,-1.1);
  taped(S,kaus({flip:true}),-1.02,2.72,-1.5,.12,.62);at(S,box(1.35,.72,1.2,O),1.0,0,.15,-.12);at(S,topi(),1.02,.72,.15,-.42,.9);wedge(S,oranye(),K,-.68,1.35,.12)}},
 'loud-tee-wide':{...base,wall:Y,backdrop:false,cam:[0,3.7,11.8],look:[0,1.9,0],fov:21,build(S){paper(S,Y);const t=hang();at(S,t,.92,.98,-1.1,-.04,1.25);railAt(S,.98+t.userData.rodY*1.25,-1.1);
  taped(S,kaus({flip:true}),2.82,3.02,-1.5,-.08,.74);at(S,box(1.7,.85,1.5,O),2.32,0,-.05,-.14);at(S,topi(),2.34,.85,-.2,-.40,1.2);wedge(S,oranye(),K,.62,1.3,.08,{s:1.03,w:1.98,d:2.32})}},
});
