// quiet-hour: salon and massage. Warm charcoal, oat, sand; plain plaster, soft side light, high calm camera.
import { T, mat, mesh, boot } from '../kit.js';
import { clean, at, rest, cove, towelRoll, towelFold, scissors, comb, oilBottle, woodBowl, tintBowl, tintBrush, creamTube, hairDryer, roundBrush, stemVase } from '../models/a-new.js';
import { dryGrass } from '../models/modest-extra.js';
const CH='#35322E',OAT='#e9e2d6',SAND='#B9A58C';
const base={wall:'#cfc4b4',backdrop:false,leaves:false,sun:[-1.7,1.15,.55],sunPower:430,fill:.62,exposure:.8,fov:20,cam:[0,6.0,8.6],look:[0,.3,0],fStop:4};
const room=(S,c='#d9d0c2')=>cove(S,c);
const scenes={
 'quiet-hour-1':{...base,cam:[0,6.4,8.2],look:[0,.25,0],fov:22,build(S){room(S);S.add(at(towelFold({color:'#cdbca4',W:2.3,D:1.65}),0,0,0,.1));S.add(at(scissors(),.2,.372,.3,.42,.78));S.add(at(comb(),-.02,.372,-.38,.2,.8))}},
 'quiet-hour-2':{...base,cam:[0,4.2,9.4],look:[0,.78,0],build(S){room(S);S.add(at(towelRoll({color:OAT}),.5,0,-.55,-1.05,1.1));S.add(at(oilBottle(),-.42,0,.05,.05,1.02));S.add(at(woodBowl(),.5,0,.85,0,.9))}},
 'quiet-hour-3':{...base,bounces:5,look:[0,.3,.1],build(S){room(S);const b=new T.Group();const K={cream:'#8a5c3c'};b.add(tintBowl(K));const q=tintBrush(K);q.position.set(-.2,.46,.2);q.rotation.set(0,.95,.17,'YXZ');b.add(q);S.add(at(b,-.12,0,-.3,0,1.0));S.add(at(creamTube(),.1,0,1.0,.16,.86))}},
 'quiet-hour-4':{...base,look:[0,.2,.3],build(S){room(S);S.add(at(hairDryer(),.02,0,-.5,.25,.84));S.add(at(roundBrush(),-.62,0,.62,-.95,.72))}},
 'quiet-hour':{...base,cam:[0,3.6,11.5],look:[0,.88,0],fov:19,build(S){room(S);const e=-1.12;S.add(at(towelRoll({color:OAT,W:1.5}),-.62,0,-.75,e),at(towelRoll({color:'#a8947a',W:1.5}),.3,0,-.75,e),at(towelRoll({color:OAT,W:1.5}),-.16,.73,-.75,e));S.add(at(oilBottle(),.7,0,.42,-.1));const v=new T.Group();v.add(stemVase({color:'#7d7265'}));const g=dryGrass({n:1,H:1.5,color:'#cbb491'});g.position.y=.8;v.add(g);S.add(at(v,-1.02,0,.35,.4,.95));S.add(at(comb(),-.22,0,1.15,.12,.72))}},
};
for(const k in scenes){const b=scenes[k].build;scenes[k].build=(S,o)=>{b(S,o);clean(S)}}
boot(scenes);
