// Template big-deal (product-spotlight): yellow and magenta seamless, stacked cartons, paper confetti, hard light. Brand: Nalar Hemat. No price or discount words.
import { T, boot } from '../kit.js';
import { mug } from '../models/home.js';
import { pouch } from '../models/clothes.js';
import { speaker, deskLamp } from '../models/gadgets-extra.js';
import { at, reword, carton, confetti, namedBase } from '../models/general-extra.js';
const Y='#ffb70a',M='#8e0060',W='#fff6e0',P='#ff86b8';
const L={leaves:false,cam:[0,2.75,9.6],look:[0,1.36,0],fov:21,focus:[0,1.7,.3],sun:[-1.15,1.5,1.35],sunPower:900,fill:.55,exposure:.74};
const cup=()=>reword('RUMAH','HEMAT',()=>mug({glazeTop:'#fdf1da',glazeBottom:'#8e0060',ink:'#ffe9b8',clay:'#c99a6c',coffee:false}));
const bag=(o={})=>pouch({color:'#a0086a',cordColor:'#ffd83d',bead:'#fff3d6',label:{bg:'#ffd83d',fg:'#8c0a4c'},...o});
const spk=(o={})=>speaker({color:Y,grille:'#7c0d44',accent:'#fff6e0',ring:'#fff3cf',ink:'#ffe9b8',...o}),lamp=(o={})=>{const G=new T.Group(),c=o.color||Y,l=deskLamp({color:c,accent:'#fff6e0',word:' ',light:'#ffe2ac',tilt:.75,power:200,...o}),h=.36;l.position.y+=h;G.add(l);const b=namedBase({color:c,ink:M,h});b.position.x=-.38;G.add(b);return G};
const boxes=(S,a,b,c,word)=>{at(S,carton({w:2.4,h:.46,d:1.8,color:a,word,ink:M}),.05,0,-.1,.06);at(S,carton({w:2.0,h:.36,d:1.55,color:b,ribbon:c}),-.05,.46,-.1,-.09)};
const bits=(wall)=>confetti([[-1.9,1.9,1.0,1.7,0,22],[-1.05,-.75,.5,.68,.47,4],[.6,1.1,.55,.7,.47,4],[-2.4,-1.45,-1,1,0,9],[1.5,2.4,-1,1,0,9]],wall==Y?['#ffffff',M,P,M]:['#ffffff',Y,P,Y]);
boot({
 'big-deal-1':{...L,wall:Y,build(S){boxes(S,M,W,M);at(S,cup(),-.14,.82,-.05,-.1,.98);S.add(bits(Y))}},
 'big-deal-2':{...L,wall:M,build(S){boxes(S,Y,W,Y,'Nalar');at(S,spk(),0,.82,0,-.12,1.5);S.add(bits(M))}},
 'big-deal-3':{...L,wall:Y,build(S){boxes(S,W,M,W);at(S,bag(),0,.82,-.05,.05,1.05);S.add(bits(Y))}},
 'big-deal-4':{...L,wall:M,sunPower:650,fill:.42,look:[0,1.72,0],fov:22.6,build(S){at(S,carton({w:2.1,h:.82,d:1.6,color:W,ribbon:Y,word:'Nalar'}),0,0,-.1,.05);at(S,lamp(),.05,.82,-.05,-.2,.95);S.add(bits(M))}},
 'big-deal':{...L,wall:Y,cam:[0,3.3,13],look:[0,2.1,0],fov:22.5,build(S){group(S)}},
 'big-deal-wide':{...L,wall:Y,cam:[0,3.1,12.5],look:[0,1.62,0],fov:18.6,build(S){group(S,1)}},
});
function group(S,wide){const c=(w,h,d,color,x,y,z,r=0,ribbon,word)=>at(S,carton({w,h,d,color,ribbon,word,ink:color==M?Y:M}),x,y,z,r);
 if(wide){c(1.75,.95,1.4,M,-2.1,0,-.75,.04);c(1.9,.55,1.5,W,-.85,0,.05,-.04);c(1.7,1.4,1.4,P,2.25,0,-.9,-.05);
  at(S,lamp({color:'#fff3d6',accent:M}),-2.05,.95,-.75,.05,1);at(S,spk({color:M,grille:'#5e0833',ink:'#ffe9b8',ring:Y,accent:Y}),-.85,.55,.1,.06,1.45);at(S,cup(),.88,0,.85,-.12,1.12);at(S,bag(),2.25,1.4,-.85,-.08,.98);S.add(confetti([[-3,-.1,1.05,2.2,0,24],[.1,3.1,1.9,2.4,0,18],[2.4,3.3,.2,1.6,0,8]],['#ffffff',M,P,M]))}
 else{c(3.3,1.0,1.7,M,0,0,-.6,.03);c(1.7,1.2,1.35,W,-.72,1.0,-.65,-.05,M);c(1.35,.75,1.3,P,.85,1.0,-.6,.06);
  at(S,lamp({color:'#fff3d6',accent:M}),-.75,2.2,-.65,.05,.85);at(S,spk({color:M,grille:'#5e0833',ink:'#ffe9b8',ring:Y,accent:Y}),.88,1.75,-.5,-.08,1.18);at(S,cup(),-.72,0,1.05,-.12,.78);at(S,bag(),.85,0,1.0,-.1,.8);S.add(confetti([[-1.9,1.9,1.55,2.4,0,34],[-.12,.2,-.1,.12,1,5],[-1.45,-1.1,-.3,-.05,2.2,4],[-.4,-.1,-.4,-.1,2.2,4]],['#ffffff',M,P,M]))}}
