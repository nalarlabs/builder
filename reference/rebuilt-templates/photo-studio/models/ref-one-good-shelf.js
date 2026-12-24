// Perforated aluminium rack: plates, steel rods, flange nuts, cap nuts and hexagon feet. Sizes in millimetres, scaled down by `scale`.
// Used by sets/ref-one-good-shelf.js (photos) and by sites/one-good-shelf/rack-src.js (live 3D), so both show the same product.
export function rackKit(T){
 const cache={},once=(k,f)=>cache[k]||(cache[k]=f());
 const hexShape=r=>{const s=new T.Shape();for(let i=0;i<6;i++){const a=i/6*Math.PI*2;s[i?'lineTo':'moveTo'](Math.cos(a)*r,Math.sin(a)*r)}s.closePath();return s};
 const up=g=>{g.rotateX(-Math.PI/2);return g};
 const holesAt=(w,d,step=36,edge=17)=>{const nx=Math.round((w-2*edge)/step),nz=Math.round((d-2*edge)/step),a=[];for(let i=0;i<=nx;i++)for(let j=0;j<=nz;j++)a.push([-w/2+edge+i*(w-2*edge)/nx,-d/2+edge+j*(d-2*edge)/nz,(i===0||i===nx)&&(j===0||j===nz)]);return a};
 const plateGeo=(w,d,solid,seg=24)=>once(['p',w,d,solid,seg].join(),()=>{const s=new T.Shape(),r=7,x=w/2,y=d/2;s.moveTo(-x+r,-y);s.lineTo(x-r,-y);s.quadraticCurveTo(x,-y,x,-y+r);s.lineTo(x,y-r);s.quadraticCurveTo(x,y,x-r,y);s.lineTo(-x+r,y);s.quadraticCurveTo(-x,y,-x,y-r);s.lineTo(-x,-y+r);s.quadraticCurveTo(-x,-y,-x+r,-y);
  for(const [hx,hz,c] of holesAt(w,d))if(!solid||c){const h=new T.Path();h.absarc(hx,hz,c?4.6:5.4,0,Math.PI*2,true);s.holes.push(h)}
  const g=new T.ExtrudeGeometry(s,{depth:2.7,bevelEnabled:true,bevelThickness:.4,bevelSize:.4,bevelOffset:-.4,bevelSegments:2,curveSegments:seg});const uv=g.attributes.uv,p=g.attributes.position;for(let i=0;i<uv.count;i++)uv.setXY(i,p.getX(i)/400,p.getY(i)/400);return up(g)});
 const lathe=(pts,n=40)=>new T.LatheGeometry(pts.map(p=>new T.Vector2(...p)),n);
 const nutGeo=(h,r=7.5)=>once('n'+h+r,()=>{const g=new T.ExtrudeGeometry(hexShape(r-.5),{depth:h-1,bevelEnabled:true,bevelThickness:.5,bevelSize:.5,bevelSegments:2});g.translate(0,0,.5);return up(g)});
 const domeGeo=()=>once('dome',()=>{const p=[];for(let i=0;i<=16;i++){const a=i/16*Math.PI/2;p.push([Math.max(.001,Math.cos(a)*6),5+Math.sin(a)*6.4])}return lathe([[6,0],...p])});
 const flangeGeo=()=>once('fl',()=>lathe([[4,0],[9.6,0],[10,.5],[9.8,1.3],[7,2.1],[4,2.1]]));
 // rod with real screw rings at both ends and wherever a plate sits
 const rodGeo=(L,marks=[])=>once('r'+L+marks,()=>{const p=[[.001,0]],P=1.25,at=y=>y<34||y>L-34||marks.some(m=>Math.abs(y-m)<26);let y=0;while(y<L){if(at(y)){p.push([3.45,y],[4,y+P/2]);y+=P}else{p.push([4,y]);let e=y;while(e<L&&!at(e))e+=P;p.push([4,e]);y=e+.01}}p.push([3.45,L],[.001,L]);const g=lathe(p,20);g.computeVertexNormals();return g});
 const mk=(g,m)=>{const x=new T.Mesh(g,m);x.castShadow=x.receiveShadow=true;return x};
 const cap=m=>{const G=new T.Group();G.add(mk(nutGeo(6.2),m),mk(domeGeo(),m));return G};
 const flange=m=>{const G=new T.Group(),n=mk(nutGeo(7),m);n.position.y=1.8;G.add(mk(flangeGeo(),m),n);return G};
 const foot=m=>mk(nutGeo(30,8),m);
 // ys: height of every plate, lowest first. open: how far things are pulled apart (0 = built, 1 = apart)
 function rack({w=400,d=300,h=310,levels=2,solid=true,alu,steel,scale=.01,seg}){
  const G=new T.Group(),top=h-13,ys=[];for(let i=0;i<levels;i++)ys.push(31+(top-31)*i/(levels-1));
  const parts={plates:[],rods:[],caps:[],nuts:[],feet:[]},add=(l,o,x,y,z,extra={})=>{o.position.set(x,y,z);o.userData={x,y,z,...extra};l.push(o);G.add(o);return o};
  ys.forEach((y,i)=>add(parts.plates,mk(plateGeo(w,d,solid&&i===0,seg),alu),0,y,0,{level:i}));
  for(const sx of [-1,1])for(const sz of [-1,1]){const x=sx*(w/2-17),z=sz*(d/2-17);
   add(parts.rods,mk(rodGeo(h-7,ys.slice(1,-1).map(y=>Math.round(y-2))),steel),x,2,z);add(parts.feet,foot(steel),x,.5,z);
   ys.forEach((y,i)=>{if(i<levels-1)add(parts.nuts,flange(steel),x,y+3.5,z,{level:i});if(i){const n=flange(steel);n.rotation.x=Math.PI;add(parts.nuts,n,x,y,z,{level:i})}});
   add(parts.caps,cap(steel),x,top+3.5,z)}
  G.scale.setScalar(scale);G.userData={parts,ys,h,w,d};return G}
 return {rack,plateGeo,rodGeo,cap,flange,foot,mk,holesAt}}
