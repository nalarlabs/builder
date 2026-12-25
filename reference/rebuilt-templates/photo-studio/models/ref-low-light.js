// Models for the outdoor furniture study: arc hammock, bean bag, sun lounger, daybed, fabric samples, grass, branches, skies. Stand on y=0, front to +z.
import { T, mat, mesh, lathe, prof, canvas, text, normalFrom, noise, weave, R, rr } from '../kit.js';
import { V, grid, shade, cloud, sm, MARK } from './home.js';
import { pipe } from './home-extra.js';
import { timber, limb, cushion, linen, group, at, grain } from './c-new.js';
const PI=Math.PI,TAU=PI*2,cl=T.MathUtils.clamp;
export const rope=(c='#2a2521')=>mat({color:c,roughness:.8});
// ---------- hammock on a bent timber arc. 4.7 wide, 1.95 tall ----------
export function hammock({wood=timber('#8a4a26','#3f1c0c'),cloth='#cfc7b8',pillow=cloth,cord='#26211d'}={}){const G=new T.Group(),A=[];
 for(let i=0;i<=16;i++){const a=-1+i/8;A.push([a*2.35,.16+1.78*Math.pow(Math.abs(a),2.3),0])}
 G.add(limb(A,.13,v=>.2-.07*Math.pow(Math.abs(v-.5)*2,1.5),wood,{n:3.4,round:.03,N:90}));
 for(const x of [-.78,.78]){G.add(limb([[x,.075,-.95],[x,.12,-.4],[x,.13,0],[x,.12,.4],[x,.075,.95]],.13,.1,wood,{n:3.4,round:.03,N:40}))}
 const L=1.42,W=.62,bed=(u,v)=>{const x=(u*2-1)*L,z=(v*2-1)*W*(1-.1*(1-Math.pow(Math.abs(u*2-1),2))),q=Math.pow(Math.abs(x/L),2);return V(x,.8+.5*q-.2*(1-q*.75)*(1-Math.pow(v*2-1,2))+.012*Math.sin(9*x)*Math.sin(5*z+x*4),z)};
 const m=linen(cloth,5);m.side=T.DoubleSide;for(const o of [0,-.035])G.add(mesh(grid(90,40,(u,v)=>{const p=bed(u,v);p.y+=o;return p},(u,v)=>[u*2.4,v]),m));
 const hem=mat({color:shade(cloth,-.12),roughness:.9});for(const v of [0,1])G.add(mesh(pipe([...Array(21)].map((_,i)=>{const p=bed(i/20,v);p.y-=.017;return p.toArray()}),()=>.027,80,12),hem));
 const rm=rope(cord);for(const s of [-1,1]){const u=s>0?1:0,x=s*(L+.03),y=1.29,tip=V(s*2.27,1.8,0);G.add(limb([[x,y,-.72],[x,y,.72]],.055,.055,wood,{n:2.4,round:.02}));
  for(let i=0;i<8;i++){const z=-.6+i*1.2/7;G.add(mesh(pipe([[x,y,z],[(x+tip.x)/2,(y+tip.y)/2-.025,z*.5],tip.toArray()],()=>.0085,14,8),rm))}
  G.add(mesh(new T.TorusGeometry(.055,.012,12,40),mat({color:'#b9a88a',metalness:1,roughness:.3}),tip.toArray(),[0,PI/2,0]))}
 const pc=cushion(.42,.15,.98,linen(pillow),{seed:4,top:.06,r:.07});pc.position.set(-1.03,1.13,0);pc.rotation.z=-.5;G.add(pc);return G}
// ---------- bean bag. about 2 wide, 1.6 tall: soft base, high back, a hollow to sit in ----------
export function beanbag({color='#cfc8bb',seed=1}={}){const G=new T.Group(),gs=(d,w)=>Math.exp(-d*d/(w*w));
 const F=(x0,y0,z0)=>{const l=Math.hypot(x0,y0,z0),x=x0/l,y=y0/l,z=z0/l;let X=x*1.04*(1+.13*gs(y+.3,.4)),Y=y,Z=z*1.08*(1+.08*gs(y+.35,.35));
  const up=sm(y,-.1,.9),back=sm(-z,-.55,.75);Y=y>0?y*(.4+.86*back):y*.46;Z-=up*.34*back;X*=1-.2*up*back; // the back rises and leans
  const seat=gs(Math.hypot(x*.9,(z-.36)*.95),.5)*sm(y,0,.6);Y-=.27*seat;
  const f=sm(z,.2,1);Z+=.05*f*gs(y-.1,.3);let w=.013*Math.sin(5.3*x+seed*2+3*z)*Math.sin(4.1*y+seed)+.007*Math.sin(13*x+5*y+seed)*Math.sin(8*z+2*y);
  w+=.02*seat*Math.sin(16*(z+.4*x*x)+seed)+.012*gs(y+.5,.22)*Math.sin(19*Math.atan2(z,x)+2*Math.sin(3*x+seed)); // creases in the hollow and near the floor
  const n=V(x,y,z);return V(X,Math.max(-.31,Y)+.31,Z).addScaledVector(n,w)};
 const sph=(u,v)=>{const a=u*TAU,t=v*PI;return [Math.sin(t)*Math.sin(a),-Math.cos(t),Math.sin(t)*Math.cos(a)]};
 G.add(mesh(grid(280,170,(u,v)=>F(...sph(u,cl(v,.002,.998))),(u,v)=>{const p=F(...sph(u,cl(v,.002,.998)));return [(p.x+p.z*.35)*.62,(p.y*1.1+p.z*.45)*.62]},true),linen(color,4)));
 const pm=mat({color:shade(color,-.04),roughness:.95});for(const s of [-1,1]){const P=[];for(let i=0;i<=60;i++){const t=(-.62+i/60*1.72)*PI/1.1,k=.6,q=Math.sqrt(1-k*k);P.push(F(s*k,Math.sin(t)*q,Math.cos(t)*q).toArray())}G.add(mesh(pipe(P,()=>.0065,200,8),pm))}
 return G}
// ---------- sun lounger, lies along x (head at -x). 4 long ----------
export function lounger({wood=timber('#a5673a','#5a2d12'),color='#d6cfc2',tilt=.62}={}){const G=new T.Group(),L=(a,b,w,h,o)=>G.add(limb([a,b],w,h,wood,{n:3.4,round:.02,...o}));
 for(const z of [-.66,.66]){L([-2,.5,z],[2,.5,z],.07,.16);for(const x of [-1.72,1.72])L([x,0,z*.98],[x,.44,z*.98],.12,.1,{up:[0,0,1]})}
 for(const x of [-2,2])L([x,.5,-.66],[x,.5,.66],.07,.16);for(let i=0;i<14;i++){const x=-.42+i*.18;L([x,.56,-.62],[x,.56,.62],.11,.03)}
 const m=linen(color,4),s=cushion(2.5,.24,1.26,m,{seed:3,top:.045,r:.09});s.position.set(.78,.71,0);G.add(s);
 const B=new T.Group();B.position.set(-.5,.6,0);B.rotation.z=-tilt;for(let i=0;i<8;i++)B.add(limb([[-.1-i*.18,0,-.6],[-.1-i*.18,0,.6]],.11,.03,wood,{n:3.4,round:.01}));for(const z of [-.58,.58])B.add(limb([[0,-.05,z],[-1.5,-.05,z]],.05,.07,wood,{n:3.4}));
 const b=cushion(1.52,.24,1.26,m,{seed:6,top:.05,r:.09});b.position.set(-.76,.14,0);B.add(b);const h=cushion(.42,.17,1.02,m,{seed:9,top:.06,r:.07});h.position.set(-1.18,.34,0);B.add(h);G.add(B);
 L([-1.3,.52,-.5],[-1.3,1.02,-.5],.05,.05,{up:[0,0,1]});L([-1.3,.52,.5],[-1.3,1.02,.5],.05,.05,{up:[0,0,1]});return G}
// ---------- daybed. 3.7 wide, 1.75 deep ----------
export function daybed({wood=timber('#8a4a26','#3f1c0c'),color='#d8d0c2',accent='#a7532c'}={}){const G=new T.Group(),L=(a,b,w,h,o)=>G.add(limb([a,b],w,h,wood,{n:3.6,round:.025,...o}));
 for(const z of [-.85,.85])L([-1.9,.36,z],[1.9,.36,z],.1,.2);for(const x of [-1.86,1.86])L([x,.36,-.85],[x,.36,.85],.1,.2);for(const x of [-1.4,1.4])for(const z of [-.68,.68])G.add(mesh(lathe(prof([[0,0],[.13,0,.03],[.13,.28,.02],[0,.28]]),60),wood,[x,0,z]));
 for(let i=0;i<9;i++)L([-1.75+i*.4375,.44,-.8],[-1.75+i*.4375,.44,.8],.2,.03);
 for(const x of [-1.5,-.5,.5,1.5])L([x,.4,-.86],[x,1.42,-1.02],.07,.07,{up:[0,0,1]});L([-1.85,1.4,-1.02],[1.85,1.4,-1.02],.05,.16);
 const m=linen(color,4),s=cushion(3.62,.36,1.66,m,{seed:3,top:.05,r:.12});s.position.set(0,.64,.02);G.add(s);
 for(const [x,sd] of [[-.9,4],[.9,8]]){const b=cushion(1.72,.3,.82,m,{seed:sd,top:.08,r:.12});b.position.set(x,1.16,-.7);b.rotation.set(PI/2-.2,0,0);G.add(b)}
 const a=cushion(.86,.26,.66,linen(accent),{seed:5,top:.1,r:.1});a.position.set(-1.25,1.06,-.36);a.rotation.set(PI/2-.42,0,.12);G.add(a);return G}
// low round footstool in the same cloth as the bean bag
export function pouf({color='#a7532c',r=.72,h=.72}={}){const G=new T.Group(),m=linen(color,4),pm=mat({color:shade(color,-.12),roughness:.9});
 const pr=[];for(let i=0;i<=40;i++){const t=i/40*PI,e=.34;pr.push([r*Math.pow(Math.sin(t),e)*(1+.03*Math.sin(t)),h/2-h/2*Math.sign(Math.cos(t))*Math.pow(Math.abs(Math.cos(t)),.5)])}
 const P=(u,v)=>{const a=u*TAU,k=v*40,i=Math.min(39,Math.floor(k)),f=k-i,q=pr[i][0]*(1-f)+pr[i+1][0]*f,y=pr[i][1]*(1-f)+pr[i+1][1]*f,w=1+.008*Math.sin(17*a+4*y);return V(Math.sin(a)*q*w,y+.012*Math.sin(3*a)*sm(y,h*.5,h),Math.cos(a)*q*w)};
 G.add(mesh(grid(160,80,P,(u,v)=>[u*3,v*1.2],true),m));for(const v of [.27,.73])G.add(mesh(new T.TubeGeometry(new T.CatmullRomCurve3([...Array(48)].map((_,i)=>P(i/48,v)),true),160,.012,8,true),pm));return G}
// ---------- one fabric sample: cloth with a paper head. lies flat, name reads from +z ----------
export function sample(color,{w=.62,l=.95,thick=.022,rib=0}={}){const G=new T.Group(),m=linen(color,3);m.side=T.DoubleSide;const wob=(x,z)=>.006*Math.sin(6*x+z*5)+.004*Math.sin(11*z);
 const n=grid(40,60,(u,v)=>{const x=(u-.5)*w,z=(v-.5)*l,j=(u==0||u==1||v==0||v==1)?rr(-.006,.006):0;return V(x+j,thick+wob(x,z),z+j)},(u,v)=>[u*.6,v*.9]);const f=mesh(n,m);G.add(f);
 G.add(mesh(new T.BoxGeometry(w*.985,thick*.4,l*.985),mat({color:shade(color,-.25),roughness:.95}),[0,thick*.2,0]));
 const t=canvas(1024,300,(g,W,H)=>{g.fillStyle='#f5f1e9';g.fillRect(0,0,W,H);text(g,'Nalar',W*.07,H*.62,`600 ${H*.42}px ${MARK}`,'#2a241e','2px');g.fillStyle='#8a8176';g.fillRect(W*.62,H*.4,W*.28,5);g.fillRect(W*.62,H*.55,W*.2,5)});
 G.add(mesh(new T.BoxGeometry(w*1.03,.012,.2),mat({map:t,roughness:.75}),[0,thick+.016,l/2-.08]));return G}
// ---------- grass: thin bent blades, four colours. spot() -> [x,z] , y(x,z) = ground ----------
export function grass({n=26000,spot,y=()=>0,h=[.7,1.5],w=.0055,cols=['#b08a4a','#c9a662','#8d6a34','#d9bd80'],wind=[.45,.1],ear=.35}={}){const G=new T.Group();cols.forEach((c,k)=>{const P=[],N=[],I=[];
 for(let i=0;i<n/cols.length;i++){const q=spot();if(!q)continue;const [x,z,s=1]=q,H=rr(...h)*s,a=R()*TAU,lx=wind[0]*H*rr(.3,1.3)+rr(-.12,.12)*H,lz=wind[1]*H+rr(-.16,.16)*H,e=R()<ear,b=P.length/3,y0=y(x,z)-.03,S=4;
  for(let j=0;j<=S;j++){const t=j/S,ww=(e&&j>=3?(j==3?2.4:.3):(1-t*.8))*w*(.7+s*.3),cx=x+lx*t*t,cz=z+lz*t*t,cy=y0+H*(t-.14*t*t);for(const d of [-1,1]){P.push(cx+Math.cos(a)*ww*d,cy,cz+Math.sin(a)*ww*d);N.push(-Math.sin(a)*.6,.6,Math.cos(a)*.6)}if(j)I.push(b+j*2-2,b+j*2-1,b+j*2,b+j*2,b+j*2-1,b+j*2+1)}}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));g.setAttribute('uv',new T.Float32BufferAttribute(new Float32Array(P.length/3*2),2));g.setIndex(I);G.add(mesh(g,mat({color:c,roughness:.8,side:T.DoubleSide})))});return G}
// ---------- a tree of bent branches with small leaves; everything dark on purpose ----------
export function tree({at:p=[0,0,0],dir=[.3,1,0],len=3,r=.16,depth=5,color='#14100c',leaf='#1a1a0e',leaves=1,bend=.35,leafS=.16,spread=.75}={}){const G=new T.Group(),bm=mat({color,roughness:.95}),L=[];
 const go=(a,d,l,q,k)=>{const m=a.clone().addScaledVector(d,l*.5).add(V(rr(-1,1),rr(-.6,1),rr(-.5,.5)).multiplyScalar(l*bend*.4)),b=a.clone().addScaledVector(d,l).add(V(rr(-1,1),rr(-.3,.6),rr(-.5,.5)).multiplyScalar(l*bend*.4));
  G.add(mesh(pipe([a.toArray(),m.toArray(),b.toArray()],v=>q*(1-.38*v),14,8),bm));const e=b.clone().sub(m).normalize();
  if(k<=2)for(let i=0;i<9*leaves;i++)L.push(m.clone().lerp(b,R()*1.15).add(V(rr(-1,1),rr(-.8,.8),rr(-1,1)).multiplyScalar(l*.32)));
  if(k<=1)return;const c=k>depth-1?2:R()<.6?3:2;for(let i=0;i<c;i++){const f=e.clone().add(V(rr(-1,1),rr(-.45,.8),rr(-.6,.6)).multiplyScalar(spread)).normalize();go(b,f,l*rr(.6,.82),q*.62,k-1)}};
 go(V(...p),V(...dir).normalize(),len,r,depth);
 const P=[],I=[];for(const c of L)for(let i=0;i<2;i++){const s=leafS*rr(.5,1.2),a=V(rr(-1,1),rr(-1,1),rr(-1,1)).normalize(),b=a.clone().cross(V(rr(-1,1),rr(-1,1),rr(-1,1))).normalize(),o=c.clone().add(V(rr(-1,1),rr(-1,1),rr(-1,1)).multiplyScalar(leafS)),n=P.length/3;for(const [x,y] of [[-1,0],[-.1,-.26],[1,0],[-.1,.26]])P.push(...o.clone().addScaledVector(a,x*s).addScaledVector(b,y*s).toArray());I.push(n,n+1,n+2,n,n+2,n+3)}
 if(P.length){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('uv',new T.Float32BufferAttribute(new Float32Array(P.length/3*2),2));g.setIndex(I);g.computeVertexNormals();G.add(mesh(g,mat({color:leaf,roughness:.9,side:T.DoubleSide})))}return G}
// ---------- glowing picture far behind: sky(draw, k, [w,h], [x,y,z]) ----------
export function sky(draw,k=1,[w,h]=[90,45],p=[0,20,-40],px=[2048,1024]){return mesh(new T.PlaneGeometry(w,h),mat({color:'#000',roughness:1,emissive:new T.Color('#ffffff'),emissiveIntensity:k,emissiveMap:canvas(...px,draw)}),p)}
export const cloudN=(seed)=>normalFrom(1024,1024,(g,w,h)=>{noise(g,w,h,[[900,20,90,.18],[2600,4,18,.16]]);g.filter='blur(5px)';g.drawImage(g.canvas,0,0);g.filter='none'},2.2);
