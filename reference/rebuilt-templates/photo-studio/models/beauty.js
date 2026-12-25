// Beauty products and props. Brand: Nalar Rawat. Everything returns a T.Group standing on y=0, centred on x and z.
// Usage: S.add(at(toner({liquid:'#f090a2'}), x, y, z, turn, scale))
import { T, R, rr, mat, mesh, lathe, prof, canvas, normalFrom, noise, text, SANS, stoneN, RoundedBoxGeometry } from '../kit.js';
export const C=c=>new T.Color(c), SERIF='"Didot","Bodoni 72",serif';
export const gold=(c='#e2b77c',r=.24)=>mat({color:c,metalness:1,roughness:r});
export const grid=(nu,nv,f,uvf)=>{const pos=[],uv=[],idx=[];for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const u=i/nu*2-1,v=j/nv;pos.push(...f(u,v));uv.push(i/nu,v)}
 for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=j*(nu+1)+i,b=a+nu+1;idx.push(a,a+1,b,b,a+1,b+1)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();return g};
// put an object down so that its lowest point touches height y
export const rest=(o,y=0)=>{o.updateMatrixWorld(true);const b=new T.Box3().setFromObject(o,true);o.position.y+=y-b.min.y;return o};
// at(object, x, y, z, turn, scale): place it; y is the height it stands on
export const at=(o,x,y,z,ry=0,s=1)=>{o.position.set(x,y,z);o.rotation.y=ry;o.scale.setScalar(s);return o};
// lathe with a rounded-square section; narrow parts (neck) become round
export function loft(pts,q0,q1,n=320){const pos=[],uv=[],idx=[];pts.forEach(([r,y])=>{const e=2+4.2*T.MathUtils.smoothstep(r,q0,q1);for(let i=0;i<n;i++){const a=i/n*Math.PI*2,s=Math.sin(a),c=Math.cos(a),k=r/Math.pow(Math.pow(Math.abs(s),e)+Math.pow(Math.abs(c),e),1/e);pos.push(s*k,y,c*k);uv.push(i/n,y)}});
 for(let j=0;j<pts.length-1;j++)for(let i=0;i<n;i++){const a=j*n+i,b=j*n+(i+1)%n;idx.push(a,b,a+n,a+n,b,b+n)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();return g}
export const box=o=>{const G=new T.Group();G.add(o);rest(o);return G};
// "Nalar RAWAT" centred: baseline y, letter size s
export const logo=(g,x,y,s,c,wt=500)=>{text(g,'Nalar',x,y,`${wt} ${s}px ${SERIF}`,c,'2px','center');const f=s*.25,ls=f*.42;text(g,'RAWAT',x+ls/2,y+s*.42,`600 ${f}px ${SANS}`,c,ls+'px','center')};
// ink printed on a round (r) or flat surface; draw() gets a clear canvas in units of 1000 px per world unit
export const ink=(w,h,draw,paper,o)=>mat({map:canvas(Math.round(w*1000),Math.round(h*1000),(g,W,H)=>{if(paper){g.fillStyle=paper;g.fillRect(0,0,W,H)}draw(g,W,H)}),transparent:!paper,roughness:.45,side:T.DoubleSide,...o});
export const wrap=(r,h,a,draw,paper)=>mesh(new T.CylinderGeometry(r,r,h,120,1,true,-a/2,a),ink(r*a,h,draw,paper));

/* ---------- props ---------- */
const petalC={};const petalMat=(base='#e2738b')=>petalC[base]||(petalC[base]=[[0,0,0],[0,.03,-.065],[0,.02,.1]].map(v=>'#'+C(base).offsetHSL(...v).getHexString()).map(c=>mat({map:canvas(512,512,(g,w,h)=>{const q=g.createLinearGradient(0,h,0,0);q.addColorStop(0,'#f6e3bd');q.addColorStop(.2,'#f3bdbd');q.addColorStop(.6,c);q.addColorStop(1,c);g.fillStyle=q;g.fillRect(0,0,w,h);for(let i=0;i<150;i++){const x=R()*w;g.strokeStyle=`rgba(${R()<.5?'150,30,60':'255,225,225'},${.09*R()})`;g.lineWidth=rr(1,4);g.beginPath();g.moveTo(w/2+(x-w/2)*.6,h);g.quadraticCurveTo(x,h*.6,x+rr(-14,14),0);g.stroke()}}),roughness:.62,sheen:.5,sheenRoughness:.5,sheenColor:C('#ffd3da'),side:T.DoubleSide})));
function petalGeo(L=.5,cup=.5,curl=.12,ph=0,wide=1){return grid(36,44,(u,v0)=>{const v=1-Math.pow(1-v0,1.8),k=Math.pow(v+.015,.5)*Math.sqrt(Math.max(0,1-Math.pow(v,4.5))),w=.6*L*k*wide,x=u*w,e=Math.pow(v,4),q=Math.min(1,k*1.4);
 return [x,v*L-.06*L*Math.exp(-x*x/(L*L)*30)*e, cup*(x*x/L+L*.45*Math.pow(v-.45,2)) - curl*L*Math.pow(v,4) - q*curl*L*.8*Math.pow(Math.abs(u),4)*v + q*.02*L*Math.sin(u*5+ph+v*4)*v*v]})}
// one petal lying on the ground. size = length; flip = cup side down
export function petal({size=.46,color,flip=false}={}){const p=new T.Mesh(petalGeo(size,rr(.6,1),rr(.08,.2),R()*6),petalMat(color)[Math.floor(R()*3)]);p.rotation.set(flip?Math.PI/2:-Math.PI/2,0,rr(-.12,.12));return box(p)}
// open rose lying tilted towards the camera, about 1.1 wide at size 1. tilt in radians (0 = faces up)
export function rose({size=1,color,tilt=.8,side=-.3}={}){const G=new T.Group(),n=44;for(let i=0;i<n;i++){const t=i/n,L=.34+.36*t,open=-.16+1.22*Math.pow(t,1.35)+rr(-.05,.05),a=i*2.4+rr(-.12,.12),p=new T.Mesh(petalGeo(L,1.7-1.15*t,.05+.34*t*rr(.7,1.2),i,1.05+.2*t),petalMat(color)[t<.45?1:i%3==0?2:0]);
  const H=new T.Group();p.position.set(0,-.02-.12*t,-(.02+.1*t));p.rotation.x=-open;H.add(p);H.rotation.y=a;G.add(H)}G.scale.setScalar(size);G.rotation.set(tilt,0,side);return box(G)}
let leafM;const leafMat=()=>leafM||(leafM=(()=>{const veins=(g,w,h,a,b,k)=>{g.lineCap='round';for(let i=0;i<13;i++){const y=h*(1-i/13.5);for(const d of [-1,1]){g.strokeStyle=a;g.lineWidth=k;g.beginPath();g.moveTo(w/2,y);g.quadraticCurveTo(w/2+d*w*.28,y-h*.035,w/2+d*w*.47,y-h*.11);g.stroke()}}g.strokeStyle=b;g.lineWidth=k*3;g.beginPath();g.moveTo(w/2,h);g.lineTo(w/2,0);g.stroke()};
 const nm=normalFrom(1024,1024,(g,w,h)=>{noise(g,w,h,[[1500,6,26,.1]]);g.filter='blur(5px)';veins(g,w,h,'rgba(20,20,20,.8)','rgba(20,20,20,.9)',9)},2.4);
 return ['#3d7430','#548c38','#7fae4a'].map(c=>mat({map:canvas(1024,1024,(g,w,h)=>{g.fillStyle=c;g.fillRect(0,0,w,h);for(let i=0;i<260;i++){g.fillStyle=`rgba(${R()<.5?'20,50,10':'190,215,110'},${.07*R()})`;g.beginPath();g.ellipse(R()*w,R()*h,rr(20,120),rr(20,90),R()*3,0,7);g.fill()}veins(g,w,h,'rgba(205,225,140,.28)','rgba(215,230,155,.65)',4)}),normalMap:nm,roughness:.36,clearcoat:.25,clearcoatRoughness:.3,side:T.DoubleSide}))})());
const leafGeo=(L=1,W=.24,fold=.35,bend=.25,tw=0)=>grid(24,150,(u,v)=>{const s=(v*24)%1,w=L*W*Math.pow(Math.sin(Math.PI*Math.pow(Math.min(1,v+.004),.86)),.85)*(1-.3*v)*(1+.055*s*Math.pow(Math.abs(u),6))*1.2+.006*L,x=u*w,a=tw*v;const z=fold*Math.abs(x)*(1-.5*Math.abs(u))+.012*L*Math.sin(v*16)*u*u;return [x*Math.cos(a)-z*Math.sin(a),v*L,z*Math.cos(a)+x*Math.sin(a)-bend*L*v*v]});
// one leaf lying on the ground. size = length, tone 0 dark, 1 mid, 2 light
export function leaf({size=.8,tone=0,bend=.2}={}){const m=new T.Mesh(leafGeo(size,rr(.23,.27),.4,bend,rr(-.3,.3)),leafMat()[tone]);m.rotation.x=-Math.PI/2+.22;return box(m)}
// tea shoot (bud and leaves on a stem) growing up from its base at 0,0,0; about 1.3 tall at size 1
export function teaSprig({size:L=1}={}){const G=new T.Group(),c=new T.CatmullRomCurve3([[0,0,0],[.03,.3,.02],[-.01,.6,.0],[.02,.85,.03]].map(p=>new T.Vector3(...p)));
 G.add(new T.Mesh(new T.TubeGeometry(c,40,.017,12),mat({color:'#86a651',roughness:.5})));
 const put=(t,ry,open,l,k,w,b)=>{const p=c.getPoint(t),H=new T.Group(),m=new T.Mesh(leafGeo(l,w,.5,b,.15),leafMat()[k]);m.rotation.x=open;H.add(m);H.position.copy(p);H.rotation.y=ry;G.add(H)};
 put(.22,1.75,.9,.85,0,.25,.25);put(.48,-1.45,.8,.8,0,.25,.22);put(.76,1.3,.6,.64,1,.23,.15);put(.96,-1.3,.42,.5,2,.19,.1);put(1,.6,.06,.36,2,.085,-.05);G.scale.setScalar(L);return G}
// berry lying on its side, tip to the camera, about .55 across at size 1. dark = blackberry, otherwise raspberry; turn it with roll
export function berry({dark:k=false,size:s=1,tip=-1.25,roll=0}={}){const G=new T.Group(),cols=k?['#2a0d20','#35122a','#220a1c']:['#9c0d24','#ab142c','#8b0a20'],ms=cols.map(c=>mat({color:c,roughness:.3,clearcoat:.55,clearcoatRoughness:.16,sheen:.15,sheenRoughness:.4,sheenColor:C(k?'#7a4a78':'#ff8c9a')})),g=new T.SphereGeometry(1,20,14);
 const rows=9;for(let j=0;j<rows;j++){const t=(j+.25)/rows,ph=t*Math.PI*.93,rad=.235*Math.pow(Math.sin(Math.min(ph+.12,Math.PI)),.8)*(1-.24*(1-t)),y=.27-.27*Math.cos(ph)*1.06,n=Math.max(1,Math.round(rad*Math.PI*2/.098));
  for(let i=0;i<n;i++){const a=(i+(j%2)*.5)/n*Math.PI*2+rr(-.05,.05),r=rr(.056,.064),m=mesh(g,ms[Math.floor(R()*3)],[Math.cos(a)*rad,.56-y,Math.sin(a)*rad]);m.scale.set(r,r*1.05,r);G.add(m)}}
 G.add(mesh(new T.SphereGeometry(.2,24,16),ms[2],[0,.29,0]));
 const sg=grid(8,14,(u,v)=>[u*.045*Math.pow(1-v,.7),v*.24,.05*Math.sin(v*3)]),sm=mat({color:'#8aa55a',roughness:.7,side:T.DoubleSide});for(let i=0;i<5;i++){const H=new T.Group();H.add(mesh(sg,sm,[0,0,0],[1.35,0,0]));H.position.y=.565;H.rotation.y=i*1.257+.2;G.add(H)}
 G.scale.setScalar(s);G.rotation.set(tip,0,roll);return box(G)}
// flat stone block
export const slab=(w,h,d,c)=>mesh(new RoundedBoxGeometry(w,h,d,8,.035),mat({color:c,roughness:.88,normalMap:stoneN()}),[0,h/2,0]);

/* ---------- 1. Toner mawar ---------- */
// Rose toner, 1.0 wide x 2.55 tall. liquid, glass: tints; ink: print colour; label: paper colour (null = printed on the glass); cap; accent: metal ring
export function toner({liquid='#f090a2',glass='#f3d3d3',label=null,ink:c='#4a081e',cap='#f4e4dc',accent='#e2b77c'}={}){const G=new T.Group();
 G.add(mesh(lathe([...prof([[0,0],[.5,0,.06],[.5,1.84,.14],[.2,1.9,.05],[.2,2.06]]),...prof([[.15,2.06],[.15,1.86,.04],[.445,1.8,.12],[.445,.15,.07],[0,.15]])],200),mat({roughness:.015,transmission:1,ior:1.5,attenuationColor:C(glass),attenuationDistance:2,thickness:1})));
 G.add(mesh(lathe([...prof([[0,.155],[.44,.155,.065],[.44,1.6]]),[0,1.6]],200),mat({roughness:0,transmission:1,ior:1.34,attenuationColor:C(liquid),attenuationDistance:1.25,thickness:1})));
 G.add(mesh(lathe(prof([[.2,1.925],[.262,1.925,.012],[.262,1.99,.012],[.2,1.99]])),gold(accent)));
 G.add(mesh(lathe(prof([[0,1.995],[.262,1.995,.015],[.262,2.55,.035],[0,2.55]],14)),mat({color:cap,roughness:.34,clearcoat:.3,clearcoatRoughness:.25})));
 const lab=wrap(.504,1.05,2.1,(g,w,h)=>{const x=w/2;logo(g,x,300,255,c,700);text(g,'Toner Mawar',x,605,`700 112px ${SERIF}`,c,'2px','center');text(g,'150 ml',x,950,`600 52px ${SANS}`,c,'3px','center')},label);lab.position.y=.93;G.add(lab);return G}

/* ---------- 2. Serum teh hijau ---------- */
// Green tea serum, square dropper bottle, 1.0 wide x 2.3 tall. glass, liquid: tints; ink; label: paper colour or null; bulb: rubber; accent: metal collar
export function serum({glass='#3f8a46',liquid='#a9c65a',label=null,ink:c='#fbf8ea',bulb='#2f4a35',accent='#e2b77c'}={}){const G=new T.Group();
 G.add(mesh(loft([...prof([[0,0],[.5,0,.06],[.5,1.3,.12],[.19,1.36,.05],[.19,1.55]]),...prof([[.14,1.55],[.14,1.32,.05],[.435,1.24,.1],[.435,.12,.07],[0,.12]])],.2,.36),mat({roughness:.02,transmission:1,ior:1.5,attenuationColor:C(glass),attenuationDistance:.2,thickness:1})));
 G.add(mesh(loft([...prof([[0,.125],[.43,.125,.065],[.43,1.0]]),[0,1.0]],.2,.36),mat({roughness:0,transmission:1,ior:1.34,attenuationColor:C(liquid),attenuationDistance:1.1,thickness:1})));
 G.add(mesh(lathe(prof([[0,.24],[.028,.24],[.05,.42,.05],[.05,1.54]])),mat({roughness:.02,transmission:1,ior:1.45,thickness:.1})));
 G.add(mesh(lathe(prof([[.14,1.4],[.262,1.4,.012],[.262,1.74,.022],[.14,1.74]],12)),gold(accent,.22)));
 G.add(mesh(lathe(prof([[.14,1.73],[.155,1.79,.03],[.13,1.85,.04],[.145,2.17,.12],[.1,2.29,.08],[0,2.3]],14)),mat({color:bulb,roughness:.5})));
 const p=mesh(new T.PlaneGeometry(.8,.95),ink(.8,.95,(g,w,h)=>{const x=w/2;logo(g,x,270,255,c);text(g,'Serum',x,535,`700 118px ${SERIF}`,c,'1px','center');text(g,'Teh Hijau',x,662,`700 118px ${SERIF}`,c,'1px','center');text(g,'30 ml',x,865,`600 48px ${SANS}`,c,'3px','center')},label),[0,.68,.505]);G.add(p);return G}

/* ---------- 3. Krim malam ---------- */
const NIGHT='#191c44';
// Night cream jar, 1.6 wide x .93 tall open (1.12 closed). body, cream, ink, accent colours; closed: lid on
export function jar({body=NIGHT,cream='#f0e4d2',ink:c='#f0cf9c',accent='#e2b77c',closed=false}={}){const G=new T.Group(),glaze=mat({color:body,roughness:.2,clearcoat:.8,clearcoatRoughness:.05});
 G.add(mesh(lathe(prof([[0,0],[.74,0,.09],[.8,.76,.12],[.66,.78]],16),220),glaze));
 G.add(mesh(lathe(prof([[.66,.775],[.705,.775,.008],[.705,.8,.008],[.66,.8]]),200),gold(accent)));
 G.add(mesh(lathe(prof([[.66,.78],[.675,.8,.004],[.675,.93,.018],[.625,.93,.018],[.625,.6]],10),200),mat({color:'#f6f2ea',roughness:.3})));
 // cream: a spatula swirl that rises to a soft peak
 const n=300,m=150,pos=[],idx=[],uv=[];for(let j=0;j<=m;j++)for(let i=0;i<n;i++){const t=j/m,a=i/n*Math.PI*2,q=1-t,ph=a+10.5*Math.pow(t,.85),w=.5+.5*Math.cos(ph),ridge=Math.pow(w,1.7);
  const env=T.MathUtils.smoothstep(q,0,.22)*T.MathUtils.smoothstep(t,0,.12);const y=.85+.115*ridge*env+.17*Math.pow(q,2)+.1*Math.exp(-t*t*160);const r=t*.628;pos.push(Math.sin(a)*r+.035*Math.exp(-t*t*60),y,Math.cos(a)*r);uv.push(i/n,t)}
 for(let j=0;j<m;j++)for(let i=0;i<n;i++){const a=j*n+i,b=j*n+(i+1)%n;idx.push(a,a+n,b,b,a+n,b+n)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();G.add(mesh(g,mat({color:cream,roughness:.4,clearcoat:.35,clearcoatRoughness:.25,side:T.DoubleSide})));
 // the body widens a little towards the top, so does the print
 const a=1.6,h=.5,pr=mesh(new T.CylinderGeometry(.794,.757,h,120,1,true,-a/2,a),ink(.78*a,h,(g,w,h)=>{const x=w/2;logo(g,x,215,250,c);text(g,'Krim Malam',x,455,`700 104px ${SERIF}`,c,'3px','center')}),[0,.4,0]);G.add(pr);if(closed)G.add(mesh2(lid({body,ink:c,accent}),.803));return G}
const mesh2=(o,y)=>{o.position.y=y;return o};
// Its lid, 1.6 wide x .31 tall, name on top
export function lid({body=NIGHT,ink:c='#f0cf9c',accent='#e2b77c'}={}){const G=new T.Group();G.add(mesh(lathe(prof([[.7,.03],[.7,0],[.8,0,.015],[.8,.3,.05],[0,.31]],14),220),mat({color:body,roughness:.42,clearcoat:.25,clearcoatRoughness:.2})));
 G.add(mesh(lathe(prof([[.79,.02],[.806,.02,.004],[.806,.05,.004],[.79,.05]]),220),gold(accent)));G.add(mesh(lathe([[.7,.03],[.7,.26],[0,.26]]),mat({color:'#f3efe6',roughness:.5,side:T.DoubleSide})));
 G.add(mesh(new T.CircleGeometry(.748,160),mat({map:canvas(1496,1496,(g,w)=>{g.fillStyle=body;g.fillRect(0,0,w,w);logo(g,w/2,800,370,c)}),roughness:.42,clearcoat:.25,clearcoatRoughness:.2}),[0,.3135,0],[-Math.PI/2,0,0]));return G}

/* ---------- 4. Pewarna bibir berry ---------- */
// Berry lip tint, .6 wide x 2.87 tall. liquid, cap, ink, accent colours
export function tint({liquid='#a3123f',cap='#6d1231',ink:c='#fff3ea',accent='#e2b77c'}={}){const G=new T.Group(),r=.3;
 G.add(mesh(lathe([...prof([[0,0],[r,0,.035],[r,1.72,.03],[.19,1.72,.01],[.19,1.86]]),...prof([[.15,1.86],[.15,1.66,.03],[.232,1.64,.05],[.232,.13,.09],[0,.13]])],180),mat({roughness:.015,transmission:1,ior:1.49,attenuationColor:C('#fdf4f4'),attenuationDistance:4,thickness:1})));
 G.add(mesh(lathe([...prof([[0,.135],[.228,.135,.088],[.228,1.5]]),[0,1.5]],160),mat({color:liquid,roughness:.12,clearcoat:.4})));
 G.add(mesh(lathe(prof([[0,1.45],[.03,1.45],[.03,1.85]])),mat({color:liquid,roughness:.3})));
 G.add(mesh(lathe(prof([[.19,1.725],[r,1.725,.01],[r,1.79,.01],[.19,1.79]]),180),gold(accent)));
 G.add(mesh(lathe(prof([[0,1.794],[r,1.794,.012],[r-.008,2.86,.05],[0,2.87]],16),180),mat({color:cap,roughness:.28,clearcoat:.6,clearcoatRoughness:.12})));
 const a=2.2,h=1.4,l=wrap(r+.004,h,a,(g,w,H)=>{g.translate(w/2,H/2);g.rotate(-Math.PI/2);text(g,'Nalar',-590,15,`500 315px ${SERIF}`,c,'4px');text(g,'RAWAT',215,15,`600 84px ${SANS}`,c,'20px');text(g,'Pewarna Bibir Berry',-570,170,`700 106px ${SERIF}`,c,'1px')});l.position.y=.86;G.add(l);return G}

// water drops: list of [x,z,radius] on height y
export const dew=(S,y,l,tint='#f7d5da')=>{const m=mat({roughness:0,transmission:1,ior:1.36,attenuationColor:C(tint),attenuationDistance:1,thickness:.2});for(const [x,z,r] of l){const d=mesh(new T.SphereGeometry(r,64,40),m,[x,y+r*.16,z]);d.scale.set(rr(.9,1.15),.36,1);S.add(d)}};
// upright lavender stem, size = length; lay it down with lay()
export function lavender({size:L=1.5}={}){const G=new T.Group(),c=new T.CatmullRomCurve3([[0,0,0],[.04,.35*L,.02],[-.02,.7*L,-.01],[.03,L,.02]].map(p=>new T.Vector3(...p)));G.add(new T.Mesh(new T.TubeGeometry(c,50,.011,10),mat({color:'#8a9a6c',roughness:.7})));
 const g=new T.SphereGeometry(1,14,10),ms=['#6a58a8','#7d6bba','#54458f','#9484cc'].map(c=>mat({color:c,roughness:.75,sheen:.5,sheenRoughness:.6,sheenColor:C('#c9bdf0')}));
 for(let j=0;j<11;j++){const t=.52+.48*j/10.5-(j==0?.1:0),p=c.getPoint(Math.min(1,t)),n=j>8?5:8;for(let i=0;i<n;i++){const a=i/n*6.283+j*.6+rr(-.2,.2),o=rr(.5,.85),H=new T.Group(),k=(j>8?.75:1)*rr(.85,1.15),b=mesh(g,ms[Math.floor(R()*4)],[0,.05*k,0]);b.scale.set(.021*k,.05*k,.021*k);const f=mesh(g,ms[3],[0,.1*k,0]);f.scale.set(.02*k,.012,.02*k);H.add(b);if(R()<.45)H.add(f);H.rotation.set(Math.cos(a)*o,0,-Math.sin(a)*o);H.position.copy(p);G.add(H)}}return G}
export const lay=o=>{o.rotation.x=-Math.PI/2;return box(o)};
// lean the lid on an open jar j that is already placed: start at x,z, turn ry, slide until it just touches. opts as for lid()
export function leanLid(S,j,x,z,ry,{scale:s=1,tilt=1.15,...opts}={}){const G=new T.Group(),l=lid(opts);l.rotation.x=tilt;G.add(l);G.position.set(x,0,z);G.rotation.y=ry;G.scale.setScalar(s);S.add(G);rest(G,.001);G.updateMatrixWorld(true);
 const v=new T.Vector3(),pts=[],m=l.children[0],q=m.geometry.attributes.position;for(let i=0;i<q.count;i++)pts.push(v.fromBufferAttribute(q,i).applyMatrix4(m.matrixWorld).clone().sub(j.position));
 const d=new T.Vector3(-Math.sin(ry),0,-Math.cos(ry));let t=0;const hit=t=>pts.some(p=>{const h=p.y/s,r=Math.hypot(p.x+d.x*t,p.z+d.z*t)/s;return h<.76?r<.745+.055*h/.76:h<.93&&r<.677});while(t<3&&!hit(t+.004))t+=.004;G.position.addScaledVector(d,t);return G}