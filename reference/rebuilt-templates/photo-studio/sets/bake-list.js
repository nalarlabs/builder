// bake-list: small bakery morning. Pale blue boards, white table, soft window from the left.
import { boot } from '../kit.js';
import { bolu, boluSlice, cakeStand, plate, brownies, nastar, nastarPile, roti, bun, crumbs, panelWall, table, windowLight } from '../models/food-extra.js';
const at=(o,x,y,z,ry=0,s=1)=>{o.position.set(x,y,z);o.rotation.y=ry;o.scale.setScalar(s);return o};
const room=(S,o)=>{o.backdrop=false;S.add(panelWall({z:-1.75,color:'#b4cde4'}));S.add(table({color:'#f4f0e8'}));windowLight(S,{from:[-4.6,3.4,2.4],power:13,w:3,h:3})};
const base={wall:'#b4cde4',leaves:false,sunPower:0,fill:.52,exposure:.95,fov:21};
const pic={...base,cam:[0,3.1,8.4]};
boot({
 'bake-list-1':{...pic,look:[0,.72,0],build(S,o){room(S,o);S.add(at(cakeStand(),-.1,0,-.25,0));S.add(at(bolu(),-.1,.5,-.25,0,1.18));S.add(at(plate({r:.5,rim:'#2c4a7c'}),.62,0,.9));S.add(at(boluSlice(),.64,.055,.91,2.2,.85));S.add(crumbs(.35,1.2,40,.35))}},
 'bake-list-2':{...pic,look:[0,.55,0],build(S,o){room(S,o);S.add(at(brownies(),0,0,0,-.1,1.12));S.add(crumbs(.5,1.25,50,.4,['#3a190b','#5a2f18','#6b3a20']))}},
 'bake-list-3':{...pic,look:[0,.62,0],build(S,o){room(S,o);S.add(at(nastar(),-.12,0,-.2,.06,1.12));S.add(at(plate({r:.5,rim:'#2c4a7c'}),.6,0,.88));S.add(nastarPile(.6,.88,8,.24,.055))}},
 'bake-list-4':{...pic,look:[0,.42,0],build(S,o){room(S,o);S.add(at(roti({miss:3}),0,0,-.25,-.08,.98));S.add(at(plate({r:.42,rim:'#2c4a7c'}),.55,0,1.45));S.add(at(bun(),.55,.045,1.45,.35,.86));S.add(crumbs(-.15,1.2,40,.3,['#f2d596','#fff0cc','#c9782a']))}},
 'bake-list':{...base,cam:[0,3.4,10.6],look:[0,1.02,0],build(S,o){room(S,o);S.add(at(cakeStand({h:.95}),-.5,0,-.7));S.add(at(bolu(),-.5,.95,-.7,.12,1.18));S.add(at(nastar(),.86,0,-.35,-.1,1.05));S.add(at(roti({miss:3}),-.46,0,.85,.05,.86));S.add(at(bun(),.82,0,1.05,.3,.76));S.add(crumbs(.6,1.35,40,.4,['#f2d596','#fff0cc','#c9782a']))}},
 'bake-list-wide':{...base,cam:[0,3.1,10.4],look:[0,.82,0],fov:19,build(S,o){room(S,o);S.add(at(brownies(),-1.55,0,-.1,.14,.98));S.add(at(cakeStand({h:.6}),0,0,-.55));S.add(at(bolu(),0,.6,-.55,.05,1.12));S.add(at(nastar(),1.66,0,-.3,-.14,.98));S.add(at(roti(),.1,0,1.0,0,.78));S.add(crumbs(1.15,1.0,24,.22,['#f2d596','#fff0cc','#c9782a']))}},
});
