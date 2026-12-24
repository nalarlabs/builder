// Template slow-deck: made-to-order furniture. Sand plaster room, low late sun, leaf shadows, honey wood and slate blue.
import { T, mat, mesh, boot } from '../kit.js';
import { put, mug } from '../models/home.js';
import { plasterMat, wall, floor } from '../models/home-extra.js';
import { timber, limb, lounge, sideTable, bench, rattan, cushion, linen, group } from '../models/c-new.js';
const SUN=[-1.7,1.05,1.3],WZ=-2.1,SLATE='#2b4359',HONEY='#c88a4a';
const base={wall:'#e4d2b6',backdrop:false,leaves:true,leafAt:[.9,1.7,WZ],leafRot:.75,leafScale:.8,leafDist:4.6,sun:SUN,sunPower:980,fill:.44,exposure:.84,fov:22,cam:[0,2.1,10],look:[0,.95,0],focus:[0,.9,.5]};
function room(S,c='#e8d9be',f='#cdb793'){S.add(wall(plasterMat(c,5,.7),WZ));S.add(floor(plasterMat(f,4,.9)));S.add(limb([[-9,.09,WZ+.03],[9,.09,WZ+.03]],.05,.18,mat({color:'#efe3cd',roughness:.7}),{n:8,round:.01}))}
const wood=()=>timber(HONEY,'#6f3c14');
const cup=()=>mug({glazeTop:'#efe7d6',glazeBottom:SLATE,ink:'#f4ecdc',brand:{main:'Nalar',sub:'',m:.7,y:.7}});
const pad=()=>cushion(.8,.15,.68,linen(SLATE),{seed:3,top:.06,label:[-.14,0,.26,.1]});
boot({
 'slow-deck-1':{...base,build(S){room(S);put(S,lounge({wood:wood(),seat:SLATE}),.02,.1,0,-.62)}},
 'slow-deck-2':{...base,look:[0,.72,0],fov:17.5,build(S){room(S);put(S,sideTable({wood:wood()}),0,.1,0,0);put(S,cup(),.14,.16,1.05,-.25,.23)}},
 'slow-deck-3':{...base,look:[0,.55,0],cam:[0,3.4,9.6],fov:22.5,build(S){room(S);const b=group(bench({wood:wood()})),c=pad();c.position.set(.7,.985,.0);c.rotation.set(0,.12,0);b.add(c);put(S,b,-.1,.1,0,-.52)}},
 'slow-deck-4':{...base,look:[0,1.72,0],cam:[0,1.6,10],fov:20,leafAt:[1.1,2.4,WZ],build(S){room(S);put(S,rattan(),0,.2,1.15)}},
 'slow-deck':{...base,cam:[0,2.2,12],look:[.08,1.13,0],fov:21.3,leafAt:[-.3,2.0,WZ],build(S){room(S);const w=wood();put(S,lounge({wood:w,seat:SLATE}),-.42,.0,0,.45);put(S,sideTable({wood:w}),.98,.85,0,0,.72);put(S,cup(),1.03,.92,.756,-.25,.19);put(S,rattan(),.95,-.5,1.55,0,.56)}},
});
