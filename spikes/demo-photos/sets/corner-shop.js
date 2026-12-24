// Template corner-shop (frame): green board wall, wooden counter, enamel ware, warm afternoon sun. Brand: Warung Nalar.
import { T, RoundedBoxGeometry, mat, mesh, boot } from '../kit.js';
import { kopi, beans } from '../models/food.js';
import { towelHanging, towelOnBlock } from '../models/home.js';
import { at, relabel, riceBag, soapPouch, counter, boardWall, enamelCup, enamelTin, peg, riceHeap, wood } from '../models/general-extra.js';
const WALL='#447f5e',TW={base:'#f7eedb',stripeA:'#20603d',stripeB:'#e58a26'};
const brew=(y=.62)=>mesh(new T.CircleGeometry(.41,80),mat({color:'#2a1208',roughness:.07}),[0,y,0],[-Math.PI/2,0,0]);
const coffee=()=>kopi({bag:'#7a2f1b',label:'#fbf0d8',ink:'#5b2010',accent:'#d9741c',sun:'#f0a33a',hill:'#20603d'});
const shop=(S)=>{S.add(boardWall({color:WALL}));S.add(counter())};
const L={backdrop:false,wall:'#6b8f78',cam:[0,2.15,9.4],look:[0,1.02,0],fov:20.5,focus:[0,1,.4],sun:[-1.5,.95,1.05],sunPower:760,fill:.6,exposure:.8,leafAt:[1.7,2.5,-1.6],leafScale:.8,leafRot:.9};
const towel=()=>relabel(towelHanging({wallZ:-.42,...TW}));
const drape=(h,W,tag)=>relabel(towelOnBlock(h,.6,{W,tag,...TW}));
const crate=(w,h,d)=>{const G=new T.Group,n=2;for(let i=0;i<n;i++)G.add(mesh(new RoundedBoxGeometry(w,h/n-.012,d,5,.02),mat({map:wood('#c9925a','#86552a','#e6bb82',2048,384,1),roughness:.6}),[0,h/n*(i+.5),0]));return G};
boot({
 'corner-shop-1':{...L,build(S){shop(S);at(S,riceBag(),-.05,0,-.1,.12);at(S,riceHeap(.42,.13,1100,45),.62,0,1.0)}},
 'corner-shop-2':{...L,build(S){shop(S);at(S,soapPouch(),0,0,-.1,-.12);at(S,peg(),.5,0,1.15,.18,.85);at(S,peg(),.98,0,.6,-.45,.85)}},
 'corner-shop-3':{...L,build(S){shop(S);at(S,coffee(),-.22,0,-.1,.14,1.08);at(S,enamelCup({h:.6,fill:brew(.47)}),.74,0,.72,-.75,.74);S.add(beans(-.1,1.1,26,.26))}},
 'corner-shop-4':{...L,build(S){shop(S);at(S,towel(),0,.2,-1.18,0,.93)}},
 'corner-shop':{...L,cam:[0,2.7,12],look:[0,1.42,0],fov:21,build(S){group(S)}},
 'corner-shop-wide':{...L,cam:[0,2.6,11.5],look:[0,1.55,0],fov:19.8,build(S){group(S,1)}},
});
function group(S,wide){shop(S);
 if(wide){const h=.9;at(S,crate(4.7,h,1.3),0,0,-.85);at(S,riceBag(),-1.42,h,-.85,.1);at(S,coffee(),.02,h,-.85,.02);at(S,soapPouch(),1.45,h,-.85,-.1);const t=drape(.8,1.2,[.26,.74,.36,.67]);t.position.set(.02,h,-.2);S.add(t);at(S,enamelCup({fill:brew()}),1.35,0,.75,-.5,.62);at(S,riceHeap(.38,.12,900,40),-1.3,0,.75)
  }
 else{const h=.95;at(S,crate(3.3,h,1.3),0,0,-.8);at(S,riceBag(),-.78,h,-.8,.1);at(S,soapPouch(),.82,h,-.8,-.1);at(S,coffee(),-.82,0,.75,.12,.72);
  const t=drape(.86,1.25,[.27,.73,.4,.7]);t.position.set(.72,h,-.15);S.add(t);at(S,enamelCup({fill:brew()}),.35,0,1.15,-.5,.62)}}
