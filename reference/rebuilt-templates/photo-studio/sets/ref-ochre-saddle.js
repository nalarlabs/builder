import { T, mat, mesh, boot, stoneN } from '../kit.js';
import { bucket, hobo, zipBag, flap, tote, sandal, belt, cards, hide, spool, awl, suede } from '../models/ref-ochre-saddle.js';
const put=(S,o,x,y,z,ry=0,s=1)=>{const g=new T.Group();g.add(o);g.position.set(x,y,z);g.rotation.y=ry;g.scale.setScalar(s);S.add(g);return g};
const floor=(S,c)=>{const g=new T.PlaneGeometry(16,16);const m=suede(c);for(const k of['map','normalMap']){m[k]=m[k].clone();m[k].repeat.set(k==='map'?3.5:9,k==='map'?3.5:9)}S.add(mesh(g,m,[0,0,0],[-Math.PI/2,0,0]))};
// even light, pale tile: these are cut into single products afterwards
const TILE={wall:'#efece6',leaves:false,sun:[-.5,2.2,1.5],sunPower:70,fill:1.05,exposure:.74,fov:15,cam:[0,2.0,19],look:[0,1.3,0],fStop:16};
const N='ref-ochre-saddle';
boot({
 [N+'-1']:{wall:'#e4dfd0',leaves:false,sun:[-1.4,1.1,1.0],sunPower:330,fill:.72,exposure:.8,fov:22,cam:[.2,1.8,11.2],look:[0,1.36,0],fStop:1.6,build(S){put(S,bucket({color:'#a05518',trim:'#7d4a22'}),0,0,0,.12,1.0)}},
 [N+'-wide']:{backdrop:false,wall:'#8a5a1e',leaves:false,sun:[-1.6,1.5,.5],sunPower:420,fill:.5,exposure:.78,fov:20,cam:[0,7.1,.02],look:[0,0,0],focus:[0,.4,0],fStop:4,build(S){floor(S,'#9a6420');const g=put(S,sandal({band:'#a06428'}),.0,0,0,-.16,1)}},
 [N+'-a-wide']:{...TILE,build(S){put(S,hobo(),-2.35,0,0,.08);put(S,zipBag({color:'#eda514'}),.1,0,0,.0,.92);put(S,zipBag({color:'#c23a28',soft:false,W:.74,H:.7,chainOn:false,flare:1.12}),2.5,0,0,.0)}},
 [N+'-b-wide']:{...TILE,build(S){put(S,sandal(),-2.35,0,0,.12,.72);put(S,bucket({color:'#3c1218',soft:false,stampInk:'rgba(220,170,150,.4)'}),.05,0,0,.1,.9);put(S,tote(),2.4,0,0,.0,.9)}},
 [N+'-c-wide']:{...TILE,build(S){put(S,flap(),-2.35,0,0,.14,.98);put(S,belt(),.05,0,0,1.75,1.05);put(S,cards(),2.35,0,0,.16,.95)}},
 [N+'-2']:{wall:'#54524e',leaves:false,sun:[-1.6,1.3,.7],sunPower:300,fill:.34,exposure:.82,fov:22,cam:[0,1.6,9.9],look:[0,1.18,0],build(S){S.add(mesh(new T.SphereGeometry(.62,96,64),mat({color:'#8d8272',roughness:.95,normalMap:stoneN()}),[.0,.62,0]));put(S,zipBag({color:'#8a5a30',soft:false,W:.98,H:.8,chainOn:false,flare:1.08}),0,1.235,0,.06).rotation.z=.02}},
 [N+'-3']:{wall:'#c9a06a',leaves:false,sun:[-1.5,1.2,.4],sunPower:380,fill:.5,exposure:.78,fov:24,cam:[0,5.6,5.4],look:[0,.15,0],fStop:2,build(S){put(S,hide({color:'#6b3a18',w:3.2,d:2.5}),-.2,0,-.2,.25);put(S,hide({color:'#a4702f',w:2.5,d:2.0,seed:2}),.2,.07,.05,-.12);put(S,hide({color:'#d6a24a',w:1.7,d:1.5,seed:3,soft:true}),-.25,.14,.25,.2);put(S,spool(),.62,.13,-.35,0,.95);const a=awl();const g=put(S,a,-.7,.36,.75,0,1);g.rotation.set(0,.5,-Math.PI/2)}},
});
