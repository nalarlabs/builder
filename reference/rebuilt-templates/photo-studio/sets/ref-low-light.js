// Outdoor furniture study: dusk by the water, hammock in tall grass, a bean bag in a dark room, samples on a table, terrace, products on a pale ground.
import { T, mat, mesh, SIZE, boot, canvas, normalFrom, noise, lathe, prof, R, rr, stoneN } from '../kit.js';
import { put, mug, cloud, sm } from '../models/home.js';
import { plasterMat, wall, floor, frond, cyl } from '../models/home-extra.js';
import { timber, limb, lounge, sideTable, group, at, linen } from '../models/c-new.js';
import { hammock, beanbag, lounger, daybed, pouf, sample, grass, tree, sky } from '../models/ref-low-light.js';
SIZE.wide=[1920,1280];
const RUST='#8f4020',SAND='#d3cabb',OCHRE='#a8752c';
const dark=()=>timber('#7d3f20','#3a180a'),teak=()=>timber('#b0733f','#6a3817');
const cup=()=>mug({glazeTop:'#efe7d6',glazeBottom:'#cfc3ae',ink:'#4a3d31',brand:{main:'Nalar',sub:'',m:.7,y:.7}});
// --- dusk
const duskSky=(g,w,h)=>{const q=g.createLinearGradient(0,0,0,h);q.addColorStop(0,'#1c130d');q.addColorStop(.4,'#3a2616');q.addColorStop(.62,'#5c3c1e');q.addColorStop(.8,'#a87338');q.addColorStop(1,'#b98a4e');g.fillStyle=q;g.fillRect(0,0,w,h);
 const sx=w*.478,sy=h*.79;g.save();for(let i=0;i<170;i++){const x=R()*w,y=h*(.15+.7*R()),r=rr(40,190);g.save();g.translate(x,y);g.scale(3.4,.42);const c=g.createRadialGradient(0,0,0,0,0,r),near=Math.hypot(x-sx,(y-sy)*1.5)<w*.2;const k=R()<.62?'14,9,6':near?'255,206,120':'150,92,44';c.addColorStop(0,`rgba(${k},.3)`);c.addColorStop(1,`rgba(${k},0)`);g.fillStyle=c;g.fillRect(-r,-r,2*r,2*r);g.restore()}g.restore();
 let s=g.createRadialGradient(sx,sy,0,sx,sy,w*.17);s.addColorStop(0,'#fff8e0');s.addColorStop(.05,'#ffeab4');s.addColorStop(.12,'#ffc77090');s.addColorStop(.45,'#ee963450');s.addColorStop(1,'#e0801800');g.fillStyle=s;g.fillRect(0,0,w,h);
 for(let L=0;L<3;L++){g.fillStyle=g.strokeStyle=['#33200f','#1a1009','#0a0705'][L];const top=x=>h*[.915,.93,.955][L]-(.5+.5*Math.sin(x/w*(9+L*4)+L*2)*Math.sin(x/w*23+L))*h*[.07,.075,.05][L];g.beginPath();g.moveTo(0,h);for(let x=0;x<=w;x+=6)g.lineTo(x,top(x)+rr(-4,4));g.lineTo(w,h);g.fill();
  for(let i=0;i<9000;i++){const x=R()*w,y=top(x)+rr(-.012,.03)*h*R(),r=rr(1,3.2);g.beginPath();g.ellipse(x,y,r*1.5,r,R()*3,0,7);g.fill()}for(let i=0;i<260;i++){const x=R()*w,y=top(x),k=rr(4,34);for(let j=0;j<k*3;j++){const t=R();g.beginPath();g.ellipse(x+rr(-1,1)*k*.42*Math.sin(t*3.1),y+6-t*k*1.5,rr(1.5,4),rr(1,3),R()*3,0,7);g.fill()}}}};
const water=()=>{const n=normalFrom(1024,1024,(g,w,h)=>{g.fillStyle='#808080';g.fillRect(0,0,w,h);for(let i=0;i<1500;i++){const x=R()*w,y=R()*h,l=rr(30,190);g.fillStyle=`rgba(${R()<.5?'0,0,0':'255,255,255'},${rr(.03,.12)})`;for(const X of [x,x-w])  {g.beginPath();g.ellipse(X,y,l,rr(2,7),0,0,7);g.fill()}}g.filter='blur(3px)';g.drawImage(g.canvas,0,0);g.filter='none'},1.1);n.wrapS=n.wrapT=T.RepeatWrapping;n.repeat.set(9,16);const m=mesh(new T.PlaneGeometry(90,60),mat({color:'#0b0a08',roughness:.05,normalMap:n,normalScale:new T.Vector2(.55,.55)}),[0,0,-14],[-Math.PI/2,0,0]);return m};
// --- products on a pale ground
const cuts={wall:'#f3f1ed',leaves:false,sun:[-1.1,2.1,1.5],sunPower:330,fill:1.05,exposure:.86,cam:[0,2.6,22],look:[0,.95,0],fov:17.2,fStop:16};
// --- grass land
const dune=(x,z)=>.22*Math.sin(x*.45+1)+.16*Math.sin(z*.6+x*.3)+(z<-4?(-z-4)*.05:0);
boot({
 'ref-low-light-dusk-wide':{wall:'#0a0705',backdrop:false,leaves:false,sun:[-.1,.35,-1],sunPower:0,fill:.05,exposure:1.02,cam:[0,1.75,9],look:[0,2.25,-10],fov:34,fStop:8,focus:[0,1,-2],seed:11,build(S){S.add(sky(duskSky,1.25,[80,34],[0,16.2,-42],[4096,2048]),water());
  const br={depth:7,leaves:.95,leafS:.05};S.add(tree({...br,at:[-2.75,-.5,2.4],dir:[.12,1,-.05],len:1.75,r:.17,bend:.3}),tree({...br,at:[-3.1,2.7,3.2],dir:[1,.22,-.05],len:1.35,r:.085,spread:.85}),tree({...br,at:[-3.2,3.5,3.4],dir:[1,-.02,0],len:1.5,r:.07,spread:.8}),tree({...br,at:[3.25,-.5,1.6],dir:[-.1,1,0],len:1.9,r:.15}),tree({...br,at:[3.3,3.7,3],dir:[-1,-.05,0],len:1.4,r:.08,spread:.9}));
  const bank=(x,z)=>.32-.11*Math.pow(Math.max(0,-z-.6),1.2)+.05*Math.sin(x*2+z)+.05*Math.abs(x)-.0;const bg=new T.PlaneGeometry(20,7,120,50);bg.rotateX(-Math.PI/2);bg.translate(0,0,1.6);const p=bg.attributes.position;for(let i=0;i<p.count;i++)p.setY(i,bank(p.getX(i),p.getZ(i))-.12);bg.computeVertexNormals();S.add(mesh(bg,mat({color:'#1a130c',roughness:1})));
  S.add(grass({n:9000,spot:()=>{const x=rr(-8,8),z=rr(-1.8,3.5);return [x,z,Math.abs(x-1.7)<2.2&&z>-1&&z<1?.35:1]},y:(x,z)=>bank(x,z)-.12,h:[.2,.75],cols:['#2a1d10','#3a2814','#1a130b','#4a3418'],w:.007}));
  put(S,hammock({cloth:'#c9b496',wood:timber('#4a2816','#1f0d05')}),1.75,-.1,.2,.28,.66)}},
 'ref-low-light-field-wide':{wall:'#b9b6ba',backdrop:false,leaves:false,sun:[-1.5,.62,.75],sunPower:900,fill:.62,exposure:.8,cam:[0,1.75,12],look:[.35,1.75,0],fov:27,fStop:3.2,focus:[-.8,1.2,.4],seed:5,build(S){
  S.add(sky((g,w,h)=>{const q=g.createLinearGradient(0,0,0,h);q.addColorStop(0,'#8f9099');q.addColorStop(.7,'#b7b2b0');q.addColorStop(1,'#d6c8b6');g.fillStyle=q;g.fillRect(0,0,w,h);for(let i=0;i<150;i++){const x=R()*w,y=h*(.3+.68*R()),r=rr(60,260);g.save();g.translate(x,y);g.scale(2.4,.55);const c=g.createRadialGradient(0,0,0,0,0,r),k=R()<.5?'108,108,120':'214,206,200';c.addColorStop(0,`rgba(${k},.17)`);c.addColorStop(1,`rgba(${k},0)`);g.fillStyle=c;g.fillRect(-r,-r,2*r,2*r);g.restore()}},.95,[70,34],[0,14,-32]));
  const g=new T.PlaneGeometry(44,40,160,140);g.rotateX(-Math.PI/2);g.translate(0,0,-9);const p=g.attributes.position;for(let i=0;i<p.count;i++)p.setY(i,dune(p.getX(i),p.getZ(i)));g.computeVertexNormals();S.add(mesh(g,mat({color:'#7a5c30',roughness:1})));
  const near=(x,z)=>Math.hypot((x+.8)/2.3,(z-.1)/1.05);S.add(grass({n:62000,spot:()=>{const z=9.5-Math.pow(R(),.8)*24,x=rr(-1,1)*(1.8+(12-z)*.42);const d=near(x,z);return [x,z,d<1?.42:d<1.35?.7:1]},y:dune,h:[.5,1.25],w:.0052}));
  put(S,hammock({wood:dark(),cloth:'#b9b0a0',pillow:'#d5cdbf'}),-.85,0,.28,.22)}},
 'ref-low-light-bag':{wall:'#0c0a09',backdrop:false,leaves:false,sun:[-1.7,1.05,1.25],sunPower:900,fill:.22,exposure:1.06,cam:[-.2,1.95,10.5],look:[.12,1.4,0],fov:21.5,seed:3,build(S){
  const w=timber('#1c1815','#070504',{rough:.7,light:.12});for(let i=0;i<22;i++)S.add(limb([[-4.6+i*.44,-.1,-1.9],[-4.6+i*.44,7,-1.9]],.425,.06,w,{up:[0,0,1],n:8,round:.01}));const f=timber('#4a2c1a','#1d0d06',{rough:.42});for(let i=0;i<14;i++)S.add(limb([[-6,-.03,-1.8+i*.5],[6,-.03,-1.8+i*.5]],.49,.06,f,{n:8,round:.008}));
  // a wall at the left with a tall opening lets in one band of light
  const b=mat({color:'#0b0908',roughness:1});S.add(mesh(new T.BoxGeometry(.2,9,6),b,[-3.4,4.5,4.35]),mesh(new T.BoxGeometry(.2,9,2),b,[-3.4,4.5,-1.4]),mesh(new T.BoxGeometry(.2,4,8),b,[-3.4,6.2,1]));
  put(S,beanbag({color:RUST,seed:2}),.2,.1,0,-.3,1.06)}},
 'ref-low-light-swatch':{wall:'#2a2421',backdrop:false,leaves:false,sun:[-1.5,.8,-.35],sunPower:900,fill:.3,exposure:.88,cam:[1.2,6.2,5.0],look:[.02,1.02,.06],fov:25,fStop:6,focus:[0,1.05,.2],seed:9,build(S){
  S.add(floor(plasterMat('#4a423b',4,.9)));const t=sideTable({wood:timber('#9a6334','#532a10'),r:1.55,h:1.0,name:false});S.add(t);
  const lay=(c,x,z,ry,y=1.0)=>{const s=sample(c);s.position.set(x,y,z);s.rotation.y=ry;s.scale.setScalar(1.18);S.add(s)};lay('#8b8378',-.62,-.5,.5);lay('#d5cdbd',.1,-.72,.18,1.03);lay('#6f6d42',.72,-.35,-.25);lay('#33302d',-.3,.12,.42,1.065);lay(RUST,.42,.42,.62,1.17)}},
 'ref-low-light-terrace-wide':{wall:'#e4d8c6',backdrop:false,leaves:true,leafAt:[2.6,2.4,-1.4],leafRot:.5,leafScale:.9,leafDist:5,sun:[-1.6,1.35,.95],sunPower:1050,fill:.5,exposure:.78,cam:[0,2.7,15],look:[-.1,1.55,0],fov:22.5,fStop:4,seed:4,build(S){
  S.add(wall(plasterMat('#d9c8b0',5,.8),-2.4),floor(plasterMat('#c9b79c',4,.9)));for(let i=0;i<9;i++)S.add(limb([[-9.6+i*1.15,7.2,-1],[-9.6+i*1.15,7.2,9]],.16,.4,dark(),{n:8,round:.01}));
  put(S,lounger({wood:teak(),color:'#e6dfd3'}),-2.35,.7,0,.32);put(S,daybed({wood:dark(),color:'#d9d0c1',accent:RUST}),2.35,-.1,0,-.16);put(S,sideTable({wood:dark(),r:.5,h:.62,name:false}),.15,1.75);put(S,cup(),.1,1.75,.62,-.3,.22);
  const pt=cyl(.42,.72,'#8c5a3c',{roughness:.9});pt.position.set(-4.55,0,-1.4);S.add(pt);for(let i=0;i<8;i++){const f=frond({L:1.7+R()*.6,color:'#4d5a30',n:22});f.position.set(-4.55,.7,-1.4);f.rotation.y=i/8*6.28+.3;S.add(f)}}},
 'ref-low-light-cuta-wide':{...cuts,build(S){put(S,hammock({wood:dark(),cloth:'#cdc5b7'}),-3.05,0,0,-.42,.78);put(S,beanbag({color:SAND,seed:1}),.15,.1,0,-.5,.98);put(S,pouf({color:OCHRE}),2.2,0,0,0,.88);put(S,sideTable({wood:teak(),r:.62,h:.8,name:false}),3.9,0)}},
 'ref-low-light-cutb-wide':{...cuts,build(S){put(S,lounger({wood:teak(),color:'#d9d2c6'}),-3.1,0,0,.5,.8);put(S,lounge({wood:dark(),seat:'#8b8378',label:false}),0,.1,0,-.5,.96);put(S,daybed({wood:dark(),color:'#d3cbbd',accent:RUST}),3.1,0,0,.38,.8)}},
});
