// Nalar Hijab for the template "pasir": soft and daily. Sand-rose wall, rounded forms, airy voile, diffuse light, dried grass.
import { T, boot, mesh, mat } from '../kit.js';
import { setLine, tunicHanging, blouseFolded, hijabsOnRail, pashminaDraped, wedge } from '../models/modest.js';
import { rack, dryGrass, vase, plasterMat } from '../models/modest-extra.js';
setLine('HIJAB');
const WALL='#e6c5b7',PANEL='#efd8cb',WOOD='#f3e2d3',ROSE='#a9525f',SAGE='#a3b79f';
const put=(S,o,p,ry=0,s=1)=>{o.position.set(...p);o.rotation.y=ry;o.scale.setScalar(s);S.add(o);return o};
// thick half-round panel standing on the floor
const half=(r,color,h=0)=>{const s=new T.Shape();s.moveTo(-r,0);s.lineTo(-r,h);s.absarc(0,h,r,Math.PI,0,true);s.lineTo(r,0);s.closePath();const g=new T.ExtrudeGeometry(s,{depth:.16,bevelEnabled:true,bevelSize:.03,bevelThickness:.03,bevelOffset:-.03,bevelSegments:6,curveSegments:90});return mesh(g,plasterMat(color,.35))};
const LOOK={wall:WALL,sun:[-1.3,1.5,1.5],sunPower:170,fill:.92,exposure:.80,leaves:false,cam:[0,2.3,8.6],look:[0,1.27,0]};
const stage=(S,x=.35,r=1.25,h=1.0)=>{put(S,half(r,PANEL,h),[x,0,-1.35])};
const grass=(S,x,z,s=1,ry=0)=>{put(S,vase('#c78d82'),[x,0,z],0,s);put(S,dryGrass({H:2.3}),[x,.12*s,z],ry,s)};
const hung=(S,x,y,z,s,up)=>{const t=tunicHanging({color:'#26375c',wood:'#e2bfa0',tagInk:'#8c3f4d',labelInk:'#8c3f4d',up});put(S,t,[x,y+.045-t.userData.hookY*s,z],0,s)};
const veils=(S,x,y,z,s,up)=>{const h=hijabsOnRail({colors:['#cf8f8f',SAGE],withRail:false,tagInk:'#8c3f4d',up});put(S,h,[x,y+.045*(1-s)-h.userData.barY*s,z],0,s)};
boot({
 'pasir-1':{...LOOK,build(S){stage(S,0,1.3,1.1);put(S,rack({w:2.30,h:2.40,c:.13,foot:.19,color:WOOD}),[0,0,0]);veils(S,0,2.40,0,1.05);}},
 'pasir-2':{...LOOK,build(S){stage(S,.2,1.2,.9);put(S,pashminaDraped({color:ROSE,block:'#ecd0c2',tagInk:'#8c3f4d'}),[-.05,0,-.35],.12,1.12);grass(S,.92,-.95,1.0)}},
 'pasir-3':{...LOOK,build(S){stage(S,0,1.2,1.2);put(S,rack({w:1.95,h:2.62,color:WOOD}),[0,0,0]);hung(S,0,2.62,0,.80)}},
 'pasir-4':{...LOOK,build(S){stage(S,0,1.2,1.0);const w=wedge({w:1.5,d:1.75,low:.22,tilt:.80,color:'#ecd0c2',r:.09}),b=blouseFolded({stripe:'#b5626c',label:'#8c3f4d',tagInk:'#8c3f4d'});b.position.set(...w.userData.top);b.position.y+=.002;b.rotation.x=w.userData.tilt;w.add(b);put(S,w,[0,.0,.2],-.14,1.10);grass(S,.92,-.8,.95)}},
 'pasir':{...LOOK,cam:[0,2.8,11.0],look:[0,1.52,0],build(S){group(S);}},
 'pasir-wide':{...LOOK,cam:[0,2.8,9.7],look:[0,1.37,0],build(S){group(S,.35);grass(S,-2.15,-.1,1.15,.3)}},
});
function group(S,sp=0){put(S,half(1.5,PANEL,1.5),[.45+sp,0,-1.5]);const y=3.05;put(S,rack({w:3.0+sp,h:y,color:WOOD}),[0,0,-.2]);hung(S,-.78-sp*.3,y,-.2,.86,1.2);veils(S,.62+sp*.3,y,-.2,.84,1.2);
 const w=wedge({w:1.4,d:1.65,low:.16,tilt:.55,color:'#ecd0c2',r:.08}),b=blouseFolded({stripe:'#b5626c',label:'#8c3f4d',tagInk:'#8c3f4d',up:1.2});b.position.set(...w.userData.top);b.position.y+=.002;b.rotation.x=w.userData.tilt;w.add(b);put(S,w,[-.72-sp,0,1.1],.14,.86);
 put(S,pashminaDraped({color:ROSE,block:'#ecd0c2',tagInk:'#8c3f4d',up:1.2}),[.78+sp,0,sp?.47:.62],.05,.98)}
