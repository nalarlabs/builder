// Jewellery kit for ref-lilac-sparkle: stones, chains, studs, hoops, bracelets, and cloth/paper panels that face the camera (z = towards the viewer).
import { T, mat, canvas, normalFrom, noise, weave, rr, R, mesh, RoundedBoxGeometry } from '../kit.js';
export const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),TAU=Math.PI*2,cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ss=(a,b,x)=>{const t=cl((x-a)/(b-a));return t*t*(3-2*t)};
const h2=(x,y)=>{const s=Math.sin(x*127.1+y*311.7)*43758.5453;return s-Math.floor(s)};
export const vn=(x,y)=>{const i=Math.floor(x),j=Math.floor(y),u=x-i,v=y-j,a=u*u*(3-2*u),b=v*v*(3-2*v);return (h2(i,j)*(1-a)+h2(i+1,j)*a)*(1-b)+(h2(i,j+1)*(1-a)+h2(i+1,j+1)*a)*b};
export const fbm=(x,y,n=4)=>{let s=0,a=.5;for(let i=0;i<n;i++){s+=a*vn(x,y);x*=2.03;y*=2.03;a*=.5}return s};
// ---- materials
export const silver=()=>mat({color:'#d2d3d8',metalness:1,roughness:.1}),gold=()=>mat({color:'#e3b04b',metalness:1,roughness:.14});
export const stone=c=>mat({color:c||'#e6ebf4',metalness:c?.72:.92,roughness:.03,clearcoat:1,clearcoatRoughness:.02});
export const STONES={garnet:'#b3122f',amethyst:'#8b4fd0',aqua:'#8fd8ea',emerald:'#0f8a4c',sapphire:'#1f49c4',peridot:'#b4cc2f',pink:'#f09ac4',white:null};
// ---- bag: many small parts, one mesh per material
export class Bag{constructor(){this.m=new Map}
 add(g,m,M){g=g.index?g.toNonIndexed():g.clone();if(M)g.applyMatrix4(M);if(!this.m.has(m))this.m.set(m,[]);this.m.get(m).push(g);return this}
 put(g,m,p=[0,0,0],r=[0,0,0],s=1){const M=new T.Matrix4().compose(V(...p),new T.Quaternion().setFromEuler(new T.Euler(...r)),typeof s==='number'?V(s,s,s):V(...s));return this.add(g,m,M)}
 done(){const G=new T.Group();for(const[m,l]of this.m){let n=0;for(const g of l)n+=g.attributes.position.count;const P=new Float32Array(n*3),N=new Float32Array(n*3),U=new Float32Array(n*2);let o=0;for(const g of l){P.set(g.attributes.position.array,o*3);N.set(g.attributes.normal.array,o*3);if(g.attributes.uv)U.set(g.attributes.uv.array,o*2);o+=g.attributes.position.count}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(P,3));g.setAttribute('normal',new T.BufferAttribute(N,3));g.setAttribute('uv',new T.BufferAttribute(U,2));G.add(new T.Mesh(g,m))}return G}}
const M4=(p,q,s=1)=>new T.Matrix4().compose(p,q,typeof s==='number'?V(s,s,s):s);
// ---- cut stone, radius 1, table towards +z. Facets are split and tipped a little so they flash
let GEM;export function gem(){if(GEM)return GEM;const P=[],tri=(a,b,c)=>P.push(...a,...b,...c),pt=(r,k,n,z)=>[Math.cos(k/n*TAU)*r,Math.sin(k/n*TAU)*r,z];const n=8;
 for(let i=0;i<n;i++){const c=[0,0,.44],a=pt(.56,i,n,.40),b=pt(.56,i+1,n,.40),m=pt(.30,i+.5,n,.38+(i%2)*.05);tri(c,a,m);tri(m,a,b);tri(c,m,b);
  const s=pt(.80,i+.5,n,.24),g0=pt(1,i,n,0),g1=pt(1,i+.5,n,0),g2=pt(1,i+1,n,0),k0=pt(.8,i-.5,n,.24);tri(a,s,b);tri(a,k0,g0);tri(a,g0,s);tri(s,g0,g1);tri(s,g1,g2);tri(g1,g0,[0,0,-.8]);tri(g2,g1,[0,0,-.8])}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.computeVertexNormals();g.setAttribute('uv',new T.Float32BufferAttribute(new Float32Array(P.length/3*2),2));return GEM=g}
const geo={};const G1=(k,f)=>geo[k]||(geo[k]=f());
const torus=(r,t,a=10,b=48)=>G1(`t${r}|${t}|${a}|${b}`,()=>new T.TorusGeometry(r,t,a,b)),claw=()=>G1('w',()=>new T.SphereGeometry(1,10,7)),ball=()=>G1('b',()=>new T.SphereGeometry(1,20,14)),cyl=()=>G1('c',()=>new T.CylinderGeometry(1,1,1,16));
// stone in a claw setting. sx, sy stretch it (marquise, pear)
export function set(b,S,metal,p,r,sx=1,sy=1,rot=0){const q=new T.Quaternion().setFromEuler(new T.Euler(0,0,rot));b.add(gem(),S,M4(V(p[0],p[1],p[2]+r*.35),q,V(r*sx,r*sy,r)));b.add(torus(1,.11,6,22),metal,M4(V(p[0],p[1],p[2]+r*.12),q,V(r*sx*1.02,r*sy*1.02,r)));
 for(let i=0;i<4;i++){const a=i/4*TAU+Math.PI/4,v=V(Math.cos(a)*r*sx,Math.sin(a)*r*sy,0).applyQuaternion(q);b.add(claw(),metal,M4(V(p[0]+v.x,p[1]+v.y,p[2]+r*.36),q,V(r*.17,r*.17,r*.26)))}}
// ---- chain of links along a curve
export function chain(b,m,pts,L=.09,wire=.013,closed=false,wide=.62){const c=pts.getPoint?pts:new T.CatmullRomCurve3(pts,closed),len=c.getLength(),n=Math.max(2,Math.round(len/(L*.74))),g=torus(.5,wire/L,6,14);for(let i=0;i<(closed?n:n+1);i++){const t=i/n,p=c.getPointAt(Math.min(1,t)),d=c.getTangentAt(Math.min(1,t));const q=new T.Quaternion().setFromUnitVectors(V(1,0,0),d),r=new T.Quaternion().setFromAxisAngle(V(1,0,0),i%2?.35:1.2);b.add(g,m,M4(p,q.multiply(r),V(L,L*wide,L)))}}
export const tube=(pts,r,closed=false,n=200)=>new T.TubeGeometry(pts.getPoint?pts:new T.CatmullRomCurve3(pts,closed),n,r,14,closed);
export const ringCurve=(cx,cy,z,rx,ry=rx,a0=0,a1=TAU,n=64)=>{const p=[];for(let i=0;i<=n;i++){const a=a0+(a1-a0)*i/n;p.push(V(cx+Math.cos(a)*rx,cy+Math.sin(a)*ry,z))}return new T.CatmullRomCurve3(p)};
// row of stones along a curve: tennis chain
export function tennis(b,m,S,c,r=.05){const len=c.getLength(),n=Math.round(len/(r*2.3));for(let i=0;i<n;i++){const p=c.getPointAt((i+.5)/n);set(b,S,m,[p.x,p.y,p.z],r)}b.add(new T.TubeGeometry(c,240,r*.42,8,false),m)}
export function clasp(b,m,x,y,z,s=1){b.put(torus(.5,.14,10,30),m,[x,y,z],[0,0,.3],[.17*s,.23*s,.2*s]);b.put(ball(),m,[x+.09*s,y+.1*s,z],[0,0,0],.035*s)}
// ---- pieces. All centred on 0,0, lying on z=0, about 1.6 wide; m metal, S stone
const post=(b,m,x,y,z,a,len=.40)=>{const d=V(Math.cos(a),Math.sin(a),0);b.add(cyl(),m,M4(V(x,y,z).addScaledVector(d,len/2),new T.Quaternion().setFromUnitVectors(V(0,1,0),d),V(.022,len,.022)));b.put(ball(),m,[x+d.x*len,y+d.y*len,z],[0,0,0],.028)};
const side=f=>(b,m,S,x,y)=>{const t=new Bag;f(t,m,S);const G=new T.Matrix4().compose(V(x,y,.28),new T.Quaternion().setFromEuler(new T.Euler(0,-1.12,0)),V(1,1,1));for(const[k,l]of t.m)for(const g of l)b.add(g,k,G);post(b,m,x+.05,y,.24,0)};
const pair=(f,dx=.46)=>(b,m,S)=>{const t=new Bag;f(t,m,S);for(const[k,l]of t.m)for(const g of l)b.add(g,k,new T.Matrix4().setPosition(-dx-.06,0,.1));side(f)(b,m,S,dx*.72,0)};
const clover=(b,m,S)=>{for(let i=0;i<4;i++){const a=i*TAU/4;set(b,S,m,[Math.cos(a)*.2,Math.sin(a)*.2,0],.12,1.35,.8,a)}set(b,S,m,[0,0,.05],.085)};
const fly=(b,m,S)=>{for(const s of[-1,1]){set(b,S,m,[s*.2,.14,0],.15,1.4,.85,s*.65);set(b,S,m,[s*.15,-.13,0],.12,1.2,.8,-s*.7)}b.put(ball(),m,[0,0,.08],[0,0,0],[.035,.2,.05])};
const cross=(b,m,S)=>{for(const s of[-1,1]){const c=new T.CatmullRomCurve3([V(-.24*s,-.36,0),V(-.11*s,-.15,.1),V(.11*s,.15,.1+s*.05),V(.24*s,.36,0)]);for(const o of[-.045,.045]){b.add(tube(c.points.map(p=>V(p.x+o,p.y,p.z)),.022),m)}const n=9;for(let i=0;i<n;i++){const p=c.getPointAt((i+.5)/n);set(b,S,m,[p.x,p.y,p.z+.01],.042)}}};
const drop=(b,m)=>{const pr=[];for(let i=0;i<=50;i++){const t=i/50,y=t*.78-.34,r=.25*Math.pow(Math.sin(Math.PI*Math.pow(1-t,.62)),.85)*(1-.18*t);pr.push(new T.Vector2(Math.max(0,r),y))}const g=new T.LatheGeometry(pr,60);g.computeVertexNormals();b.put(g,m,[0,0,.12],[0,0,0],[1,1,.8])};
export const starShape=(r,k=.5,n=5)=>{const s=new T.Shape();for(let i=0;i<n*2;i++){const a=i/(n*2)*TAU+Math.PI/2,q=i%2?r*k:r;s[i?'lineTo':'moveTo'](Math.cos(a)*q,Math.sin(a)*q)}s.closePath();return s};
const ext=(s,d,bv)=>new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:true,bevelSize:bv,bevelThickness:bv,bevelSegments:4});
const star=enamel=>(b,m)=>{b.put(ext(starShape(.26),.05,.045),m);b.put(ext(starShape(.225),.055,.02),enamel,[0,0,.05])};
const links=(b,m,x,ry)=>{for(let i=0;i<3;i++)b.put(torus(.2,.062,14,44),m,[x+(i%2?.05:-.03),.42-i*.32,.13+(i%2)*.08],[i%2?.55:-.25,ry+(i%2?.5:-.35),i%2?.5:-.35],[.95,1.2,1]);b.put(ball(),m,[x,.68,.14],[0,0,0],.075)};
export const hoop=(b,m,x,y,z,r,t,rot=[0,0,0],flat=1)=>b.put(torus(1,t/r,20,80),m,[x,y,z],rot,[r,r,r*flat]);
export const N=()=>{const s=new T.Shape();[[-.16,-.2],[-.16,.2],[-.08,.2],[.085,-.06],[.085,.2],[.16,.2],[.16,-.2],[.08,-.2],[-.085,.06],[-.085,-.2]].forEach((p,i)=>s[i?'lineTo':'moveTo'](...p));return ext(s,.035,.014)};
const vee=(b,m,py,w=1.12)=>{for(const s of[-1,1])chain(b,m,[V(s*w,1.45,.05),V(s*w*.52,(1.45+py)/2-.06,.05),V(s*.02,py,.05)],.07,.0105)};
const flower=(b,m,S,y,k=1)=>{for(let i=0;i<5;i++){const a=i/5*TAU+Math.PI/2;set(b,S,m,[Math.cos(a)*.15*k,y+Math.sin(a)*.15*k,.02],.085*k,1.5,.8,a)}set(b,S,m,[0,y,.06],.055*k)};
export const PIECES={clover:pair(clover),butterfly:pair(fly),cross:pair(cross,.44),
 tennis:(b,m,S)=>{tennis(b,m,S,ringCurve(0,-.12,.06,.98,.96,Math.PI/2+.16,Math.PI*2.5-.16),.052);chain(b,m,[V(.16,.84,.06),V(.45,1.06,.06),V(.85,1.02,.06),V(1.1,.8,.06)],.16,.02);clasp(b,m,-.06,.92,.07);set(b,S,m,[0,-1.08,.06],.1);for(const[x,y]of[[.13,.1],[-.13,.1],[.13,-.1],[-.13,-.1]])set(b,S,m,[x,-1.08+y,.05],.07)},
 hoops:(b,m,S)=>{hoop(b,m,.36,0,.1,.32,.06);set(b,S,m,[.68,0,.1],.08,.8,1.5);b.put(new RoundedBoxGeometry(.13,.76,.14,6,.06),m,[-.42,0,.1]);set(b,S,m,[-.42,.02,.18],.1,.7,1.6)},
 flower:(b,m,S)=>{vee(b,m,-.62);flower(b,m,S,-.86,1.25)},
 drops:(b,m,S)=>{drop(b,m);const t=new Bag;drop(t,m);const l=[...b.m.get(m)];b.m.set(m,[]);b.add(l[0],m,new T.Matrix4().setPosition(-.36,0,0));b.add(l[0],m,new T.Matrix4().compose(V(.36,0,0),new T.Quaternion().setFromEuler(new T.Euler(0,-.5,0)),V(1,1,1)));post(b,m,.36,.36,.2,0,.42)},
 star:pair(star(mat({color:'#ee7fb0',roughness:.12,clearcoat:1})),.42),
 links:(b,m)=>{links(b,m,-.38,0);links(b,m,.36,.6)},
 solitaire:(b,m,S)=>{vee(b,m,-.7);set(b,S,m,[0,-.86,.06],.17)},
 ring:(b,m,S)=>{b.put(torus(.62,.062,20,120),m,[0,-.1,.62],[1.02,0,0]);set(b,S,m,[0,.14,1.13],.24);for(const s of[-1,1])for(let i=1;i<5;i++)set(b,S,m,[s*(.2+i*.09),.12-i*i*.012,1.08-i*i*.016],.05)},
 initial:(b,m)=>{vee(b,m,-.55);b.put(N(),m,[0,-.86,.09],[-.2,.12,0],1.25);b.put(torus(.05,.012,8,20),m,[0,-.58,.05])}};
// ---- panels: rect in picture pixels (x,y,w,h) -> world. z(x,y) = height in units, x,y in units from the middle of the panel
export const W=(px,py)=>[(px-810)/100,(540-py)/100];
export function panel(S,[x,y,w,h],m,z=()=>0,n=[160,160],rep=1){const[cx,cy]=W(x+w/2,y+h/2),g=new T.PlaneGeometry(w/100,h/100,...n),p=g.attributes.position,u=g.attributes.uv;for(let i=0;i<p.count;i++)p.setZ(i,z(p.getX(i),p.getY(i)));for(let i=0;i<u.count;i++)u.setXY(i,u.getX(i)*w/100*rep,u.getY(i)*h/100*rep);g.computeVertexNormals();const q=mesh(g,m,[cx,cy,0]);S.add(q);return[cx,cy]}
export const satin=(c,o={})=>mat({color:c,roughness:.5,sheen:1,sheenRoughness:.4,sheenColor:new T.Color(c).lerp(new T.Color('#fff'),.4),...o});
export const linen=(c,k=1.2)=>{const t=weave(512,64,k);return mat({color:c,roughness:.9,normalMap:t})};
export const velvet=c=>mat({color:c,roughness:.95,sheen:1,sheenRoughness:.35,sheenColor:new T.Color(c).lerp(new T.Color('#ff9aa5'),.35),normalMap:(()=>{const t=normalFrom(512,512,(g,w,h)=>noise(g,w,h,[[9000,1,2.4,.5]]),.7);t.wrapS=t.wrapT=T.RepeatWrapping;return t})()});
export const grain=(c,k=.8,r=.9)=>{const t=normalFrom(512,512,(g,w,h)=>noise(g,w,h,[[6000,1,3,.35],[300,4,12,.12]]),k);t.wrapS=t.wrapT=T.RepeatWrapping;return mat({color:c,roughness:r,normalMap:t})};
export const denim=c=>{const t=canvas(512,512,(g,w)=>{g.fillStyle=c;g.fillRect(0,0,w,w);for(let y=0;y<w;y+=4)for(let x=0;x<w;x+=4){const k=(x/4+y/4)%4;g.fillStyle=k<1?`rgba(255,255,255,${.12+R()*.16})`:`rgba(20,40,80,${R()*.14})`;g.fillRect(x,y,4,4)}});t.wrapS=t.wrapT=T.RepeatWrapping;return mat({map:t,roughness:.92})};
// rib knit normal map: ribs run along v
export const ribs=(c,n=8,k=2.6)=>{const t=normalFrom(512,512,(g,w)=>{const s=w/n;for(let i=0;i<n;i++){const q=g.createLinearGradient(i*s,0,(i+1)*s,0);q.addColorStop(0,'#222');q.addColorStop(.25,'#ccc');q.addColorStop(.5,'#eee');q.addColorStop(.75,'#ccc');q.addColorStop(1,'#222');g.fillStyle=q;g.fillRect(i*s,0,s+1,w);for(let y=0;y<w;y+=16){g.strokeStyle='rgba(0,0,0,.38)';g.lineWidth=3;g.beginPath();g.moveTo(i*s+4,y);g.lineTo(i*s+s/2,y+9);g.lineTo((i+1)*s-4,y);g.stroke()}}},k);t.wrapS=t.wrapT=T.RepeatWrapping;return mat({color:c,roughness:.96,sheen:.6,sheenRoughness:.6,sheenColor:new T.Color(c).lerp(new T.Color('#fff'),.3),normalMap:t})};
export const folds=(a,k=.8,s=0)=>(x,y)=>{const u=x*Math.cos(a)+y*Math.sin(a),v=-x*Math.sin(a)+y*Math.cos(a),w=fbm(u*.35+s,v*.22+s,3)*3.2;return k*(.34*Math.pow(.5+.5*Math.sin(u*1.9+w*2.2+s),2.2)+.12*Math.sin(u*3.7+w*3+s*2)+.16*fbm(u*1.2+s,v*.5,3))};
export { mesh, mat, T, R, rr, RoundedBoxGeometry, canvas, normalFrom, noise, torus, ball, cyl, ext, post };
