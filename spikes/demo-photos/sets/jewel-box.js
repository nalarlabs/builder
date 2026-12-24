// Nalar Istimewa for the template "jewel-box": festive evening. Deep purple velvet table, gold tray, satin, warm glow, opened gift box.
import { T, boot, mesh, mat } from '../kit.js';
import { setLine, blouseFolded, hijabFolded, wedge, build } from '../models/modest.js';
import { satinDraped, clutch, broochBox, giftBox, tray, glow, brocadeMat, satinMat, velvetMat } from '../models/modest-extra.js';
import { reseed, rr } from '../kit.js';
setLine('ISTIMEWA');
const WALL='#6b3292',TABLE='#43195c';
const put=(S,o,p,ry=0,s=1)=>{o.position.set(...p);o.rotation.y=ry;o.scale.setScalar(s);S.add(o);return o};
const goldTrim=()=>mat({color:'#dca94a',metalness:.9,roughness:.3});
const pearlButton=()=>{const g=new T.Group();g.add(mesh(new T.SphereGeometry(.026,28,20),mat({color:'#e0ad4e',metalness:1,roughness:.2}),[0,.018,0]));return g};
// folded kebaya-style top with a stand collar, on its folded satin skirt
function setBrokat(up=1.6){const G=new T.Group(),sk=hijabFolded({color:'#54207a',color2:'#5f2788',opacity:1,label:false,up:1.2});sk.scale.set(1.24,1,1.62);sk.position.z=.03;G.add(sk);
 const b=blouseFolded({cloth:brocadeMat({}),standCollar:true,trim:goldTrim(),button:pearlButton(),buttons:7,label:'#f3e6cf',labelInk:'#4b1d6b',tag:'#f6ecd9',tagInk:'#4b1d6b',up});b.position.y=.128;G.add(b);return G}
// velvet table with soft waves, dark wall, blurred golden lights behind
function stage(S,{lights=true}={}){const v=velvetMat(TABLE);S.add(mesh(build(260,220,(a,b,p)=>{const x=(a-.5)*16,z=(b-.45)*8,far=T.MathUtils.smoothstep(Math.hypot(x*.8,z),1.7,3.4);return p.set(x,-3.2*T.MathUtils.smoothstep(-z,2.0,2.7)+far*(.05*Math.sin(x*1.7+z*.8)+.04*Math.sin(z*2.3-x*.9)+.03*Math.sin(x*3.1+1))-.002-.10*far,z)},(a,b)=>[a*8,b*7]),v));
 S.add(mesh(new T.PlaneGeometry(40,20),mat({color:WALL,roughness:.9}),[0,3,-7.5]));
 if(lights){reseed(23);for(let i=0;i<70;i++)S.add(glow([rr(-5.5,5.5),rr(-2.6,1.6),rr(-7.2,-5)],rr(.03,.06),i%3?'#ffb648':'#ffd9a0',rr(9,20)))}
 S.add(glow([3.4,3.0,-1.4],.6,'#ffa03c',10));S.add(glow([-4.2,2.6,2.6],.8,'#ffb45e',7))}
const LOOK={wall:WALL,backdrop:false,sun:[-1.1,1.5,.75],sunPower:480,fill:.40,exposure:.86,leaves:false,fStop:.6,cam:[0,2.75,5.7],look:[0,.50,0]};
const lean=(S,o,tilt,w,d,s)=>{const g=wedge({w,d,low:.05,tilt,color:'#4b1c68',r:.05});o.position.set(...g.userData.top);o.position.y+=.002;o.rotation.x=g.userData.tilt;g.add(o);return put(S,g,[0,0,.05],-.12,s)};
boot({
 'jewel-box-1':{...LOOK,focus:[0,.6,.2],build(S){stage(S);lean(S,setBrokat(),.50,1.72,2.05,.98)}},
 'jewel-box-2':{...LOOK,focus:[0,.5,.4],build(S){stage(S);put(S,satinDraped({color:'#dcab4e',block:velvetMat('#5a2480'),tag:'#4b1d6b',tagInk:'#f3d58c'}),[.05,0,-.42],.10,.95)}},
 'jewel-box-3':{...LOOK,focus:[0,.4,.2],build(S){stage(S);const c=clutch({});c.rotation.x=-.14;const g=new T.Group();g.add(c);put(S,g,[-.08,0,-.1],-.16,1.0)}},
 'jewel-box-4':{...LOOK,focus:[0,.4,.1],build(S){stage(S);put(S,broochBox({}),[0,0,.02],-.14,.98)}},
 'jewel-box':{...LOOK,cam:[.10,4.1,8.6],look:[.10,.62,0],focus:[0,.5,.3],build(S){group(S)}},
 'jewel-box-wide':{...LOOK,cam:[.08,3.2,6.6],look:[.08,.60,0],focus:[0,.5,.3],build(S){group(S)}},
});
function group(S){stage(S);const b=giftBox({w:1.75,d:1.72,lean:.22});put(S,b,[-.12,0,-.55],.08);const k=setBrokat(1.2);k.position.set(-.12,b.userData.top-.06,.02);k.scale.setScalar(.98);b.add(k);
 put(S,tray({r:.60}),[.74,0,1.02]);put(S,hijabFolded({cloths:[satinMat('#cf9c40'),satinMat('#e0b25a')],tag:'#4b1d6b',tagInk:'#f3d58c',up:1.2}),[.74,.03,1.03],-.22,.74);put(S,broochBox({}),[-.72,0,.98],.24,.60);const c=clutch({chain:false});c.rotation.x=-.16;const g=new T.Group();g.add(c);put(S,g,[.92,0,.22],-.30,.68)}
