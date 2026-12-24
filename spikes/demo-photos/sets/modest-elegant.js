// Nalar Modest for the template "modest-elegant": still and formal. A warm stone arch, tall curtain, one brass detail, low side light.
import { T, RoundedBoxGeometry, boot, mesh, lathe, prof } from '../kit.js';
import { setLine, tunicHanging, wedge, metal } from '../models/modest.js';
import { abayaFolded, satinDraped, pashminaHanging, archWall, curtain, plasterMat } from '../models/modest-extra.js';
setLine('MODEST');
const STONE='#dccab0',BACK='#cdb591',DRAPE='#33594d',GREEN='#12362f';
const put=(S,o,p,ry=0,s=1)=>{o.position.set(...p);o.rotation.y=ry;o.scale.setScalar(s);S.add(o);return o};
const brassRod=(S,x,y,z,len)=>{const r=mesh(new T.CylinderGeometry(.03,.03,len,40),metal('#c39547'),[x,y,z],[0,0,Math.PI/2]);S.add(r)};
const block=(w,h)=>{const m=mesh(lathe(prof([[0,0],[w,0,.02],[w,h,.03],[0,h]]),160),plasterMat('#d9c4a4'));return m};
const LOOK={wall:STONE,backdrop:false,sun:[-2.1,1.15,1.5],fill:.52,exposure:.80,leaves:false,cam:[.0,1.95,8.3],look:[0,1.56,0]};
const stage=(S,curt=true)=>{S.add(archWall({color:STONE,back:BACK,hw:1.12,spring:2.02,depth:.62}));if(curt){const c=curtain({w:.75,h:5,color:DRAPE,folds:5,depth:.075});c.position.set(-1.40,0,.02);S.add(c)}};
// tunic and pashmina on the rod; satin hijab and abaya on stone blocks in front
function group(S,x,wide){S.add(archWall({color:STONE,back:BACK,hw:1.62,spring:2.75,depth:.70,x}));const y=3.62;brassRod(S,x,y,-.27,3.3);
 const t=tunicHanging({color:GREEN,button:'#d2a550',up:1.2,hook:'#c39547'});put(S,t,[x-.72,y+.03-t.userData.hookY*.95,-.27],0,.95);put(S,pashminaHanging({up:1.2}),[x+.52,y,-.27],0,1);
 const sx=x+(wide?1.42:.92),ax=x+(wide?.18:-.22);{const s=mesh(new RoundedBoxGeometry(3.7,.6,2.5,6,.03),plasterMat('#d9c4a4'),[x+(wide?.85:.45),.3,1.3]);S.add(s)}put(S,satinDraped({up:1.2,block:'#d9c4a4'}),[sx,.60,.62],-.05,.82);
 const w=wedge({w:1.4,d:1.62,low:.05,tilt:.62,color:'#d9c4a4'}),a=abayaFolded({up:1.2});a.position.set(...w.userData.top);a.position.y+=.002;a.rotation.x=w.userData.tilt;w.add(a);put(S,w,[ax,.60,1.35],.08,.84)}
boot({
 'modest-elegant-1':{...LOOK,build(S){stage(S);const y=2.86;brassRod(S,0,y,-.27,2.3);const t=tunicHanging({color:GREEN,button:'#d2a550',hook:'#c39547'});put(S,t,[.0,y+.03-t.userData.hookY*.86,-.27],0,.86)}},
 'modest-elegant-2':{...LOOK,build(S){stage(S);const h=.72;put(S,block(1.0,h),[0,0,.1]);const w=wedge({w:1.42,d:1.66,low:.05,tilt:.80,color:'#d9c4a4'}),a=abayaFolded();a.position.set(...w.userData.top);a.position.y+=.002;a.rotation.x=w.userData.tilt;w.add(a);put(S,w,[0,h,.1],-.10,1.0)}},
 'modest-elegant-3':{...LOOK,build(S){stage(S);put(S,block(1.75,.52),[0,0,.35]);put(S,satinDraped({block:'#d9c4a4'}),[.12,.52,.0],-.12,1.10)}},
 'modest-elegant-4':{...LOOK,build(S){stage(S);const y=2.72;brassRod(S,0,y,-.30,2.3);put(S,pashminaHanging({}),[0,y,-.30],0,1.02)}},
 'modest-elegant':{...LOOK,cam:[0,2.7,10.9],look:[0,1.80,0],build(S){group(S,.14);const c=curtain({w:.7,h:6,color:DRAPE,folds:5,depth:.085});c.position.set(-1.72,0,.05);S.add(c)}},
 'modest-elegant-wide':{...LOOK,cam:[0,2.7,9.7],look:[0,2.0,0],build(S){group(S,.72,true);const c=curtain({w:1.35,h:6,color:DRAPE,folds:8,depth:.085});c.position.set(-2.25,0,.05);S.add(c)}},
});
