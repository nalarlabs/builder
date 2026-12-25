// ref-busy-counter: a dense gadget shop. Three sheets of 12 products on white, one sheet of 6 large ones, a wide speaker with cable wings, a dark picture with a warm glow.
import { T, R, rr, mat, mesh, boot } from '../kit.js';
import { phoneCase, earbuds, earbud, usbCable, propUp, put, rest, center } from '../models/gadgets.js';
import { wallCharger, phoneStand, deskScreen, deskMat, headset, speaker, deskLamp, panel } from '../models/gadgets-extra.js';
import * as M from '../models/ref-busy-counter.js';
const PI=Math.PI,EL=.27,DIST=60,FY=9;
const cam=[0,Math.sin(EL)*DIST,Math.cos(EL)*DIST],fov=2*Math.atan(FY/2/DIST)*180/PI;
const white={leaves:false,backdrop:false,wall:'#ffffff',cam,look:[0,0,0],focus:[0,0,0],fov,fStop:400,sun:[-.55,1.7,.75],sunPower:380,fill:.6,exposure:.74};
// each product is scaled to fit its cell and stands where the camera sees the cell
function sheet(cols,rows,list,fit=.74){return{...white,build(S){S.add(mesh(new T.PlaneGeometry(200,200),mat({color:'#ffffff',roughness:.95}),[0,0,0],[-PI/2,0,0]));
 const C=new T.Vector3(...cam),f=C.clone().negate().normalize(),r=new T.Vector3(1,0,0),u=new T.Vector3().crossVectors(r,f),W=FY*1.5,cw=W/cols,ch=FY/rows;
 list.forEach((it,i)=>{if(!it)return;const [obj,ry=0,k=1]=it,G=new T.Group(),q=new T.Group();q.add(obj);q.rotation.y=ry;G.add(q);G.updateMatrixWorld(true);const b=new T.Box3().setFromObject(G,true),w=b.max.x-b.min.x,h=(b.max.y-b.min.y)*Math.cos(EL)+(b.max.z-b.min.z)*Math.sin(EL),box=Math.min(cw,ch)*fit;
  const sx=(i%cols-(cols-1)/2)*cw,sy=((rows-1)/2-Math.floor(i/cols))*ch-(rows===2&&i<3?.28:0),at=(x,y)=>{const d=f.clone().multiplyScalar(DIST).addScaledVector(r,x).addScaledVector(u,y).normalize();return C.clone().addScaledVector(d,-C.y/d.y)};
  const P=at(sx,sy),s0=Math.min(box/w,box/h)*k,s=s0*P.distanceTo(C)/DIST;
  q.position.set(-(b.min.x+b.max.x)/2,-b.min.y,-(b.min.z+b.max.z)/2);G.scale.setScalar(s);const F=at(sx,sy-(b.max.y-b.min.y)*Math.cos(EL)*s0/2);G.position.copy(F);S.add(G)})}}}
const buds=(c,a,o={})=>{const G=new T.Group(),k={color:c,accent:a,tip:'#3a3d44',face:o.face||c};G.add(earbuds({color:c,accent:a,ink:o.ink||'#6f675d',lidWord:'Nalar',buds:'one',light:'#8fe6b0',...o}));const e=earbud(k);e.position.x+=.95;e.position.z+=.5;G.add(e);return G};
const tilt=(o,a)=>{const G=new T.Group();o.rotation.z=a;G.add(o);return G};
boot({
 'ref-busy-counter-a-wide':sheet(4,3,[
  [headset({color:'#24262b',accent:'#e0493e',glow:'#ffffff',cushion:'#17181b'}),-.6],[headset({color:'#e2d8c6',accent:'#d9a441',glow:'#ffffff',cushion:'#c9b9a2',ink:'#7a6a50'}),-.6],[speaker({color:'#2c62c9',grille:'#16305f',ring:'#e9eef7',accent:'#ffd21e'}),-.4,.9],[speaker({color:'#e0493e',grille:'#5a1714',ring:'#ffe9e2',accent:'#ffffff'}),-.4,.9],
  [M.tube({}),-.15],[M.puck({}),-.3],[buds('#e4e6e7','#aeb4b9'),-.1],[buds('#212329','#e0493e',{inner:'#121317',ink:'#ffffff'}),-.1],
  [buds('#a9ddc8','#ffffff',{ink:'#2d6a55',inner:'#e8f6f0'}),-.1],[buds('#ffb79a','#ffffff',{ink:'#9a4a2c',inner:'#fff0e8'}),-.1],[buds('#c3b2f0','#ffffff',{ink:'#5a45a0',inner:'#f0ebff'}),-.1],[M.radio(),-.25]]),
 'ref-busy-counter-b-wide':sheet(4,3,[
  [M.bank({color:'#17181b',num:'86'}),-.45],[M.boxed(M.bank({color:'#ffd21e',ink:'#111',screen:null}),{}),0],[M.boxed(M.bank({color:'#f26aa8',screen:null}),{a:'#f26aa8',b:'#2a1a5e',ink:'#fff'}),0],[M.boxed(M.bank({color:'#4fae3a',screen:null}),{a:'#4fae3a',b:'#12351c',ink:'#fff'}),0],
  [M.boxed(M.bank({color:'#e0493e',screen:null}),{a:'#e0493e',b:'#ffd9c2',ink:'#fff'}),0],[M.boxed(M.bank({color:'#1b1c20',screen:'num',num:'50'}),{a:'#1b1c20',b:'#ffd21e',ink:'#fff',sub:'20 000 mAh'}),0],[usbCable({color:'#2f4a6d'}),0],[usbCable({color:'#d9dddf',fleck:'#98a3ab',strap:'#24262b'}),0],
  [usbCable({color:'#f08a3c',fleck:'#ffd9b0',strap:'#24262b'}),0],[wallCharger({color:'#dfe3e5',face:'#c9d0d4',word:'Nalar'}),-.45,.95],[wallCharger({color:'#24262b',face:'#1a1b1f',ink:'#ffffff',word:'Nalar'}),-.45,.95],[M.pad(),-.3]]),
 'ref-busy-counter-c-wide':sheet(4,3,[
  [deskLamp({color:'#bfc6ca',accent:'#d9a441',ink:'#555555',power:14}),-.2],[deskLamp({color:'#24262b',accent:'#e0493e',ink:'#ffffff',power:14,side:-1}),.2],[M.mushroom(),0],[M.bulb(),0],
  [M.torch(),-.2],[M.ringLight(),-.25],[phoneStand({phone:phoneCase({color:'#24262b',screen:deskScreen('#5b3df0','#ff7a3c','#ffd9c2')}),word:'Nalar',ink:'#333333',pad:'#e0493e'}),-.5],[M.keyboard({color:'#b9c0c8',key:'#e9ecee',dark:'#7d8894'}),-.2,1.14],
  [M.mouse({color:'#8f9ba7',dark:'#3a424a'}),-.75,.86],[M.hub(),0],[M.fan(),-.35],[phoneCase({color:'#2c62c9',ink:'#ffffff'}),-.35]]),
 'ref-busy-counter-d-wide':sheet(3,2,[
  [M.bank({color:'#101114',edge:'#d9a441',screen:'city',w:.86,h:2.2}),-.38,1.05],[M.boxed(M.tube({color:'#c98a1c',cap:'#2a1a0a',cord:'#fff2d2'}),{a:'#f4efe4',b:'#d99a1f',ink:'#2a1a0a',top:'SPEAKER',sub:'Model T1',pic:'bars'},.92),0,1.04],[(()=>{const G=new T.Group(),a=tilt(M.bank({color:'#4b9be6',num:'92'}),-.5),b=tilt(M.bank({color:'#5b3df0',num:'64'}),-.62);a.position.set(-.35,.5,0);b.position.set(.85,.2,.25);G.add(a,b);return G})(),-.2,1.02],
  [M.mushroom({color:'#8a2f16',base:'#5a1c0c',light:'#ffd08a',power:2.4}),0],[(()=>{const G=new T.Group();['#e0493e','#ffd21e','#4fae3a','#2c62c9','#5b3df0'].forEach((c,i)=>{const t=M.tube({color:c,cap:'#17181b',cord:c});t.position.x=(i-2)*1.12;G.add(t)});return G})(),0,1.1],[M.fan({color:'#24262b',blade:'#e0493e'}),-.35]],.8),
 // the pale products again in stronger colours, and three that had bits of their neighbours, each alone in a large cell
 'ref-busy-counter-f-wide':sheet(3,2,[
  [deskLamp({color:'#6f7d87',accent:'#d9a441',ink:'#ffffff',power:14}),-.2],[M.ringLight({color:'#c8452f',light:'#ffd9a0',face:'#ffe3b5',glow:.55,fat:.05}),-.25],[M.fan({color:'#63c9b1',blade:'#2f9d85',grill:'#3aa890'}),-.35],
  [M.mushroom({color:'#8a2f16',base:'#5a1c0c',light:'#ffd08a',power:2.4}),0,.92],[M.fan({color:'#24262b',blade:'#e0493e',grill:'#5b6168'}),-.35],[M.bulb(),0]],.7),
 // the pick of the week, large and alone
 'ref-busy-counter-e-wide':sheet(1,1,[[M.bank({color:'#101114',edge:'#d9a441',screen:'city',w:.72,h:2.2}),-.38]],.65),
 // wings of cable
 'ref-busy-counter-wings-wide':{...white,cam:[0,2,40],look:[0,1.75,0],fov:13.4,sun:[-.6,1.2,1.3],build(S){S.add(mesh(new T.PlaneGeometry(80,60),mat({color:'#ffffff',roughness:.95}),[0,0,-14]));S.add(rest(put(M.tube({color:'#e2571a',cap:'#2a130a',cord:'#ffb33c'}),0,0,.6,-.1,1.75)));
  const K=['#f4a01c','#ef7d17','#e2571a','#ffc14a','#c93f12'].map(c=>mat({color:c,roughness:.45,sheen:.4}));for(const s of [-1,1])for(let i=0;i<46;i++){const t=i/45,a=.95-t*1.55,L=5.8-3.3*t+rr(-.35,.35),y0=2.35-t*1.3,b=.75-t*.55,P=[];for(let k=0;k<=5;k++){const q=k/5;P.push(new T.Vector3(s*(.55+L*q*Math.cos(a*(1-.45*q))),y0+L*q*Math.sin(a)*(.92-.42*q)+b*Math.sin(q*PI)*.5,-.2-i%5*.12+Math.sin(q*3+i)*.08))}
   const c=new T.CatmullRomCurve3(P);S.add(mesh(new T.TubeGeometry(c,60,.05-.018*t+(i%3)*.007,12),K[i%5]));const e=c.getPoint(1),d=c.getTangent(1),g=mesh(new T.CapsuleGeometry(.075,.16,6,16),mat({color:'#fff3df',roughness:.4}),[e.x,e.y,e.z]);g.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d);S.add(g)}}},
 // black room, warm light on the floor
 'ref-busy-counter-glow-wide':{wall:'#0b0a0a',cam:[0,2.1,9],look:[0,.72,0],fov:19,leaves:false,sun:[-1,1.2,-.6],sunPower:0,fill:.03,exposure:.95,fStop:6,build(S){S.add(mesh(new T.PlaneGeometry(30,14),mat({color:'#17110d',roughness:.38}),[0,.003,0],[-PI/2,0,0]));S.add(panel('#ff9a2e',16,2,.4,[0,.16,.2],[0,0,1.1]),panel('#ffb060',14,.5,3,[-3,1.6,-1.4],[0,1,0]),panel('#ffd0a0',9,3.4,.4,[.3,3.4,-.9],[0,1.2,0]),panel('#fff0e0',2.5,2,2,[2.5,2.4,5],[0,1,0]));
  const b=M.bank({color:'#1a1614',screen:'city',edge:'#a8652a',art:['#ff7a2f','#c0307a','#ffc14a']});b.rotation.z=PI/2;b.position.set(1,.56,.1);const G=new T.Group();G.add(b);G.rotation.set(.12,-.28,.05);S.add(G)}},
 // slider pictures: products low and to the right, plain space on the left and above, so a 3.2:1 cut keeps every product whole
 'ref-busy-counter-night-wide':{wall:'#43347c',cam:[-1.2,1.55,8.6],look:[-1.2,.95,0],fov:32,leaves:false,sun:[-1,1.2,-.6],sunPower:0,fill:.07,exposure:1,fStop:5,build(S){const PE='#8FA2FF',YE='#FFC83D';
  S.add(mesh(new T.PlaneGeometry(34,7),mat({color:'#0d0a26',roughness:.13,clearcoat:1,clearcoatRoughness:.04}),[0,.004,1.6],[-PI/2,0,0]));S.add(panel(PE,22,1.6,3.4,[-4.6,2.4,-.9],[0,.8,0]),panel(YE,20,1.4,3.2,[4.8,2.2,-1.1],[0,.8,0]),panel('#cfd4ff',10,3,2,[-1.6,4.8,3.8],[0,.7,0]),panel('#8f7dff',6,7,1.2,[-.6,3.9,-1.4],[-.6,1.4,-3.2]));
  S.add(mesh(new T.TorusGeometry(.95,.018,20,200),mat({color:'#000',emissive:new T.Color('#8a9bff'),emissiveIntensity:1.7}),[.1,1.02,-1.1]));
  S.add(put(headset(),-.42,.005,-.2,-.6,.94),put(deskLamp({side:-1}),1.55,.005,-.35,.1,.86),put(speaker({color:'#332c78',grille:'#191540',glow:PE,word:'Nalar Play'}),.86,.005,.4,-.25,.8),put(earbuds({color:'#2b2660',inner:'#17133a',accent:YE,tip:'#12102a',face:'#3a3480',ink:'#ffffff',lidWord:'Nalar Play',glow:null,light:YE,buds:'both'}),-1.5,.005,.45,.3,.66))}},
 'ref-busy-counter-desk-wide':{wall:'#c3ced4',cam:[-1.3,8.2,5.6],look:[-1.3,.1,0],fov:31,leaves:false,sun:[-1.1,1.7,.5],sunPower:230,fill:.72,exposure:.78,fStop:7,build(S){const TE='#245B6B',OR='#F08A3C';S.add(panel('#ffffff',5,4,4,[-4,6,-1],[0,0,0]));S.add(put(deskMat(20,9,TE),0,0,0));
  S.add(put(propUp(phoneCase({color:'#4b9bd6',ink:'#f6fbfd',word:'Nalar Tech',size:1.45}),{ang:.09,hb:.1,color:null}),-1.66,.035,.8,0,.98),put(usbCable({color:'#e9edee',fleck:TE,strap:OR,plugInk:TE}),-.47,.035,.82,0,.82),put(wallCharger(),.56,.035,.92,.3,1.1),put(phoneStand({phone:phoneCase({color:'#4b9bd6',screen:deskScreen()})}),1.5,.035,.95,-.3,.72))}},
});
