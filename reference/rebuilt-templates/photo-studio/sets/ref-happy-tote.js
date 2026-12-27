// Bags in white cloth, light only. The prints are laid over the finished pictures afterwards, so one light picture gives many products.
import {T,boot,mat,mesh,RoundedBoxGeometry} from '../kit.js';import * as B from '../models/ref-happy-tote.js';import {sock} from '../models/street-extra.js';
const at=(g,x,y,z=0,s=1,rz=0,ry=0)=>{g.position.set(x,y,z);g.scale.setScalar(s);g.rotation.set(0,ry,rz);return g};
const keep=(m,o='prop',t='keep')=>{m.userData={o,t};return m};
const wallMat=()=>mat({color:'#dddcdc',roughness:.95});
const day={wall:'#dddcdc',leaves:false,fStop:900,sun:[-.9,1.7,1.9],sunPower:430,fill:.52,exposure:.86};
const stand={...day,sun:[-1.5,1.7,1.0],sunPower:430,fill:.34,exposure:.64};
const flash={wall:'#dddcdc',leaves:false,fStop:900,sun:[-.42,.62,1.9],sunPower:620,fill:.62,exposure:.74};
const flat=S=>S.add(keep(mesh(new T.PlaneGeometry(40,40),wallMat(),[0,0,0]),'wall','wall'));
// cells of the flat sheet: 3 x 2, each 3 wide and 3 high
const sockAt=(o,x,y,s,flip,rz,seed)=>{const k=sock({color:'#dedede',flip,seed});k.children.forEach(m=>{m.userData={o,t:'sock'};m.material=mat({color:'#dedede',roughness:.95,normalMap:m.material.normalMap,sheen:.4,side:T.DoubleSide})});const G=new T.Group();k.rotation.x=Math.PI/2;G.add(k);G.position.set(x,y,.02+(flip?0:.2));G.scale.setScalar(s);G.rotation.z=rz;return G};
const scenes={
'ref-happy-tote-flat-wide':{...day,backdrop:false,cam:[0,0,30],look:[0,0,0],fov:11.42,seed:3,build(S){flat(S);
 S.add(at(B.shopper('shopper',{seed:1}),-3,.53,.09,1.12,-.02));
 S.add(at(B.moon('moon',{seed:2,path:[[-.72,.93,.03],[-.80,1.22,.05],[-.60,1.72,.05],[-.06,1.98,.06],[.50,1.76,.05],[.78,1.24,.05],[.72,.93,.03]],wide:.055}),0,.50,.13,1.08));
 for(const[o,x,y,w,h,s]of[['flat3',2.98,.42,.70,.66,1],['flat2',3.02,1.24,.56,.42,2],['flat1',3.0,1.80,.36,.32,3]])S.add(at(B.pouch(o,{W:w,H:h,T:.07,seed:s,wr:.016,loop:-1}),x,y,.05,1,.0));
 S.add(sockAt('sock',-2.62,-1.55,1.02,false,-.10,1),sockAt('sock',-3.22,-1.42,1.02,false,.05,2));
 S.add(at(B.sleeve('sleeve',{seed:9}),0,-2.62,.07,1.32));
 S.add(at(B.shopper('mini',{seed:5,W:.66,H:1.80,full:.10}),3,-2.42,.08,1.02,.03))}},
'ref-happy-tote-stand-wide':{...stand,cam:[0,1.12,26],look:[0,.93,0],fov:8.6,seed:4,build(S){
 S.add(at(B.cloud('cloud',{seed:3}),-1.98,.01,0,1.02));S.add(at(B.duffle('duffle',{seed:5}),.0,.01,0,.86));
 S.add(at(B.pouch('p1',{W:.62,H:.80,T:.26,seed:4}),1.74,.01,-.42),at(B.pouch('p2',{W:.50,H:.58,T:.22,seed:6}),2.05,.01,.12),at(B.pouch('p3',{W:.34,H:.36,T:.16,seed:8}),2.42,.01,.62))}},
'ref-happy-tote-more-wide':{...stand,cam:[0,1.12,26],look:[0,.93,0],fov:8.6,seed:5,build(S){
 S.add(at(B.carry('carry',{seed:6}),-1.98,.01,0,.98));S.add(at(B.bucket('bucket',{seed:8}),0,.01,0,1));S.add(at(B.roll('roll',{seed:7}),1.98,.01,0,.98))}},
'ref-happy-tote-hang-wide':{...flash,backdrop:false,cam:[0,0,26],look:[0,0,0],fov:9.6,seed:6,build(S){flat(S);
 const peg=(x,y)=>{const g=keep(mesh(new T.CylinderGeometry(.035,.035,.55,40),mat({color:'#c9cbcc',metalness:1,roughness:.3}),[x,y,.27],[Math.PI/2,0,0]),'prop');return g};
 S.add(at(B.shopper('hang',{seed:1.5,hang:true,full:.34,W:.66,wr:.06}),-2.0,-1.12,.34,1.10),peg(-2.0,.985));
 S.add(at(B.cloud('hang2',{seed:4,T:.28,drop:1.0}),.0,-1.12,.32,1.06,.02),peg(-.02,.89));
 S.add(at(B.moon('hang3',{seed:3,path:[[-.72,.93,.03],[-.76,1.14,.05],[-.40,1.74,.06],[-.05,2.10,.06],[0,2.125,.06],[.05,2.10,.06],[.40,1.74,.06],[.76,1.14,.05],[.72,.93,.03]],wide:.05}),2.0,-1.16,.30,1.02,.02),peg(2.0,.95))}},
'ref-happy-tote':{...day,backdrop:false,cam:[0,0,22],look:[0,0,0],fov:9.2,seed:7,sun:[-1.1,1.4,1.7],build(S){flat(S);
 S.add(at(B.moon('big',{seed:6,W:.98,H:1.24,T:.36,wr:.05,wide:.075,path:[[-.90,1.13,.03],[-.98,1.42,.08],[-.84,2.05,.10],[-.50,2.7,.10],[-.10,3.4,.10]],buckle:[[-.90,1.18,.06,.2],[.90,1.18,.06,-.2]]}),.10,-1.18,.30,1,.0));
 S.add(at(B.put(B.strap('big',[[.90,-.05,.33],[1.0,.22,.38],[.94,.75,.40],[.66,1.5,.40],[.30,2.3,.40]],{w:.075,b:.014,web:true})),.10,0,0))}},
'ref-happy-tote-sheet':{...day,backdrop:false,cam:[0,0,20],look:[0,0,0],fov:9.2,seed:8,sun:[-2.0,1.5,1.0],sunPower:420,fill:.6,build(S){S.add(B.sheet('sheet'))}}
};
window.SC=scenes;window.T3=T;boot(scenes);
