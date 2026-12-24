// clear-desk: cool grey desk, teal mat, orange accents, high camera, soft box light, everything lined up. Nalar Tech.
import { T, mat, mesh, lathe, prof, boot } from '../kit.js';
import { phoneCase, propUp, usbCable, put, rest } from '../models/gadgets.js';
import { wallCharger, phoneStand, deskScreen, deskMat, panel } from '../models/gadgets-extra.js';
const TEAL='#245B6B',OR='#F08A3C';
const base={wall:'#c3ced4',cam:[0,8.2,5.6],look:[0,.1,0],fov:19,leaves:false,sun:[-1.1,1.7,.5],sunPower:230,fill:.72,exposure:.78,fStop:5};
const soft=S=>S.add(panel('#ffffff',5,4,4,[-4,6,-1],[0,0,0]));
const pencil=(L=1.5,c=OR)=>{const G=new T.Group();G.add(mesh(new T.CylinderGeometry(.045,.045,L,6),mat({color:c,roughness:.45,flatShading:true})));G.add(mesh(new T.ConeGeometry(.045,.16,24),mat({color:'#e8c9a0',roughness:.8}),[0,L/2+.08,0]));G.add(mesh(new T.ConeGeometry(.0165,.058,16),mat({color:'#2b2b2b'}),[0,L/2+.133,0]));G.add(mesh(new T.CylinderGeometry(.047,.047,.1,24),mat({color:'#d8dbdd',metalness:1,roughness:.3}),[0,-L/2-.02,0]));G.rotation.x=-Math.PI/2;const W=new T.Group();W.add(G);return rest(W)};
const blue=o=>phoneCase({color:'#4b9bd6',ink:'#f6fbfd',word:'Nalar Tech',size:1.45,...o});
const phoneOn=()=>phoneCase({color:'#4b9bd6',screen:deskScreen()});
const cab=()=>usbCable({color:'#e9edee',fleck:TEAL,strap:OR,plugInk:TEAL});
boot({
 'clear-desk-1':{...base,build(S){soft(S);S.add(put(deskMat(2.0,2.5,TEAL),0,0,0));S.add(put(propUp(blue(),{ang:.09,hb:.1,color:'#dfe6e9',w:.8,d:.5}),-.12,.035,.06,0,.96),put(pencil(1.35),.72,.035,.1))}},
 'clear-desk-2':{...base,build(S){soft(S);S.add(put(deskMat(2.0,2.5,TEAL),0,0,0));S.add(put(cab(),0,.035,0,0,.92))}},
 'clear-desk-3':{...base,build(S){soft(S);S.add(put(deskMat(2.0,2.5,TEAL),0,0,0));S.add(put(wallCharger(),-.36,.035,.38,.35,1.22));S.add(put(wallCharger({word:' '}),.4,.035,-.42,Math.PI-.5,1.22))}},
 'clear-desk-4':{...base,cam:[0,4.3,8.6],look:[0,.62,0],build(S){soft(S);S.add(put(deskMat(2.3,2.3,TEAL),0,0,0));S.add(put(phoneStand({phone:phoneOn()}),-.42,.035,.05,.1,.8),put(phoneStand(),.62,.035,.2,-.85,.72))}},
 'clear-desk':{...base,fov:22.5,build(S){soft(S);S.add(put(deskMat(2.9,3.6,TEAL),0,0,0));S.add(put(propUp(blue(),{ang:.09,hb:.1,color:null}),-.68,.035,-.6,0,.98),put(phoneStand({phone:phoneOn()}),.62,.035,-.42,-.25,.74),put(cab(),-.68,.035,1.08,0,.54),put(wallCharger(),.4,.035,1.0,.3,.95),put(pencil(1.0),1.12,.035,1.0))}},
 'clear-desk-wide':{...base,fov:19.5,build(S){soft(S);S.add(put(deskMat(4.7,2.5,TEAL),0,0,0));S.add(put(propUp(blue(),{ang:.09,hb:.1,color:null}),-1.66,.035,0,0,1),put(cab(),-.45,.035,.02,0,.82),put(wallCharger(),.62,.035,.3,.3,1.1),put(phoneStand({phone:phoneOn()}),1.62,.035,.2,-.3,.76),put(pencil(.75),.62,.035,-.85,Math.PI/2))}},
});
