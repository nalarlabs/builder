// Quiet womenswear on cool grey plaster: one garment, thin metal hanger, soft side light, lots of empty wall.
import { T, boot, mesh, mat } from '../kit.js';
import { tunicHanging, room } from '../models/modest.js';
import { pashminaHanging, plasterMat, rack } from '../models/modest-extra.js';
import { satinDress, wrapSkirt } from '../models/clothes-extra.js';
import { crepeDress } from '../models/clothes-dress.js';
import { foldedKnit, foldedTee } from '../models/clothes.js';
const WALL='#dbdbda',METAL='#a9a8a5',WOOD='#cfc8bd';
const put=(S,o,p,ry=0,s=1)=>{o.position.set(...p);o.rotation.y=ry;Array.isArray(s)?o.scale.set(...s):o.scale.setScalar(s);S.add(o);return o};
const LOOK={wall:WALL,backdrop:false,leaves:false,sun:[-2.0,1.5,1.7],sunPower:230,fill:.80,exposure:.86,cam:[0,2.0,9.4],look:[0,1.62,0]};
const stage=S=>{S.add(room({color:WALL,wallZ:-1.32,curve:1.0}))};
const bar=(S,x,y,z,len,r=.016)=>S.add(mesh(new T.CylinderGeometry(r,r,len,32),mat({color:METAL,metalness:1,roughness:.32}),[x,y,z],[0,0,Math.PI/2]));
const dress=(S,color,x,y,z,s,ry=0)=>{const t=tunicHanging({color,button:color,label:'#efece6',labelInk:'#222222',showTag:false,wood:WOOD,hook:METAL,up:1.6});const k=Array.isArray(s)?s[1]:s;return put(S,t,[x,y+.02-t.userData.hookY*k,z],ry,s)};
const hung=(S,o,x,y,z,s=1,ry=0)=>put(S,o,[x,y,z],ry,s);
const box=o=>{const b=new T.Box3().setFromObject(o);console.log(JSON.stringify([b.min,b.max]));return b};
// hang a model of unknown origin: its highest point goes to y
const top=(S,o,x,y,z,s=1,ry=0)=>{o.scale.setScalar(s);const b=new T.Box3().setFromObject(o);o.position.set(x,y-b.max.y,z);o.rotation.y=ry;S.add(o);return o};
const stack=(S,x,z,list,ry=-.2)=>{let y=0;list.forEach((f,i)=>{const [o,h]=f;put(S,o,[x+[0,.03,-.02,.01][i%4],y,z],ry+[0,.03,-.03,.02][i%4]);y+=h})};
boot({
 'ref-quiet-rail-1':{...LOOK,build(S){stage(S);bar(S,0,3.35,-.3,9);dress(S,'#1b1b1c',0,3.35,-.3,[.86,1.16,.86])}},
 'ref-quiet-rail-2':{...LOOK,build(S){stage(S);bar(S,0,3.35,-.3,9);top(S,satinDress({color:'#cdc2b0',wood:WOOD,metal:METAL,tag:null}),0,3.42,-.3,.92)}},
 'ref-quiet-rail-3':{...LOOK,build(S){stage(S);bar(S,0,2.95,-.3,9);put(S,pashminaHanging({color:'#b9ab97',tag:'#f3f1ec',tagInk:'#222222'}),[0,2.95,-.3],0,1.08)}},
 'ref-quiet-rail-4':{...LOOK,build(S){stage(S);bar(S,0,3.35,-.3,9);top(S,crepeDress({color:'#35383a',wood:WOOD,metal:METAL,tag:null}),0,3.42,-.3,.92)}},
 'ref-quiet-rail-rail':{...LOOK,sun:[-2.6,1.2,1.2],cam:[-1.6,2.0,12.4],look:[.0,1.62,0],build(S){stage(S);put(S,rack({w:3.9,h:3.35,r:.028,c:.05,foot:.12,color:'#f1f0ed'}),[0,0,0]);
  dress(S,'#cfc6b6',-1.32,3.35,0,[.68,.94,.8],.55);dress(S,'#1d1d1e',-.50,3.35,0,[.68,1.12,.8],.55);dress(S,'#8d8478',.32,3.35,0,[.68,.88,.8],.55);dress(S,'#2a2a2c',1.14,3.35,0,[.68,1.1,.8],.55)}},
 'ref-quiet-rail-hero-wide':{...LOOK,sun:[-2.4,1.3,1.5],sunPower:200,fill:.70,cam:[-.3,2.0,9.2],look:[-.02,1.70,0],fov:21.5,build(S){stage(S);bar(S,0,3.42,-.3,14,.013);dress(S,'#4a3a30',1.02,3.42,-.3,[1.12,1.26,1.05],-.16)}},
 'ref-quiet-rail-edit-wide':{...LOOK,sun:[-2.8,1.0,1.0],fill:.62,cam:[.2,2.35,6.4],look:[.0,2.2,0],fov:20,build(S){stage(S);bar(S,0,3.30,-.3,14,.016);dress(S,'#19191a',.35,3.30,-.3,[1.35,1.35,1.2],-.30);put(S,pashminaHanging({color:'#24242a',tag:'#f3f1ec',tagInk:'#222222'}),[-.92,3.3,-.32],0,1.05)}},
});
