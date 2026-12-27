// Template pastel-plan: room styling, parties and events. Mint rooms, tomato, sage and butter shapes, soft sun.
import { T, RoundedBoxGeometry, mat, mesh, lathe, prof, rr, boot } from '../kit.js';
import { put, plate as dish } from '../models/home.js';
import { wall, floor, plasterMat, pipe } from '../models/home-extra.js';
import { cakeStand } from '../models/food-extra.js';
import { timber, slab, stamp, linen, leanOn, lay, at, group, blooms, garland, balloon, cut, paper, archShape, halfShape, bunting, cake, giftBox, domeLamp, paintCard, swatch, pin, knife, fork, spoon, tumbler, napkin, brass } from '../models/c-new.js';
const TOM='#a93a20',SAGE='#6fa996',MINT='#cfe3d8',BUT='#e8b84a',CREAM='#efe5d2',PEACH='#dd9877',WZ=-1.5,PI=Math.PI;
const base={wall:MINT,backdrop:false,leaves:false,sun:[-1.35,1.45,1.5],sunPower:700,fill:.62,exposure:.76,fov:21,cam:[0,2.3,10],look:[0,1.1,0],focus:[0,1,.2]};
const room=(S,w,f=w)=>{S.add(wall(plasterMat(w,5,.3),WZ));S.add(floor(plasterMat(f,5,.3)))};
const cyl=(r,h,c)=>mesh(lathe(prof([[0,0],[r,0,.02],[r,h,.03],[0,h]]),180),mat({color:c,roughness:.75}));
const FL=['#cc4a2f','#f0bd55','#f6e8d4','#eeb096','#f3d3bf'];
function archFlowers(W,H,o){const r=W/2,L1=H-r,L=2*L1+PI*r;const path=t=>{let s=t*L;if(s<L1)return [-r,s,0];s-=L1;if(s<PI*r){const a=PI-s/r;return [Math.cos(a)*r,L1+Math.sin(a)*r,0]}return [r,L1-(s-PI*r),0]};return {path,g:(a,b,q)=>garland(t=>path(a+(b-a)*t),{cols:FL,...q})}}
boot({
 'pastel-plan-1':{...base,look:[.14,.95,0],fov:20.5,build(S){room(S,'#cfe2d6');const b=slab(1.75,1.95,.06,linen('#e6dbc6',2)),z=.062;const P=(o,x,y,r=0,k=0)=>b.add(at(o,[x,y,z+k],[0,0,r]));
  P(paintCard(['#c4472b','#e59a7c','#f2c14e','#8fc7b5'],.46,1.12,true),-.56,.66,.03);P(pin(TOM),-.56,1.75,0,.012);
  P(swatch(.62,.72,linen(SAGE)),.08,1.05,-.04);P(swatch(.56,.62,linen(BUT)),.52,.82,.06,.018);P(pin(CREAM),.1,1.7,0,.014);P(pin(TOM),.5,1.38,0,.034);
  P(cut(halfShape(.3),.012,paper(TOM)),-.0,.62,0);P(slab(.34,.5,.03,timber('#b9793c','#6d3b14'),{wood:true}),-.6,.1,0);P(slab(.34,.42,.03,mat({color:CREAM,roughness:.5})),-.2,.1,0);
  P(swatch(.5,.4,linen(TOM)),.36,.2,-.05);
  leanOn(S,b,-.18,1.95,.13,WZ);put(S,cyl(.42,.26,BUT),.95,.12);put(S,domeLamp({color:TOM}),.95,.12,.26)}},
 'pastel-plan-2':{...base,look:[-.03,1.3,0],fov:22,build(S){room(S,'#eccb7c');S.add(bunting([-1.75,2.95,WZ+.04],[1.75,2.75,WZ+.04],.42,8,[TOM,CREAM,SAGE],.19));
  const X=-.62,Z=-.35;put(S,giftBox(.5,.42,.5,SAGE,'#fbf3e2'),X,Z);const B=[[0.16,2.18,0.07,0.42,TOM],[-0.52,1.45,0.11,0.36,CREAM],[0.55,1.37,0.13,0.37,SAGE],[-0.02,0.98,0.42,0.33,PEACH],[-0.46,2.18,-0.42,0.34,BUT]];
  for(const [x,y,z,r,c] of B){const b=balloon(r,c);b.position.set(X+x,y,Z+z);b.rotation.z=-x*.45;b.rotation.x=z*.35;S.add(b);S.add(mesh(pipe([[X+x,y-.02,Z+z],[X+x*.45,.42+(y-.42)*.45,Z+z*.4],[X,.42,Z]],()=>.006,40,6),mat({color:'#fbf3e2'})))}
  put(S,cakeStand({r:.72,h:.5}),.62,.3);put(S,cake({ice:'#f3e6cf',drip:TOM,dots:'#fbf3e2'}),.62,.3,.5,0,.9)}},
 'pastel-plan-3':{...base,look:[0,1.28,0],fov:21,build(S){room(S,'#dfa88c');const W=1.75,H=2.35,A=archFlowers(W,H);const p=cut(archShape(1.45,2.15),.1,mat({color:'#e9dcc6',roughness:.85}),.012);p.position.z=-.75;S.add(p);
  const w=mat({color:'#f6efe2',roughness:.4});for(const z of [-.09,.09])S.add(mesh(pipe([...Array(41)].map((_,i)=>{const q=A.path(i/40);return [q[0],q[1],z]}),()=>.022,160,12),w));for(const s of [-1,1])S.add(mesh(new RoundedBoxGeometry(.3,.05,.5,4,.015),w,[s*W/2,.025,0]));
  S.add(A.g(.0,.72,{n:105,rad:t=>.13+.12*Math.sin(PI*Math.min(1,t*1.1+.12))+.05*Math.sin(t*17),size:.155}));S.add(A.g(.93,1,{n:16,rad:()=>.15,size:.14}));
  put(S,cyl(.3,.55,SAGE),.18,.1);const c=slab(.42,.26,.02,mat({color:'#f8f1e4',roughness:.8}),{r:.004}),s=stamp(TOM,.36,.13,{word:'Nalar',font:'"Futura",sans-serif',ls:'0px'});s.position.set(0,.13,.0235);c.add(s);c.rotation.x=-.2;put(S,group(c),.18,.1,.551)}},
 'pastel-plan-4':{...base,cam:[0,8.4,5.4],look:[.13,.0,-.12],focus:[0,.1,0],fov:30,sun:[-1.5,1.5,-.5],build(S){const m=linen('#86b5a4',1);S.add(mesh((()=>{const g=new T.PlaneGeometry(16,16),u=g.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,u.getX(i)*5,u.getY(i)*5);return g})(),m,[0,0,0],[-PI/2,0,0]));
  put(S,mesh(lathe(prof([[0,0],[1.36,0,.01],[1.36,.03,.01],[0,.03]]),200),linen('#e3b04a',2)),0,.1);put(S,dish({stamp:false,glaze:'#f3eadb',rim:TOM}),0,.1,.03);put(S,dish({stamp:false,glaze:'#e8a88e',rim:TOM,i:2}),0,.1,.16,1,.68);
  const n=napkin(linen(TOM,2),.42,1.25);put(S,n,0,.12,.262,.0);const c=slab(.5,.3,.014,mat({color:'#fbf5e9',roughness:.8}),{r:.003}),s=stamp(TOM,.42,.17,{word:'Nalar',font:'"Futura",sans-serif',ls:'0px'});s.position.set(0,.15,.0175);c.add(s);lay(S,c,.3,0,.385,.1,.0);
  put(S,fork(),-1.56,.2,0,0,1.15);put(S,knife(),1.55,.2,0,0,1.15);put(S,spoon(),1.8,.2,0,0,1.15);put(S,tumbler({color:'#f0a98e'}),1.2,-1.5);
  put(S,cyl(.2,.42,CREAM),-1.0,-1.45);const L=[];for(let i=0;i<13;i++){const a=i*2.4,r=.09*Math.sqrt(i);L.push({t:i%4==2?'daisy':'rose',c:i%4==2?'#f6efe2':FL[i%5],p:[-1.0+Math.cos(a)*r,.5+.12*(1-r),-1.45+Math.sin(a)*r],d:[Math.cos(a)*r*2.4,1,Math.sin(a)*r*2.4],s:rr(.17,.23)})}for(let i=0;i<14;i++){const a=i*.45*1.0;L.push({t:'leaf',c:['#4b7558','#6c9a78'][i%2],p:[-1.0+Math.cos(a)*.14,.42,-1.45+Math.sin(a)*.14],d:[Math.cos(a),.5,Math.sin(a)],s:rr(.35,.5)})}S.add(blooms(L))}},
 'pastel-plan':{...base,look:[.05,1.2,0],cam:[.0,2.3,12],fov:21.3,build(S){room(S,'#cde1d5');
  const a=cut(archShape(1.55,2.35),.16,mat({color:SAGE,roughness:.85}),.014);a.position.set(-.35,0,-.9);S.add(a);const a2=cut(archShape(.95,1.55),.14,mat({color:CREAM,roughness:.85}),.014);a2.position.set(-.35,0,-.7);S.add(a2);
  const h=cut(halfShape(.68),.2,mat({color:BUT,roughness:.8}),.014);h.position.set(.98,0,-.55);S.add(h);
  const A=archFlowers(1.6,2.38),g=A.g(.0,.52,{n:84,rad:t=>.12+.11*Math.sin(PI*Math.min(1,t+.1)),size:.17});g.position.set(-.35,0,-.62);S.add(g);
  put(S,giftBox(.44,.36,.44,TOM,'#fbf3e2'),.98,.15);for(const [x,y,z,r,c] of [[.0,1.55,-.05,.42,TOM],[-.42,1.12,.12,.31,PEACH]]){const b=balloon(r,c);b.position.set(.98+x,y,.15+z);b.rotation.z=-x*.4;S.add(b);S.add(mesh(pipe([[.98+x,y-.02,.15+z],[.98+x*.4,.36+(y-.36)*.45,.15+z*.4],[.98,.36,.15]],()=>.006,40,6),mat({color:'#fbf3e2'})))}
  const G=new T.Group();[[.5,['#e8b84a','#f0cf86','#f7e6bd']],[.17,['#6fa996','#9cc9b8','#cfe5da']],[-.17,['#a93a20','#d0694a','#eab09b']]].forEach(([r,c],i)=>G.add(at(paintCard(c,.3,.86),[r*-.75,.05-(i==1)*.05,i*.022],[0,0,r])));leanOn(S,G,-.3,.86,.16,-.545);
  const sw=swatch(.5,.5,linen('#e8a88e'));lay(S,sw,.5,-.05,.001,.55,.3);const s2=swatch(.42,.42,linen(BUT));lay(S,s2,.42,.2,.017,.68,-.12)}},
});
