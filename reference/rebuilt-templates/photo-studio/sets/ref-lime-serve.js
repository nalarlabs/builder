// Padel shop study: three sheets of products, a close opening picture, ten small court pictures in one, a court at low light.
import { T, mat, mesh, SIZE, boot, canvas, normalFrom, noise, rr, R } from '../kit.js';
import { WebGLPathTracer } from 'three-gpu-pathtracer';
import { cap } from '../models/street-extra.js';
import { racket, ball, can, mailer, racketCase, LIME } from '../models/ref-lime-serve.js';
SIZE.wide=[2400,1200];SIZE.hero=[2400,1600];SIZE.product=[1200,1800];
const setScene=WebGLPathTracer.prototype.setScene;WebGLPathTracer.prototype.setScene=function(S,...a){if(S.userData.light)S.environment=S.userData.light;const t=new Set();S.traverse(o=>{const m=o.material;if(m&&!Array.isArray(m))for(const k in m)if(m[k]?.isTexture)t.add(m[k].uuid)});const n=t.size<9?1536:t.size<17?1024:768;this.textureSize.set(n,n);return setScene.call(this,S,...a)};
const at=(o,p,r=[0,0,0],s=1)=>{const g=new T.Group();g.add(o);g.position.set(...p);g.rotation.set(...r);g.scale.setScalar(s);return g};
const soft=(S,p,w,h,k,to=[0,0,0])=>{const x=mesh(new T.PlaneGeometry(w,h),mat({color:'#000',emissive:new T.Color('#fffaf4'),emissiveIntensity:k,side:T.DoubleSide}),p);x.lookAt(...to);S.add(x)};
const ground=(S,c,z=-.2)=>S.add(mesh(new T.PlaneGeometry(60,40),mat({color:c,roughness:.95}),[0,0,z]));
const front={backdrop:false,leaves:false,sunPower:0,cam:[0,0,29],look:[0,0,0],fov:14,fStop:16,fill:.5,exposure:.8};
export const DROP={jade:{face:'#9fbd9c',frame:'#5b7268'},sand:{face:'#d2b9a4',frame:'#83898e'},rose:{face:'#e2ab92',frame:'#dba08b'}};
export const ROUND={blue:{face:'#1547b4',frame:'#1547b4',collar:'#4fb2ea',strap:'#1e55c4'},green:{face:'#0fb552',frame:'#0fb552',collar:'#0a9c45',strap:'#12b856'},orange:{face:'#f0630e',frame:'#f0630e',collar:'#f58a1c',strap:'#ee5a14'}};
const three=(kind,cs,shape)=>({...front,wall:'#c8c4c1',build(S){ground(S,'#c5c1be');soft(S,[-9,8,9],9,7,7);soft(S,[12,-2,14],6,10,1.2);cs.forEach((c,i)=>S.add(at(racket({kind,...c,strapShape:shape,sway:[1.15,.8,1][i]}),[(i-1)*4.72,shape==='down'?-.82:-1.18,0])))}});
const cellX=i=>(i%5-2)*4.8,cellY=i=>i<5?4:-4;
let turfN;const turf=()=>turfN||(turfN=normalFrom(1024,1024,(c,w,h)=>{c.fillStyle='#777';c.fillRect(0,0,w,h);for(let i=0;i<42000;i++){c.strokeStyle=`rgba(${R()<.5?0:255},${R()<.5?0:255},${R()<.5?0:255},.35)`;const x=R()*w,y=R()*h,a=R()*7;c.beginPath();c.moveTo(x,y);c.lineTo(x+Math.cos(a)*9,y+Math.sin(a)*9);c.stroke()}},2.2));
// soft studio lamps far away, drawn into the surroundings: much less grain than glowing planes. [direction, half size in radians, strength]
const lamps=(S,fill,L)=>{const w=1024,h=512,d=new Float32Array(w*h*4),v=new T.Vector3(),D=L.map(([p,a,k])=>[new T.Vector3(...p).normalize(),a,k]);for(let y=0;y<h;y++)for(let x=0;x<w;x++){const th=(1-(y+.5)/h)*Math.PI,ph=((x+.5)/w-.5)*Math.PI*2;v.set(Math.cos(ph)*Math.sin(th),Math.cos(th),Math.sin(ph)*Math.sin(th));let q=fill;for(const [p,a,k] of D)q+=k*(1-T.MathUtils.smoothstep(v.angleTo(p),a*.8,a));const i=(y*w+x)*4;d[i]=q;d[i+1]=q*.985;d[i+2]=q*.97;d[i+3]=1}
 const t=new T.DataTexture(d,w,h,T.RGBAFormat,T.FloatType);t.mapping=T.EquirectangularReflectionMapping;t.minFilter=t.magFilter=T.LinearFilter;t.wrapS=T.RepeatWrapping;t.needsUpdate=true;S.userData.light=t};
// blue court with a net and a hedge
const court=S=>{
  const m=mat({color:'#1d5fc0',roughness:.95,normalMap:turf()});turf().wrapS=turf().wrapT=T.RepeatWrapping;turf().repeat.set(14,14);S.add(mesh(new T.PlaneGeometry(90,90),m,[0,0,-15],[-Math.PI/2,0,0]));
  const w=mat({color:'#f4f3ee',roughness:.95});S.add(mesh(new T.PlaneGeometry(.34,40),w,[1.9,.006,-6],[-Math.PI/2,0,.18]),mesh(new T.PlaneGeometry(60,.34),w,[0,.007,-4.4],[-Math.PI/2,0,0]));
  // net
  const net=canvas(1024,256,(g,W,H)=>{g.clearRect(0,0,W,H);g.strokeStyle='#16181a';g.lineWidth=3;for(let x=0;x<=W;x+=16){g.beginPath();g.moveTo(x,0);g.lineTo(x,H);g.stroke()}for(let y=0;y<=H;y+=16){g.beginPath();g.moveTo(0,y);g.lineTo(W,y);g.stroke()}});net.wrapS=T.RepeatWrapping;net.repeat.set(5,1);
  S.add(mesh(new T.PlaneGeometry(44,8.2),mat({map:net,transparent:true,side:T.DoubleSide,roughness:.9}),[0,4.4,-17]),mesh(new T.BoxGeometry(44,.6,.1),w,[0,8.7,-17]));
  // hedge behind the court
  const hg=mat({color:'#24421f',roughness:1}),hl=mat({color:'#3a6230',roughness:1}),ig=new T.IcosahedronGeometry(1,2);for(let i=0;i<1100;i++){const x=mesh(ig,i%3?hg:hl,[rr(-34,34),rr(0,9),rr(-36,-33)],[R()*6,R()*6,0]);x.scale.setScalar(rr(.4,1.1));S.add(x)}};
// close view of one racket for the opening: neutral grey, lighter to the right, warm light inside the opening
const view=(cam,look,focus,tilt,fov=7.2,more={},wall=[.485,.515,'#77787a','#a3a3a5'])=>({backdrop:false,leaves:false,sunPower:0,wall:'#9a9a9a',cam,look,fov,fStop:2,focus,fill:.5,exposure:.84,build(S){const d=new T.Vector3(...look).sub(new T.Vector3(...cam)).normalize(),g=mesh(new T.PlaneGeometry(80,80),mat({color:'#fff',roughness:.95,map:canvas(8192,16,(c,w,h)=>{const q=c.createLinearGradient(w*wall[0],0,w*wall[1],0);q.addColorStop(0,wall[2]);q.addColorStop(1,wall[3]);c.fillStyle=q;c.fillRect(0,0,w,h)})}),[look[0]+d.x*11,look[1]+d.y*11,d.z*11]);g.lookAt(...cam);S.add(g);
  lamps(S,.5,[[[-8,9,7],.3,6],[[9,5,6],.34,3.4],[[1,10,4],.26,4]]);S.add(at(racket({...DROP.sand,frame:'#7b808a',face:'#a18c7e',lip:'#e6c3ae',hole:'#5a5c63',res:2600,...more}),[0,0,0],[0,0,tilt]))}});
// a plain cap: one cloth for all its parts, and no stitches where the crown turns away from the camera, so the outline stays smooth
const plainCap=(color,thread,turn)=>{const g=cap({color,thread,curve:.42}),I=g.children[0];let cloth;g.traverse(o=>{if(o.isMesh&&o.material.map)o.material=cloth||(cloth=o.material)});
 const view=new T.Vector3(0,.2,1).applyAxisAngle(new T.Vector3(0,1,0),-turn).applyAxisAngle(new T.Vector3(1,0,0),-I.rotation.x).normalize(),n=new T.Vector3();
 for(const q of I.children.filter(o=>o.isGroup).slice(0,10))for(const e of [...q.children]){const p=e.position;n.set(p.x/.38,p.y/.64,p.z/.5).normalize();if(n.dot(view)<.38)q.remove(e)}
 g.rotation.y=turn;return g};
const scenes={
 'ref-lime-serve-caps':{wall:'#c4c1bf',leaves:false,sunPower:0,cam:[0,6.2,29],look:[0,1.55,0],fov:14,fStop:16,fill:.52,exposure:.8,build(S){soft(S,[-9,11,8],9,7,8,[0,1,0]);
  [['#c4ad9a','#dccbbb'],['#86ada6','#b4cfc9'],['#d39d89','#ebc5b6']].forEach(([c,t],i)=>S.add(at(plainCap(c,t,-.62+(i-1)*.16),[(i-1)*4.75+[.46,.42,.31][i],0,0],[0,0,0],1.88)))}},
 'ref-lime-serve-drop-wide':three('drop',[DROP.jade,DROP.sand,DROP.rose],'side'),
 'ref-lime-serve-round-wide':three('round',[ROUND.blue,ROUND.green,ROUND.orange],'down'),
 'ref-lime-serve-kit-wide':{wall:'#c4c1bf',leaves:false,sunPower:0,cam:[0,6.2,29],look:[0,1.55,0],fov:14,fStop:16,fill:.52,exposure:.8,build(S){soft(S,[-9,11,8],9,7,8,[0,1,0]);
  S.add(at(racketCase(),[-4.75,3.28,.05],[Math.PI-.17,Math.PI,.1],.94));S.add(at(ball({rot:[.3,.5,.2]}),[-3.2,.32,.9]),at(ball({rot:[1.2,.2,.8]}),[-3.72,.32,1.45]));S.add(mesh(new T.BoxGeometry(1.7,2,.8),mat({color:'#c4c1bf',roughness:.92}),[-4.75,1,-1.35]));
  S.add(at(mailer(),[0,0,0],[0,0,0],1.12));for(let j=0;j<2;j++)for(let i=0;i<4;i++)S.add(at(can({color:'#a9b3bb',h:1.28,r:.3}),[(i-1.5)*.64,.3,(j-.5)*.58]));
  for(let i=0;i<4;i++)S.add(at(can({}),[3.42+i*.88,0,0],[0,[-.08,-.2,-.12,-.24][i],0],.95))}},
 'ref-lime-serve-hero':view([-2.6,3.6,9.6],[.12,.8,0],[-.1,.7,.19],-.13,6.2),
 // all six rackets filling the picture, for the close product photos
 get 'ref-lime-serve-near'(){SIZE.hero=[3000,3000];return {...front,wall:'#c8c4c1',cam:[0,0,60],fov:8.45,build(S){ground(S,'#c5c1be');lamps(S,.5,[[[-9,8,9],.3,7],[[12,-2,14],.25,1.2]]);[DROP.jade,DROP.sand,DROP.rose,ROUND.blue,ROUND.green,ROUND.orange].forEach((c,i)=>{const o=i>2;S.add(at(racket({kind:o?'round':'drop',...c,strap:null,long:o?1.18:.8}),[(i%3-1)*2.95,(o?-2.21:2.21)-1.42,0]))})}}},
 // second picture of the middle cards: the racket on a sunny court, and on a dark court at night
 'ref-lime-serve-scene-1':{wall:'#7fa9d6',backdrop:false,leaves:false,cam:[0,2.3,13],look:[.1,1.9,0],fov:29,fStop:.5,focus:[0,2,2.75],sun:[1.3,.75,.5],sunPower:900,fill:.55,exposure:.72,build(S){court(S);S.add(at(racket({...DROP.sand}),[.3,1.2,2.75],[-.3,.12,.3],1));S.add(at(ball({rot:[.5,.3,.2]}),[-1.5,.32,3.2]),at(ball({color:'#f1efe6',rot:[1.2,.8,.2]}),[-2.05,.32,1.5]),at(ball({rot:[2,.3,1]}),[2.05,.32,.9]))}},
 'ref-lime-serve-scene-2':{wall:'#0b1116',backdrop:false,leaves:false,cam:[0,2.2,13],look:[.1,1.9,0],fov:29,fStop:.45,focus:[0,2,2.75],sunPower:0,fill:.12,exposure:1.02,build(S){const t=turf();t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(14,14);S.add(mesh(new T.PlaneGeometry(90,90),mat({color:'#1c4a63',roughness:.95,normalMap:t}),[0,0,-15],[-Math.PI/2,0,0]));
  const w=mat({color:'#e9e8e2',roughness:.95}),post=mat({color:'#56636b',roughness:.4,metalness:.6});S.add(mesh(new T.PlaneGeometry(.3,50),w,[-1.7,.006,-8],[-Math.PI/2,0,-.2]),mesh(new T.PlaneGeometry(60,.3),w,[0,.007,-3.6],[-Math.PI/2,0,0]));
  // glass wall: dark, shiny, held by thin posts
  S.add(mesh(new T.PlaneGeometry(60,12),mat({color:'#16303c',roughness:.12,clearcoat:1,clearcoatRoughness:.05}),[0,6,-9]));for(const x of [-7.4,-3.1,1.2,5.5])S.add(mesh(new T.BoxGeometry(.16,12,.16),post,[x,6,-8.9]));S.add(mesh(new T.BoxGeometry(60,.16,.16),post,[0,5.6,-8.9]));
  for(const [x,y] of [[-3.7,6.5],[-2.95,6.5],[2.8,6.1],[3.5,6.1]])S.add(mesh(new T.CircleGeometry(.26,40),mat({color:'#000',emissive:new T.Color('#f3f7ff'),emissiveIntensity:4}),[x,y,-8.7]));
  lamps(S,.1,[[[-6,8.5,6.3],.16,34],[[8,5.5,-5.7],.22,20]]);
  S.add(at(racket({...ROUND.green,kind:'round',strapShape:'side',sway:.9}),[.3,1.2,2.75],[-.3,-.12,.3],1));S.add(at(ball({rot:[.5,.3,.2]}),[-1.2,.32,3.3]),at(ball({rot:[1.2,.8,.2]}),[1.9,.32,1.2]))}},
 'ref-lime-serve-courts':{backdrop:false,leaves:false,wall:'#888888',cam:[0,0,65],look:[0,0,0],fov:14,fStop:16,sun:[-.75,.8,1.3],sunPower:620,fill:.5,exposure:.72,build(S){
  const F=['#2263c4','#4a8f45','#c46a45','#dedad3','#2263c4','#d9c3ad','#dcf500','#2f7d54','#3b4148','#c46a45'];
  F.forEach((c,i)=>{const m=mat({color:c,roughness:.95});if([0,1,2,4,7,9].includes(i)){m.normalMap=turf()}S.add(mesh(new T.BoxGeometry(4.8,8,.2),m,[cellX(i),cellY(i),-.3]))});
  const put=(i,o,p=[0,0,0],r=[0,0,0],s=1)=>S.add(at(o,[cellX(i)+p[0],cellY(i)+p[1],p[2]],r,s)),stripe=(i,p,w,h,a=0)=>put(i,mesh(new T.PlaneGeometry(w,h),mat({color:'#f4f3ee',roughness:.95})),[p[0],p[1],-.192],[0,0,a]);
  stripe(0,[-.9,0],.22,8);put(0,racket({...ROUND.orange,kind:'round',res:900,strapShape:'down'}),[.2,-1,0],[0,0,-.35],.98);put(0,ball({rot:[.2,.3,0]}),[-1.3,2.5,.12]);
  stripe(1,[0,1.5],4.8,.22);put(1,racket({...DROP.rose,res:900}),[.15,1.2,0],[0,0,2.7],.98);put(1,ball({}),[1.55,2.5,.12]);put(1,ball({rot:[1,1,0]}),[1.5,-2.2,.12]);
  for(const [x,y,a] of [[-.6,1.7,.2],[.5,1.1,1],[-.9,.5,2],[.2,.1,3],[1.2,-.1,.7],[-.6,-.8,1.5],[.6,-1.1,2.4],[-1.4,-1.7,.4],[.1,-2,1.1],[1.3,-1.8,2]])put(2,ball({rot:[a,a*2,0]}),[x*1.05,y*1.2,.12]);
  put(3,racket({...DROP.jade,res:900}),[-.72,-.7,0],[0,0,.25],.86);put(3,racket({...DROP.sand,res:900}),[.5,-1.6,.38],[0,0,-.22],.86);
  stripe(4,[0,0],.22,8);stripe(4,[0,-1.2],4.8,.22);put(4,ball({rot:[.1,.2,.4]}),[.9,1.1,.12]);
  put(5,racketCase(),[-.15,1.2,.25],[0,0,Math.PI+.3],.8);
  put(6,racket({...ROUND.blue,kind:'round',res:900,strapShape:'down'}),[-.1,-.7,0],[0,0,.3],1);put(6,ball({color:'#f1efe6'}),[1.3,-1.9,.12]);
  stripe(7,[1.3,0],.22,8,.0);put(7,racket({...DROP.sand,res:900}),[.25,-1,0],[0,0,.5],.92);for(const [x,y] of [[1.5,-1.1],[1.75,.9],[-1.6,-2.4]])put(7,ball({rot:[x,y,1]}),[x,y,.12]);
  put(8,racket({...ROUND.green,kind:'round',res:900,strapShape:'down'}),[0,-.75,0],[0,0,-.18],1);
  put(9,can({}),[-.7,-.9,.2],[0,0,.5]);put(9,can({color:'#a9b3bb'}),[.9,-1.2,.2],[0,0,-.15]);put(9,ball({rot:[.4,.2,0]}),[-.5,1.9,.12]);put(9,ball({rot:[1.4,2,0]}),[.5,2.3,.12])}},
 'ref-lime-serve-evening':{wall:'#7fa9d6',backdrop:false,leaves:false,cam:[0,2.1,13],look:[.3,1.75,0],fov:30,fStop:.4,focus:[-2,.8,1.8],sun:[1.3,.75,.5],sunPower:900,fill:.55,exposure:.72,build(S){
  court(S);
  const r1=racket({...DROP.jade,res:1400});S.add(at(r1,[-.8,1.2,2.75],[-.4,0,.3],1));S.add(at(racket({...DROP.rose,res:1400}),[3.3,.2,2.1],[-Math.PI/2,0,.75],1));S.add(at(ball({color:'#f1efe6',rot:[.5,.3,.2]}),[1.75,.32,3.1]));
  const P=[[-4.2,0,0],[-3.5,0,.1],[-2.8,0,0],[-2.1,0,.05],[-1.4,0,.1],[-3.85,0,.65],[-3.15,0,.72],[-2.45,0,.66],[-1.75,0,.7],[-3.5,0,1.32],[-2.75,0,1.36],[-3.85,1,.3],[-3.15,1,.34],[-2.45,1,.3],[-1.76,1,.36],[-3.5,1,.95],[-2.8,1,.98],[-2.1,1,.95],[-3.45,2,.5],[-2.78,2,.55],[-2.12,2,.5],[-3.1,3,.6],[-2.45,3,.55],[-2.75,4,.55]];
  P.forEach(([x,l,z],i)=>S.add(at(ball({color:i%4===1?'#dff04a':'#f1efe6',rot:[i*1.3,i*.7,i*2.1]}),[x,.32+l*.53,z])));S.add(at(ball({rot:[.4,2,0]}),[2.3,.71,1.05]))}},
 // two more close views of the same racket: the opening fades between them
 'ref-lime-serve-hero-b':view([4.2,4.6,8.6],[.02,1.25,0],[0,1,.19],.12),
 // the first picture: the racket leans to the right, the left third stays empty
 'ref-lime-serve-lean':{...view([-6,1.7,8.2],[0,.9,0],[.12,.34,.19],-.5,8.9,{side:[.75,.96,'Court Two  —  Pointed head  —  Medium balance','#b4b8bf',.44]},[.478,.512,'#87888a','#bcbcbe']),fStop:.36},
 'ref-lime-serve-hero-c':view([-9.4,3.2,5.2],[-.42,2.35,0],[-.9,2.3,.19],-.2,8.4),
 // phone opening: three whole rackets and white balls in the air
 'ref-lime-serve-float':{backdrop:false,leaves:false,sunPower:0,wall:'#c8c4c1',cam:[0,0,45],look:[0,0,0],fov:14,fStop:8,focus:[0,0,.6],fill:.55,exposure:.82,build(S){ground(S,'#c9c5c2',-2.6);soft(S,[-10,12,13],10,8,8);soft(S,[12,-3,14],6,10,1.4);const w='#f1efe6';
  // the two lines of the headline sit between the upper pair and the lower one, on empty ground
  S.add(at(racket({...DROP.sand,strap:null}),[-2.42,4.78,.2],[-.22,.34,3.46],.89),at(racket({face:'#4f7a62',frame:'#2f4f42'}),[3.0,1.42,.2],[.12,-.62,.66],.88),at(racket({...DROP.rose}),[-.75,-3.38,.3],[-.22,.4,-.47],.86));
  S.add(at(ball({color:w,rot:[.4,.4,.2]}),[2.3,4.75,.4],[0,0,0],.95),at(ball({color:w,rot:[1.2,.3,.6]}),[1.75,-3.5,.8],[0,0,0],1),at(ball({color:w,rot:[.2,1.7,.4]}),[-2.2,-1.9,-.6],[0,0,0],.8))}},
 // newsletter: dark court from above, everything on the right, room for words on the left
 'ref-lime-serve-dusk':{backdrop:false,leaves:false,wall:'#20302a',cam:[0,-3,40],look:[0,0,0],fov:14,fStop:16,sun:[1.5,.7,.8],sunPower:520,fill:.35,exposure:.7,build(S){const t=turf();t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(5,4);S.add(mesh(new T.PlaneGeometry(40,26),mat({color:'#2f5a49',roughness:.95,normalMap:t}),[0,0,-.2]));S.add(mesh(new T.PlaneGeometry(.24,26),mat({color:'#d9d8d2',roughness:.95}),[-9.6,0,-.19],[0,0,-.22]));
  S.add(at(racket({...DROP.sand}),[10,-.2,.02],[0,0,2.68],1.25));for(const [x,y] of [[6.9,3.4],[1.6,-3.7],[-6.4,-3.1]])S.add(at(ball({color:'#f1efe6',rot:[x,y,1]}),[x,y,.16],[0,0,0],1.1))}},
};
boot(scenes);
// the phone opening is tall and the newsletter picture is low and wide
const start=window.start,OWN={'ref-lime-serve-float':[1200,2264],'ref-lime-serve-dusk':[2400,1000],'ref-lime-serve-caps':[3600,1800]};window.start=(n,...a)=>{SIZE.hero=OWN[n]||[2400,1600];return start(n,...a)};
