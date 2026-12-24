// Template primary-room: bold colour blocks, hard sun, geometric shapes. Products: Nalar Warna.
import { T, boot } from '../kit.js';
import { mug, put, settle } from '../models/home.js';
import { vase, ballFlower, poster, clock, cyl, ball, cube, WARNA } from '../models/home-extra.js';
const BLUE='#1746d1',YEL='#ffc814',RED='#e02a22',WHITE='#fbf8f0';
const base={leaves:false,sun:[-1.35,1.5,1.25],sunPower:820,fill:.5,exposure:.78,cam:[0,2.5,9.3],look:[0,.95,0],focus:[0,.9,.6],fov:23.5};
const mugC={glazeTop:'#fdf6e6',glazeBottom:BLUE,ink:'#fff8ea',clay:'#fdf6e6',rustic:false,brand:WARNA};
function flowers(v,list){for(const [lx,lz,H,c] of list){const f=ballFlower({lx,lz,H,color:c,r:.17});f.position.y=.72;v.add(f)}return v}
function leanPoster(S,x,z,o={},s=1,tilt=.09,y=0,ry=0){const p=poster(o),g=new T.Group();p.rotation.x=-tilt;g.add(p);put(S,g,x,z,y,ry,s);settle(g,y);return g}
boot({
 'primary-room-1':{...base,wall:YEL,build(S){S.add(cyl(1.32,.34,RED));put(S,mug(mugC),-.16,0,.34,-.12)}},
 'primary-room-2':{...base,wall:BLUE,look:[0,1.25,0],fov:25.5,build(S){put(S,cube(1.7,.34,1.7,WHITE),0,0);const v=flowers(vase({color:YEL,ink:BLUE}),[[-.32,.05,1.5,RED],[.06,-.05,1.85,WHITE],[.36,.02,1.35,RED]]);put(S,v,0,0,.34)}},
 'primary-room-3':{...base,wall:RED,look:[0,1.2,0],fov:23,build(S){leanPoster(S,-.05,0);put(S,cube(3.6,1.7,.5,RED),0,-.52);put(S,ball(.3,YEL),1.0,.55);}},
 'primary-room-4':{...base,wall:'#d5e0f5',build(S){put(S,cube(2.2,.34,1.5,RED),0,0);put(S,clock(),0,.05,.34,-.1)}},
 'primary-room':{...base,wall:YEL,cam:[0,3,12],look:[0,1.62,0],fov:23,build(S){group(S,0)}},
 'primary-room-wide':{...base,wall:YEL,cam:[0,2.7,12],look:[.1,1.38,0],fov:18.5,build(S){group(S,1)}},
});
function group(S,w){const vs=()=>flowers(vase({color:WHITE,ink:BLUE}),[[-.3,0,1.35,RED],[.24,.03,1.6,BLUE]]),ck=()=>clock({base:YEL,ball:RED});
 if(!w){put(S,cube(1.9,1.2,1.5,BLUE),-.62,-.75);leanPoster(S,-.62,-.62,{},.88,.06,1.2);put(S,cube(1.5,.95,1.3,RED),.9,-.3);put(S,ck(),.9,-.15,.95,-.12,.8);
  put(S,mug(mugC),-.72,.95,0,-.15,.8);put(S,vs(),.98,1.15,0,-.1,.6)}
 else{put(S,cyl(1.0,.3,WHITE),-1.95,.2);put(S,mug(mugC),-2.05,.2,.3,-.1,.86);put(S,cube(1.9,.55,1.4,BLUE),-.35,-.7);leanPoster(S,-.35,-.6,{},.97,.06,.55);put(S,cube(1.5,.9,1.3,RED),1.35,-.35);put(S,ck(),1.35,-.2,.9,-.1,.88);put(S,vs(),2.2,.95,0,-.15,.7)}
}
