// Nalar Modest: Indonesian modest fashion. The products live in ../models/modest.js; this file only stages them.
import { boot, plinth } from '../kit.js';
import { tunicHanging, blouseFolded, hijabsOnRail, pashminaDraped, wallRail, slab, wedge, room } from '../models/modest.js';
const put=(S,o,p,ry=0,s=1)=>{o.position.set(...p);o.rotation.y=ry;o.scale.setScalar(s);S.add(o);return o};
const WALLSUN=[-2.1,1.35,1.0];
// tunic and hijabs on one wall rail, blouse on a sloping block, pashmina on its round block
function group(S,{x=0,barY,z,len,tx,ts=.86,hx,hs,bx,bz,br=.12,px,pz,ps,pr=0}){put(S,wallRail({len,out:.2}),[x,barY,z]);
 const t=tunicHanging({up:1.2});put(S,t,[tx,barY+.055-t.userData.hookY*ts,z],0,ts);const h=hijabsOnRail({withRail:false,up:1.2});put(S,h,[hx,barY+.045*(1-hs)-h.userData.barY*hs,z],0,hs);
 const w=wedge({color:'#ead9c4'}),b=blouseFolded({up:1.2});b.position.set(...w.userData.top);b.position.y+=.002;b.rotation.x=w.userData.tilt;w.add(b);put(S,w,[bx,0,bz],br,.86);
 put(S,pashminaDraped({up:1.2}),[px,0,pz],pr,ps)}
boot({
 'modest-1':{wall:'#dcc3ae',backdrop:false,sun:WALLSUN,cam:[.15,2.1,9.6],look:[0,1.86,0],leafAt:[1.9,2.6,-.2],leafDist:6,build(S,o){S.add(room({color:o.wall,wallZ:-.2}));const t=tunicHanging();const y=.36;put(S,t,[0,y,0]);put(S,wallRail({len:2.0}),[0,y+t.userData.hookY-.055,0])}},
 'modest-2':{wall:'#b9c9cf',cam:[0,5.0,2.9],look:[0,.1,.0],leafAt:[1.2,.4,-1],build(S){put(S,slab({w:1.48,h:.14,d:1.85,color:'#eadfce'}),[-.04,0,0],.1);put(S,blouseFolded(),[-.04,.142,.06],.1)}},
 'modest-3':{wall:'#c5ccb4',backdrop:false,sun:WALLSUN,cam:[.1,1.95,6.9],look:[0,1.62,0],leafAt:[1.9,2.2,-.2],leafDist:6,build(S,o){S.add(room({color:o.wall,wallZ:-.3}));const h=hijabsOnRail({withRail:false});put(S,h,[0,.85,0]);put(S,wallRail({len:2.3,out:.3}),[0,.85+h.userData.barY,0])}},
 'modest-4':{wall:'#e6cfae',cam:[-1.2,2.3,6.5],look:[-.12,.50,.3],build(S){put(S,pashminaDraped(),[0,0,-.3])}},
 'modest':{wall:'#dcc3ae',backdrop:false,sun:WALLSUN,cam:[0,3.2,12.2],look:[0,1.88,0],leafAt:[2.4,3.6,-.4],leafDist:6,build(S,o){S.add(room({color:o.wall,wallZ:-.9}));group(S,{x:.02,barY:3.95,z:-.7,len:3.6,tx:-.86,hx:.72,hs:.86,bx:-.76,bz:.75,px:.85,pz:.35,ps:.84})}},
 'modest-wide':{wall:'#dcc3ae',backdrop:false,sun:WALLSUN,cam:[0,3.0,11.6],look:[0,1.82,0],leafAt:[3.4,3.4,-.4],leafDist:6,build(S,o){S.add(room({color:o.wall,wallZ:-.9}));group(S,{x:0,barY:3.85,z:-.7,len:4.5,tx:-1.4,hx:.85,hs:1,bx:-.45,bz:.8,br:.08,px:1.45,pz:.3,ps:.95})}},
});
