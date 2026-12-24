// Extra beauty products for the templates soft-glow-beauty (Nalar Rawat), lip-tint (Nalar Tint) and jelly (Nalar Jelly).
// Every function returns a T.Group standing on y=0, centred. Colours are options.
import { T, R, rr, mat, mesh, lathe, prof, canvas, normalFrom, noise, text, SANS, stoneN, RoundedBoxGeometry } from '../kit.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { C, gold, grid, box, logo, ink, wrap, loft, rest } from './beauty.js';
export const FUT='"Futura","Avenir Next",sans-serif', ROUND='"Arial Rounded MT Bold","Avenir Next",sans-serif', SERIF='"Didot","Bodoni 72",serif';

/* ---------- sets ---------- */
// wall + floor. plaster:true gives hand-trowelled walls. circle:{x,y,r,color} paints a disc on the wall
export function room(S,{wall,floor=wall,z=-1.8,plaster=false,circle}){let nm;if(plaster){nm=normalFrom(1024,1024,(g,w,h)=>{noise(g,w,h,[[1800,1,3,.2]]);g.filter='blur(7px)';for(let i=0;i<420;i++){g.save();g.translate(R()*w,R()*h);g.rotate(rr(-.9,.9));g.fillStyle=`rgba(${R()<.5?0:255},${R()<.5?0:255},128,${.16*R()})`;g.fillRect(-rr(40,160),-rr(6,30),rr(80,320),rr(12,60));g.restore()}},1.7);nm.wrapS=nm.wrapT=T.RepeatWrapping;nm.repeat.set(9,9)}
 const m=c=>mat({color:c,roughness:.93,normalMap:nm||null,side:T.DoubleSide});S.add(mesh(new T.PlaneGeometry(40,40),m(wall),[0,20,z]));S.add(mesh(new T.PlaneGeometry(40,40),m(floor),[0,0,z+20],[-Math.PI/2,0,0]));
 if(circle)S.add(mesh(new T.CylinderGeometry(circle.r,circle.r,.08,160),m(circle.color),[circle.x,circle.y,z+.04],[Math.PI/2,0,0]))}
// keeps the sun out except through a window of w x h, aimed at point p; sun = the scene's sun direction. Gives a soft-edged patch of light
export function windowLight(S,sun,{w=3,h=3.4,p=[0,1.2,0],dist=8,turn=.25}={}){const D=new T.Vector3(...sun).normalize(),f=new T.Shape();f.moveTo(-14,-14);f.lineTo(14,-14);f.lineTo(14,14);f.lineTo(-14,14);f.closePath();const o=new T.Path();o.moveTo(-w/2,-h/2);o.lineTo(-w/2,h/2);o.lineTo(w/2,h/2);o.lineTo(w/2,-h/2);o.closePath();f.holes.push(o);
 const m=new T.Mesh(new T.ShapeGeometry(f),mat({color:'#f3e4da',roughness:1,side:T.DoubleSide}));m.position.set(...p).addScaledVector(D,dist);m.lookAt(m.position.clone().add(D));m.rotateZ(turn);S.add(m)}
export const disc=(r,h,c)=>mesh(lathe(prof([[0,0],[r,0,.03],[r,h,.05],[0,h]]),200),mat({color:c,roughness:.6}));
// glossy display step
export const step=(w,h,d,c)=>{const G=new T.Group();G.add(mesh(new RoundedBoxGeometry(w,h,d,8,.06),mat({color:c,roughness:.22,clearcoat:.5,clearcoatRoughness:.1}),[0,h/2,0]));return G};
export const ball=(r,c,rough=.5)=>{const G=new T.Group();G.add(mesh(new T.SphereGeometry(r,80,50),mat({color:c,roughness:rough}),[0,r,0]));return G};

/* ---------- twist-up sticks ---------- */
// open stick: tube with the product showing. print(g,w,h) draws on a strip of 1000 px per unit around the tube
export function stick({r=.36,h=1.25,tube='#ffffff',shade='#e2607c',collar='#e2b77c',up=.5,print,slant=.35,shine=.25}={}){const G=new T.Group(),q=r*.8;
 G.add(mesh(lathe(prof([[0,0],[r,0,.03],[r,h,.025],[q,h]]),180),mat({color:tube,roughness:shine,clearcoat:.6,clearcoatRoughness:.1})));
 G.add(mesh(lathe(prof([[q,h-.01],[q,h+.2,.012],[q-.035,h+.2,.01],[q-.035,h]]),180),gold(collar,.2)));
 const b=lathe(prof([[0,h+.02],[q-.04,h+.02],[q-.04,h+.2+up,(q)*.75],[0,h+.24+up]],24),140),p=b.attributes.position;for(let i=0;i<p.count;i++){const y=p.getY(i),k=T.MathUtils.smoothstep(y,h+.2,h+.2+up);p.setY(i,y+slant*k*p.getX(i))}b.computeVertexNormals();
 G.add(mesh(b,mat({color:shade,roughness:.42,clearcoat:.15,clearcoatRoughness:.4,sheen:.2,sheenColor:C('#ffd6dd')})));
 if(print){const w=wrap(r+.004,h*.92,2.3,print);w.position.y=h/2;G.add(w)}return G}
// matching cap, standing
export const stickCap=({r=.36,h=.95,color='#ffffff',shine=.25}={})=>{const G=new T.Group();G.add(mesh(lathe(prof([[r-.05,.02],[r-.045,0,.01],[r,0,.012],[r,h,.06],[0,h+.005]],14),180),mat({color,roughness:shine,clearcoat:.6,clearcoatRoughness:.1})));G.add(mesh(lathe([[r-.05,.01],[r-.05,h-.06],[0,h-.06]]),mat({color,roughness:.6,side:T.DoubleSide})));return G};
// lay a standing object on its side, pointing along x
export const tip=o=>{o.rotation.z=Math.PI/2;return box(o)};
// lip balm of Nalar Rawat, .6 wide x 1.75 tall
export const balm=({tube='#f7ebe3',shade='#c97780',ink:c='#7d3a47',collar='#e2b77c'}={})=>stick({r:.31,h:1.15,tube,shade,collar,up:.36,slant:.3,shine:.45,print:(g,w,h)=>{logo(g,w/2,440,225,c,700);text(g,'Balm Bibir',w/2,720,`700 105px ${SERIF}`,c,'0px','center')}});
// blush stick of Nalar Tint, .84 wide x 2.05 tall
export const blushStick=({tube='#fff7f8',shade='#ef6a86',ink:c='#d6104e',collar='#f3b9c6'}={})=>stick({r:.42,h:1.35,tube,shade,collar,up:.5,shine:.16,print:(g,w,h)=>{text(g,'Nalar',w/2,560,`700 285px ${FUT}`,c,'-4px','center');text(g,'TINT',w/2+14,745,`700 145px ${FUT}`,c,'28px','center')}});

/* ---------- Nalar Tint tubes ---------- */
const side=(g,w,h,c,s=218)=>{g.translate(w/2,h/2);g.rotate(-Math.PI/2);text(g,'Nalar Tint',0,s*.36,`700 ${s}px ${FUT}`,c,'-3px','center')};
// square lip tint, .62 wide x 2.65 tall
export function tintSquare({liquid='#a30f3e',cap=liquid,ink:c='#ffffff',accent='#fff4f6'}={}){const G=new T.Group(),r=.31;
 G.add(mesh(loft([...prof([[0,0],[r,0,.03],[r,1.6,.03],[.19,1.6,.01],[.19,1.75]]),...prof([[.15,1.75],[.15,1.54,.03],[.25,1.52,.03],[.25,.1,.04],[0,.1]])],.2,.24),mat({roughness:.01,transmission:1,ior:1.49,thickness:1})));
 G.add(mesh(loft([...prof([[0,.104],[.246,.104,.04],[.246,1.46]]),[0,1.46]],.2,.24),mat({color:liquid,roughness:.1,clearcoat:.5})));
 G.add(mesh(loft(prof([[0,1.604],[r,1.604,.01],[r,1.68,.01],[0,1.68]]),.2,.24),mat({color:accent,roughness:.2,clearcoat:.5})));
 G.add(mesh(loft(prof([[0,1.684],[r,1.684,.012],[r,2.64,.035],[0,2.65]],12),.2,.24),mat({color:cap,roughness:.13,clearcoat:1,clearcoatRoughness:.03})));
 G.add(mesh(new T.PlaneGeometry(.44,1.45),ink(.44,1.45,(g,w,h)=>side(g,w,h,c)),[0,.78,r+.004]));return G}
// round, bulging lip gloss, .8 wide x 2.3 tall
export function gloss({liquid='#ff8fb0',depth=.55,cap='#fff7f8',ink:c='#ffffff'}={}){const G=new T.Group(),o=[],i=[],l=[];
 for(let k=0;k<=60;k++){const t=k/60,y=.06+1.2*t,r=.33+.075*Math.sin(Math.PI*t);o.push([r,y]);if(y>.16&&y<1.2)i.unshift([r-.06,y]);if(y>.165&&y<1.08)l.push([r-.064,y])}
 G.add(mesh(lathe([[0,0],[.28,0],[.31,.015],...o,[.325,1.29],[.28,1.31],[.2,1.31],[.2,1.45],[.15,1.45],[.15,1.24],...i,[.25,.13],[0,.13]],200),mat({roughness:.01,transmission:1,ior:1.49,thickness:1})));
 G.add(mesh(lathe([[0,.134],[.25,.134],...l,[0,1.08]],180),mat({roughness:.02,transmission:1,ior:1.4,attenuationColor:C(liquid),attenuationDistance:depth,thickness:1})));
 G.add(mesh(lathe(prof([[0,.3],[.05,.3,.03],[.055,.62,.03],[.025,.66],[.025,1.45]])),mat({color:'#fff0f3',roughness:.5})));
 G.add(mesh(lathe(prof([[0,1.315],[.345,1.315,.015],[.33,2.3,.2],[0,2.31]],24),180),mat({color:cap,roughness:.16,clearcoat:.8,clearcoatRoughness:.05})));
 const w=wrap(1,1.2,.5,(g,w,h)=>side(g,w,h,c,176));w.geometry=grid(20,60,(u,v)=>{const a=u*.62,r=.334+.075*Math.sin(Math.PI*(v*1.02-.01));return [Math.sin(a)*r,.06+1.14*v,Math.cos(a)*r]});G.add(w);return G}
// a glossy swipe of product on the floor, along z. size l x w
export function smear({l=1.6,w=.3,color='#a30f3e',t=.05,curve=.12}={}){const f=Array.from({length:7},()=>[rr(5,22),R()*6,rr(.3,1)]),e=[R()*6,R()*6];const st=u=>f.reduce((s,[a,b,c])=>s+c*Math.sin(u*a+b),0)/4.5;
 const g=grid(110,150,(u,v)=>{const end=Math.pow(Math.max(0,1-Math.pow(Math.abs(v*2-1),5)),.42),hw=w*end*(.86+.1*Math.sin(v*7+e[0])+.05*Math.sin(v*17+e[1])+.35*Math.exp(-v*v*40)),k=Math.pow(Math.max(0,1-Math.pow(Math.abs(u),5)),.6)*Math.pow(end,1.2);
  const y=.003+t*k*(.62+.38*st(u+.04*Math.sin(v*5))+.35*Math.pow(Math.abs(u),4)+1.1*Math.exp(-Math.pow((v-.07)*9,2))*(1-u*u));return [u*hw+curve*Math.pow(v*2-1,2),Math.max(.002,y),(.5-v)*l]});
 const G=new T.Group();G.add(new T.Mesh(g,mat({color,roughness:.13,clearcoat:.8,clearcoatRoughness:.05,side:T.DoubleSide})));return G}
// thick round drop of product
export const blob=(r,c)=>{const G=new T.Group(),m=mesh(lathe([...Array(40)].map((_,i)=>{const a=i/39*Math.PI/2;return [r*Math.pow(Math.cos(a),.75),r*.34*Math.sin(a)]}),90),mat({color:c,roughness:.08,clearcoat:1,clearcoatRoughness:.03}));G.add(m);return G};

/* ---------- Nalar Jelly ---------- */
const jl=(g,x,y,s,c)=>{text(g,'nalar',x,y,`400 ${s}px ${ROUND}`,c,'0px','center');text(g,'JELLY',x+s*.06,y+s*.62,`400 ${s*.46}px ${ROUND}`,c,s*.12+'px','center')};
export const jellyMat=(c,d=.45,rough=.2)=>mat({roughness:rough,transmission:1,ior:1.36,attenuationColor:C(c),attenuationDistance:d,thickness:1});
// see-through soap, 1.5 x 1.15 x .62, standing on its long edge, name on the front
export function jellySoap({color='#ff5f96',depth=.6,ink:c='#ffffff',plain=false}={}){const G=new T.Group(),g=new RoundedBoxGeometry(1.5,1.15,.62,16,.22),p=g.attributes.position;for(let i=0;i<p.count;i++){const y=p.getY(i)/.575,k=1+.045*(1-y)*.5-.02*y*y;p.setX(i,p.getX(i)*k)}g.computeVertexNormals();
 G.add(mesh(new RoundedBoxGeometry(1.5,1.15,.62,16,.22),jellyMat(color,depth,.34),[0,.575,0]));
 if(!plain)G.add(mesh(new T.PlaneGeometry(1.05,.72),mat({map:canvas(1050,720,(g,w)=>jl(g,w/2,345,370,c)),transparent:true,roughness:.35,side:T.DoubleSide}),[0,.575,.315]));return G}
// fluted pudding-shaped jelly, 1.1 wide x .75 tall
export function jellyDome({color='#33c7ac',depth=.5}={}){const n=240,pr=prof([[0,0],[.56,0,.06],[.42,.62,.16],[.12,.66,.05],[0,.62]],14),pos=[],uv=[],idx=[];pr.forEach(([r,y])=>{for(let i=0;i<n;i++){const a=i/n*Math.PI*2,k=1+.085*Math.pow(Math.abs(Math.cos(a*5)),.7)*T.MathUtils.smoothstep(r,.1,.4)-.04;pos.push(Math.sin(a)*r*k,y,Math.cos(a)*r*k);uv.push(i/n,y)}});
 for(let j=0;j<pr.length-1;j++)for(let i=0;i<n;i++){const a=j*n+i,b=j*n+(i+1)%n;idx.push(a,b,a+n,a+n,b,b+n)}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();const G=new T.Group();G.add(new T.Mesh(g,jellyMat(color,depth)));return G}
// solid soap bar, 1.6 x 1.0 x .5, standing, with raised letters
export function soapBar({color='#ffc4d4',ink:c='#ffffff',flecks='#e8799b',plain=false}={}){const G=new T.Group(),M=o=>mat({roughness:.42,clearcoat:.25,clearcoatRoughness:.35,sheen:.2,sheenColor:C('#ffffff'),...o});
 const skin=letters=>(g,w,h)=>{g.fillStyle=color;g.fillRect(0,0,w,h);if(letters){jl(g,w/2,h*.5,h*.52,c)}};
 G.add(mesh(new RoundedBoxGeometry(1.6,1,.5,14,.17),M({color}),[0,.5,0]));if(plain)return G;
 const W=1200,H=640,k=document.createElement('canvas');k.width=W;k.height=H;const g=k.getContext('2d');g.fillStyle='#000';g.fillRect(0,0,W,H);g.filter='blur(8px)';jl(g,W/2,H*.5,H*.52,'#fff');const d=g.getImageData(0,0,W,H).data,px=(x,y)=>d[(Math.min(H-1,Math.max(0,y))*W+Math.min(W-1,Math.max(0,x)))*4]/255,s=(u,v)=>{const x=u*(W-1),y=(1-v)*(H-1),i=Math.floor(x),j=Math.floor(y),a=x-i,b=y-j;return (px(i,j)*(1-a)+px(i+1,j)*a)*(1-b)+(px(i,j+1)*(1-a)+px(i+1,j+1)*a)*b};
 G.add(mesh(grid(420,224,(u,v)=>{const e=Math.max(Math.abs(u),Math.abs(v*2-1));return [u*.61,(v-.5)*.65,.2502+(e>.985?-.01:.0008)+.035*T.MathUtils.smoothstep(s((u+1)/2,v),.15,.85)]}),M({map:canvas(W,H,skin(true))}),[0,.5,0]));return G}
const sticker=(r,w,h,a,paper,c,name)=>wrap(r,h,a,(g,W,H)=>{g.fillStyle=paper;g.beginPath();g.roundRect(4,4,W-8,H-8,H*.3);g.fill();jl(g,W/2,H*.42,H*.36,c);if(name)text(g,name,W/2,H*.86,`400 ${H*.14}px ${ROUND}`,c,'0px','center')});
// candle in tinted glass, 1.24 wide x 1.2 tall
export function candle({glass='#ff8db1',wax='#fff3ea',paper='#ffffff',ink:c='#0b7a6b'}={}){const G=new T.Group();
 G.add(mesh(lathe([...prof([[0,0],[.62,0,.14],[.62,1.2,.03]]),...prof([[.62,1.19],[.55,1.2,.02],[.55,.1,.1],[0,.1]])],200),mat({roughness:.02,transmission:1,ior:1.48,attenuationColor:C(glass),attenuationDistance:.16,thickness:1})));
 const n=lathe([...prof([[0,.105],[.545,.105,.1],[.545,.98,.02],[.5,.955,.03]]),[.2,.95],[.03,.955],[0,.96]],180);G.add(mesh(n,mat({color:wax,roughness:.45})));
 const w=new T.CatmullRomCurve3([[0,.94,0],[.005,1.03,0],[.03,1.12,.01]].map(p=>new T.Vector3(...p)));G.add(new T.Mesh(new T.TubeGeometry(w,20,.016,10),mat({color:'#efe6d6',roughness:.9})));
 const l=sticker(.625,0,.74,1.62,paper,c,'Lilin Aroma');l.position.y=.6;G.add(l);return G}
const crystals=(n,place,s0,s1)=>{const a=[],q=new T.Quaternion(),e=new T.Euler();for(let i=0;i<n;i++){const s=rr(s0,s1),g=new T.BoxGeometry(s,s*rr(.6,1),s*rr(.6,1.1));q.setFromEuler(e.set(R()*6,R()*6,R()*6));g.applyMatrix4(new T.Matrix4().compose(new T.Vector3(...place(i,s)),q,new T.Vector3(1,1,1)));a.push(g)}return mergeGeometries(a)};
const saltM=c=>mat({color:c,roughness:.22,clearcoat:.4,clearcoatRoughness:.2});
// jar of bath salt with a ball lid, 1.24 wide x 1.85 tall
export function bathSalt({salts=['#ff9dbb','#ffd9e3','#ffffff'],lid='#0b7a6b',paper='#ffffff',ink:c='#0b7a6b'}={}){const G=new T.Group();
 G.add(mesh(lathe([...prof([[0,0],[.62,0,.13],[.62,1.2,.2],[.4,1.24,.04],[.4,1.34]]),...prof([[.35,1.34],[.35,1.2,.04],[.565,1.14,.15],[.565,.07,.1],[0,.07]])],200),mat({roughness:.01,transmission:1,ior:1.48,thickness:1})));
 salts.forEach((s,k)=>G.add(new T.Mesh(crystals(620,(i,z)=>{const a=R()*6.283,top=i%5==0,rad=top?Math.sqrt(R())*.46:rr(.46,.51),y=top?rr(.93,1.0):rr(.13,.95);return [Math.sin(a)*rad,y,Math.cos(a)*rad]},.05,.095),saltM(s))));
 G.add(mesh(lathe(prof([[0,.09],[.47,.09,.05],[.47,.94,.04],[0,.94]])),saltM(salts[0])));
 const m=mat({color:lid,roughness:.3,clearcoat:.6,clearcoatRoughness:.1});G.add(mesh(lathe(prof([[0,1.344],[.43,1.344,.02],[.43,1.42,.02],[0,1.42]]),160),m));G.add(mesh(new T.SphereGeometry(.29,80,50),m,[0,1.64,0]));
 const l=sticker(.625,0,.74,1.62,paper,c,'Garam Mandi');l.position.y=.58;G.add(l);return G}
// loose bath salt in a small heap
export const saltPile=({n=260,size=.5,salts=['#ff9dbb','#ffd9e3','#ffffff']}={})=>{const G=new T.Group();salts.forEach(c=>G.add(new T.Mesh(crystals(Math.round(n/salts.length),(i,s)=>{const a=R()*6.283,d=Math.pow(R(),.8)*size;return [Math.cos(a)*d*1.4,s*.42+Math.max(0,.13*(1-d/(size*.5)))*R(),Math.sin(a)*d*.8]},.045,.09),saltM(c))));return G};
