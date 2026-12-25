// night-studio: design and photo studio after dark. Ink set, coral and pale blue, crisp rim light. "nalar".
import { T, mat, mesh, text, boot } from '../kit.js';
import { panel } from '../models/gadgets-extra.js';
import { clean, at, rest, cove, sheet, card, envelope, box, standPouch, photoCamera, tripod, laptop, oilBottle, FUT } from '../models/a-new.js';
const INK='#14161F',CO='#FF7A59',PB='#C9D6FF',WH='#f5f4f1';
const base={wall:'#2b3047',backdrop:false,leaves:false,sun:[-1,1.2,-.6],sunPower:0,fill:.16,exposure:1.0,fov:20,cam:[0,3.2,10],look:[0,.8,0],fStop:4};
const word=(g,x,y,s,c,al='center',t='nalar')=>text(g,t,x,y,`700 ${s}px ${FUT}`,c,`${-s*.03}px`,al);
const arc=(g,x,y,r,c,a=0,b=Math.PI)=>{g.fillStyle=c;g.beginPath();g.arc(x,y,r,a,b);g.fill()};
const lines=(g,x,y,ws,s,c)=>{g.fillStyle=c;ws.forEach((w,i)=>{g.beginPath();g.roundRect(x,y+i*s*2.4,w,s,s/2);g.fill()})};
function night(S,{w=1,top=1}={}){cove(S,'#263044',{z:-4.2,r:2.2,amt:.3});S.add(panel(PB,20,1.4,3.6,[-4*w,2.6,-1.2],[0,.7,0]),panel(CO,26,1.4,3.4,[4*w,2.4,-1.3],[0,.7,0]),panel('#fff4ea',9*top,3.4,2.4,[-2.4,5.2,4.2],[0,.5,0]))}
const letter=(g,w,h)=>{word(g,w*.1,h*.12,w*.15,CO,'left');lines(g,w*.1,h*.24,[w*.34,w*.26],h*.008,'#9aa1b5');lines(g,w*.1,h*.34,[.78,.8,.74,.8,.5].map(k=>k*w),h*.007,'#c4c8d3');lines(g,w*.1,h*.48,[.8,.76,.8,.36].map(k=>k*w),h*.007,'#c4c8d3');arc(g,w*.82,h,w*.28,CO,Math.PI,TAU);arc(g,w*.4,h,w*.14,PB,Math.PI,TAU)};const TAU=Math.PI*2;
const cCoral=(g,w,h)=>word(g,w/2,h*.62,h*.36,WH),cInk=(g,w,h)=>{word(g,w*.09,h*.32,h*.2,CO,'left');lines(g,w*.09,h*.7,[w*.3,w*.22],h*.03,'#8b93b0')};
const cards=()=>{const G=new T.Group();for(let i=0;i<9;i++)G.add(at(card(.95,.56,i%2?CO:'#f1684a',i==8?cCoral:null),0,i*.0182,0,.012*Math.sin(i*2.3)));return G};
const boxC=()=>box({w:.98,h:1.62,d:.62,color:CO,front:(g,w,h)=>{word(g,w/2,h*.3,w*.3,WH);arc(g,w/2,h*.72,w*.36,INK,Math.PI,TAU);arc(g,w/2,h*.72,w*.36,PB,0,Math.PI);g.fillStyle='rgba(60,10,0,.35)';g.fillRect(0,h*.075,w,3)},side:(g,w,h)=>{arc(g,w/2,h*.72,w*.36,WH,0,Math.PI);g.fillStyle='rgba(60,10,0,.35)';g.fillRect(0,h*.075,w,3)}});
const boxB=()=>box({w:1.5,h:.5,d:1.05,color:PB,front:(g,w,h)=>{word(g,w*.07,h*.66,h*.46,INK,'left');arc(g,w*.83,h,h*.55,CO,Math.PI,TAU);g.fillStyle='rgba(20,22,60,.3)';g.fillRect(0,h*.14,w,3)},side:(g,w,h)=>{g.fillStyle='rgba(20,22,60,.3)';g.fillRect(0,h*.14,w,3)}});
const pch=()=>standPouch({w:1.05,h:1.5,color:PB,draw:(g,w,h)=>{word(g,w/2,h*.45,w*.27,INK);arc(g,w/2,h*.7,w*.2,CO,Math.PI,TAU);arc(g,w/2,h*.7,w*.2,WH,0,Math.PI)}});
const cam=(H=.9)=>{const G=new T.Group();G.add(tripod({H,R:.6}));G.add(at(photoCamera(),0,H,-.05,0,1));return G};
const page=(g,w,h)=>{g.fillStyle='#f5f4f1';g.fillRect(0,0,w,h);g.fillStyle=INK;g.fillRect(0,0,w,h*.09);arc(g,w*.04,h*.045,h*.018,CO,0,7);lines(g,w*.72,h*.037,[w*.06],h*.016,'#8b93b0');lines(g,w*.8,h*.037,[w*.06],h*.016,'#8b93b0');lines(g,w*.88,h*.037,[w*.06],h*.016,'#8b93b0');
 word(g,w*.05,h*.4,h*.25,INK,'left');lines(g,w*.055,h*.49,[w*.32,w*.25],h*.018,'#9aa1b5');g.fillStyle=CO;g.beginPath();g.roundRect(w*.055,h*.6,w*.15,h*.075,h*.04);g.fill();
 g.fillStyle=PB;g.fillRect(w*.54,h*.09,w*.46,h*.61);arc(g,w*.77,h*.7,h*.33,CO,Math.PI,TAU);arc(g,w*.9,h*.24,h*.07,WH,0,7);[[CO,.05],[INK,.29],[PB,.53],['#ffd9ce',.77]].forEach(([c,x])=>{g.fillStyle=c;g.fillRect(w*x,h*.77,w*.18,h*.23)})};
const pen=()=>{const G=new T.Group();G.add(mesh(new T.CylinderGeometry(.045,.045,1.25,40),mat({color:CO,roughness:.35}),[0,0,0],[0,0,Math.PI/2]),mesh(new T.CylinderGeometry(.045,.012,.16,40),mat({color:'#d7dbe8',metalness:1,roughness:.25}),[-.705,0,0],[0,0,-Math.PI/2]));return rest(G)};
const prod=()=>{const G=new T.Group();G.add(mesh(new T.CylinderGeometry(.42,.42,.3,120),mat({color:PB,roughness:.6}),[0,.15,0]));G.add(at(oilBottle({glass:'#ff5a30',liquid:'#ff8a5a',label:WH,ink:INK,cap:WH,pump:false}),0,.302,0,0,.52));return G};
const light=()=>{const G=new T.Group(),m=mat({color:'#1d2133',roughness:.5});G.add(mesh(new T.BoxGeometry(1.0,1.0,.12),m,[0,2.1,0]),mesh(new T.PlaneGeometry(.92,.92),mat({color:'#000',emissive:new T.Color('#fff1e4'),emissiveIntensity:1.25}),[0,2.1,.064]),mesh(new T.CylinderGeometry(.025,.025,1.6,20),m,[0,.8,-.02]),mesh(new T.CylinderGeometry(.3,.32,.04,60),m,[0,.02,-.02]));return G};
const scenes={
 'night-studio-1':{...base,cam:[0,8.2,6.2],look:[0,.05,-.02],fov:21,build(S){night(S,{top:1.6});S.add(at(sheet(1.62,2.29,letter,{color:WH,lift:0,bow:.008}),-.42,.0,-.2,.12));S.add(at(envelope(),.3,.03,.72,-.2,.8));S.add(at(cards(),.86,0,-.86,-.3,.8));S.add(at(card(.95,.56,'#39415f',cInk),.86,0,-.2,.14,.8));S.add(at(pen(),-.72,.03,1.2,-.35+Math.PI,.75))}},
 'night-studio-2':{...base,cam:[0,2.8,10],look:[0,.92,0],fov:21,build(S){night(S);S.add(at(boxC(),-.62,.501,-.2,.28));S.add(at(boxB(),-.5,0,-.15,.12));S.add(at(pch(),.78,0,.62,-.2,.9))}},
 'night-studio-3':{...base,cam:[0,3.0,10],look:[0,.9,0],fov:20.5,build(S){night(S);S.add(at(cam(.95),-.55,0,-.15,.85,.9));S.add(at(prod(),.72,0,.62,-.15,.95));S.add(at(light(),.72,0,-1.2,-.42,.9))}},
 'night-studio-4':{...base,cam:[0,3.6,10],look:[0,.78,0],fov:20.5,build(S){night(S);S.add(at(laptop({screen:page}),-.02,0,.1,-.3,.8))}},
 'night-studio':{...base,cam:[0,4.4,11.2],look:[0,.86,0],fov:20,build(S){night(S,{top:1.2});S.add(at(boxB(),-.7,0,-.7,.14,.95));S.add(at(boxC(),-.72,.476,-.75,.3,.88));S.add(at(cam(.85),.6,0,-.35,-.42,.88));S.add(at(sheet(1.05,1.48,letter,{color:WH,lift:0,bow:.008}),-.5,0,.85,.2,.86));S.add(at(cards(),.42,0,1.05,-.2,.75))}},
 'night-studio-wide':{...base,cam:[0,3.8,11.5],look:[0,.78,.1],fov:15.6,build(S){night(S,{w:1.25,top:1.2});S.add(at(laptop({screen:page}),-1.22,0,-.35,.3,.7));S.add(at(cam(.85),.38,0,-.3,-.3,.86));S.add(at(boxB(),1.55,0,-.55,-.16,.86));S.add(at(boxC(),1.55,.431,-.6,-.3,.78));S.add(at(sheet(1.05,1.48,letter,{color:WH,lift:0,bow:.008}),-.3,0,.98,.3,.7));S.add(at(cards(),.95,0,.95,-.2,.75));S.add(at(pen(),1.8,0,.75,.4,.6))}},
};
for(const k in scenes){const b=scenes[k].build;scenes[k].build=(S,o)=>{b(S,o);clean(S)}}
boot(scenes);
