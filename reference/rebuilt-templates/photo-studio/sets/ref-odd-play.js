// Four products per picture on one white floor, far enough apart to be cut into four tiles.
import { T, SIZE, mat, mesh, boot } from '../kit.js';import * as M from '../models/ref-odd-play.js';
SIZE.product=[1440,1800];
const base={wall:'#ffffff',backdrop:false,leaves:false,fStop:400,fill:.8,sunPower:560,exposure:.5,fov:7,bounces:6,sun:[-1.05,2.1,-.3]};
const floor=S=>S.add(mesh(new T.PlaneGeometry(60,60),mat({color:'#f3f2ef',roughness:.95}),[0,0,0],[-Math.PI/2,0,0]));
// tilt = how far above the floor the camera looks from. Cells are 3.2 wide and 4 tall in the picture.
const four=(tilt,list)=>{const a=tilt*Math.PI/180,d=65.4;return{...base,cam:[0,d*Math.sin(a),d*Math.cos(a)],look:[0,0,0],focus:[0,0,0],build(S){floor(S);list.forEach(([o,p=[0,0],r=0,s=1,dy=0],i)=>{const cx=i%2?1.6:-1.6,cy=i<2?2:-2;o.position.set(cx+p[0],0,-(cy-1*0+p[1]+dy)/Math.sin(a));o.rotation.y=r;o.scale.setScalar(s);S.add(o)})}}};
boot({
 'ref-odd-play-1':four(30,[[M.tub(),[-.05,-.75],.2,1.02],[M.pot(),[-.1,-.55],.12,.98],[M.sticks(),[-.02,-.42],0,.98],[M.stool(),[-.02,-.62],.62,.98]]),
 'ref-odd-play-2':four(30,[[M.easel(),[-.05,-1.15],-.5,.98],[M.sharpener(),[-.15,-.45],-.25,.98],[M.arches(),[-.02,-.6],-.35,.95],[M.brushes(),[-.05,-.95],0,1]]),
 'ref-odd-play-3':four(89.5,[[M.pencils(),[0,0],0,1.08],[M.folded('#ddd0b4','#141412',0,['Snail cloth','90 x 34 cm'],0),[0,0],0,1],[M.pins(),[0,.05],0,.98],[M.sketchbook(),[0,0],0,1]]),
 'ref-odd-play-4':four(89.5,[[M.pencilTray(),[0,.45],0,1.05],[M.scissors(),[0,-.05],.0,1.02],[M.book(),[0,0],0,1.02],[M.floorpaper(),[0,0],0,1]]),
 'ref-odd-play-5':four(89.5,[[M.folded('#bccdd6','#1f3f86',0,['Rain cloth','90 x 34 cm'],9,2),[0,0],0,1],[M.apron(),[0,-.18],0,.9],[M.drawing(),[0,.3],0,1.05],[M.sketchbook(true),[-.05,0],-.05,1]]),
 'ref-odd-play-6':four(30,[[M.eraser(),[-.05,-.3],.35,1],[M.stamps(),[-.02,-.25],0,1.05],[M.pot(true),[-.35,-.5],.2,.88],[M.stoolSet(),[-.02,-.95],.62,.95]]),
 // second pictures for the product cards
 'ref-odd-play-7':four(30,[[M.sticksBox(),[0,-.55],-.5,1.02],[M.easel(true),[-.22,-1.1],Math.PI-.45,.98],[M.tunnel(),[.05,-.12],-.45,.88],[M.brushesLaid(),[0,-.1],0,.92]]),
 'ref-odd-play-8':four(30,[[M.sharpener(true),[-.15,-.4],.7,.98],[M.erasing(),[0,-.1],.12,1],[M.stamping(),[.05,.12],0,.92],[M.rolled(),[0,-.15],.5,.95]]),
 'ref-odd-play-9':four(89.5,[[M.pencilCase(),[0,0],0,1.05],[M.clothOpen(),[0,.12],0,.92],[M.pinCard(),[0,.1],0,.98],[M.trayShut(),[0,0],0,1.05]]),
 'ref-odd-play-0':four(89.5,[[M.scissors(.42),[0,0],0,.95],[M.bookOpen(),[0,0],0,.95],[M.apronFolded(),[0,-.1],0,1],[M.crayonRing(),[0,.12],0,.88]]),
});
