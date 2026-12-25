// Template tile-house: building samples as bold graphic stacks. Brick, chalk and near-black, hard sun.
import { T, mat, mesh, rr, stoneN, boot } from '../kit.js';
import { wall, floor, plasterMat } from '../models/home-extra.js';
import { timber, slab, stamp, terrazzo, marble, glazes, glazedTile, tilePanel, leanOn, lay, softbox, at, group, brass } from '../models/c-new.js';
const BRICK='#8c3a27',CHALK='#f2ede8',INK='#2a2523',WZ=-1.3;
const base={wall:BRICK,backdrop:false,leaves:false,sun:[-1.45,1.45,1.5],sunPower:900,fill:.46,exposure:.8,fov:22,cam:[0,2.5,9.6],look:[0,.95,0],focus:[0,.9,0]};
const room=(S,w,f=w)=>{S.add(wall(plasterMat(w,5,.35),WZ));S.add(floor(plasterMat(f,5,.35)))};
const TA=()=>terrazzo(CHALK),TB=()=>terrazzo('#a03822',[CHALK,'#e9b98a','#3a2a26','#e8d6c0','#d8a24c'],{n:1300}),TC=()=>terrazzo('#38322f',[CHALK,BRICK,'#a59a8c','#d8a24c','#8aa08e'],{n:1300});
const PW={ash:['#c4a272','#7d5a30'],oak:['#a8652b','#5e2f0f'],walnut:['#5b3a26','#2a160c']},wood=k=>timber(...PW[k],{knots:k=='walnut'?1:0,rough:.5});
const STONE={white:()=>marble('#f1ede7','#dcd6ce','#77706a',{seed:3,k:22}),green:()=>marble('#1f3a30','#142820','#d5ddd0',{seed:8,k:42,strength:.75,glow:.15}),rust:()=>marble('#d3b28f','#b98f68','#f4e8d6',{seed:5,k:22,band:3,strength:.7,rough:.25})};
function fan(S){const L=2.35,w=.6,t=.07,c=.3,G=new T.Group();[['walnut',-.36],['ash',.36],['oak',0]].forEach(([k,a],i)=>{const l=a?L:L+.085,p=slab(w,l,t,wood(k),{wood:true,r:.012});p.position.y=-(a?c:c+.085);G.add(at(p,[0,.387,i*(t+.002)],[0,0,a]))});
 G.add(at(mesh(new T.CylinderGeometry(.06,.06,.02,60),brass()),[0,.387,3*t+.012],[Math.PI/2,0,0]));const s=stamp('#2e1608',.42,.13,{font:'"Rockwell","American Typewriter",serif'});s.position.set(0,2.2,3*t+.007);G.add(s);leanOn(S,G,0,2.3,.13,WZ)}
boot({
 'tile-house-1':{...base,wall:'#3a3431',fov:20,exposure:.86,look:[.08,.88,0],build(S){room(S,'#3b3532');const a=slab(1.75,1.75,.1,TA());const s=stamp(INK,.4,.13);s.position.set(.6,.14,.103);a.add(s);leanOn(S,a,-.12,1.75,.12,WZ);
  const ms=[TA(),TC(),TA(),TB()];ms.forEach((m,i)=>lay(S,slab(1.15,1.15,.1,m),1.15,.38+rr(-.03,.03),.001+i*.102,.55+rr(-.03,.03),-.28+rr(-.07,.07)))}},
 'tile-house-2':{...base,fov:20,look:[.05,.9,0],wall:'#e9e0d4',exposure:.78,build(S){room(S,'#e6dccf');S.add(softbox([-1.3,3.6,13],1.7,1.5,3));S.add(softbox([1.4,3.6,13],1.7,1.5,3));const g=glazes(),name=s=>{const t=glazedTile([mat({color:'#efe6d6',roughness:.12,clearcoat:1,clearcoatRoughness:.05,normalMap:g[0].normalMap})],s),k=stamp(BRICK,.31,.11,{ls:'6px'});k.position.set(0,s/2,.059);return group(t,k)},p=tilePanel(4,5,{ms:g,special:[1,1,name]});leanOn(S,p,-.1,p.userData.H,.14,WZ);
  for(let i=0;i<3;i++)lay(S,glazedTile(g,.46,.07),.46,.72+rr(-.02,.02),.001+i*.073,.45+rr(-.02,.02),.25+rr(-.12,.12));const t=glazedTile([mat({color:BRICK,roughness:.12,clearcoat:1,clearcoatRoughness:.05,normalMap:g[0].normalMap})],.46,.07);lay(S,t,.46,.2,.001,.62,-.2)}},
 'tile-house-3':{...base,wall:'#d8b9a0',look:[0,1.12,0],fov:21,exposure:.72,build(S){room(S,'#d9b595');fan(S)}},
 'tile-house-4':{...base,fov:20,look:[0,.9,0],build(S){room(S,BRICK);S.add(softbox([-1.6,4.4,13],1.6,3,8));const d=.11;leanOn(S,slab(1.45,1.95,d,STONE.white(),{S:2.2}),-.3,1.95,.13,WZ);leanOn(S,slab(1.2,1.45,d,STONE.green(),{S:2}),.3,1.45,.13,WZ+.5*Math.sin(.13),d);const r=slab(1.05,.92,d,STONE.rust(),{S:2}),s=stamp('#3a1c10',.36,.12);s.position.set(-.28,.13,d+.004);r.add(s);leanOn(S,r,-.32,.92,.13,WZ+1.03*Math.sin(.13),2*d)}},
 'tile-house':{...base,cam:[0,14,1.3],look:[.03,0,.02],focus:[0,.2,0],fov:18.2,sun:[-1.5,1.35,-.9],build(S){S.add(floor(plasterMat(BRICK,5,.35)));board(S)}},
});
function board(S){const d=.1,y1=d+.002;
 lay(S,slab(1.5,2.2,d,STONE.white(),{S:2.2}),2.2,-.62,.001,-.18,0);
 lay(S,slab(.52,2.5,d,wood('oak'),{wood:true}),2.5,.45,.001,.0,0);lay(S,slab(.52,2.2,d,wood('walnut'),{wood:true}),2.2,1.0,.001,.22,0);
 lay(S,slab(.95,.62,d,STONE.green(),{S:2}),.62,.85,y1,-.98,.0);
 const p=tilePanel(3,3,{ms:glazes(),s:.31});lay(S,p,p.userData.H,.62,y1,.02,-.12);
 lay(S,slab(1.1,1.1,d,TA(),{}),1.1,-.82,y1,.62,.1);lay(S,slab(.62,.62,d,TB(),{}),.62,-.6,2*d+.004,.98,-.06);
 const c=slab(.62,.34,.02,mat({color:'#f7f3ec',roughness:.85}),{r:.005}),s=stamp(INK,.5,.17);s.position.set(0,.17,.0235);c.add(s);lay(S,c,.34,-.72,y1,-.72,.06);
}
