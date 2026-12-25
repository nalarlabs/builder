// Travel bags, camera gear and mounts for the set ref-field-carry. About 1 unit = 30 cm, every bag stands on y=0 and looks at +z.
import { T, mat, mesh, prof, lathe, canvas, normalFrom, noise, text, weave, rr, RoundedBoxGeometry } from '../kit.js';
const PI=Math.PI,V=(...a)=>new T.Vector3(...a),memo={},M=(k,f)=>memo[k]||(memo[k]=f());
const wv=()=>M('wv',()=>{const t=weave(1024,110,1.5);t.repeat.set(1.6,1.6);return t}),gr=()=>M('gr',()=>{const t=normalFrom(1024,1024,(g,w,h)=>noise(g,w,h,[[30000,1,2.4,.32]]),.7);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(1.2,1.2);return t});
export const fab=(c,o={})=>M('f'+c+JSON.stringify(o),()=>mat({color:c,roughness:.82,normalMap:wv(),normalScale:new T.Vector2(.55,.55),sheen:.22,sheenRoughness:.5,sheenColor:new T.Color(c).lerp(new T.Color('#fff'),.45),side:T.DoubleSide,...o}));
export const hard=(c,o={})=>M('h'+c+JSON.stringify(o),()=>mat({color:c,roughness:.44,normalMap:gr(),normalScale:new T.Vector2(.5,.5),clearcoat:.12,clearcoatRoughness:.5,...o}));
export const flat=(c,r=.5,o={})=>M('p'+c+r+JSON.stringify(o),()=>mat({color:c,roughness:r,...o}));
export const metal=(c='#b9bcc0',r=.3)=>M('m'+c+r,()=>mat({color:c,metalness:1,roughness:r}));
const BK='#15171a';
export const tube=(pts,r,m,closed=false,n=0)=>mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>p.isVector3?p:V(...p)),closed,'centripetal'),n||Math.max(24,pts.length*8),r,10,closed),m);
export const bx=(w,h,d,m,p=[0,0,0],r=.03,rot=[0,0,0])=>mesh(new RoundedBoxGeometry(w,h,d,4,Math.min(r,w/2.01,h/2.01,d/2.01)),m,p,rot);
export const cyl=(r,h,m,p=[0,0,0],rot=[0,0,0],r2=r,n=48)=>mesh(new T.CylinderGeometry(r2,r,h,n),m,p,rot);
/** webbing or leather band along points; side = direction of its width */
export function band(pts,w,t,m,side=V(1,0,0),closed=false,n=0){const c=new T.CatmullRomCurve3(pts.map(p=>p.isVector3?p:V(...p)),closed,'centripetal'),N=n||pts.length*14,pos=[],uv=[],idx=[],L=c.getLength();
 for(let i=0;i<=N;i++){const k=closed?i/N%1:i/N,p=c.getPointAt(k),t1=c.getTangentAt(k),s=(typeof side==='function'?side(k):side).clone();s.addScaledVector(t1,-s.dot(t1)).normalize();const nn=V().crossVectors(t1,s).normalize();const e=t*.35;[[-w/2+e,t/2],[w/2-e,t/2],[w/2,0],[w/2-e,-t/2],[-w/2+e,-t/2],[-w/2,0]].forEach(([a,b],j)=>{const q=p.clone().addScaledVector(s,a).addScaledVector(nn,b);pos.push(q.x,q.y,q.z);uv.push(j<2||j>2&&j<5?(a+w/2):0,i/N*L)});if(i)for(let j=0;j<6;j++){const a=(i-1)*6+j,b=(i-1)*6+(j+1)%6;idx.push(a,b,a+6,b,b+6,a+6)}}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);const f=g.toNonIndexed();f.computeVertexNormals();return mesh(f,m)}
/** soft or hard box with rounded corners (rc) and rounded top and bottom (re). wf/df/zf change it with height 0..1 */
export function solid({w,h,d,rc=.2,re=.15,wf=()=>1,df=()=>1,zf=()=>0,bulge=0,side=0,wr=0,sd=1,m}){
 const ins=y=>{const q=Math.min(y,h-y);return q>=re?0:re-Math.sqrt(Math.max(0,re*re-(re-q)**2))},dim=y=>{const t=y/h,i=ins(y),a=w/2*wf(t)-i,b=d/2*df(t)-i;return{a,b,r:Math.max(.012,Math.min(rc-i*.5,a*.98,b*.98)),z:zf(t),t}},puff=t=>Math.pow(Math.max(0,Math.sin(PI*t)),.6);
 const wave=(x,y,z)=>wr*(Math.sin(x*3.1+y*4.3+sd)*.5+Math.sin(y*7.7-x*2.2+z*3+sd*2)*.3+Math.sin(x*9+z*8+y*2+sd*3)*.2);
 const ys=[];for(let i=0;i<=9;i++)ys.push(re*(1-Math.cos(i/9*PI/2)));const n=46;for(let i=1;i<n;i++)ys.push(re+(h-2*re)*i/n);for(let i=9;i>=0;i--)ys.push(h-re*(1-Math.cos(i/9*PI/2)));
 const U=[],S=16,A=9;const st=(fx0,fz0,fx1,fz1,nx,nz)=>{for(let i=0;i<S;i++){const k=i/S;U.push([fx0+(fx1-fx0)*k,fz0+(fz1-fz0)*k,nx,nz])}},arc=(fx,fz,a0)=>{for(let i=0;i<A;i++){const a=a0-i/A*PI/2;U.push([fx,fz,Math.cos(a),Math.sin(a)])}};
 st(-1,1,1,1,0,1);arc(1,1,PI/2);st(1,1,1,-1,1,0);arc(1,-1,0);st(1,-1,-1,-1,0,-1);arc(-1,-1,-PI/2);st(-1,-1,-1,1,-1,0);arc(-1,1,-PI);
 const pos=[],uv=[],idx=[],N=U.length;ys.forEach((y,j)=>{const q=dim(y);let len=0,px,pz;for(let i=0;i<=N;i++){const[fx,fz,nx,nz]=U[i%N];let x=fx*(q.a-q.r)+nx*q.r,z=fz*(q.b-q.r)+nz*q.r;const p=puff(q.t);const x0=x,z0=z;if(nz)z+=nz*bulge*p*Math.max(0,1-(x0/q.a)**2);if(nx)x+=nx*side*p*Math.max(0,1-(z0/q.b)**2);const e=wave(x0,y,z0)*p;x+=nx*e;z+=nz*e;if(i)len+=Math.hypot(x-px,z-pz);px=x;pz=z;pos.push(x,y,z+q.z);uv.push(len,y);if(j&&i<N){const a=(j-1)*(N+1)+i,b=a+N+1;idx.push(a,a+1,b,a+1,b+1,b)}}});
 const cap=(j,y,up)=>{const c=pos.length/3,q=dim(y);pos.push(0,y+(up?.004:0),q.z);uv.push(0,0);for(let i=0;i<N;i++){const a=j*(N+1)+i;up?idx.push(a,a+1,c):idx.push(a+1,a,c)}};cap(0,0,false);cap(ys.length-1,h,true);
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();
 // join the seam between first and last column
 const nn=g.attributes.normal;ys.forEach((_,j)=>{const a=j*(N+1),b=a+N,v=V(nn.getX(a)+nn.getX(b),nn.getY(a)+nn.getY(b),nn.getZ(a)+nn.getZ(b)).normalize();nn.setXYZ(a,v.x,v.y,v.z);nn.setXYZ(b,v.x,v.y,v.z)});
 const G=new T.Group();G.add(mesh(g,m));
 G.front=(x,y,o=.004)=>{const q=dim(y),s=Math.abs(x),c=q.a-q.r,p=puff(q.t);let z=s<=c?q.b:q.b-q.r+Math.sqrt(Math.max(0,q.r**2-(s-c)**2));z+=bulge*p*Math.max(0,1-(x/q.a)**2)+wave(x,y,z)*p;return V(x,y,z+q.z+o)};
 G.sideAt=(z,y,d=1,o=.004)=>{const q=dim(y),s=Math.abs(z),c=q.b-q.r,p=puff(q.t);let x=s<=c?q.a:q.a-q.r+Math.sqrt(Math.max(0,q.r**2-(s-c)**2));x+=side*p*Math.max(0,1-(z/q.b)**2)+wave(x*d,y,z)*p;return V(d*(x+o),y,z+q.z)};
 G.dim=dim;return G}
const plate=(s,w,h,bg,fg)=>M('pl'+s+bg+fg+w,()=>mat({roughness:.6,map:canvas(800,Math.round(800*h/w),(g,W,H)=>{g.fillStyle=bg;g.fillRect(0,0,W,H);text(g,s,W/2,H*.69,`700 ${H*.56}px "Avenir Next","Helvetica Neue",sans-serif`,fg,W*.012+'px','center')})}));
export function tag(p,w=.24,bg='#26292c',fg='#d8d6d0',tilt=0){const h=w*.34,G=new T.Group();G.add(bx(w+.02,h+.02,.014,flat(bg,.6),[0,0,0],.006));G.add(mesh(new T.PlaneGeometry(w,h),plate('nalar',w,h,bg,fg),[0,0,.0085]));G.position.copy(p);G.position.z+=.004;G.rotation.x=tilt;return G}
const zip=(pts,closed=false,c=BK)=>{const G=new T.Group();G.add(tube(pts,.017,flat(c,.7),closed,pts.length*10));return G};
const pull=(p,c='#c9a24a',rot=[0,0,0])=>{const G=new T.Group();G.add(bx(.05,.035,.04,metal('#7d8084',.35),[0,0,0],.012));G.add(bx(.028,.15,.014,flat(c,.6),[0,-.09,.022],.006));G.position.copy(p);G.rotation.set(...rot);return G};
/* ---- hard suitcase on four wheels ---- */
export function roller(c,{w=1.32,h=1.95,d=.8,trolley=1.02,trim=BK,leather='#5b4a3e',bar='#3a3c3f'}={}){const G=new T.Group(),y0=.24,re=.16,b=solid({w,h,d,rc:.2,re,bulge:.02,side:.012,m:hard(c)}),k=flat(trim,.5),mb=metal(bar,.35);b.position.y=y0;G.add(b);
 // the opening runs round the middle
 const L=[],a=w/2+.006,R=re+.004,cx=[[1,1],[-1,1],[-1,-1],[1,-1]];cx.forEach(([sx,sy],q)=>{for(let i=0;i<=8;i++){const t=q*PI/2+i/8*PI/2;L.push([sx*(a-R)+R*Math.cos(t),h/2+sy*(h/2+.006-R)+R*Math.sin(t),0])}const n=cx[(q+1)%4];for(let i=1;i<6;i++){const u=i/6,A=L.at(-1);if(i===1)L._=[A,[n[0]*(a-R)+R*Math.cos((q+1)*PI/2),h/2+n[1]*(h/2+.006-R)+R*Math.sin((q+1)*PI/2),0]];const[p,e]=L._;L.push([p[0]+(e[0]-p[0])*u,p[1]+(e[1]-p[1])*u,0])}});
 const loop=(z,r,m,g=0)=>b.add(tube(L.map(p=>[p[0]*(1+g),h/2+(p[1]-h/2)*(1+g),z]),r,m,true,260));loop(0,.021,k);loop(.045,.007,hard(c));loop(-.045,.007,hard(c));
 // low guard and quiet grooves
 const y1=.2;const gp=[];for(let i=0;i<=20;i++)gp.push(b.front(-w/2+.03+(w-.06)*i/20,y1+.05*Math.pow(Math.abs(i/10-1),6),.001));b.add(tube(gp,.007,flat(new T.Color(c).multiplyScalar(.55).getStyle(),.7)));
 b.add(tag(b.front(0,h-.3),.17,'#23262a','#cfcdc6'));
 // wheels
 for(const x of[-1,1])for(const z of[-1,1]){const g=new T.Group();g.add(bx(.25,.1,.24,k,[0,.235,0],.045));g.add(cyl(.045,.08,k,[0,.19,0]));g.add(bx(.075,.15,.17,k,[0,.14,.01],.035));for(const s of[-1,1]){g.add(mesh(lathe(prof([[0,0],[.112,0,.02],[.112,.05,.02],[0,.05]]),60),flat('#0e0f10',.75),[s*.066-.025,.112,.03],[0,0,-PI/2]));g.add(cyl(.05,.056,metal('#8f9296',.35),[s*.066,.112,.03],[0,0,PI/2]))}g.position.set(x*(w/2-.17),0,z*(d/2-.17));g.rotation.y=x*.35+z*.5;G.add(g)}
 // handles
 const zt=-d/2+.12,yt=y0+h;if(trolley){for(const x of[-1,1]){G.add(bx(.062,trolley,.04,mb,[x*.27,yt+trolley/2,zt],.016));G.add(bx(.12,.03,.1,k,[x*.27,yt+.008,zt],.012))}G.add(bx(.64,.1,.095,k,[0,yt+trolley+.02,zt],.045))}
 G.add(tube([[-.22,yt-.01,.1],[-.2,yt+.055,.1],[-.1,yt+.075,.1],[.1,yt+.075,.1],[.2,yt+.055,.1],[.22,yt-.01,.1]],.024,flat(leather,.6)));
 const hx=w/2+.012,hy=y0+h*.62;G.add(tube([[hx-.01,hy-.24,.1],[hx+.05,hy-.21,.1],[hx+.065,hy-.1,.1],[hx+.065,hy+.1,.1],[hx+.05,hy+.21,.1],[hx-.01,hy+.24,.1]],.022,flat(leather,.6)));
 G.add(bx(.03,.2,.12,k,[hx+.004,y0+h*.84,.0],.012));G.add(bx(.02,.03,.05,metal('#c9ccd0',.3),[hx+.02,y0+h*.86,0],.006));return G}
/* ---- backpack with a round top ---- */
export function backpack(c,{w=1.2,h=1.9,d=.6,trim=BK,accent='#c56a2e',sd=1,lid=true}={}){const G=new T.Group(),f=fab(c),t=fab(trim),dk=new T.Color(c).multiplyScalar(.6).getStyle();
 const b=solid({w,h,d,rc:.24,re:.26,wf:t=>1-.13*Math.pow(t,2.2)-.05*Math.pow(1-t,3),df:t=>1-.34*Math.pow(t,1.6),zf:t=>-.05*t,bulge:.07,side:.035,wr:.011,sd,m:f});G.add(b);
 const p=solid({w:w*.84,h:h*.52,d:.24,rc:.11,re:.1,wf:t=>1-.06*t,bulge:.05,wr:.008,sd:sd+3,m:f});p.position.set(0,.1,d/2-.06);G.add(p);
 // pocket opening
 const hw=w*.36,ph=h*.52,pts=[];pts.push(p.front(-hw,ph*.45));for(let i=0;i<=16;i++){const x=-hw+2*hw*i/16;pts.push(p.front(x,ph*.82-.10*Math.pow(Math.abs(i/8-1),5)))}pts.push(p.front(hw,ph*.45));const z=zip(pts);p.add(z);p.add(pull(p.front(-hw,ph*.45,.02),accent));
 // main opening over the shoulders
 const q=[];const yy=[.5,.62,.74,.83];for(const k of yy)q.push(b.sideAt(.02+.14*(k-.5),h*k,-1,.006));for(let i=0;i<=20;i++){const u=-1+i/10,y=h*(.89+.035*(1-u*u)),D=b.dim(y);q.push(b.front(u*(D.a-.03),y,.006))}for(const k of [...yy].reverse())q.push(b.sideAt(.02+.14*(k-.5),h*k,1,.006));b.add(zip(q));b.add(pull(b.sideAt(.02,h*.5,1,.02),accent,[0,.9,0]));
 // seams
 const s=[];for(let i=0;i<=16;i++){const u=-1+i/8,y=h*.685;s.push(b.front(u*(b.dim(y).a-.03),y+.03*(1-u*u)))}b.add(tube(s,.006,flat(dk,.9)));
 b.add(tag(b.front(0,h*.765),.2,'#1d2023','#d6d3cb',-.12));
 // side straps, handle, shoulder straps
 for(const x of[-1,1]){const a=[];for(let i=0;i<=8;i++)a.push(b.sideAt(-.2+.4*i/8,h*.42+.02*i/8,x,.014));b.add(band(a,.055,.014,t,V(0,1,0)));b.add(bx(.03,.09,.06,flat('#0f1113',.4),[b.sideAt(.1,h*.43,x,.02).x,h*.43,.1],.012));
  const pz=-d/2*.8;G.add(band([[x*.24,h*.93,pz+.02],[x*.42,h*.95,pz-.1],[x*.54,h*.78,pz-.2],[x*.575,h*.5,pz-.2],[x*.56,h*.25,pz-.1],[x*.5,h*.12,pz+.02]],.2,.05,t,V(.7,0,.4*x)))}
 G.add(tube([[-.17,h-.03,-.1],[-.15,h+.09,-.1],[-.06,h+.13,-.1],[.06,h+.13,-.1],[.15,h+.09,-.1],[.17,h-.03,-.1]],.032,t));return G}
/* ---- light rolled-top pack ---- */
export function rolltop(c,{trim='#1b1d20',accent='#e2572b',w=1.24,h=1.72,sd=4}={}){const G=new T.Group(),f=fab(c,{roughness:.7}),t=fab(trim);
 const b=solid({w,h,d:.66,rc:.27,re:.2,wf:t=>.82+.2*Math.sin(PI*Math.min(1,t*1.05+.12)),df:t=>1-.42*Math.pow(t,1.7),bulge:.09,side:.05,wr:.02,sd,m:f});G.add(b);
 const top=solid({w:w*.98,h:.3,d:.34,rc:.15,re:.13,bulge:.02,wr:.02,sd:9,m:f});top.position.set(0,h-.09,-.02);G.add(top);G.add(tube([[-w*.44,h+.045,.16],[0,h+.055,.175],[w*.44,h+.045,.16]],.007,flat(new T.Color(c).multiplyScalar(.72).getStyle(),.9)));
 const p=solid({w:w*.9,h:h*.56,d:.24,rc:.11,re:.1,wf:t=>.95+.06*t,bulge:.07,wr:.016,sd:sd+2,m:f});p.position.set(0,.05,.25);G.add(p);
 const l=[];for(let i=0;i<=14;i++)l.push(p.front((-.4+.8*i/14)*w,h*.5-.05*Math.abs(i/7-1)));p.add(tube(l,.008,flat(new T.Color(c).multiplyScalar(.68).getStyle(),.9)));
 // cord down the front
 for(const x of[-1,1])G.add(tube([[x*.02,h+.2,.12],[x*.075,h-.02,.24],[x*.12,h*.72,.33],[x*.07,h*.52,.44],[x*.015,h*.44,.47]],.011,flat(trim,.7)));G.add(cyl(.032,.1,flat(trim,.4),[0,h*.43,.475]));G.add(tube([[0,h*.41,.475],[-.03,h*.35,.48],[0,h*.31,.485],[.03,h*.35,.48],[0,h*.41,.475]],.01,flat(accent,.6)));
 for(const x of[-1,1]){G.add(band([[x*w*.44,h+.05,.1],[x*w*.5,h*.86,.12],[x*w*.525,h*.62,.1],[x*w*.54,h*.4,.05]],.05,.012,t,V(0,0,1)));G.add(bx(.03,.1,.075,flat('#101214',.4),[x*(w*.515),h*.76,.11],.012));p.add(tube([p.front(x*.45,.2),p.front(x*.3,.16),p.front(x*.2,.2)],.011,flat(accent,.6)))}
 p.add(tag(p.front(0,.3),.2,c,'#4a4d50'));return G}
/* ---- long bag with two handles ---- */
export function duffel(c,{w=2.0,h=.98,d:dp=.86,trim=BK,accent='#c56a2e',sd=2}={}){const G=new T.Group(),f=fab(c),t=fab(trim),b=solid({w,h,d:dp,rc:.3,re:.3,wf:t=>1-.06*t,df:t=>1-.18*t*t,bulge:.05,side:.05,wr:.014,sd,m:f});G.add(b);
 const top=[];for(let i=0;i<=20;i++)top.push([(-.82+1.64*i/20)*w/2,h+.008-.10*Math.pow(Math.abs(i/10-1),7),0]);G.add(zip(top));
 for(const x of[-1,1]){const a=[];for(let i=0;i<=10;i++)a.push(b.front(x*.42,.04+(h*.82)*i/10,.012));b.add(band(a,.085,.016,t,V(1,0,0)))}
 const up=(z,k)=>{const a=b.front(.42,h*.86,.012);return band([[-.42,h*.84,a.z*k],[-.40,h*1.02,a.z*k*.9],[-.26,h*1.28,z],[0,h*1.34,z],[.26,h*1.28,z],[.40,h*1.02,a.z*k*.9],[.42,h*.84,a.z*k]],.085,.02,t,V(0,.2,1).normalize())};G.add(up(.14,1),up(-.12,-1));G.add(bx(.3,.075,.09,t,[0,h*1.335,.14],.035));
 const p=[];for(let i=0;i<=12;i++)p.push(b.front(-.36+.72*i/12,h*.62));b.add(zip(p));b.add(pull(b.front(.36,h*.62,.02),accent));b.add(tag(b.front(0,h*.4),.22,'#1d2023','#d6d3cb'));
 const e=[];for(let i=0;i<=10;i++)e.push(b.sideAt(-.2+.4*i/10,h*.55,1,.02));b.add(band(e,.07,.02,t,V(0,1,0)));return G}
/* ---- small bag worn across the body ---- */
export function sling(c,{w=1.5,h=.86,d=.46,trim=BK,accent='#c56a2e',sd=6,strap=true}={}){const G=new T.Group(),f=fab(c),t=fab(trim),b=solid({w,h,d,rc:.18,re:.2,wf:t=>.86+.16*t-.05*t**4,df:t=>1-.3*t,bulge:.07,side:.02,wr:.012,sd,m:f});G.add(b);
 const q=[];for(let i=0;i<=18;i++){const u=-1+i/9,y=h*.83,D=b.dim(y);q.push(b.front(u*(D.a-.06),y-.05*u**4,.006))}b.add(zip(q));b.add(pull(b.front(w*.36,h*.80,.02),accent));
 const s=[];for(let i=0;i<=12;i++){const u=-1+i/6,y=h*.6;s.push(b.front(u*(b.dim(y).a-.05),y))}b.add(tube(s,.007,flat(new T.Color(c).multiplyScalar(.55).getStyle(),.9)));b.add(tag(b.front(0,h*.36),.22,'#1d2023','#d6d3cb'));
 for(const x of[-1,1])G.add(bx(.12,.16,.09,flat('#101214',.5),[x*(w/2-.01),h*.72,-.08],.03));
 if(strap)G.add(band([[-w/2-.02,h*.74,-.1],[-w/2-.06,h*1.12,-.14],[-w*.32,h*1.75,-.2],[0,h*1.96,-.22],[w*.32,h*1.75,-.2],[w/2+.06,h*1.12,-.14],[w/2+.02,h*.74,-.1]],.13,.02,t,V(0,.25,1).normalize()));return G}
/* ---- open shopping bag ---- */
export function tote(c,{w=1.35,h=1.4,d=.42,trim=BK,sd=8}={}){const G=new T.Group(),f=fab(c),t=fab(trim),b=solid({w,h,d,rc:.12,re:.07,wf:t=>.88+.14*t,df:t=>1-.3*t,bulge:.05,wr:.018,sd,m:f});G.add(b);for(const z of[1,-1]){const k=b.front(.28,h*.9,.01).z*z;G.add(band([[-.28,h*.55,b.front(-.28,h*.55,.012).z*z],[-.28,h*.95,k],[-.24,h*1.25,z*.1],[0,h*1.47,z*.07],[.24,h*1.25,z*.1],[.28,h*.95,k],[.28,h*.55,b.front(.28,h*.55,.012).z*z]],.09,.016,t,V(1,.0,0)))}b.add(tag(b.front(0,h*.32),.24,'#1d2023','#d6d3cb'));return G}
/* ---- zipped pouch ---- */
export function pouch(c,{w=1.35,h=.8,d=.5,trim=BK,accent='#c56a2e',sd=3}={}){const G=new T.Group(),f=fab(c),b=solid({w,h,d,rc:.2,re:.2,wf:t=>1-.06*t,df:t=>1-.2*t,bulge:.05,side:.03,wr:.01,sd,m:f});G.add(b);const q=[];q.push(b.sideAt(.02,h*.5,-1,.006),b.sideAt(.02,h*.7,-1,.006));for(let i=0;i<=16;i++)q.push([(-1+i/8)*(w/2*.94-.2),h+.008,0]);q.push(b.sideAt(.02,h*.7,1,.006),b.sideAt(.02,h*.5,1,.006));G.add(zip(q));G.add(pull(V(w*.2,h+.03,.02),accent,[-1.2,0,.5]));
 G.add(band([[-w/2+.0,h*.62,.0],[-w/2-.1,h*.6,.0],[-w/2-.12,h*.4,.0],[-w/2-.0,h*.36,0]],.07,.02,fab(trim),V(0,0,1)));b.add(tag(b.front(w*.26,h*.28),.19,'#5b4032','#e8dfd0'));return G}
/* ---- packing cube, lying on its back when seen from the front ---- */
export function cube(c,{w=1.0,h=1.3,d=.34,sd=1,tab='#c56a2e'}={}){const G=new T.Group(),b=solid({w,h,d,rc:.13,re:.13,bulge:.09,wr:.02,sd,m:fab(c,{roughness:.55})});G.add(b);const L=[],a=w/2-.13,e=h/2-.13;[[1,1],[-1,1],[-1,-1],[1,-1]].forEach(([x,y],q)=>{for(let i=0;i<=6;i++){const t=q*PI/2+i/6*PI/2;const px=x*a+.075*Math.cos(t),py=h/2+y*e+.075*Math.sin(t);L.push(b.front(px,py,.004))}});b.add(tube(L,.013,flat(new T.Color(c).multiplyScalar(.45).getStyle(),.8),true,200));b.add(pull(b.front(w*.2,h-.055,.015),tab));b.add(tag(b.front(-w*.2,.17),.15,new T.Color(c).multiplyScalar(.5).getStyle(),'#e8e4da'));return G}
/* ---- three-fold wallet standing open ---- */
export function wallet(c,{inside='#b8b6b1',tab='#c98a45'}={}){const G=new T.Group(),H=.92,m=fab(c),i2=fab(new T.Color(c).multiplyScalar(.75).getStyle());
 const wall=[[-1.02,0,.30],[-.7,0,.06],[-.35,0,-.12],[0,0,-.2],[.36,0,-.14],[.7,0,.05],[1.02,0,.34]].map(p=>[p[0],H/2,p[2]]);G.add(band(wall,H,.04,m,V(0,1,0),false,90));G.add(band(wall.map(p=>[p[0]*.97,H*.44,p[2]+.045]),H*.8,.025,i2,V(0,1,0),false,90));
 [[-.44,.05,.5,.0],[-.28,.09,.5,.06],[.52,.1,-.5,.02]].forEach(([x,z,ry,dy],k)=>G.add(bx(.42,.78,.022,flat(['#dddad4','#9fa3a6','#c9c6c0'][k],.45),[x,H*.5+dy,z],.01,[0,ry,0])));for(let k=0;k<3;k++)G.add(bx(.7,.62,.006,flat(['#9fb0a2','#c2b59a','#8e9fae'][k],.9),[.02+k*.03,H*.62+k*.03,-.1+k*.015],.002));
 G.add(bx(.075,.13,.012,flat(tab,.6),[-.80,.16,.18],.005,[0,.62,0]));return G}
/* ---- camera clip ---- */
export function clip(c){const G=new T.Group(),m=mat({color:c,metalness:.6,roughness:.36}),k=flat('#111315',.5),s=new T.Shape();const r=.34,a=1.0;s.moveTo(-.55,.42);s.lineTo(.55,.42);s.quadraticCurveTo(.68,.42,.74,.26);s.absarc(a,0,r,2.5,-2.5,true);s.quadraticCurveTo(.68,-.42,.55,-.42);s.lineTo(-.55,-.42);s.quadraticCurveTo(-.68,-.42,-.74,-.26);s.absarc(-a,0,r,-.64,.64,true);s.quadraticCurveTo(-.68,.42,-.55,.42);
 const e=(d,b)=>new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:true,bevelSize:b,bevelThickness:b,bevelSegments:5,curveSegments:40});G.add(mesh(e(.09,.025),m,[0,0,.12]));const back=mesh(e(.05,.02),k,[0,0,0]);back.scale.set(.98,.96,1);G.add(back);
 for(const x of[-a,a]){const g=lathe(prof([[0,0],[.27,0,.02],[.27,.16,.03],[.2,.18,.01],[0,.17]]),240),p=g.attributes.position;for(let i=0;i<p.count;i++){const X=p.getX(i),Z=p.getZ(i),q=Math.hypot(X,Z);if(q>.262){const f=1+.035*Math.cos(Math.atan2(Z,X)*30);p.setX(i,X*f);p.setZ(i,Z*f)}}g.computeVertexNormals();G.add(mesh(g,m,[x,0,.2],[PI/2,0,0]))}
 G.add(bx(.56,.56,.09,m,[0,-.02,.26],.05));G.add(bx(.44,.44,.02,k,[0,-.02,.305],.03));G.add(bx(.4,.4,.02,m,[0,-.02,.315],.03));const n=mesh(new T.PlaneGeometry(.24,.08),M('cl'+c,()=>mat({roughness:.5,transparent:true,color:'#0d1116',alphaMap:canvas(600,200,(g,W,H)=>{g.fillStyle='#000';g.fillRect(0,0,W,H);text(g,'nalar',W/2,H*.74,'700 170px "Avenir Next",sans-serif','#fff','0px','center')},false)})),[0,-.02,.327]);G.add(n);
 G.add(mesh(lathe(prof([[0,0],[.075,0],[.075,.2,.02],[0,.2]]),60),metal('#d8dadd',.22),[-.42,.32,.2],[PI/2,0,.0]));G.add(cyl(.05,.05,flat('#c8322a',.5),[-.42,.32,.4],[PI/2,0,0]));return G}
/* ---- head of a tripod with the tops of its legs ---- */
export function tripodHead(lean=-.24){const G=new T.Group(),k=mat({color:'#1d1f21',metalness:.45,roughness:.42}),k2=flat('#0f1011',.55),s=metal('#6f7377',.3),L=(p,m,y)=>G.add(mesh(lathe(prof(p),120),m,[0,y,0]));
 L([[0,0],[.16,0],[.16,1.1],[0,1.1]],k,.35);L([[0,0],[.21,0,.02],[.21,.2,.03],[0,.2]],k2,.95);for(let i=0;i<3;i++)L([[.158,0],[.175,.012,.01],[.158,.024]],s,1.22+i*.05);L([[0,0],[.3,0,.03],[.32,.09,.02],[.24,.2,.05],[.14,.24],[0,.24]],k,1.42);G.add(mesh(new T.SphereGeometry(.26,60,40),metal('#33363a',.22),[0,1.78,0]));L([[.19,0],[.33,.02,.03],[.36,.16,.02],[.4,.2,.02],[.4,.36,.03],[0,.36]],k,1.82);L([[0,0],[.34,0,.01],[.34,.06,.01],[0,.06]],s,2.18);G.add(bx(.62,.07,.5,k,[0,2.28,0],.025),bx(.4,.05,.4,k2,[0,2.34,0],.02));
 const kn=lathe(prof([[0,0],[.13,0,.02],[.13,.2,.03],[0,.2]]),160),p=kn.attributes.position;for(let i=0;i<p.count;i++){const X=p.getX(i),Z=p.getZ(i),q=Math.hypot(X,Z);if(q>.125){const f=1+.05*Math.cos(Math.atan2(Z,X)*18);p.setX(i,X*f);p.setZ(i,Z*f)}}kn.computeVertexNormals();G.add(mesh(kn,k2,[-.36,2.02,.05],[0,0,PI/2]));G.add(cyl(.05,.1,s,[-.36,2.02,.05],[0,0,PI/2]));
 for(let i=0;i<3;i++){const a=PI/2+i*2*PI/3,g=new T.Group();g.add(bx(.36,.34,.3,k,[0,.25,.3],.06));g.add(bx(.3,1.5,.22,k,[0,-.55,.36],.07));g.add(bx(.2,1.45,.02,k2,[0,-.55,.48],.01));g.add(cyl(.07,.42,s,[0,.24,.36],[0,0,PI/2]));g.children.forEach(x=>{});const w=new T.Group();w.add(g);g.rotation.x=lean;w.rotation.y=-a+PI/2;w.position.y=.5;G.add(w)}return G}
export function tripodFull(open=.72){const G=new T.Group(),h=tripodHead(open<.4?-.02:-.24);h.scale.setScalar(.36);h.position.y=1.62;const k=mat({color:'#1d1f21',metalness:.45,roughness:.42}),k2=flat('#0f1011',.55);G.add(h);for(let i=0;i<3;i++){const a=PI/2+i*2*PI/3+.3,d=V(Math.cos(a),0,Math.sin(a)),A=V(0,1.8,0).addScaledVector(d,.1),B=V(0,.03,0).addScaledVector(d,open);const seg=(u,v,w,m)=>{const p=A.clone().lerp(B,u),q=A.clone().lerp(B,v),L=p.distanceTo(q),b=bx(w,L,w*.8,m,[0,0,0],w*.3);b.position.copy(p).lerp(q,.5);b.quaternion.setFromUnitVectors(V(0,1,0),q.clone().sub(p).normalize());G.add(b)};seg(0,.42,.12,k);seg(.38,.46,.135,k2);seg(.42,.72,.092,k);seg(.68,.75,.105,k2);seg(.72,.97,.07,k);const f=mesh(new T.SphereGeometry(.05,24,18),k2);f.position.copy(B);G.add(f)}h.rotation.y=-.3;return G}
/* ---- straps ---- */
export function neckStrap(c,{accent='#c0392b',H=2.2,trim=BK}={}){const G=new T.Group(),m=fab(c),k=flat('#141618',.4);G.add(band([[-.32,.5,0],[-.36,1.1,.02],[-.38,1.6,.03],[-.27,H-.1,.03],[0,H+.02,.03],[.27,H-.1,.03],[.38,1.6,.03],[.36,1.1,.02],[.32,.5,0]],.17,.028,m,k=>{const a=k*PI;return V(-Math.cos(a),Math.sin(a)*.98,0).multiplyScalar(1)},false,140));
 for(const x of[-1,1]){G.add(bx(.22,.17,.05,k,[x*.352,.95,.02],.03));G.add(bx(.2,.035,.06,metal('#a9adb1',.3),[x*.352,.95,.03],.012));G.add(bx(.15,.24,.045,k,[x*.318,.42,0],.035));G.add(mesh(lathe(prof([[0,0],[.075,0,.012],[.075,.05,.014],[0,.05]]),50),flat(accent,.5),[x*.318,.40,.02],[PI/2,0,0]));G.add(tube([[x*.318,.31,.01],[x*.36,.2,.01],[x*.318,.1,.01],[x*.276,.2,.01],[x*.318,.31,.01]],.011,flat('#26282b',.8)))}return G}
/* ---- phone stand and handlebar mount ---- */
export function mountArm(c='#e6e3dd'){const G=new T.Group(),m=flat(c,.42),s=metal('#b8bbbe',.28);G.add(mesh(lathe(prof([[0,0],[.52,0,.03],[.52,.09,.04],[.44,.11,.01],[0,.11]]),120),m));G.add(cyl(.045,1.25,s,[0,.7,-.1],[-.12,0,0]));G.add(mesh(new T.SphereGeometry(.1,40,30),m,[0,1.32,-.18]));return G}
export function barMount(){const G=new T.Group(),k=mat({color:'#1c1f20',metalness:.35,roughness:.42}),k2=flat('#0d0e0f',.6),s=metal('#5c6164',.3);G.add(cyl(.17,3.4,mat({color:'#2b2f31',metalness:.8,roughness:.3}),[0,.35,0],[0,0,PI/2]));G.add(bx(.5,.52,.5,k,[0,.35,0],.09),bx(.52,.05,.52,k2,[0,.35,.0],.01),bx(.24,.75,.2,k,[0,.85,.05],.07));for(const x of[-1,1])G.add(cyl(.045,.1,s,[x*.16,.35,.24],[PI/2,0,0]));G.add(cyl(.13,.36,s,[0,1.12,.06],[0,0,PI/2]));
 const p=new T.Group();p.add(bx(1.35,1.35,.17,k,[0,0,0],.08));p.add(bx(1.22,1.22,.05,k2,[0,0,.08],.02));p.add(bx(.46,.46,.06,k,[0,0,.11],.03));p.add(bx(.32,.32,.03,k2,[0,0,.145],.014));const n=mesh(new T.PlaneGeometry(.2,.068),plate('nalar',.2,.068,'#0d0e0f','#9aa0a3'),[0,0,.162]);p.add(n);p.position.set(0,1.62,.2);p.rotation.x=-.18;G.add(p);return G}
/** sewing machine, about 4.5 wide */
export function sewing(){const G=new T.Group(),w=flat('#dcdad2',.35),s=metal('#b9bcc0',.25),k=flat('#23262b',.5);G.add(bx(4.3,.34,1.5,w,[0,.17,0],.08),bx(1.5,.02,1,s,[-1.35,.35,0],.005),bx(.95,2,1.1,w,[1.55,1.3,0],.2),bx(3.3,.82,.92,w,[.1,2.02,0],.2),bx(.72,1.12,.86,w,[-1.5,1.86,0],.17),bx(.56,.7,.03,k,[-1.5,1.95,.44],.01),cyl(.05,.9,s,[-1.5,1.05,0]),cyl(.018,.6,s,[-1.5,.66,0]),bx(.24,.05,.46,s,[-1.5,.41,.05],.02),bx(.06,.5,.06,s,[-1.44,.66,-.05],.01),cyl(.55,.18,k,[2.18,1.95,0],[0,0,PI/2]),cyl(.44,.2,s,[2.2,1.95,0],[0,0,PI/2]));for(const[x,y,r]of[[-.95,2.05,.13],[-.55,2.18,.09]])G.add(cyl(r,.12,s,[x,y,.5],[PI/2,0,0]),cyl(r*.45,.22,k,[x,y,.54],[PI/2,0,0]));for(let i=0;i<3;i++)G.add(cyl(.03,.16,s,[-.4+i*.5,2.5,.1]));G.add(mesh(new T.PlaneGeometry(.95,.3),plate('nalar',.95,.3,'#23262b','#e8e6df'),[.72,2.05,.466]));G.add(tube([[.9,2.45,-.1],[.8,3.5,-.4],[-.2,3.2,-.2],[-.4,2.6,.1],[-.95,2.12,.58],[-1.5,2.6,.48],[-1.5,1.2,.2],[-1.5,.75,.02]],.008,flat('#f2efe6',.7)));return G}
/** cone of thread */
export const cone=(c)=>{const G=new T.Group();G.add(mesh(lathe(prof([[0,0],[.3,0,.03],[.27,.1,.02],[.13,.75,.03],[0,.76]]),80),fab(c)));G.add(cyl(.09,.9,flat('#d9d2c4',.8),[0,.45,0],[0,0,0],.05));return G};
