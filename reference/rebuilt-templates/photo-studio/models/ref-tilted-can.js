// Slim 250 ml drink cans with our own label art, carton, fruit and glass for the ref-tilted-can set.
import { T, RoundedBoxGeometry, mat, mesh, lathe, prof, canvas, normalFrom, noise, rr, R } from '../kit.js';
const PI=Math.PI,TAU=PI*2,FAT='900 %px "Avenir Next","Helvetica Neue",sans-serif',MID='700 %px "Avenir Next","Helvetica Neue",sans-serif';
export const DR={
 cherry:{name:['Cherry','Fizz'],one:1,bg:'#c4062f',lo:'#9c0326',hi:'#e2314f',seal:'#ffd4f6',sink:'#c4062f',ink:'#fff8b5',with:['Cherry,','Lemon,','Rose,','Bubbles'],tag:'#ffd4f6',art:'cherry'},
 lime:{name:['Lime','Cooler'],one:1,bg:'#0a6a66',lo:'#07504e',hi:'#138c86',seal:'#ff258e',sink:'#fff8b5',ink:'#fff8b5',with:['Coconut,','Lime,','Pineapple,','Mint'],tag:'#ff258e',art:'slice'},
 ginger:{name:['Ginger','Pandan'],bg:'#2f8a16',lo:'#1f6a10',hi:'#64ab1c',seal:'#fbbd1b',sink:'#1f6a10',ink:'#fff8b5',with:['Ginger,','Pandan,','Lime,','Sea salt'],tag:'#fbbd1b',art:'blade'},
 orange:{name:['Orange','Spritz'],one:1,bg:'#e23a08',lo:'#b82500',hi:'#ff6a1f',seal:'#00d9f0',sink:'#b82500',ink:'#fff8b5',with:['Orange,','Lemon,','Lemongrass,','Bubbles'],ws:67,wx:-42,tag:'#00d9f0',art:'slice'},
 lychee:{name:['Lychee','Rose'],one:1,bg:'#f0407f',lo:'#cf1f66',hi:'#ff8db6',seal:'#fff1a6',sink:'#cf1f66',ink:'#fffbe0',with:['Lychee,','Rose,','Lemon,','Bubbles'],tag:'#fff1a6',art:'cherry'}};
const font=(f,s)=>f.replace('%',s);
// words drawn a little wider than the letters are by nature
const wide=(g,s,x,y,f,size,c,k=1.14,al='left',ls=-.02)=>{g.save();g.translate(x,y);g.scale(k,1);g.font=font(f,size);g.letterSpacing=ls*size+'px';g.textAlign=al;g.textBaseline='alphabetic';g.fillStyle=c;g.fillText(s,0,0);const w=g.measureText(s).width*k;g.restore();return w};
// seal: a cut citrus with the brand across it
export function seal(g,x,y,r,c,ink,rot=-.16){g.save();g.translate(x,y);g.rotate(rot);g.fillStyle=c;g.beginPath();for(let i=0;i<=360;i++){const a=i/360*TAU,q=r*(1+.028*Math.cos(a*16));g[i?'lineTo':'moveTo'](Math.cos(a)*q,Math.sin(a)*q)}g.fill();
 g.strokeStyle=ink;g.lineWidth=r*.035;g.beginPath();g.arc(0,0,r*.86,0,TAU);g.stroke();g.fillStyle=ink;for(let i=0;i<10;i++){const a=i/10*TAU+TAU/20,d=.19;if(Math.abs(Math.sin(a))<.4)continue;g.beginPath();g.moveTo(Math.cos(a)*r*.36,Math.sin(a)*r*.36);g.arc(0,0,r*.76,a-d,a+d);g.closePath();g.fill()}
 g.fillStyle=c;g.fillRect(-r*.84,-r*.3,r*1.68,r*.56);wide(g,'Nalar',0,r*.2,FAT,r*.6,ink,1.1,'center');g.restore()}
const slice=(g,x,y,r,c,c2)=>{g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,TAU);g.fill();g.fillStyle=c2;for(let i=0;i<9;i++){const a=i/9*TAU,m=.27;g.beginPath();g.moveTo(x+Math.cos(a)*r*.14,y+Math.sin(a)*r*.14);g.lineTo(x+Math.cos(a-m)*r*.8,y+Math.sin(a-m)*r*.8);g.quadraticCurveTo(x+Math.cos(a)*r*.98,y+Math.sin(a)*r*.98,x+Math.cos(a+m)*r*.8,y+Math.sin(a+m)*r*.8);g.closePath();g.fill()}};
const pair=(g,x,y,r,c,c2)=>{g.strokeStyle=c2;g.lineWidth=r*.13;g.lineCap='round';for(const s of[-1,1]){g.beginPath();g.moveTo(x+s*r*.95,y);g.quadraticCurveTo(x+s*r*.7,y-r*1.7,x+r*.25,y-r*2.5);g.stroke()}g.fillStyle=c;for(const s of[-1,1]){g.beginPath();g.arc(x+s*r*.95,y+(s>0?r*.3:0),r,0,TAU);g.fill()}g.fillStyle=c2;for(const s of[-1,1]){g.beginPath();g.ellipse(x+s*r*.95-r*.35,y+(s>0?r*.3:0)-r*.35,r*.14,r*.28,.7,0,TAU);g.fill()}};
const blade=(g,x,y,L,a,c)=>{g.save();g.translate(x,y);g.rotate(a);g.fillStyle=c;g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(L*.14,-L*.5,0,-L);g.quadraticCurveTo(-L*.14,-L*.5,0,0);g.fill();g.restore()};
// long pandan leaf that bends to one side
const reed=(g,x,y,L,lean,c)=>{g.fillStyle=c;g.beginPath();g.moveTo(x-46,y);g.bezierCurveTo(x-60,y-L*.5,x+lean*.5-40,y-L*.8,x+lean*1.5,y-L);g.bezierCurveTo(x+lean*.5+60,y-L*.74,x+60,y-L*.45,x+52,y);g.fill()};
export const LW=3328,LH=2352;
export function label(k){const d=DR[k];return canvas(LW,LH,(g,w,h)=>{g.fillStyle=d.bg;g.fillRect(0,0,w,h);
 for(let t=0;t<2;t++){const X=t*w/2-w/4+90;if(d.art==='slice'){slice(g,X+120,1840,560,d.lo,d.bg);slice(g,X+960,420,400,d.hi,d.bg);slice(g,X+1130,1500,210,d.lo,d.bg)}
  if(d.art==='cherry'){pair(g,X+250,1880,300,d.lo,d.hi);pair(g,X+1130,1130,230,d.hi,d.lo);pair(g,X+420,640,170,d.lo,d.hi)}
  if(d.art==='blade')for(let i=0;i<9;i++)reed(g,X+760+(i-4)*46,h+60,1500+((i*7)%5)*190,(i-4)*150,i%2?d.hi:d.lo)}
 for(let i=0;i<150;i++){g.fillStyle=(i%2?d.hi:d.lo)+'aa';g.beginPath();g.arc((i*617)%w,h-((i*i*37)%1500),6+(i*13)%22,0,TAU);g.fill()}
 // the same front twice, so any turn of the can shows a name
 for(const c of[w/2,w,0]){g.save();g.translate(c-150,h-150);g.rotate(-PI/2);
  if(d.one){const s=d.name.join(' ');let z=560;g.font=font(FAT,z);g.letterSpacing=-.02*z+'px';z*=1960/(g.measureText(s).width*1.14);wide(g,s,0,60,FAT,z,d.ink)}
  else d.name.forEach((s,i)=>{let z=400;g.font=font(FAT,z);g.letterSpacing=-.02*z+'px';z=Math.min(430,z*1400/(g.measureText(s).width*1.14));wide(g,s,0,-70+i*330,FAT,z,d.ink)});
  g.restore();const rx=c+(d.one?330:420);seal(g,rx-(d.one?0:20),430,250,d.seal,d.sink);
  if(d.one||1){const x=c+(d.one?170:330)+(d.wx||0);wide(g,'SPARKLING',x,1330,MID,58,d.tag,1.1,'left',.06);wide(g,'MOCKTAIL',x,1396,MID,58,d.tag,1.1,'left',.06);d.with.forEach((s,i)=>wide(g,s,x,1530+i*92,MID,d.ws||84,d.ink,1.05));
   g.save();g.translate(x,1960);g.rotate(-.03);g.fillStyle=d.tag;g.fillRect(-10,-62,380,92);wide(g,'250 ml',14,8,FAT,72,d.sink===d.ink?d.bg:d.sink,1.1);g.restore()}}
})}
const RB=.53,H=2.68,Y0=.15,Y1=2.4;
const alu=()=>mat({color:'#d9dcde',metalness:1,roughness:.24});
export function beads(n,r0=.008,r1=.022,front=true){const g0=new T.SphereGeometry(1,12,6,0,TAU,0,PI/2),P=g0.attributes.position,I=g0.index,pos=[],nor=[],idx=[],q=new T.Quaternion,v=new T.Vector3,up=new T.Vector3(0,1,0),N=new T.Vector3;
 for(let k=0;k<n;k++){const a=front?rr(-PI*.62,PI*.62):rr(0,TAU),y=rr(.2,2.36),s=r0+(r1-r0)*Math.pow(R(),3.2);N.set(Math.sin(a),0,Math.cos(a));q.setFromUnitVectors(up,N);const b=pos.length/3,e=rr(1,1.35);for(let i=0;i<P.count;i++){v.set(P.getX(i)*s,P.getY(i)*s*.55,P.getZ(i)*s*e).applyQuaternion(q);pos.push(v.x+N.x*(RB-.001),v.y+y,v.z+N.z*(RB-.001));v.set(P.getX(i),P.getY(i)*1.6,P.getZ(i)/e).normalize().applyQuaternion(q);nor.push(v.x,v.y,v.z)}for(let i=0;i<I.count;i++)idx.push(I.getX(i)+b)}
 const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('normal',new T.Float32BufferAttribute(nor,3));g.setIndex(idx);return mesh(g,mat({color:'#ffffff',roughness:.02,transmission:1,ior:1.33,thickness:.02}))}
const cache={};
export function can(k,{turn=0,wet=420,open=false}={}){const G=new T.Group,B=new T.Group,m=alu();
 // printed sleeve: straight wall and the start of the neck
 const pr=[[RB,Y0]];for(let i=1;i<=30;i++)pr.push([RB,Y0+(Y1-Y0)*i/30]);const g=lathe(pr,220),p=g.attributes.position,u=g.attributes.uv;for(let i=0;i<p.count;i++)u.setY(i,(p.getY(i)-Y0)/(Y1-Y0));
 const L=cache[k]??=label(k);B.add(mesh(g,mat({map:L,color:'#cbcbcb',roughness:.32,metalness:.12,clearcoat:.55,clearcoatRoughness:.12})));
 B.add(mesh(lathe(prof([[.36,.03],[.385,0,.012],[.41,.025,.02],[RB-.004,.125,.06],[RB,Y0]],10),200),m));
 B.add(mesh(lathe(prof([[RB,Y1],[RB-.002,Y1+.03,.04],[.478,2.575,.05],[.472,2.61]],12),200),m));
 // rolled rim and lid
 B.add(mesh(lathe(prof([[.468,2.6],[.492,2.608,.012],[.494,H,.016],[.455,H,.016],[.44,2.585,.03],[.405,2.56,.02],[.395,2.6,.02],[0,2.6]],10),200),m));
 const s=new T.Shape();for(let i=0;i<=60;i++){const a=i/60*TAU,x=Math.cos(a)*.105,y=Math.sin(a)*.17*(1-.12*Math.sin(a));s[i?'lineTo':'moveTo'](x,y)}const o=new T.Path;o.absellipse(0,-.07,.058,.055,0,TAU,true);s.holes.push(o);
 const tab=mesh(new T.ExtrudeGeometry(s,{depth:.014,bevelEnabled:true,bevelSize:.007,bevelThickness:.006,bevelSegments:3,curveSegments:30}),mat({color:DR[k].tag,metalness:.75,roughness:.28}),[0,2.612,-.085],[-PI/2,0,0]);B.add(tab);B.add(mesh(new T.CylinderGeometry(.03,.034,.02,30),m,[0,2.63,.02]));
 const mouth=mesh(new T.TorusGeometry(.14,.007,8,60),mat({color:open?'#222':'#b9bdc0',metalness:1,roughness:.3}),[0,2.602,.2],[PI/2,0,0]);mouth.scale.set(1.05,.85,1);B.add(mouth);if(open){const q=mesh(new T.CircleGeometry(.138,50),mat({color:'#0c0d0d',roughness:.4}),[0,2.606,.2],[-PI/2,0,0]);q.scale.set(1.05,.85,1);B.add(q)}
 B.rotation.y=PI+turn;G.add(B);if(wet)G.add(beads(wet));return G}
// cut fruit: skin colour, pith, flesh
export function citrus(r,skin,pith,flesh,deep,light,n=10){const G=new T.Group,face=b=>(c,w)=>{const m=w/2;c.fillStyle=b?'#777':skin;c.fillRect(0,0,w,w);c.fillStyle=b?'#999':pith;c.beginPath();c.arc(m,m,m*.94,0,7);c.fill();for(let i=0;i<n;i++){const a0=i/n*TAU+.03,a1=(i+1)/n*TAU-.03,q=m*.86,d=(a0+a1)/2,x=m+Math.cos(d)*m*.07,y=m+Math.sin(d)*m*.07;c.save();c.beginPath();c.moveTo(x,y);c.lineTo(m+Math.cos(a0)*q*.93,m+Math.sin(a0)*q*.93);c.quadraticCurveTo(m+Math.cos(a0)*q,m+Math.sin(a0)*q,m+Math.cos(a0+.08)*q,m+Math.sin(a0+.08)*q);c.arc(m,m,q,a0+.08,a1-.08);c.quadraticCurveTo(m+Math.cos(a1)*q,m+Math.sin(a1)*q,m+Math.cos(a1)*q*.93,m+Math.sin(a1)*q*.93);c.closePath();c.fillStyle=b?'#808080':flesh;c.fill();c.clip();
   for(let k=0;k<190;k++){const a=rr(a0,a1),D=rr(.12,.88)*m;c.save();c.translate(m+Math.cos(a)*D,m+Math.sin(a)*D);c.rotate(a);const v=R();c.globalAlpha=b?.3:.42;c.fillStyle=b?(v<.5?'#000':'#fff'):v<.5?light:deep;c.beginPath();c.ellipse(0,0,rr(.06,.15)*m,m*.013,0,0,7);c.fill();c.restore()}c.restore()}};
 G.add(mesh(new T.CircleGeometry(r*.987,140),mat({map:canvas(1400,1400,face(0)),normalMap:normalFrom(1024,1024,face(1),2),roughness:.16,clearcoat:.8,clearcoatRoughness:.08}),[0,0,.002]));
 G.add(mesh(new T.SphereGeometry(r,110,70,0,TAU,0,PI/2),mat({color:skin,roughness:.4,clearcoat:.25,normalMap:normalFrom(1024,1024,(c,w,h)=>noise(c,w,h,[[7000,2,5,.4]]),1.3)}),[0,0,0],[-PI/2,0,0]));return G}
// a thin round slice, edge included
export function disc(r,t,...c){const G=new T.Group,a=citrus(r,...c),f=a.children[0];f.position.z=t/2+.002;const b=f.clone();b.rotation.y=PI;b.position.z=-t/2-.002;G.add(f,b,mesh(new T.CylinderGeometry(r,r,t,120,1,true),mat({color:c[0],roughness:.4}),[0,0,0],[PI/2,0,0]));return G}
export const ORANGE=['#f08a14','#fdebc6','#f57c08','#d85a00','#ffc05a'],LEMON=['#f6c915','#fdf4cf','#f7d94c','#e0b01e','#fff1a0'],LIME=['#5f9a17','#eef3c4','#b2d238','#86b01c','#e6f29a'],BLOOD=['#e0531a','#fbd9b4','#c81e2a','#8a0a1c','#f2604a'];
export function cherry(r=.2,c='#a80420'){const pts=[];for(let i=0;i<=70;i++){const t=i/70*PI,k=Math.sin(t)*r*(1+.05*Math.sin(t)),y=-Math.cos(t)*r*.94;pts.push([Math.max(0,k),y-(i>58?Math.pow((i-58)/12,2)*r*.2:0)])}const G=new T.Group;G.add(mesh(lathe(pts,90),mat({color:c,roughness:.1,clearcoat:1,clearcoatRoughness:.04}),[0,r*.94,0]));
 const cu=new T.CatmullRomCurve3([[0,r*1.6,0],[r*.1,r*2.6,0],[r*.5,r*3.8,.05*r],[r*1.2,r*4.7,0]].map(a=>new T.Vector3(...a)));G.add(mesh(new T.TubeGeometry(cu,40,r*.045,10),mat({color:'#6f8f2a',roughness:.5})));return G}
// flat printed board
export const sheetOf=(w,h,cw,ch,f,o={})=>mesh(new T.PlaneGeometry(w,h),mat({map:canvas(cw,ch,f),roughness:.55,...o}));
export { wide, slice, pair, blade, FAT, MID, RB, H };
