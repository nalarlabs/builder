// play-class: craft and hobby classes. Warm cream, teal blue, orange, sunny.
import { T, mat, mesh, boot } from '../kit.js';
import { clean, at, rest, cove, clayBowl, turntable, TT, loopTool, clayKnife, sponge, paintBox, washes, sheet, brush, cup, waxJar, spoon, flakePile, wickCoil, pompom, cutout, glue, scissors, steel } from '../models/a-new.js';
import { pencil } from '../models/general-extra.js';
const CR='#FFF6E6',TE='#0E6E8C',OR='#FF8F5A',YE='#FFD45C',SK='#9fd0dc',PK='#ffb3a0';
const base={wall:'#ffe9c4',backdrop:false,leaves:false,sun:[-1.15,1.35,.75],sunPower:760,fill:.55,exposure:.68,fov:20,cam:[0,4.6,9.4],look:[0,.5,0],fStop:4};
const room=(S,c='#fcdba6')=>cove(S,c,{amt:.25});
const mat2=(r,c)=>mesh(new T.CylinderGeometry(r,r,.03,160),mat({color:c,roughness:.8}),[0,.015,0]);
const brushes=(S0,list,mark=true)=>{const G=new T.Group();G.add(cup({color:TE,mark}));for(const [a,t,c,tip,L] of list){const b=new T.Group(),q=brush({color:c,tip,L,w:.075});b.add(q);q.rotation.z=-t;b.rotation.y=a;b.position.set(-Math.cos(a)*.24,.07,Math.sin(a)*.24);G.add(b)}return G};
const BR=[[.3,.2,OR,'#1f8fd0',2.0],[2.4,.22,YE,'#e2447a',1.85],[4.2,.2,'#f4efe2','#ff9a3c',2.1],[5.4,.24,'#e2553c','#2f9e58',1.75]];
const pot=()=>{const G=new T.Group();G.add(turntable());G.add(at(clayBowl(),0,TT,0));return G};
const scenes={
 'play-class-1':{...base,look:[0,.42,.1],fov:21.5,build(S){room(S);S.add(at(pot(),.0,0,-.35));S.add(at(loopTool(),-.4,0,1.12,.2,.72),at(clayKnife(),-.2,0,1.42,.1,.72));S.add(at(sponge(),.92,0,1.02,.4,.85))}},
 'play-class-2':{...base,cam:[0,6.4,8.4],look:[0,.42,.05],fov:22.5,build(S){room(S,'#fbb795');S.add(at(sheet(1.3,1.5,washes,{color:'#fffdf6',lift:0,bow:.01}),-.5,0,.86,.16));S.add(at(paintBox(),-.1,0,-.5,.08,.88));S.add(at(brushes(S,BR),.8,0,.85,.2,.8))}},
 'play-class-3':{...base,look:[0,.42,.1],build(S){room(S,'#9fced6');S.add(at(waxJar({bar:true}),-.45,0,-.3,.1,1.12),at(waxJar({label:TE,wax:'#ffc9a3',r:.4,h:.78}),.62,0,.02,-.12,1.08));S.add(at(spoon(),-.55,0,.98,.18,.82));S.add(at(flakePile({n:40,s:.2,h:.05}),-.72,0,1.45));S.add(at(wickCoil(),.72,0,1.3,2.6,.7))}},
 'play-class-4':{...base,cam:[0,7.2,7.4],look:[0,.1,.1],fov:21.5,build(S){room(S);S.add(at(cutout('rect',.62,TE),-.38,0,-.5,.14));S.add(at(cutout('star',.5,YE),-.68,.024,-.62,.3));S.add(at(cutout('heart',.36,'#ff7f63'),.12,.024,-.42,-.25));S.add(at(cutout('flower',.3,PK),-1.0,0,.42,.2));S.add(at(scissors({handle:OR,blunt:true,L:1.0,open:.42}),.02,0,.72,.42,.66));S.add(at(glue(),.9,0,-.55,-.2,.72));S.add(at(pompom({color:OR}),.85,0,.3),at(pompom({color:TE,r:.2}),1.02,0,.76),at(pompom({color:YE,r:.17}),.66,0,.92));S.add(at(pencil({color:TE,end:OR}),-.3,0,1.36,.08,.85),at(pencil({color:YE,end:TE}),-.2,0,1.56,-.04,.85))}},
 'play-class':{...base,cam:[0,4.2,11],look:[0,.68,.1],fov:20,build(S){room(S);S.add(at(pot(),-.32,0,-.55,0,.86));S.add(at(brushes(S,BR,false),.95,0,-.62,.2,.95));S.add(at(waxJar({label:TE}),.82,0,.55,-.1,.85));S.add(at(pompom({color:OR}),-.98,0,.68),at(pompom({color:YE,r:.18}),-.62,0,.98));S.add(at(cutout('star',.36,TE),-.02,0,1.02,.3));S.add(at(pencil({color:OR,end:TE}),.3,0,1.45,.12,.8));S.add(at(pompom({color:TE,r:.15}),1.05,0,1.2))}},
};
for(const k in scenes){const b=scenes[k].build;scenes[k].build=(S,o)=>{b(S,o);clean(S)}}
boot(scenes);
