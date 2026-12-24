// Oak furniture for the "quiettimber" study: curved-back chair, plank table, T-back bar stool, linen sofas, hanging templates. 1 unit = 50 cm. Stand on y=0, front to +z.
import { T, RoundedBoxGeometry, mat, mesh, lathe, prof, canvas, normalFrom, noise, cloth as drape, R, rr } from '../kit.js';
import { V, grid, shade } from './home.js';
import { timber, grain, limb, cushion, group, at, linen } from './c-new.js';
import { pipe } from './home-extra.js';
const PI=Math.PI,TAU=PI*2,C={},memo=(k,f)=>C[k]??=f();
export const oak=(c='#b58d62',d='#7d5a38')=>memo('w'+c,()=>timber(c,d,{light:.12,rough:.55,n:170}));
export const smoked=()=>oak('#3a2a20','#190f0a');
export const lin=(c='#d8cebd',s=5)=>memo('l'+c+s,()=>{const m=linen(c,s);m.side=T.DoubleSide;return m});
export const hide=(c='#7a6450')=>memo('h'+c,()=>mat({color:c,roughness:.62,normalMap:normalFrom(1024,1024,(g,w,h)=>noise(g,w,h,[[9000,1,4,.3],[300,12,60,.12]]),.7),sheen:.25,sheenColor:new T.Color(c)}));
export const steel=()=>memo('st',()=>mat({color:'#b9b6b0',metalness:1,roughness:.32}));
export const block=(w,h,d,m,p=[0,0,0],axis=0,r=.02)=>{const g=new RoundedBoxGeometry(w,h,d,4,r);grain(g,axis);return mesh(g,m,p)};
const arc=(rx,rz,a0,a1,y,n=16)=>[...Array(n+1)].map((_,i)=>{const a=a0+(a1-a0)*i/n;return[Math.sin(a)*rx,typeof y=='function'?y(i/n):y,-Math.cos(a)*rz]});
// seat pad with rounded square outline
export const fine=(o,k=3)=>{const u=o.geometry.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,u.getX(i)*k*.8,u.getY(i)*k);return o};
export const pad=(w,h,d,m,{e=.5,f=.5,crown=.03}={})=>mesh(grid(80,30,(u,v)=>{const a=(u-.5)*TAU,b=(v-.5)*PI,P=(x,k)=>Math.sign(x)*Math.pow(Math.abs(x),k),c=P(Math.cos(b),e);return V(w/2*c*P(Math.sin(a),f),h/2*(1+P(Math.sin(b),e))+(v>.5?crown*(1-c*c):0),d/2*c*P(Math.cos(a),f))},(u,v)=>[u*2,v],true),m);
// dining chair: one curved rail on four legs. 1.25 wide, 1.5 tall
export function chair({wood=oak(),seat='#8a7763'}={}){const G=new T.Group(),y=1.36,Z=[0,0,1];
 G.add(fine(limb(arc(.6,.56,-2.05,2.05,y),.085,v=>.2-.07*Math.pow(Math.abs(v-.5)*2,2),wood,{n:3.2,round:.03,N:80}),2));
 for(const s of[-1,1]){G.add(limb([[s*.56,0,.5],[s*.53,y-.05,.27]],v=>.085+.02*v,v=>.085+.02*v,wood,{up:Z,n:2.3,round:.01}));G.add(limb([[s*.45,0,-.62],[s*.41,y-.05,-.42]],v=>.085+.02*v,v=>.085+.02*v,wood,{up:Z,n:2.3,round:.01}))}
 G.add(at(pad(1.12,.1,1.02,wood,{e:.3,f:.62,crown:0}),[0,.8,-.02]));G.add(at(pad(1.09,.13,1,hide(seat),{e:.6,f:.62,crown:.03}),[0,.9,-.02]));return G}
// table: long planks and two dark box legs. L along x
export function table({L=5.6,D=2.15,wood=oak(),leg=oak('#5d4028','#2c1a0e')}={}){const G=new T.Group(),n=3;for(let i=0;i<n;i++)G.add(block(L,.13,D/n-.004,wood,[0,1.5,-D/2+D/n*(i+.5)],0,.006));
 for(const s of[-1,1]){G.add(block(.95,1.43,.8,leg,[s*(L/2-1.05),.715,0],1,.01));for(const k of[-1,1])for(const q of[-1,1])G.add(block(.09,1.43,.09,wood,[s*(L/2-1.05)+k*.5,.715,q*.42],1,.01))}return G}
// turned bowl on a ball and a cone. 1.05 across
export function bowl({wood=oak('#a98256','#74502c'),fruit=true}={}){const p=[[0,0],...prof([[0,0],[.25,0,.02],[.255,.02,.01],[.06,.26,.02],[0,.27]],6)],G=new T.Group(),uv=g=>grain(g,0,2.2);
 G.add(mesh(uv(lathe(p)),wood));G.add(mesh(uv(new T.SphereGeometry(.095,60,40)),wood,[0,.335,0]));
 G.add(mesh(uv(lathe(prof([[0,.41],[.12,.415,.05],[.4,.52,.16],[.53,.82,.02],[.5,.83,.012],[.37,.57,.14],[0,.49]],12))),wood));
 if(fruit)for(const[x,y,z,r,c]of[[-.2,.76,.05,.17,'#4b1e2c'],[.14,.78,.12,.18,'#5c2433'],[0,.8,-.16,.17,'#3c1824'],[.26,.8,-.12,.13,'#6d3140'],[-.05,.94,.02,.15,'#54202e']]){const f=mesh(lathe(new T.SplineCurve([[0,-1],[.6,-.86],[1,-.2],[.86,.35],[.42,.8],[.2,1.15],[.1,1.42],[0,1.45]].map(q=>new T.Vector2(...q))).getPoints(40).map(q=>[Math.max(0,q.x)*r,q.y*r])),mat({color:c,roughness:.42,normalMap:null,clearcoat:.15}),[x,y,z],[rr(-.5,.5),R()*6,rr(-.6,.6)]);G.add(f)}return G}
// bar stool with one wide rear post. .95 wide, 2.05 tall with back, 1.55 without. Front to +z
export function stool({back=true,h=1.5,wood=oak(),seat='#7d6852'}={}){const G=new T.Group(),Z=[0,0,1];
 G.add(block(.27,back?h+.52:h-.08,.11,wood,[0,(back?h+.52:h-.08)/2,-.45],1,.012));
 if(back)G.add(fine(limb(arc(.74,.66,-.72,.72,h+.4).map(([x,y,z])=>[x,y,z+.125]),.1,.3,wood,{n:7,round:.02,N:60}),3.4));
 G.add(at(pad(.94,.1,.9,wood,{e:.25,f:.6,crown:0}),[0,h-.2,-.02]));G.add(at(pad(.96,.16,.92,hide(seat),{e:.62,f:.62,crown:.025}),[0,h-.1,-.02]));
 for(const s of[-1,1])G.add(limb([[s*.38,0,.33],[s*.36,h-.12,.3]],.1,.1,wood,{up:Z,n:3,round:.01}));
 G.add(mesh(pipe([[-.37,.5,.32],[.37,.5,.32]],()=>.022,4,16),steel()));for(const s of[-1,1])G.add(mesh(pipe([[s*.37,.5,.32],[s*.1,.5,-.4]],()=>.022,4,16),steel()));return G}
// sofa module w wide: seat box, seat cushion, back cushion. arm: -1,1 or 0
export function module(w=1.7,{c='#d8cebd',arm=0,back=true,seed=1}={}){const m=lin(c),G=new T.Group(),D=1.9;G.add(at(cushion(w-.01,.48,D,m,{r:.08,top:.01,bottom:0,pinch:0,seed}),[0,.34,0]));
 G.add(at(cushion(w-.03,.3,D-.32,m,{r:.11,top:.06,seed:seed+2,pinch:.02}),[0,.71,.14]));
 if(back){G.add(at(cushion(w-.01,.42,1.2,m,{r:.12,top:.02,bottom:.02,pinch:0,seed}),[0,.78,-.86],[PI/2-.1,0,0]));const b=cushion(w-.1,.34,.98,m,{r:.13,top:.12,bottom:.04,seed:seed+4});b.position.set(0,1.27,-.5);b.rotation.x=PI/2-.24;G.add(b)}
 if(arm)G.add(at(cushion(.42,1.08,D+.12,m,{r:.15,top:.02,bottom:0,pinch:0,seed}),[arm*(w/2+.18),.6,-.02]));return G}
export function sofa({c,n=2,w=1.75}={}){const G=new T.Group();for(let i=0;i<n;i++)G.add(at(module(w,{c,arm:i==0?-1:i==n-1?1:0,seed:i+1}),[(i-(n-1)/2)*w,.06,0]));return G}
export function corner({c,w=1.6}={}){const G=new T.Group();for(let i=0;i<3;i++)G.add(at(module(w,{c,arm:i==2?1:0,seed:i+1}),[(i-.5)*w,.06,-.9]));
 G.add(at(module(1.9,{c,seed:6}),[-w*1.5-.35,.06,-.9]));for(let i=0;i<2;i++)G.add(at(module(w,{c,arm:i==1?-1:0,seed:i+8}),[-w*1.5-.35,.06,.92+i*w],[0,PI/2,0]));return G}
export function coffee({W=2.5,D=1.5,wood=smoked(),top=wood,leg=wood}={}){const G=group(block(W,.13,D,top,[0,.6,0],0,.02));for(const s of[-1,1])for(const k of[-1,1])G.add(block(.24,.56,.42,leg,[s*(W/2-.16),.28,k*(D/2-.26)],1,.02));return G}
export function cabinet({W=3.6,H=1.2,D=.95,wood=oak(),doors=4,lift=.26}={}){const G=group(block(W,H,D,wood,[0,lift+H/2,0],0,.02));for(let i=0;i<doors;i++){const w=(W-.14)/doors;G.add(block(w-.02,H-.14,.05,wood,[-W/2+.07+w*(i+.5),lift+H/2,D/2+.012],1,.008));G.add(block(.035,H*.4,.05,wood,[-W/2+.07+w*(i+.5)+(i%2?-1:1)*(w/2-.09),lift+H/2,D/2+.055],1,.012))}for(const s of[-1,1])G.add(block(.12,lift+.02,D-.1,wood,[s*(W/2-.35),lift/2,0],1,.01));return G}
export function bed({c='#d8cebd',wood=oak()}={}){const G=group(block(3.3,.34,4.1,wood,[0,.36,0],0,.03),block(3.5,1.75,.16,wood,[0,.95,-2.05],0,.03));for(const s of[-1,1])G.add(block(.2,.3,3,wood,[s*1.3,.12,0],2,.02));G.add(at(cushion(3.1,.55,3.9,lin('#ece6da'),{r:.16,top:.04,pinch:0}),[0,.76,.03]));G.add(at(cushion(3.24,.3,2.6,lin(c),{r:.12,top:.05,pinch:.01,seed:4}),[0,1.0,.72]));for(const s of[-1,1])G.add(at(cushion(1.35,.4,.85,lin('#ece6da'),{r:.16,top:.12,seed:3+s}),[s*.75,1.2,-1.4],[.35,0,0]));return G}
export function bedside({wood=oak()}={}){const G=cabinet({W:1.05,H:.8,D:.85,wood,doors:1,lift:.2});return G}
export function desk({wood=oak()}={}){const G=group(block(2.9,.1,1.35,wood,[0,1.46,0],0,.02));for(const s of[-1,1])G.add(block(.12,1.42,1.2,wood,[s*1.32,.71,0],1,.015));G.add(block(2.5,.24,.08,wood,[0,1.28,-.5],0,.01));G.add(block(.95,.22,1.05,wood,[.75,1.3,.05],0,.01));return G}
export function armchair({wood=oak(),c='#8c7a58'}={}){const G=new T.Group(),Z=[0,0,1];for(const s of[-1,1]){G.add(limb([[s*.8,0,.72],[s*.8,1.1,.66]],.13,.13,wood,{up:Z,n:5}));G.add(limb([[s*.8,0,-.68],[s*.8,1.12,-.66]],.13,.2,wood,{up:Z,n:5}));G.add(limb([[s*.8,1.13,.86],[s*.8,1.15,0],[s*.8,1.16,-.84]],.1,.1,wood,{n:3}));G.add(limb([[s*.74,.46,.66],[s*.74,.4,-.66]],.06,.14,wood))}
 G.add(limb([[-.8,.42,.66],[.8,.42,.66]],.06,.14,wood),limb([[-.8,.42,-.66],[.8,.42,-.66]],.06,.14,wood));const m=hide(c);G.add(at(cushion(1.42,.32,1.4,m,{r:.12,top:.07}),[0,.66,.03],[-.07,0,0]));const b=cushion(1.42,.34,1.1,m,{r:.13,top:.12});b.position.set(0,1.28,-.6);b.rotation.x=PI/2-.28;G.add(b);return G}
// close sofa corner with a fringed throw over the arm. arm runs along z at x=0
export function sofaCorner(){const m=lin('#c9bda8',4),G=new T.Group(),ah=1.32,aw=.62;G.add(at(cushion(aw,ah,2.9,m,{r:.2,top:.03,bottom:0,pinch:0}),[0,ah/2+.05,0]));
 G.add(at(cushion(3.2,.62,2.75,m,{r:.1,top:.01,pinch:0}),[1.9,.36,-.05]));G.add(at(cushion(3.1,.42,2.5,m,{r:.17,top:.05,seed:3}),[1.92,.86,.12]));
 G.add(at(cushion(3.6,.6,1.9,m,{r:.2,top:.03,pinch:0}),[1.7,1.05,-1.45],[PI/2-.08,0,0]));const b=cushion(2.1,.5,1.35,m,{r:.1,top:.34,bottom:.12,seed:5,pinch:.09});b.position.set(1.62,1.68,-.72);b.rotation.set(PI/2-.42,0,.05);G.add(b);
 // throw: a path over the arm, with soft folds running along it
 const P=new T.CatmullRomCurve3([[-.52,.2],[-.49,.6],[-.45,1.05],[-.38,1.28],[-.18,1.41],[.05,1.43],[.24,1.38],[.4,1.25],[.52,1.18],[.8,1.17],[1.15,1.19],[1.42,1.17]].map(([x,y])=>V(x,y,0)),false,'centripetal'),at2=(u,v,o=0)=>{const p=P.getPointAt(v),t=P.getTangentAt(v),n=V(-t.y,t.x,0),z=(u-.5)*2,hw=.62-.1*Math.sin(v*PI)+.05*Math.sin(v*9+1),k=z*5.2+1.4*Math.sin(v*3.2)+.5;
  const f=.055*(1+Math.sin(k*1.9))*(.6+.4*Math.sin(v*4+z))+.028*(1+Math.sin(k*4.3+v*5))+.012*(1+Math.sin(v*17+z*6));return p.addScaledVector(n,f+o).add(V(0,0,.42+z*hw-.32*v+.05*Math.sin(v*7)+.05*Math.sin(k*1.9)))};
 const w=lin('#80623e',7);G.add(mesh(grid(150,130,(u,v)=>at2(u,v),(u,v)=>[u*1.1,v*2.4]),w),mesh(grid(150,130,(u,v)=>at2(u,v,-.022),(u,v)=>[u*1.1,v*2.4]),w));
 const f=mat({color:'#8d6d46',roughness:.95});for(let i=0;i<=74;i++){const p=at2(i/74,0),q=rr(.14,.19);G.add(mesh(pipe([[p.x,p.y+.02,p.z],[p.x-.015,p.y-q*.5,p.z+rr(-.012,.012)],[p.x+rr(-.02,.02),p.y-q,p.z+rr(-.025,.025)]],()=>.0075,8,6),f))}return G}
// rows of thin workshop templates hung edge-on from a rail
export function templates(n=150){const G=new T.Group(),cs=['#c9b694','#b9a07a','#d8cbb0','#a98f6b','#cfc4ae','#9c8566','#e0d6c0'],M=cs.map(c=>{const m=mat({color:'#ffffff',roughness:.86,side:T.DoubleSide,map:canvas(512,1024,(g,w,h)=>{g.fillStyle=c;g.fillRect(0,0,w,h);for(let i=0;i<900;i++){g.fillStyle=R()<.5?shade(c,.25):shade(c,-.3);g.globalAlpha=rr(.03,.16);g.fillRect(R()*w,R()*h,rr(2,80),rr(1,5))}for(let i=0;i<5;i++){g.globalAlpha=.4;g.strokeStyle='#4a3a2a';g.lineWidth=1.5;g.beginPath();g.moveTo(R()*w,R()*h);g.lineTo(R()*w,R()*h);g.stroke()}g.globalAlpha=1})});return m});
 for(let i=0;i<n;i++){const k=i%5,W=rr(.9,2.2),H=rr(3.8,6.6),s=new T.Shape(),q=[rr(.1,.5),rr(.25,.85),rr(.15,.7),rr(0,.35)];
  s.moveTo(0,0);s.lineTo(W*q[0]+.25,.02);if(k==0){s.bezierCurveTo(W,-H*.2,W*q[1],-H*.4,W,-H*.55);s.bezierCurveTo(W*1.1,-H*.8,W*q[2],-H*.9,W*.2,-H)}else if(k==1){s.lineTo(W,-H*.12);s.lineTo(W*.9,-H*.7);s.quadraticCurveTo(W*.8,-H,W*.35,-H*.98)}else if(k==2){s.quadraticCurveTo(W*1.2,-H*.5,W*.3,-H);s.lineTo(W*.05,-H*.93)}else if(k==3){s.lineTo(W*.8,-H*.3);s.lineTo(W*.55,-H*.34);s.lineTo(W*.6,-H*.62);s.bezierCurveTo(W*1.2,-H*.7,W*.9,-H,W*.4,-H)}else{s.lineTo(W*.62,-H*.86);s.quadraticCurveTo(W*.5,-H*1.02,W*.2,-H*.95)}s.closePath();
  const g=new T.ExtrudeGeometry(s,{depth:rr(.012,.035),bevelEnabled:false,curveSegments:24}),p=g.attributes.position,u=g.attributes.uv,b=rr(-.16,.16),b2=rr(-.12,.12);for(let j=0;j<p.count;j++){u.setXY(j,p.getX(j)/2+.5,p.getY(j)/6+1);const t=-p.getY(j)/H;p.setZ(j,p.getZ(j)+b*t*t+b2*Math.sin(t*4)*p.getX(j)/W)}g.computeVertexNormals();
  const x=-4.6+i/n*9.2+rr(-.05,.05);G.add(mesh(g,M[(i*3+(R()*3|0))%7],[x,rr(5.2,5.7),rr(-1.6,-.5)],[rr(-.03,.03),-PI/2+rr(-.5,.5),rr(-.02,.02)]))}return G}

// standing lamp with a pleated cloth shade. arm to +x
export function lamp(h=4.2){const m=mat({color:'#1d1a18',roughness:.4,metalness:.5}),G=new T.Group();G.add(mesh(new T.CylinderGeometry(.42,.42,.05,80),m,[0,.025,0]),mesh(pipe([[0,.05,0],[0,h*.6,0],[0,h,0]],()=>.026,20,12),m),mesh(pipe([[0,h-.05,0],[.45,h,0],[.95,h-.02,0]],()=>.022,20,12),m),mesh(new T.CylinderGeometry(.012,.012,.3,10),m,[.93,h-.16,0]));
 const s=grid(360,2,(u,v)=>{const a=u*TAU,k=1+.018*Math.sin(a*60),r=(.52-.36*v)*k;return V(Math.sin(a)*r,h-.92+v*.66,Math.cos(a)*r)},(u,v)=>[u,v],true);G.add(mesh(s,mat({color:'#e6d3ae',roughness:.9,side:T.DoubleSide,emissive:new T.Color('#e0b070'),emissiveIntensity:.28}),[.93,0,0]));return G}

// soft wool throw over a sofa arm: gathered cloth that falls and rests on the arm and the seat. Arm along z at x=0
const box=(p,c,h,r)=>{const q=V(Math.abs(p.x-c[0])-h[0]+r,Math.abs(p.y-c[1])-h[1]+r,Math.abs(p.z-c[2])-h[2]+r);return Math.hypot(Math.max(q.x,0),Math.max(q.y,0),Math.max(q.z,0))+Math.min(Math.max(q.x,q.y,q.z),0)-r};
export function throwOver({c='#94795a',s=9}={}){const G=new T.Group(),solids=[[[0,.72,0],[.35,.71,1.5],.22],[[1.92,.86,.12],[1.58,.27,1.29],.17]],d=p=>Math.min(...solids.map(b=>box(p,...b)));
 const path=new T.CatmullRomCurve3([[-.47,.46],[-.45,.8],[-.44,1.15],[-.3,1.46],[0,1.52],[.3,1.46],[.46,1.3],[.75,1.24],[1.1,1.24],[1.36,1.24]].map(q=>V(...q,0)),false,'centripetal'),L=path.getLength(),W=1.75;
 const place=(u,v)=>{const q=path.getPointAt(u),t=path.getTangentAt(u),n=V(-t.y,t.x,0),k=v*26-.6+1.8*Math.sin(u*2.6)+1.1*Math.sin(v*7+u*2),f=.085*(1+Math.sin(k))+.035*(1+Math.sin(k*.47+u*4)),sp=.42+.05*Math.sin(u*5)+.08*u;q.addScaledVector(n,f+.01);return[q.x+.05*Math.sin(v*7)*u,q.y,.62-.34*u+(v-.5)*W*sp+.04*Math.sin(u*9+v*5)]};
 const e=.002,collide=p=>{const a=d(p);if(a<.014){const g=V(d(V(p.x+e,p.y,p.z))-a,d(V(p.x,p.y+e,p.z))-a,d(V(p.x,p.y,p.z+e))-a).normalize();p.addScaledVector(g,.014-a);if(p._l){p.x+=(p._l.x-p.x)*.93;p.z+=(p._l.z-p.z)*.93}}(p._l??=V(0,0,0)).copy(p)};
 const nx=130,ny=84,g=drape({w:L,h:W,nx,ny,place,collide,steps:55,iters:9,gravity:.0009,damp:.93,bend:.7});const u=g.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,u.getX(i)*1.4,u.getY(i)*1.1);
 const m=lin(c,s);G.add(mesh(g,m));const P=g.attributes.position,f=mat({color:shade(c,.25),roughness:.95});
 for(let j=0;j<=ny;j++)for(const h of[0,.5]){const a=j*(nx+1),b=Math.min(ny,j+1)*(nx+1),x=P.getX(a)*(1-h)+P.getX(b)*h,y=P.getY(a)*(1-h)+P.getY(b)*h,z=P.getZ(a)*(1-h)+P.getZ(b)*h,q=rr(.15,.21),k=rr(-.03,.03);G.add(mesh(pipe([[x,y+.02,z],[x-.012+k*.4,y-q*.5,z+k*.6],[x+k*.5,y-q,z+k]],()=>.0085,8,5),f));const a2=a+nx,b2=b+nx,X=P.getX(a2)*(1-h)+P.getX(b2)*h,Y=P.getY(a2)*(1-h)+P.getY(b2)*h,Z=P.getZ(a2)*(1-h)+P.getZ(b2)*h;G.add(mesh(pipe([[X-.02,Y,Z],[X+q*.5,Math.max(1.17,Y-.02),Z+k*.6],[X+q,1.162,Z+k*1.6]],()=>.0085,8,5),f))}return G}
export function sofaArm(){const m=lin('#cfc5b4',4),G=new T.Group(),ah=1.32;G.add(at(cushion(.62,ah,2.9,m,{r:.2,top:.03,bottom:0,pinch:0}),[0,ah/2+.05,0]));
 G.add(at(cushion(3.2,.62,2.75,m,{r:.1,top:.01,pinch:0}),[1.9,.36,-.05]));G.add(at(cushion(3.1,.42,2.5,m,{r:.17,top:.05,seed:3}),[1.92,.86,.12]));
 G.add(at(cushion(3.6,.6,1.9,m,{r:.2,top:.03,pinch:0}),[1.7,1.05,-1.45],[PI/2-.08,0,0]));const b=cushion(2.1,.5,1.35,m,{r:.1,top:.34,bottom:.12,seed:5,pinch:.09});b.position.set(1.62,1.68,-.72);b.rotation.set(PI/2-.42,0,.05);G.add(b,throwOver());return G}
// rows of thin paper and card patterns with torn edges, hung close together
export function papers(n=250){const G=new T.Group(),cs=['#d0c7b9','#beb3a3','#e2ddd3','#aa9f8e','#e9e4da','#c5baa8'],M=cs.map(c=>mat({color:'#ffffff',roughness:.92,side:T.DoubleSide,map:canvas(512,1024,(g,w,h)=>{g.fillStyle=c;g.fillRect(0,0,w,h);for(let i=0;i<500;i++){g.fillStyle=shade(c,R()<.5?.18:-.2);g.globalAlpha=rr(.02,.09);g.beginPath();g.ellipse(R()*w,R()*h,rr(3,60),rr(3,90),R()*3,0,7);g.fill()}g.globalAlpha=.35;g.strokeStyle='#4a4238';g.lineWidth=1.3;for(let i=0;i<3;i++){g.beginPath();g.moveTo(rr(.2,.7)*w,R()*h);g.lineTo(rr(.2,.8)*w,R()*h);g.stroke()}g.globalAlpha=1})}));
 for(let i=0;i<n;i++){const soft=R()<.45,W=rr(.7,2),H=rr(3.6,6.4),q=[...Array(7)].map((_,k)=>k==6?rr(.02,.4):k==5?rr(.4,.95):1-k*rr(-.02,.07)),nz=[...Array(6)].map(()=>[rr(20,120),R()*7,rr(.002,.007)]),b=[rr(-.25,.25),rr(-.1,.1),R()*7,rr(2,6),R()*7,rr(1.5,4)],am=soft?.13:.025,cut=rr(-.5,.5);
  const ew=v=>{const t=v*6,k=Math.min(5,t|0),f=t-k,s=soft?f*f*(3-2*f):f;return W*(q[k]*(1-s)+q[k+1]*s)+nz.reduce((a,[w,p,m])=>a+m*Math.sin(v*w+p),0)};
  const g=grid(soft?22:8,90,(u,v)=>{const w=ew(v),x=u*w,y=-v*(H+cut*u*W+.03*Math.sin(u*40+b[2]));return V(x,y,b[0]*v*v*2+am*Math.sin(u*b[3]+v*b[5]+b[2])*(.3+v)+b[1]*Math.sin(v*4)*u)},(u,v)=>[u*.8+i*.137%.2,v]);
  const x=-4.8+i/n*9.6+rr(-.05,.05),M0=M[(R()*6)|0],o=[x,rr(5.3,5.9),rr(-1.5,-.5)],r=[rr(-.04,.04),-PI/2+rr(-.42,.42)*(soft?1.4:.7),rr(-.05,.05)];G.add(mesh(g,M0,o,r));
  if(!soft&&R()<.6){const g2=g.clone(),p=g2.attributes.position;for(let k=0;k<p.count;k++)p.setZ(k,p.getZ(k)+.022);G.add(mesh(g2,M0,o,r))}}return G}
