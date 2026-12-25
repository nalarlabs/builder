// chilli-jar: loud packshots. Camera straight on, saturated yellow and red paper, one hard light.
import { boot, mat, mesh, RoundedBoxGeometry } from '../kit.js';
import { sambal, keripik, chilli, shallot, shallotHalf } from '../models/food.js';
import { bubukCabai, chilliPowder, spicyChips, seamless } from '../models/food-extra.js';
const at=(o,x,y,z,ry=0,s=1)=>{o.position.set(x,y,z);o.rotation.y=ry;o.scale.setScalar(s);return o};
const Y='#ffa800',D='#b00808',RED='#c81e1e';
const base={leaves:false,sun:[-1.15,1.05,1.5],sunPower:1100,fill:.42,exposure:.64,fov:19};
const pic=(wall,h)=>({...base,wall,cam:[0,1.15,9.4],look:[0,h,0]});
const bg=(S,o)=>{o.backdrop=false;S.add(seamless(o.wall,-1.15,.5))};
const merah=(x={})=>sambal({wet:true,simple:true,lid:RED,lidMetal:false,label:'#ffffff',accent:RED,ink:'#17130a',...x});
const ijo=(x={})=>sambal({wet:true,simple:true,kind:'ijo',name:'Sambal Ijo',lid:'#2c6b1f',lidMetal:false,label:'#ffffff',accent:'#2c6b1f',ink:'#17130a',...x});
const pedas=()=>keripik({simple:true,name:['Keripik','Pedas'],sub:'',bag:'#17130a',ray:'#2c2413',label:'#ffc531',ink:RED,light:'#ffffff'});
boot({
 'chilli-jar-1':{...pic(Y,.78),build(S,o){bg(S,o);S.add(at(merah(),0,0,-.05,.06,1.26));S.add(at(chilli(.68,.062,.5),-.36,0,1.0,.2));S.add(at(chilli(.66,.06,-.5),.5,0,1.05,-.15));S.add(at(shallot(.74,.5,1),.84,0,.5))}},
 'chilli-jar-2':{...pic(D,.78),build(S,o){bg(S,o);S.add(at(ijo(),0,0,-.05,-.06,1.26));S.add(at(chilli(.68,.062,.5,'#4c8a1c'),-.36,0,1.05,.2));S.add(at(chilli(.66,.06,-.5,'#5c9a22'),.5,0,1.0,-.15));S.add(at(shallot(.74,2.5,2),-.84,0,.5))}},
 'chilli-jar-3':{...pic(D,1.0),build(S,o){bg(S,o);S.add(at(pedas(),0,0,-.1,.08,.98));S.add(spicyChips([[-.62,.05,.75,0,0,0],[-.6,.24,.46,1.15,.2,.1,.25],[-.3,.05,.95,0,2,0],[.6,.05,.8,0,.6,0],[.62,.24,.46,1.1,-.3,-.1,.26],[.76,.05,.6,0,1.2,0,.21]]))}},
 'chilli-jar-4':{...pic(Y,.84),build(S,o){bg(S,o);S.add(at(bubukCabai(),-.12,0,-.1,.05,1.18));S.add(at(chilliPowder({r:.36,h:.19}),.52,0,.75));S.add(at(chilli(.68,.062,.5,'#e0281a'),-.4,0,1.0,.2))}},
 'chilli-jar':{...base,wall:Y,cam:[0,1.5,11.6],look:[0,1.13,0],fov:21.5,build(S,o){bg(S,o);S.add(at(pedas(),-.6,0,-.55,.1,1.1));S.add(at(merah(),.72,0,.1,-.06,.98));S.add(at(ijo(),.74,1.255,.08,.08,.82));S.add(at(chilli(.9,.07,.5),-.55,0,.85,.25));S.add(at(chilli(.8,.065,-.5),.2,0,1.0,-.3))}},
 'chilli-jar-wide':{...base,wall:Y,cam:[0,1.3,11.6],look:[0,.88,0],fov:17,build(S,o){bg(S,o);S.add(at(pedas(),.18,0,-.5,.06,.86));S.add(at(merah(),1.17,0,.15,-.05,.8));S.add(at(ijo(),1.18,1.024,.14,.06,.68));S.add(at(bubukCabai(),2.06,0,-.05,-.12,.78));S.add(at(chilli(.62,.055,.5),.35,0,.7,.2));S.add(at(chilli(.55,.05,-.5),1.85,0,.75,-.15))}},
});
