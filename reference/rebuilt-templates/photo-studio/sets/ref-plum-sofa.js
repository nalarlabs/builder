// Layout study "plumsofa": furniture on a flat green ground (cut out later), 6 per picture, plus one large sofa.
import { T, SIZE, boot } from '../kit.js';
import { put } from '../models/home.js';
import * as F from '../models/ref-plum-sofa.js';
SIZE.wide=[2400,1600];
const TA=10.5*Math.PI/180,DI=78,base={wall:'#00ff00',backdrop:false,leaves:false,fStop:900,sun:[-1.1,2.1,1.7],sunPower:300,fill:.86,exposure:.82};
const DZ=17,sheet=L=>({...base,cam:[0,Math.sin(TA)*DI,Math.cos(TA)*DI],look:[0,.8,0],focus:[0,0,0],fov:5.6,build(S){L.forEach(([o,ry,s=1],i)=>put(S,o(),(i%3-1)*(i<3?4:3.45),i<3?-9:9,0,ry,s*(i<3?1:.84)))}});
boot({
 'ref-plum-sofa-hero-wide':{...base,sun:[-1.2,2,1.4],cam:[0,8.2,60],look:[0,.85,0],focus:[0,0,0],fov:4.3,fill:.6,build(S){const o=F.lobeBoucle('#69303a');o.scale.y=.84;S.add(o)}},
 'ref-plum-sofa-a-wide':sheet([[()=>F.lobe('#1a2138',3),0,.68],[()=>F.lobe('#9c5222',1),0,.98],[()=>F.woodChair(F.oak(),'#8d9a7c'),-.62,1.25],[()=>F.ovalTable(F.oak()),.42,.86],[()=>F.oakBoard(F.oak()),-.22,.86],[()=>F.bench('#1f2a68'),0,1.05]]),
 'ref-plum-sofa-b-wide':sheet([[()=>F.ballLamp(),0,1.35],[()=>F.bed('#ebe7e0','tuft'),.62,.72],[()=>F.pebble('#985a3c',2),.42,.9],[()=>F.pebble('#985a3c',1),-.55,1.25],[()=>F.armChair(),.5,1.3],[()=>F.woodChair(F.walnut(),'#d9d0c2'),-.55,1.25]]),
 'ref-plum-sofa-c-wide':sheet([[()=>F.bed('#a9aaa9','channel'),.62,.72],[()=>F.slatTable(F.oak()),0,1.05],[()=>F.corner('#b8ab98'),0,.62],[()=>F.duo('#dcd8d0'),0,.74],[()=>F.lobe('#9c5222',1),-.42,.98],[()=>F.cubes(),.35,.9]]),
 'ref-plum-sofa-d-wide':sheet([[()=>F.columnTable(F.walnut()),0,.98],[()=>F.cordChair(),-.45,1.25],[()=>F.rollBack(),-.5,1.25],[()=>F.spindle(),-.55,1.25],[()=>F.bow(),-.6,1.25],[()=>F.corner('#54473a'),0,.56]]),
});
