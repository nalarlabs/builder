// warm-kitchen-food: friendly home kitchen. Cream and orange tiles, round wooden board, gentle light, packs open.
import { boot } from '../kit.js';
import { sambal, kacang, kopi, keripik, sambalDish, peanuts, shellNut, beans, crackers, chilli, shallot } from '../models/food.js';
import { tileWall, table, board, windowLight, coffeeCup, block } from '../models/food-extra.js';
const at=(o,x,y,z,ry=0,s=1)=>{o.position.set(x,y,z);o.rotation.y=ry;o.scale.setScalar(s);return o};
const F='"Arial Rounded MT Bold",sans-serif',O='#d9480f',GR='#2f7d4f',CR='#fff4de';
const kit=(S,o,r=1.25,bz=.15)=>{o.backdrop=false;S.add(tileWall({z:-1.6,size:.6,pattern:(i,j)=>(i+j)%2==0&&(j%2==0)?'#f2a56b':null}));S.add(table({color:'#f6ead3'}));windowLight(S,{from:[-4.2,4.2,3.6],power:9,w:3.2,h:3.2,color:'#ffeccf'});if(r)S.add(at(board({r}),0,0,bz))};
const base={wall:'#f7e2c0',leaves:false,sun:[-1,1.3,1.5],sunPower:170,fill:.62,exposure:.86};
const pic=h=>({...base,cam:[0,2.2,8.8],look:[0,h,0],fov:21});
const T0=.09,o={font:F,simple:true};
const sb=()=>sambal({...o,wet:true,lid:GR,lidMetal:false,label:CR,accent:O,ink:'#3a1a0a'}),kc=(open=true)=>kacang({...o,open,lid:O,label:CR,ink:GR,accent:O}),kp=()=>kopi({...o,bag:GR,label:CR,ink:'#24573a',accent:O,sun:'#f08a3c',hill:'#4f9a68'}),kr=()=>keripik({...o,open:true,sub:'Snack',bag:O,ray:'#e8642c',label:CR,ink:O,light:CR});
const up=(s,y=T0)=>{s.position.y+=y;return s};
boot({
 'warm-kitchen-food-1':{...pic(.72),build(S,o){kit(S,o);S.add(at(sb(),-.1,T0,-.1,.08,1.2));S.add(at(sambalDish(),.62,T0,.8,0,.78));S.add(at(chilli(.9,.065,.5),-.55,T0,.85,.2));S.add(at(shallot(.95,2.4,3),-1.0,T0,.35))}},
 'warm-kitchen-food-2':{...pic(.82),build(S,o){kit(S,o);S.add(at(kc(),-.08,T0,-.1,.06,1.1));S.add(up(peanuts(.48,.88,26,.3)));S.add(at(shellNut(1),-.62,T0,.75,.4))}},
 'warm-kitchen-food-3':{...pic(1.05),build(S,o){kit(S,o);S.add(at(kp(),-.12,T0,-.2,.1,.98));S.add(at(coffeeCup(),.62,T0,.68,-.5,.88));S.add(up(beans(-.42,.85,22,.24)))}},
 'warm-kitchen-food-4':{...pic(1.1),build(S,o){kit(S,o);S.add(at(kr(),0,T0,-.15,-.08,.93));S.add(up(crackers([[-.5,.03,.75,0,0,0],[-.46,.1,.72,.05,1,-.04],[.5,.03,.8,0,2,0],[.62,.11,.7,.1,.2,.18]])))}},
 'warm-kitchen-food':{...base,cam:[0,3.0,12],look:[0,1.33,0],fov:21.5,build(S,o){kit(S,o,0);S.add(at(block({w:3.1,h:.84,d:.84}),0,0,-1.08));S.add(at(board({r:1.33}),0,0,.70));S.add(at(kp(),-.74,.84,-1.06,.1));S.add(at(kr(),.72,.84,-1.06,-.08,.92));S.add(at(sb(),-.62,T0,.72,.1,.86));S.add(at(kc(),.62,T0,.62,-.06,.7));S.add(at(chilli(.6,.05,.5),-.05,T0,1.35,.2));S.add(up(peanuts(1.1,1.12,10,.17)))}},
 'warm-kitchen-food-wide':{...base,cam:[0,2.5,10.6],look:[0,.95,0],fov:18.5,build(S,o){kit(S,o,0);S.add(at(board({r:1.05}),-1.15,0,.1));S.add(at(sb(),-1.72,T0,.25,.16,.98));S.add(at(kp(),-.68,T0,-.3,.08));S.add(at(kr(),.72,0,-.35,-.06));S.add(at(kc(),1.75,0,.15,-.14,.96));S.add(at(chilli(.8,.06,.5),-1.0,T0,.85,.1));S.add(crackers([[.55,.03,.8,0,0,0],[.6,.1,.76,.05,1,-.04]]));S.add(peanuts(1.35,1.05,14,.2))}},
});
