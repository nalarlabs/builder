// ref-misty-studio: a small design studio's work. Forest, cream, ochre and rust. "nalar".
import { T, mat, mesh, text, boot } from '../kit.js';
import { clean, at, rest, sheet, card, envelope, box, standPouch, photoCamera, tripod, laptop, oilBottle, FUT } from '../models/a-new.js';
import { domeLamp } from '../models/c-new.js';
const F='#22382c',CR='#f3ecdb',OC='#c98f3a',SG='#a9c29a',RU='#c4561f',INK='#1c211d',TAU=Math.PI*2;
const word=(g,x,y,s,c,al='center',t='nalar')=>text(g,t,x,y,`600 ${s}px ${FUT}`,c,`${-s*.03}px`,al);
const lines=(g,x,y,ws,s,c)=>{g.fillStyle=c;ws.forEach((w,i)=>{g.beginPath();g.roundRect(x,y+i*s*2.4,w,s,s/2);g.fill()})};
const disc=(g,x,y,r,c)=>{g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,TAU);g.fill()};
const ridge=(g,w,h,y,a,c,s=1)=>{g.fillStyle=c;g.beginPath();g.moveTo(0,h);for(let x=0;x<=w;x+=w/90){const t=x/w*6*s;g.lineTo(x,y-a*(Math.sin(t+s*3)*.5+Math.sin(t*2.1+s)*.28+Math.sin(t*5.3)*.06))}g.lineTo(w,h);g.closePath();g.fill()};
const hills=(g,w,h,top=.55,cols=[SG,'#5e7f60',F],sun=OC)=>{disc(g,w*.68,h*(top-.12),Math.min(w,h)*.15,sun);cols.forEach((c,i)=>ridge(g,w,h,h*(top+i*.12),h*.09,c,1+i*.35))};
const BX=(o={})=>box({w:1.02,h:1.6,d:.66,color:o.c||F,front:(g,w,h)=>{hills(g,w,h,.68,o.cols||[SG,'#7ea07c',CR],o.sun||OC);word(g,w/2,h*.3,w*.27,o.ink||CR);lines(g,w*.36,h*.37,[w*.28],h*.008,o.ink||CR)},side:(g,w,h)=>{hills(g,w,h,.68,o.cols||[SG,'#7ea07c',CR],'rgba(0,0,0,0)')}});
const FL=()=>box({w:1.5,h:.46,d:1.05,color:CR,front:(g,w,h)=>{word(g,w*.07,h*.66,h*.46,F,'left');disc(g,w*.86,h*.5,h*.26,RU)},side:(g,w,h)=>disc(g,w*.5,h*.5,h*.26,RU)});
const PO=(c=OC,ink=INK)=>standPouch({w:1.05,h:1.5,color:c,draw:(g,w,h)=>{word(g,w/2,h*.34,w*.25,ink);g.save();g.beginPath();g.rect(w*.16,h*.44,w*.68,h*.4);g.clip();g.fillStyle=CR;g.fillRect(0,0,w,h);hills(g,w,h*.86,.72,[SG,'#5e7f60',F],RU);g.restore()}});
const letter=(g,w,h)=>{word(g,w*.1,h*.12,w*.15,F,'left');lines(g,w*.1,h*.24,[w*.34,w*.26],h*.008,'#9da394');lines(g,w*.1,h*.36,[.78,.8,.74,.8,.5].map(k=>k*w),h*.007,'#c2c5b6');lines(g,w*.1,h*.5,[.8,.76,.36].map(k=>k*w),h*.007,'#c2c5b6');hills(g,w,h,.84,[SG,'#5e7f60',F],RU)};
const cFront=(ink,bg)=>(g,w,h)=>{word(g,w/2,h*.62,h*.36,ink)};
const stack=(a,b,ink,n=8)=>{const G=new T.Group();for(let i=0;i<n;i++)G.add(at(card(.95,.56,i%2?a:b,i==n-1?cFront(ink):null),0,i*.0182,0,.012*Math.sin(i*2.3)));return G};
const poster=(g,w,h)=>{g.fillStyle=F;g.fillRect(0,0,w,h);hills(g,w,h,.5,['#4d7058',SG,CR],OC);word(g,w*.08,h*.17,w*.25,CR,'left');word(g,w*.08,h*.95,w*.05,F,'left','bentuk yang bicara')};
const page=(g,w,h)=>{g.fillStyle=CR;g.fillRect(0,0,w,h);hills(g,w,h,.62,['#c9d6bd','#7ea07c',F],OC);g.fillStyle=INK;g.beginPath();g.roundRect(w*.2,h*.035,w*.6,h*.075,h*.04);g.fill();disc(g,w*.235,h*.072,h*.014,CR);lines(g,w*.45,h*.066,[w*.05],h*.012,SG);lines(g,w*.52,h*.066,[w*.05],h*.012,SG);g.fillStyle=CR;g.beginPath();g.roundRect(w*.68,h*.046,w*.11,h*.053,h*.03);g.fill();word(g,w*.07,h*.36,h*.24,F,'left');lines(g,w*.075,h*.43,[w*.3,w*.22],h*.018,'#8d9382')};
const pen=(c=RU)=>{const G=new T.Group();G.add(mesh(new T.CylinderGeometry(.045,.045,1.25,40),mat({color:c,roughness:.35}),[0,0,0],[0,0,Math.PI/2]),mesh(new T.CylinderGeometry(.045,.012,.16,40),mat({color:'#d8d2c2',metalness:1,roughness:.25}),[-.705,0,0],[0,0,-Math.PI/2]));return rest(G)};
const slab=(w,h,d,c)=>mesh(new T.BoxGeometry(w,h,d),mat({color:c,roughness:.8}),[0,h/2,0]);
const cam=(H=.9)=>{const G=new T.Group();G.add(tripod({H,R:.6,color:'#26302a',accent:OC}));G.add(at(photoCamera({skin:'#2f4a39',metal:'#d9d3c2',dark:'#20241f',ink:INK}),0,H,-.05,0,1));return G};
const day={sun:[-1.1,1.1,.95],fill:.55,fStop:4};
const scenes={
 'ref-misty-studio-reel-wide':{...day,wall:'#1b2b26',fill:.42,exposure:.95,cam:[0,3.4,11.5],look:[0,.86,.1],fov:15.6,leafAt:[2.2,1.9,-3],build(S){
  S.add(at(laptop({screen:page,color:'#c9c4b4',key:'#2a302b'}),-1.3,0,-.3,.3,.74));S.add(at(FL(),1.45,0,-.5,-.16,.9));S.add(at(BX({c:RU,cols:[OC,'#e2b877',CR],sun:CR}),1.45,.415,-.55,-.3,.82));S.add(at(PO(),.35,0,-.1,.12,.86));S.add(at(sheet(1.05,1.48,letter,{color:CR,lift:0,bow:.008}),-.35,0,1.0,.3,.66));S.add(at(stack(F,'#2b4536',CR),.85,0,1.0,-.2,.75));S.add(at(pen(OC),1.85,0,.85,.4,.6))}},
 'ref-misty-studio-site-wide':{...day,wall:'#b98a5c',cam:[0,3.3,10.5],look:[.02,.9,0],fov:15.2,build(S){S.add(at(laptop({screen:page,color:'#cfc8b8',key:'#2a302b'}),0,0,.05,-.24,1.02));S.add(at(pen(F),1.75,0,.75,.9,.7))}},
 'ref-misty-studio-pack-wide':{...day,wall:'#7f9a63',cam:[0,2.5,10.5],look:[0,.95,0],fov:15.4,leafScale:1,build(S){S.add(at(FL(),-.95,0,-.25,.12,1));S.add(at(BX(),-1.02,.461,-.3,.3,1));S.add(at(PO(OC),.62,0,.35,-.14,1));S.add(at(PO(CR,F),1.5,0,-.35,-.3,.92))}},
 'ref-misty-studio-print-wide':{...day,wall:'#3f8f97',cam:[0,8.4,6.2],look:[0,.05,.02],fov:15.6,leaves:true,build(S){S.add(at(sheet(1.62,2.29,letter,{color:CR,lift:0,bow:.008}),-.85,0,-.05,.12));S.add(at(envelope({color:OC,seal:F,ink:INK}),.55,.03,.62,-.2,.86));S.add(at(stack(RU,'#b34c1a',CR),.62,0,-.78,-.3,.9));S.add(at(stack(F,'#2b4536',CR,3),1.42,0,.0,.14,.8));S.add(at(pen(CR),-1.8,.0,.62,1.25,.8))}},
 'ref-misty-studio-brand-wide':{...day,wall:'#c0602c',cam:[0,2.6,10.5],look:[0,1.02,0],fov:15.6,build(S){const p=new T.Group();p.add(mesh(new T.BoxGeometry(1.5,2.1,.05),mat({color:'#e9dfc9',roughness:.6}),[0,1.05,-.03]));const q=sheet(1.4,2,poster,{color:CR,lift:0,bow:0});q.rotation.x=Math.PI/2;q.position.set(0,1.05,.004);p.add(q);p.rotation.set(-.12,.2,0,'YXZ');p.position.set(-.85,0,-.6);S.add(p);S.add(at(slab(1.5,.42,1,'#d9793f'),1.0,0,-.1,-.1));S.add(at(oilBottle({glass:'#2d5a3c',liquid:'#48784f',label:CR,ink:F,cap:CR,pump:false}),.72,.421,-.1,-.05,.62));S.add(at(stack(F,'#2b4536',CR,6),1.35,.421,.12,-.3,.62));S.add(at(stack(OC,'#bb8433',INK,4),.1,0,.95,.3,.7))}},
 'ref-misty-studio-1':{...day,wall:'#8b9c84',cam:[0,2.9,10],look:[.12,1.12,0],fov:22.5,sun:[-1.2,.95,.8],build(S){S.add(at(cam(1.15),-.42,0,-.1,.5,.98));S.add(at(domeLamp({color:RU,base:CR,r:.42,glow:1.5}),.95,0,-.7,0,1.25));S.add(at(FL(),.75,0,.55,-.22,.72));S.add(at(stack(OC,'#bb8433',INK),.72,.332,.55,-.05,.6))}},
};
for(const k in scenes){const b=scenes[k].build;scenes[k].build=(S,o)=>{b(S,o);clean(S)}}
boot(scenes);
