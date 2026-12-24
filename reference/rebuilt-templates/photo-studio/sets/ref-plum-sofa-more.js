// Layout study "plumsofa": second views of the same furniture, on the flat green ground (cut out later).
import { SIZE, boot } from '../kit.js';
import { put } from '../models/home.js';
import * as F from '../models/ref-plum-sofa.js';
const DI=78,SQ=[2400,2400],LOW=[2400,1600];
const base={wall:'#00ff00',backdrop:false,leaves:false,fStop:900,sun:[-1.1,2.1,1.7],sunPower:300,fill:.86,exposure:.82};
// objects stand in rows on the ground; k keeps the far and near rows the same size in the picture
const sheet=(L,rows,fov,deg)=>{const a=deg*Math.PI/180;return{...base,cam:[0,Math.sin(a)*DI,Math.cos(a)*DI],look:[0,.8,0],focus:[0,0,0],fov,build(S){L.forEach(([o,ry,s=1],i)=>{const z=rows[Math.floor(i/3)],k=(DI-z*Math.cos(a))/DI;put(S,o(),(i%3-1)*3.8*k,z,0,ry,s*k)})}}};
// the round table pulled out: the two tops grow, the base stays
const long=()=>{const g=F.slatTable(F.oak());g.children[0].scale.x=g.children[1].scale.x=1.36;return g};
const sets={
 'ref-plum-sofa-more-e-wide':[SQ,sheet([[()=>F.pebble('#985a3c',2),2.55,.9],[()=>F.armChair(),2.5,1.2],[()=>F.bed('#a9aaa9','channel'),-.95,.68],[()=>F.pebble('#985a3c',1),2.45,1.2],[long,.32,.9],[()=>F.corner('#b8ab98'),.62,.62],[()=>F.woodChair(F.walnut(),'#d9d0c2'),2.6,1.2],[()=>F.bed('#ebe7e0','tuft'),-.95,.68],[()=>F.duo('#dcd8d0'),.72,.76]],[-20,0,15],8.38,10.5)],
 'ref-plum-sofa-more-f-wide':[SQ,sheet([[()=>F.cubes(),-.75,.9],[()=>F.corner('#54473a'),2.6,.6],[()=>F.lobe('#1a2138',3),.62,.7],[()=>F.cordChair(),2.55,1.2],[()=>F.rollBack(),2.55,1.2],[()=>F.spindle(),2.5,1.2],[()=>F.bow(),1.3,1.2],[()=>F.woodChair(F.oak(),'#8d9a7c'),2.55,1.2],[()=>F.oakBoard(F.oak()),.75,.88]],[-20,0,15],8.38,10.5)],
 'ref-plum-sofa-more-g-wide':[LOW,sheet([[()=>F.bench('#1f2a68'),.75,1.05],[()=>F.ovalTable(F.oak()),-.7,.82],[()=>F.lobe('#54222b',3),.62,.7],[()=>F.columnTable(F.walnut()),.4,.98],[()=>F.ballLamp(),0,1.2],[()=>F.lobe('#9c5222',1),2.6,.95]],[-3.6,2.6],5.6,30)]};
// corner sofas from the side where the long seat shows, and the plum sofa in its curly cloth
const DEG=17*Math.PI/180;sets['ref-plum-sofa-more-h-wide']=[LOW,{...base,cam:[0,Math.sin(DEG)*DI,Math.cos(DEG)*DI],look:[0,.8,0],focus:[0,0,0],fov:7,build(S){const k=z=>(DI-z*Math.cos(DEG))/DI;put(S,F.corner('#b8ab98'),-3.6*k(-7),-7,0,.56,k(-7)*.98);put(S,F.corner('#54473a'),3.6*k(-7),-7,0,.56,k(-7)*.98);const o=F.lobeBoucle('#69303a');put(S,o,0,7.5,0,.62,k(7.5)*1.1);o.scale.y*=.9}}];
// each picture has its own size: set it when its scene is asked for
const start0={};for(const k in sets)start0[k]=sets[k][1];boot(start0);
const st=window.start;window.start=(n,s)=>{SIZE.wide=(sets[n]||[LOW])[0];return st(n,s)};
