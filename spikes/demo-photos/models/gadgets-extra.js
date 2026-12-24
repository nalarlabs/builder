// More Nalar gadgets: wall charger, phone stand, gaming headset, mini speaker, LED desk lamp, cloud case, bead charm, flower grip.
// Every product: T.Group, lowest point on y=0, centred on x/z, front faces +z. Phone-sized things are in the same scale as phoneCase; others say so.
import { T, RoundedBoxGeometry, mat, mesh, lathe, prof, canvas, normalFrom, noise, text, weave, stoneN } from '../kit.js';
import { outline, loft, plate, moved, decal, rest, center, put, phoneCase } from './gadgets.js';
export const TECH='"Avenir Next","Futura",sans-serif', POP='"Arial Rounded MT Bold","Avenir Next",sans-serif';
const V=(...a)=>new T.Vector3(...a), glowM=(c,k=3)=>mat({color:'#000',emissive:new T.Color(c),emissiveIntensity:k,roughness:.4});
const word=(w,h,s,font,ink,o)=>decal(w,h,(g,W,H)=>{let f=H*.8;g.font=`600 ${f}px ${font}`;g.letterSpacing='6px';f=Math.min(f,f*W*.94/g.measureText(s).width);text(g,s,W/2,H/2+f*.34,`600 ${f}px ${font}`,ink,'6px','center')},o);
// Follow a flat path with an outline. b = direction the path never moves in; the outline's x lies along b. end = rounded-end radius.
export function sweep(pts,sec,b,{n=160,end=0}={}){const d=[];pts.forEach((p,i)=>{if(i){const q=pts[i-1],k=Math.max(1,Math.ceil(p.distanceTo(q)/.02));for(let j=1;j<=k;j++)d.push(q.clone().lerp(p,j/k))}else d.push(p.clone())});
 const c=new T.CatmullRomCurve3(d,false,'centripetal');c.arcLengthDivisions=d.length*4;const L=c.getLength(),R=[];
 if(end)for(let i=0;i<=8;i++){const a=i/8*Math.PI/2;R.push([end*(1-Math.sin(a)),end*(1-Math.cos(a)),-Math.cos(a)])}else R.push([0,0,0]);
 for(let i=1;i<n;i++)R.push([end+(L-2*end)*i/n,0,0]);const tail=end?R.slice(0,9).reverse().map(([s,i,k])=>[L-s,i,-k]):[[L,0,0]];R.push(...tail);
 const pos=[],nor=[],uv=[],idx=[],m=sec.length,ring=(s,ins,k)=>{const u=Math.min(1,Math.max(0,s/L)),p=c.getPointAt(u),t=c.getTangentAt(u),y=V().crossVectors(t,b).normalize(),q=Math.sqrt(1-k*k);sec.forEach(([x,v,nx,ny],j)=>{const P=p.clone().addScaledVector(b,x-ins*nx).addScaledVector(y,v-ins*ny),N=V().addScaledVector(b,nx*q).addScaledVector(y,ny*q).addScaledVector(t,k);pos.push(P.x,P.y,P.z);nor.push(N.x,N.y,N.z);uv.push(s,j/m)});return [p,t]};
 R.forEach((r,i)=>{ring(...r);if(i){const A=(i-1)*m,B=i*m;for(let j=0;j<m;j++){const k=(j+1)%m;idx.push(A+j,A+k,B+j,B+j,A+k,B+k)}}});
 for(const e of [0,1]){const r=R[e?R.length-1:0],o=pos.length/3,k=e?1:-1,[p,t]=ring(r[0],r[1],k*.9999);pos.push(p.x,p.y,p.z);nor.push(t.x*k,t.y*k,t.z*k);uv.push(0,0);for(let j=0;j<m;j++){const q=(j+1)%m;e?idx.push(o+j,o+q,o+m):idx.push(o+q,o+j,o+m)}}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('normal',new T.Float32BufferAttribute(nor,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);return g}
const X=V(1,0,0),Z=V(0,0,1),finish=G=>center(rest(G)),wrap=g=>{const G=new T.Group();G.add(g);return finish(G)};
// Soft-box light: rectangle w x h at p, pointing at q. Add it to a scene.
export function panel(color,power,w,h,p,q=[0,1,0]){const l=new T.RectAreaLight(color,power,w,h);l.position.set(...p);l.lookAt(...q);return l}

// Wall charger with two round pins (Indonesian plug) at the back, one USB-C and one USB-A port in front. 0.6 wide x 0.6 tall x 0.95 deep (phone scale x1.1).
// color, face (port plate), ink, word, light (small lamp).
export function wallCharger({color='#f3f4f3',face='#e3e7e8',ink='#245B6B',word:w='Nalar Tech',light='#8fe6b0'}={}){const G=new T.Group(),o=outline(.3,.3,.1,18),m=mat({color,roughness:.34,clearcoat:.35,clearcoatRoughness:.2});
 G.add(mesh(loft(o,prof([[.05,-.3],[0,-.3,.05],[0,.3,.035],[.035,.3]],12),{start:true}),m));
 const pc=moved(outline(.075,.03,.0295,14),0,.1),pa=moved(outline(.105,.045,.012,8),0,-.07);
 G.add(mesh(plate(o,.035,[[pc,0],[pa,0]]),mat({color:face,roughness:.5}),[0,0,.3]));
 for(const q of [pc,pa])G.add(mesh(loft(q,[[0,.3],[0,.2],[.01,.2]],{end:true}),mat({color:'#6e7478',metalness:.8,roughness:.4})));
 G.add(mesh(new RoundedBoxGeometry(.1,.013,.09,3,.004),mat({color:'#17191b'}),[0,.1,.245]),mesh(new RoundedBoxGeometry(.17,.034,.09,3,.004),mat({color:'#f08a3c',roughness:.5}),[0,-.056,.245]));
 G.add(mesh(new T.CircleGeometry(.009,20),glowM(light,1.4),[0,.205,.3015]));
 G.add(mesh(loft(outline(.235,.17,.165,22),prof([[0,-.29],[0,-.39,.03],[.05,-.39]].map(([d,z])=>[d,-z]),8),{end:true}),m,[0,0,0],[0,Math.PI,0]));
 for(const s of [-1,1]){const P=new T.Group();P.add(mesh(lathe(prof([[.034,.38],[.034,.52]]),32),m),mesh(lathe(prof([[.034,.52],[.036,.52],[.036,.70,.03],[0,.70]],8),40),mat({color:'#d6d8d9',metalness:1,roughness:.2})));P.rotation.x=-Math.PI/2;P.position.x=s*.13;G.add(P)}
 const a=word(.42,.1,w,TECH,ink);a.position.set(0,.3045,0);a.rotation.x=-Math.PI/2;G.add(a);const b=word(.42,.1,w,TECH,ink);b.position.set(.3045,0,0);b.rotation.y=Math.PI/2;G.add(b);return wrap(G)}

// Bent-metal phone stand. 0.72 wide x 1.55 tall x 1.35 deep (phone scale). color (metal), pad (silicone), ink, word. phone: a phoneCase group to stand on it with its screen to the viewer.
export function phoneStand({color='#cfd5d8',pad='#f08a3c',ink='#245B6B',word:w='Nalar Tech',phone=null,metalness=.75}={}){const G=new T.Group(),al=.36,th=.024,W=.36,m=mat({color,metalness,roughness:.36}),pm=mat({color:pad,roughness:.75});
 const u=V(0,Math.cos(al),-Math.sin(al)),n=V(0,Math.sin(al),Math.cos(al)),O=V(0,.3,.34),at=(a,b)=>O.clone().addScaledVector(u,a).addScaledVector(n,b),P=(c)=>prof(c,14).map(([a,b])=>at(a,b));
 const s=outline(W,th,th*.98,8);G.add(mesh(sweep(P([[1.35,0],[0,0,.07],[0,.27,.06],[.17,.27]]),s,X,{n:220,end:.022}),m));
 const A=at(.86,-.045);G.add(mesh(sweep(prof([[A.z,A.y],[-.36,th,.16],[.86,th]],20).map(([z,y])=>V(0,y,z)),outline(W*.8,th,th*.98,8),X,{n:220,end:.022}),m));
 const j=at(.84,-.03);G.add(mesh(new T.CapsuleGeometry(.036,W*1.45,6,24),m,[0,j.y,j.z],[0,0,Math.PI/2]));
 const padG=(a,h,b,flip)=>{const g=mesh(loft(outline(W*.72,h,.05,10),prof([[0,0],[0,.016,.01],[.012,.016]],6),{end:true}),pm);g.position.copy(at(a,b));g.rotation.x=-al+(flip?Math.PI:0);G.add(g)};padG(.75,.42,th);const q=mesh(loft(outline(W*.8,.045,.03,8),prof([[0,0],[0,.014,.01],[.012,.014]],6),{end:true}),pm);q.position.copy(at(th,.15));q.quaternion.setFromUnitVectors(Z,u);G.add(q);
 const d=word(.44,.1,w,TECH,ink);d.position.set(0,th*2+.0045,.72);d.rotation.x=-Math.PI/2;G.add(d);
 if(phone){const c=phone.children[0];phone.position.set(0,0,0);phone.scale.setScalar(1);c.position.set(0,0,0);c.rotation.set(0,Math.PI,0);const H=new T.Group();H.add(phone);H.rotation.x=-al;H.position.copy(at(.97+th+.016,th+.016+.073));G.add(H)}
 return wrap(G)}
// Phone screen picture for phoneCase({screen}).
export const deskScreen=(a='#245B6B',b='#f08a3c',c='#dfeef0')=>(g,w,h)=>{const q=g.createLinearGradient(0,0,0,h);q.addColorStop(0,c);q.addColorStop(1,a);g.fillStyle=q;g.fillRect(0,0,w,h);g.fillStyle=b;g.beginPath();g.arc(w*.66,h*.55,w*.24,0,7);g.fill();g.fillStyle=a;g.beginPath();g.moveTo(0,h*.72);g.bezierCurveTo(w*.3,h*.55,w*.6,h*.85,w,h*.64);g.lineTo(w,h);g.lineTo(0,h);g.fill();text(g,'10.30',w/2,h*.22,`600 230px ${TECH}`,a,'0px','center');text(g,'Senin',w/2,h*.29,`500 74px ${TECH}`,a,'2px','center')};

// Gaming headset standing on its ear cups. 1.75 wide x 2.0 tall x 1.0 deep. Turn it about -40 degrees to show an outer cup.
// color, cushion, accent (sliders, mic ring), glow (cup rings; null = off), ink, word.
export function headset({color='#23213a',cushion='#15141f',accent='#FFC83D',glow='#8FA2FF',ink='#f3f1ff',word:w='Nalar'}={}){const G=new T.Group(),sh=mat({color,roughness:.36,clearcoat:.4,clearcoatRoughness:.2}),me=mat({color:accent,metalness:.5,roughness:.3}),cu=mat({color:cushion,roughness:.6,normalMap:normalFrom(512,512,(c,W,H)=>noise(c,W,H,[[6000,2,5,.3]]),1),sheen:.3,sheenColor:new T.Color('#889')});
 const arc=(a,rx,ry,k=60)=>Array.from({length:k+1},(_,i)=>{const t=T.MathUtils.lerp(-a,a,i/k);return V(Math.sin(t)*rx,1.02+Math.cos(t)*ry,0)});
 G.add(mesh(sweep(arc(1.62,.76,.94),outline(.15,.03,.028,12),Z,{n:140,end:.028}),sh));G.add(mesh(sweep(arc(.98,.7,.872),outline(.13,.055,.05,14),Z,{n:120,end:.045}),cu));
 const t=word(.5,.15,w,TECH,ink);const bt=new T.CylinderGeometry(.9,.9,.13,40,1,true,-.34,.68);G.add(mesh(new RoundedBoxGeometry(.002,.002,.002,1,.0005),sh,[0,1.9,0]));
 for(const s of [-1,1]){G.add(mesh(new RoundedBoxGeometry(.03,.3,.13,5,.014),me,[s*.765,.9,0]));
  const y=.5,ya=Array.from({length:41},(_,i)=>{const a=T.MathUtils.lerp(-1.75,1.75,i/40);return V(s*.775,y+Math.cos(a)*.455,Math.sin(a)*.375)});G.add(mesh(sweep(ya,outline(.05,.018,.017,8),X,{n:100,end:.016}),sh));
  const C=new T.Group(),o=outline(.31,.39,.3,30);C.add(mesh(loft(o,prof([[.05,-.03],[0,-.03,.02],[0,.12,.09],[.07,.19]],16)),sh));
  C.add(mesh(loft(o,prof([[.07,.188],[.074,.207,.006],[.098,.207,.006],[.102,.188]],6)),glow?glowM(glow,1.8):me));C.add(mesh(loft(o,prof([[.1,.186],[.12,.2,.02],[.16,.2]],8),{end:true}),mat({color,roughness:.2,clearcoat:1,clearcoatRoughness:.05})));
  const q=word(.3,.13,w,TECH,ink,{roughness:.3});q.position.z=.2045;C.add(q);
  C.add(mesh(loft(o,prof([[.17,-.06],[.17,-.21,.05],[.0,-.21,.075],[.0,-.035,.06],[.05,-.035]],14).map(p=>p)),cu));C.add(mesh(loft(o,[[.17,-.07],[.18,-.07]],{start:true}),mat({color:'#0b0b10',roughness:.95})));
  for(const e of [-1,1])C.add(mesh(new T.CylinderGeometry(.026,.026,.06,24),me,[e*.335,-.06,.075],[0,0,Math.PI/2]));
  C.position.set(s*.7,y,0);C.rotation.set(0,s*Math.PI/2,0);const H=new T.Group();H.add(C);G.add(H)}
 const mc=new T.CatmullRomCurve3([V(-.82,.36,.2),V(-.86,.27,.38),V(-.78,.2,.62),V(-.56,.2,.78)]);G.add(mesh(new T.TubeGeometry(mc,60,.017,14),sh));G.add(mesh(new T.SphereGeometry(.05,32,24),sh,[-.81,.37,.19]));
 const tip=mesh(new T.CapsuleGeometry(.05,.1,14,32),mat({color:'#0f0f16',roughness:.95,normalMap:stoneN()}));tip.position.set(-.5,.2,.81);tip.quaternion.setFromUnitVectors(V(0,1,0),V(.22,0,.14).normalize());G.add(tip);const r=mesh(new T.TorusGeometry(.036,.011,12,40),me);r.position.set(-.575,.2,.772);r.quaternion.setFromUnitVectors(Z,V(.22,0,.14).normalize());G.add(r);return wrap(G)}

// Mini speaker: rounded cube, round fabric front with a ring, carry loop on the side. 1.1 wide x 1.03 tall x 0.8 deep (real size: x0.9 next to a phone).
// color (body), grille (fabric), accent (loop, buttons), ring (metal colour), glow (ring lights up in this colour; null = plain ring), ink, word.
export function speaker({color='#2a2650',grille='#17152b',accent='#FFC83D',ring='#d9d9e6',glow=null,ink='#f3f1ff',word:w='Nalar'}={}){const G=new T.Group(),o=outline(.5,.5,.19,22),m=mat({color,roughness:.45,clearcoat:.25,clearcoatRoughness:.25}),c=outline(.385,.385,.385,36);
 G.add(mesh(loft(o,prof([[.09,-.36],[0,-.36,.1],[0,.36,.07],[.07,.36]],16),{start:true}),m));G.add(mesh(plate(o,.07,[[c,0]]),m,[0,0,.36]));
 G.add(mesh(loft(c,prof([[-.004,.355],[-.004,.375,.006],[.026,.375,.006],[.03,.33]],6)),glow?glowM(glow,1.8):mat({color:ring,metalness:1,roughness:.25})));
 const f=weave(1024,96,1.8);f.repeat.set(1.4,1.4);const g=new T.SphereGeometry(1.1,100,40,0,Math.PI*2,0,.332),u=g.attributes.uv,p=g.attributes.position;for(let i=0;i<p.count;i++)u.setXY(i,p.getX(i)*1.3,p.getZ(i)*1.3);
 const fab=mat({color:grille,roughness:.95,normalMap:f,sheen:.4,sheenColor:new T.Color(grille).lerp(new T.Color('#fff'),.5)}),fm=mesh(g,fab);fm.rotation.x=Math.PI/2;fm.position.z=.328-1.1*Math.cos(.332);G.add(fm);
 const d=word(.36,.12,w,TECH,ink,{roughness:.4});d.position.set(0,-.0,.4);G.add(d);
 for(const [x,a] of [[-.16,.045],[0,.075],[.16,.045]]){const b=mesh(loft(outline(a,.04,.039,12),prof([[0,-.01],[0,.02,.014],[.02,.02]],8),{end:true}),x?m:mat({color:accent,roughness:.5}));b.position.set(x,.5,-.02);b.rotation.x=-Math.PI/2;G.add(b)}
 const L=new T.CatmullRomCurve3([V(.49,.3,-.05),V(.56,.31,-.04),V(.63,.18,.0),V(.63,-.12,.05),V(.57,-.28,.06),V(.535,-.1,.04),V(.54,.15,-.02),V(.49,.26,-.05)]);G.add(mesh(new T.TubeGeometry(L,120,.018,12),mat({color:accent,roughness:.7})));
 for(const x of [-.28,.28])G.add(mesh(new RoundedBoxGeometry(.2,.03,.4,3,.012),mat({color:'#222',roughness:.9}),[x,-.505,0]));return wrap(G)}

// LED desk lamp: puck base, one bent tube, flat pill head reaching to the right. 1.35 wide x 1.95 tall x 0.8 deep. color, accent (touch dot, joint), light (colour of the light), on (true/false), power, tilt (head turned to the viewer, radians), side (1 = head reaches right, -1 = left), ink, word.
export function deskLamp({color='#FFC83D',accent='#f3f1ff',light='#ffd9a0',on=true,power=80,tilt=.5,side=1,ink='#1B1546',word:w='Nalar'}={}){const G=new T.Group(),m=mat({color,roughness:.38,clearcoat:.4,clearcoatRoughness:.2}),x0=-.36;
 G.add(mesh(lathe(prof([[.0,0],[.4,0,.025],[.4,.1,.045],[0,.1]],12),140),m,[side*(x0+.06),0,0]));
 G.add(mesh(sweep(prof([[x0-.1,.08],[x0-.1,1.86,.3],[.3,1.86]],28).map(([x,y])=>V(side*x,y,0)),outline(.032,.032,.032,10),Z,{n:200,end:.03}),m));
 G.add(mesh(lathe(prof([[.05,.095],[.05,.15,.015],[.03,.15]],6),48),mat({color:accent,roughness:.4,metalness:.3}),[side*(x0-.1),0,0]));
 const o=outline(.44,.13,.128,26),H=new T.Group();H.add(mesh(loft(o,prof([[.025,0],[0,0,.012],[0,.075,.03],[.04,.075]],10),{end:true}),m));H.add(mesh(loft(o,prof([[.022,.012],[.025,0]])),m));H.rotation.x=-Math.PI/2;H.position.y=-.04;const K=new T.Group();K.position.set(side*.42,1.86,0);K.rotation.x=-tilt;K.add(H);G.add(K);
 K.add(mesh(plate(o,.024),on?glowM(light,2.2):mat({color:'#fff6e6',roughness:.4}),[0,-.035,0],[Math.PI/2,0,0]));
 if(on){const l=new T.RectAreaLight(light,power,.78,.18);l.position.set(0,-.05,0);l.rotation.x=-Math.PI/2;K.add(l)}
 G.add(mesh(lathe(prof([[.045,.1],[.045,.112,.006],[0,.112]],6),48),mat({color:accent,roughness:.35}),[side*(x0+.3),0,.0]));
 const d=word(.34,.11,w,TECH,ink);d.position.set(side*(x0+.06),.1045,.24);d.rotation.x=-Math.PI/2;G.add(d);return wrap(G)}

// ---------- cute ----------
// Cloud phone case: puffy scalloped rim and a raised cloud on the back. 1.2 wide x 2.15 tall. Works with lean() and propUp(). color (back), puff (rim and cloud), ink, word, plus phoneCase options.
export function cloudCase({color='#9fcdf4',puff='#ffffff',ink='#3a7fc0',word:w='nalar pop',...rest_}={}){const W=phoneCase({finish:'gloss',color,word:'',font:POP,...rest_}),G=W.children[0],m=mat({color:puff,roughness:.3,clearcoat:.6,clearcoatRoughness:.15});
 const P=outline(.475,.965,.16,40).map(p=>V(p[0],p[1],0)),c=new T.CatmullRomCurve3(P,true,'centripetal');c.arcLengthDivisions=2000;const n=26;for(let i=0;i<n;i++){const p=c.getPointAt(i/n),r=[.108,.092,.116][i%3];const s=mesh(new T.SphereGeometry(r,48,32),m,[p.x,p.y,-.003]);s.scale.z=.076/r;G.add(s)}
 for(const [x,y,r] of [[-.2,-.3,.13],[-.06,-.2,.165],[.12,-.225,.14],[.24,-.32,.1],[.05,-.33,.14],[-.09,-.34,.12]]){const s=mesh(new T.SphereGeometry(r,56,36),m,[x,y,.066]);s.scale.z=.42;G.add(s)}
 const d=word(.42,.12,w,POP,ink);d.position.set(.01,-.63,.0745);G.add(d);return rest(W)}
const shapeBead=(kind,r,m)=>{const s=new T.Shape();if(kind=='star'){for(let i=0;i<10;i++){const a=Math.PI/2+i*Math.PI/5,q=i%2?r*.56:r;i?s.lineTo(Math.cos(a)*q,Math.sin(a)*q):s.moveTo(Math.cos(a)*q,Math.sin(a)*q)}s.closePath()}else{s.moveTo(0,-r*.95);s.bezierCurveTo(-r*1.5,-r*.05,-r*.95,r*1.1,0,r*.42);s.bezierCurveTo(r*.95,r*1.1,r*1.5,-r*.05,0,-r*.95)}
 const g=new T.ExtrudeGeometry(s,{depth:r*.3,bevelEnabled:true,bevelThickness:r*.28,bevelSize:r*.2,bevelSegments:8,curveSegments:24});g.translate(0,0,-r*.15);return mesh(g,m)};
// Bead phone charm: a hanging loop of beads with letter cubes. Hangs in the x/y plane: 0.95 wide x 1.9 tall, cord loop at the top (centre of the top loop at y = 1.83). colors: bead colours, letters, ink.
export function beadStrap({colors=['#ff9fb6','#ffd45c','#9fcdf4','#fff6ea','#c9b6f2','#a8dfc4'],letters='NALAR',ink='#CF2F55'}={}){const G=new T.Group(),M=colors.map(c=>mat({color:c,roughness:.14,clearcoat:1,clearcoatRoughness:.03})),cord=mat({color:'#fdf6f0',roughness:.7}),cy=.58,A=t=>V(Math.sin(t)*.42*(1-.32*Math.max(0,Math.cos(t))**2),cy+(Math.cos(t)>0?Math.cos(t)*.8:Math.cos(t)*.46),0);
 const P=[];for(let i=0;i<160;i++)P.push(A(i/160*Math.PI*2+Math.PI));const c=new T.CatmullRomCurve3(P,true);c.arcLengthDivisions=2000;const L=c.getLength();G.add(mesh(new T.TubeGeometry(c,300,.012,8,true),cord));
 const top=new T.CatmullRomCurve3([V(0,1.38,0),V(.05,1.52,0),V(.075,1.74,0),V(0,1.84,.0),V(-.075,1.74,0),V(-.05,1.52,0),V(0,1.38,0)]);G.add(mesh(new T.TubeGeometry(top,80,.013,10),cord));G.add(mesh(lathe(prof([[.02,-.07],[.045,-.07,.012],[.045,.07,.012],[.02,.07]],5),40),mat({color:'#f3c65a',metalness:1,roughness:.2}),[0,1.42,0]));
 // sizes along the loop from the bottom centre outwards, both ways
 const cube=.135,lt=[...letters],half=(lt.length-1)/2,put1=(s,o)=>{const u=((s/L)%1+1)%1,p=c.getPointAt(u),t=c.getTangentAt(u);o.position.copy(p);o.rotation.z=Math.atan2(t.y,t.x);if(Math.cos(o.rotation.z)<0)o.rotation.z+=Math.PI;G.add(o)};const dir=Math.sign(c.getTangentAt(0).x)||1;
 lt.forEach((ch,i)=>{const t=canvas(256,256,(g)=>{g.fillStyle='#fffdf8';g.fillRect(0,0,256,256);text(g,ch,128,196,`400 190px ${POP}`,ink,'0px','center')});const B=new T.Group();B.add(mesh(new RoundedBoxGeometry(cube,cube,cube,6,.026),mat({color:'#fffdf8',roughness:.25,clearcoat:.8})));const d=mesh(new T.PlaneGeometry(cube*.72,cube*.72),mat({map:t,roughness:.3,clearcoat:.8}),[0,0,cube/2+.003]);B.add(d);put1(dir*(i-half)*(cube+.012),B)});
 const st=(half+.5)*(cube+.012);for(const s of [-1,1]){let q=st,i=s>0?0:3;const seq=['b','s','star','b','s','b','heart','s','b','b','s','star','s','b','s','b','s'];for(const k of seq){const r={b:.075,s:.043,star:.088,heart:.085}[k];if(q+2*r>L/2-.07)break;q+=r;const m=M[i++%M.length];put1(dir*s*q,k=='star'||k=='heart'?shapeBead(k,r*1.12,m):mesh(new T.SphereGeometry(r,48,32),m));q+=r+.002}}
 return wrap(G)}
// Flower pop grip, front to the viewer, standing on two petals. 0.9 wide x 0.88 tall x 0.42 deep. petal, heart (centre), ink, word. open: 1 = pulled out, 0.35 = pressed in.
// raw:true gives it un-rested with its sticky side at z=0, to put on a case: raw.position.set(0,y,.074).
export function flowerGrip({petal='#ff8fab',heart='#FFD45C',ink='#CF2F55',word:w='Nalar Pop',open=1,neck='#fff3f0',raw=false}={}){const G=new T.Group(),m=mat({color:petal,roughness:.26,clearcoat:.8,clearcoatRoughness:.08}),nm=mat({color:neck,roughness:.45}),D=.26*open;
 const F=new T.Group();for(let i=0;i<6;i++){const a=Math.PI/6+i*Math.PI/3,s=mesh(new T.SphereGeometry(.172,64,40),m,[Math.cos(a)*.27,Math.sin(a)*.27,0],[0,0,a]);s.scale.set(1.06,1,.36);F.add(s)}
 F.add(mesh(lathe(prof([[0,-.03],[.2,-.03,.02],[.2,.055,.045],[.1,.078,.03],[0,.08]],14),96),mat({color:heart,roughness:.3,clearcoat:.7}),[0,0,.012],[Math.PI/2,0,0]));const d=word(.31,.09,w,POP,ink);d.position.set(0,0,.0965);F.add(d);F.position.z=D+.07;G.add(F);
 const p=[[0,0],[.21,0,.01],[.21,.035,.014],[.15,.037]];const n=4;for(let i=0;i<n;i++){const a=.037+D*i/n,b=.037+D*(i+1)/n;p.push([.165-.018*i,(a*.75+b*.25),.008],[.11,b])}p.push([0,.037+D]);G.add(mesh(lathe(prof(p,5),96),nm,[0,0,0],[Math.PI/2,0,0]));return raw?G:wrap(G)}
// Props: puffy cloud (about 1.6s wide), glossy or clear bubble.
export function cloudProp(s=1,c='#ffffff'){const G=new T.Group(),m=mat({color:c,roughness:.75});for(const [x,y,z,r] of [[-.55,.26,0,.26],[-.2,.42,0,.38],[.25,.5,-.05,.34],[.58,.28,0,.27],[.05,.24,.14,.26],[-.32,.2,.14,.2],[.36,.22,.12,.22]])G.add(mesh(new T.SphereGeometry(r,64,48),m,[x,y,z]));G.scale.setScalar(s);const W=new T.Group();W.add(G);return rest(W)}
export const bubble=(r,c,clear=false)=>{const m=clear?mat({color:'#fff',roughness:.01,transmission:1,ior:1.25,attenuationColor:new T.Color(c),attenuationDistance:r*2.2,thickness:1}):mat({color:c,roughness:.2,clearcoat:1,clearcoatRoughness:.04});const G=new T.Group();G.add(mesh(new T.SphereGeometry(r,96,64),m,[0,r,0]));return G};
// Thin rounded mat or tray. w x d, height h, corner r.
export function deskMat(w,d,c,h=.035,r=.12,o={}){const G=new T.Group(),q=outline(w/2,d/2,r,14),m=mat({color:c,roughness:.8,...o});const a=mesh(loft(q,prof([[0,0],[0,h,.012],[.02,h]],6)),m,[0,0,0],[-Math.PI/2,0,0]);G.add(a);G.add(mesh(plate(q,.02,[],1,1),mat({color:c,roughness:.8,normalMap:(()=>{const t=normalFrom(1024,1024,(g,W,H)=>noise(g,W,H,[[30000,.8,2,.3]]),1);t.wrapS=t.wrapT=T.RepeatWrapping;return t})(),...o}),[0,h,0],[-Math.PI/2,0,0]));return G}
