// Template sunday-market: sunny market stall, striped awning shade, wooden crates, colourful stacks
import { boot, T, RoundedBoxGeometry, mat, mesh } from '../kit.js';
import { hangingTee, foldedTee, pouch, rod } from '../models/clothes.js';
import { foldedShirt, wrapSkirt, crate, awning, slatGobo, patternMat, flowerPattern, woodTex } from '../models/clothes-extra.js';
const at=(S,o,x,y,z,ry=0,s=1)=>{o.position.set(x,y,z);o.rotation.y=ry;o.scale.setScalar(s);S.add(o);return o};
const PL='#7a2e5d',YE='#f2a900',CR='#fff6dc',SUN=[-.9,1.35,1.25],base={wall:'#efae34',leaves:false,sun:SUN,sunPower:800,fill:.5,exposure:.68,cam:[0,3.0,9.2],look:[0,1.32,0],fov:23};
const shade=(S,aim=[0,2.9,-1])=>S.add(slatGobo(SUN,{pitch:.62,ratio:.5,n:20,from:-10,aim,rot:0,dist:3.6,len:2.6}));
const garis={bg:CR,fg:PL,n:20,ratio:.45},motif=()=>patternMat(flowerPattern(),1.05),motif2=()=>patternMat(flowerPattern({bg:'#1f7f7a',petals:[YE,CR,'#ef6f53'],leaf:'#8fcf9a',n:9}),1.15);
const lbl={bg:CR,fg:PL};
// a board that leans on a crate, so that a folded shirt can be seen from the front
const slope=(S,o,x,z,ry,ang=.86,s=1,y=0)=>{const G=new T.Group(),b=mesh(new RoundedBoxGeometry(2.15,.06,2.45,4,.02),mat({color:'#fff',map:woodTex('#d9a869'),roughness:.75}),[0,.03,0]),I=new T.Group();I.add(b);const lip=mesh(new RoundedBoxGeometry(2.15,.2,.06,4,.02),b.material,[0,.10,1.225]);I.add(lip);o.position.y=.062;I.add(o);I.rotation.x=ang;I.position.y=1.225*Math.sin(ang)+.03;G.add(I);at(S,G,x,y,z,ry,s);return G};
const hang=(S,o,x,y,z,ry,s=1)=>{at(S,o,x,y,z,ry,s);const r=rod({color:'#8d5a34'});r.material.metalness=0;r.material.roughness=.6;r.position.set(0,y+o.userData.rodY*s,z);S.add(r)};
boot({
 'sunday-market-1':{...base,build(S){shade(S);hang(S,hangingTee({stripe:garis,collar:YE,hem:{bg:YE,fg:PL,stitch:false},label:lbl,tag:{bg:YE,fg:PL,font:'"Rockwell",serif',size:300}}),0,.12,0,.12,.98)}},
 'sunday-market-2':{...base,build(S){shade(S);const c=crate({w:1.9,h:1.3,d:.8});at(S,c,0,0,-.75,.12);slope(S,foldedShirt({mat:motif2(),tag:{bg:YE,fg:PL,font:'"Rockwell",serif',size:300}}),0,.35,.12)}},
 'sunday-market-3':{...base,build(S){shade(S);at(S,wrapSkirt({mat:motif(),label:{...lbl}}),0,.3,0,.0,1.2)}},
 'sunday-market-4':{...base,build(S){shade(S);at(S,crate({w:2.2,h:.85,d:1.5,planks:2,lid:true}),0,0,-.1,.14);at(S,pouch({color:'#e5607c',cordColor:YE,bead:CR,label:{bg:PL,fg:CR,font:'"Rockwell",serif',size:300}}),0,.9,.0,-.1,1.06)}},
 'sunday-market':{...base,cam:[0,3.3,11],look:[0,1.72,0],fov:24,build(S){at(S,awning({w:7,n:16}),0,3.45,-.6);hang(S,hangingTee({stripe:garis,collar:YE,label:lbl,detail:1}),.62,1.35,-.9,.08,.85);at(S,crate({w:1.9,h:1.0,d:1.3,name:'Pasar Nalar',lid:true}),-.72,0,.1,.1);let y=1.05;for(const [o,h] of [[{color:PL},.29],[{color:YE},.29],[{stripe:{bg:CR,fg:'#e2574c',n:20}},.29]]){at(S,foldedTee(o),-.72,y,.1,.1+y*.03,.88);y+=h}at(S,pouch({color:'#e5607c',cordColor:YE,bead:CR,label:{bg:PL,fg:CR,font:'"Rockwell",serif',size:300},detail:1}),.92,0,.95,-.15,.92)}},
 'sunday-market-wide':{...base,cam:[0,2.8,11],look:[0,1.40,0],fov:16.6,build(S){at(S,awning({w:9,n:20}),0,2.72,-.6);hang(S,hangingTee({stripe:garis,collar:YE,label:lbl,detail:1}),0,.62,-1.0,.06,.88);at(S,crate({w:1.9,h:1.0,d:1.3,name:'Pasar Nalar',lid:true}),-1.42,0,.1,.12);let y=1.05;for(const [o,h] of [[{color:PL},.29],[{color:YE},.29],[{stripe:{bg:CR,fg:'#e2574c',n:20}},.29]]){at(S,foldedTee(o),-1.42,y,.1,.12+y*.03,.88);y+=h}at(S,crate({w:1.9,h:.5,d:1.4,planks:1,lid:true}),1.42,0,.1,-.1);at(S,pouch({color:'#e5607c',cordColor:YE,bead:CR,label:{bg:PL,fg:CR,font:'"Rockwell",serif',size:300},detail:1}),1.42,.55,.15,-.12,1.12)}},
});
