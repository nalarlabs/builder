// Template clean-minimal-fashion: warm light-grey seamless, folded pieces at one angle, soft window light, no props
import { boot } from '../kit.js';
import { foldedTee, foldedKnit, knitSet } from '../models/clothes.js';
import { toteFlat } from '../models/clothes-extra.js';
const at=(S,o,x,y,z,ry=0,s=1)=>{o.position.set(x,y,z);o.rotation.y=ry;o.scale.setScalar(s);S.add(o);return o};
const NAVY='#2b3a55',RUST='#c9553d',L={bg:'#f7f5f2',fg:NAVY,stitch:false};
const base={wall:'#dad5cd',leaves:false,sun:[-1.5,1.15,.1],sunPower:330,fill:.74,exposure:.78},grid={...base,cam:[0,6.9,6.1],look:[0,.1,-.03],fov:22.5},A=.24;
const stack=(S,x,z,list,ry=-.32)=>{let y=0;list.forEach((f,i)=>{const [o,h]=f();at(S,o,x+[.0,.03,-.025,.02,-.01][i%5],y,z,ry+[0,.035,-.03,.02,-.015][i%5]);y+=h})};
const tee=(o,h=.325)=>()=>[foldedTee({label:L,foldLabel:null,...o}),h],kn=(o,h=.45)=>()=>[foldedKnit({wide:.9,...o}),h];
boot({
 'clean-minimal-fashion-1':{...grid,build(S){at(S,foldedTee({color:NAVY,label:L,wrinkle:.6,seed:8}),0,0,.05,A)}},
 'clean-minimal-fashion-2':{...grid,build(S){at(S,foldedTee({stripe:{bg:'#f4efe6',fg:RUST,n:20,ratio:.4},label:{bg:RUST,fg:'#f7f5f2',stitch:false}}),0,0,.05,A)}},
 'clean-minimal-fashion-3':{...grid,look:[0,.35,-.03],build(S){at(S,knitSet({colors:['#ebe4d8','#8c96a6'],tag:null,label:{bg:NAVY,fg:'#f7f5f2',stitch:false}}),0,0,0,A)}},
 'clean-minimal-fashion-4':{...grid,build(S){at(S,toteFlat({ink:NAVY}),-.09,0,.36,A,1.0)}},
 'clean-minimal-fashion':{...base,cam:[0,3.6,9],look:[0,.90,0],fov:23.5,build(S){stack(S,0,0,[kn({color:'#8c96a6',seed:5}),tee({color:NAVY}),tee({color:'#cfc8bc',wrinkle:.8}),tee({stripe:{bg:'#f4efe6',fg:RUST,n:20,ratio:.4}}),kn({color:'#ebe4d8',rib:true,label:{bg:NAVY,fg:'#f7f5f2',stitch:false}})])}},
 'clean-minimal-fashion-wide':{...base,cam:[0,3.9,9.4],look:[0,.72,0],fov:18.5,build(S){stack(S,-1.08,-.1,[kn({color:'#8c96a6',seed:5}),tee({color:NAVY}),tee({color:'#cfc8bc',wrinkle:.8}),kn({color:'#ebe4d8',rib:true,label:{bg:NAVY,fg:'#f7f5f2',stitch:false}})]);stack(S,1.12,.25,[tee({color:RUST}),tee({stripe:{bg:'#f4efe6',fg:RUST,n:20,ratio:.4}})])}},
});
