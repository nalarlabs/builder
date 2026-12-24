// Template garden-corner: shady terrace, olive wall, clay tiles, light through leaves. Products: Kebun Nalar.
import { T, rr, mat, mesh, boot } from '../kit.js';
import { put, settle } from '../models/home.js';
import { pot, dirt, moneyPlant, candle, lemongrass, wateringCan, frond, pebbles, plasterMat, wall, tileFloor, dapple, cube } from '../models/home-extra.js';
const SUN=[-1.2,1.45,1.1],WZ=-1.7;
const base={wall:'#7c8246',backdrop:false,leaves:false,sun:SUN,sunPower:760,fill:.5,exposure:.8,cam:[0,2.5,9.3],look:[0,.95,0],focus:[0,.8,.6],fov:23.5};
function terrace(S,o={}){S.add(wall(plasterMat('#7f8748',5,.8),WZ));S.add(tileFloor());S.add(dapple([0,1.3,-.3],SUN,o))}
function plantPot(o={},p={}){const G=pot({color:'#efe4cc',ink:'#4c5a1c',soil:true,...o}),m=moneyPlant(p);m.position.y=1.32;G.add(m);return G}
function grass(S,x,z,ry,n=3){for(let i=0;i<n;i++){const l=lemongrass({L:rr(1.9,2.2)});put(S,l,x+i*.05,z+i*.17,.078+(i%2?.0:0),ry+rr(-.07,.07))}}
boot({
 'garden-corner-1':{...base,build(S){terrace(S);put(S,pot(),0,0);S.add(pebbles([[1.0,.75,.12],[1.2,.95,.08],[.82,1.0,.07],[-1.15,.8,.09]]))}},
 'garden-corner-2':{...base,look:[0,1.25,0],fov:26,build(S){terrace(S);put(S,plantPot(),0,0,0,0,.86)}},
 'garden-corner-3':{...base,look:[0,.75,0],build(S){terrace(S);put(S,candle(),-.1,-.1,0,.0,1.12);grass(S,-1.0,.95,.12)}},
 'garden-corner-4':{...base,look:[0,.95,0],fov:25.5,build(S){terrace(S);put(S,wateringCan(),.28,0,0,.12)}},
 'garden-corner':{...base,cam:[0,3,12],look:[0,.95,0],fov:24,build(S){terrace(S,{size:5,n:180});group(S,0)}},
 'garden-corner-wide':{...base,cam:[0,2.7,12],look:[0,.75,0],fov:20,build(S){terrace(S,{size:5.5,n:210});group(S,1)}},
});
function group(S,w){const X=w?1.1:0;
 put(S,cube(2.6,.75,1.3,'#c98a5e',{roughness:.9}),X+.45,-.85);
 put(S,plantPot(),X+.0,-.85,.75,0,.78);put(S,candle(),X+1.15,-.7,.75,.05,.62);
 put(S,wateringCan(),X+.95,.55,0,.15,.8);put(S,pot({soil:false}),X-.75,.35,0,0,.72);
 const bx=w?-2.75:-1.65;for(const [L,ry,rz,z,c] of [[2.5,.25,.12,-1.0,'#4a8a3e'],[2.7,-.2,.5,-1.15,'#3d7a38'],[2.3,.35,-.22,-.8,'#5a9a46'],[2.4,2.9,.3,-1.05,'#458240'],[2.2,3.3,.02,-.85,'#549444']]){const f=frond({L:w?L:L*.92,color:c,droop:.8});f.rotation.set(0,ry,rz,'YXZ');f.position.set(bx,0,z);S.add(f)}
}
