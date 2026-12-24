// Example set. Copy its shape: import from ../kit.js, define objects, then boot({ '<name>': scene, ... }).
import { T, RoundedBoxGeometry, mat, mesh, lathe, prof, canvas, text, SANS, plinth, orange, drops, boot } from '../kit.js';
function serum(){const G=new T.Group();
 const glass=mat({color:0xffffff,roughness:.02,transmission:1,ior:1.5,attenuationColor:new T.Color('#c4560a'),attenuationDistance:.22,thickness:1});
 const o=prof([[0,0],[.5,0,.07],[.5,1.22,.2],[.2,1.3,.05],[.2,1.52]]), i=prof([[.15,1.52],[.15,1.27,.05],[.44,1.17,.17],[.44,.09,.06],[0,.09]]);
 G.add(mesh(lathe([...o,...i]),glass));
 G.add(mesh(lathe([...prof([[0,.095],[.435,.095,.055],[.435,.98]]),[0,.98]]),mat({roughness:0,transmission:1,ior:1.34,attenuationColor:new T.Color('#f0a030'),attenuationDistance:1.2,thickness:1})));
 G.add(mesh(lathe(prof([[0,.2],[.03,.2],[.055,.4,.05],[.055,1.5]])),mat({roughness:.02,transmission:1,ior:1.45,thickness:.1})));
 // ribbed collar
 const cg=new T.CylinderGeometry(.27,.27,.34,360,1,true),p=cg.attributes.position;for(let k=0;k<p.count;k++){const a=Math.atan2(p.getZ(k),p.getX(k)),q=1+.014*Math.cos(a*60);p.setX(k,p.getX(k)*q);p.setZ(k,p.getZ(k)*q)}cg.computeVertexNormals();
 const white=mat({color:'#f3eee6',roughness:.32});G.add(mesh(cg,white,[0,1.53,0]));
 G.add(mesh(lathe(prof([[.268,0],[.268,.03,.025],[.14,.03]])),white,[0,1.7,0]));G.add(mesh(new T.CylinderGeometry(.268,.268,.004,120),white,[0,1.36,0]));
 G.add(mesh(lathe(prof([[.15,1.72],[.16,1.8,.03],[.135,1.86,.04],[.15,2.2,.12],[.1,2.32,.08],[0,2.33]],14)),mat({color:'#efe8dc',roughness:.5})));
 const lab=canvas(2048,1360,(g,w,h)=>{g.fillStyle='#f8f3ea';g.fillRect(0,0,w,h);const x=560;
  text(g,'Nalar',x,300,`500 210px "Didot","Bodoni 72",serif`,'#4a2c14','2px');g.fillStyle='#d9701a';g.fillRect(x,370,120,8);
  text(g,'Serum',x,640,`600 170px ${SANS}`,'#3a2412');text(g,'Vitamin C',x,840,`600 170px ${SANS}`,'#3a2412');text(g,'30 ml',x,1190,`500 66px ${SANS}`,'#6b4a30','2px')});
 const a=2.7;G.add(mesh(new T.CylinderGeometry(.506,.506,.84,160,1,true,-a/2,a),mat({map:lab,roughness:.62,side:T.DoubleSide}),[0,.55,0]));return G}


boot({
 'example-1':{wall:'#e9b98a',build(S){S.add(plinth(1.15,.42,'#f0dcc2'));const b=serum();b.position.set(-.08,.42,.1);b.rotation.y=.12;S.add(b);const o=orange();o.position.set(.72,.9,-.42);o.rotation.set(-.12,-.25,0);S.add(o);drops(S,0,[[-.75,1.75,.16],[-.45,1.98,.08]])}},
 'example-2':{wall:'#8fc3cf',cam:[0,3.6,7.6],look:[0,.4,0],build(S){S.add(plinth(1.15,.42,'#f0dcc2'))}},
});
