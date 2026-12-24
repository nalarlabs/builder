// Layout study "assembly": coffee bags, red cloth still lifes, cut-outs, cafe fronts, two cupping corners.
import { T, SIZE, mat, mesh, canvas, R, rr, boot } from '../kit.js';
import * as M from '../models/ref-slow-pour.js';
const put=(S,o,x,y,z,ry=0,s=1,rx=0)=>{o.position.set(x,y,z);o.rotation.set(rx,ry,0);o.scale.multiplyScalar(s);S.add(o);return o};
const TA=5*Math.PI/180;
const bump=(x,z,a,b,r)=>Math.exp(-((x-a)**2+(z-b)**2)/(r*r));
boot({
 // cream wall, white table, bags standing right, room for words left
 'ref-slow-pour-hero-wide':{wall:'#f2e2cf',backdrop:false,leaves:false,cam:[0,3.27,17],look:[0,1.18,0],fov:23,focus:[2,1.4,.6],fStop:5,sun:[-1.3,1.5,1.5],sunPower:150,fill:.98,exposure:.92,build(S){
  S.add(mesh(new T.PlaneGeometry(60,30),mat({color:'#f3e1cb',roughness:.95}),[0,10,-3]));S.add(mesh(new T.PlaneGeometry(60,24),mat({color:'#f2f3f5',roughness:.8}),[0,0,6],[-Math.PI/2,0,0]));
  put(S,M.bag({strip:'#3f6896',tip:'#3f6896',ink:'#eef3f8',words:['Selected','Espresso']}),1.58,0,1.3,.04,.72);put(S,M.bag({strip:'#3f6896',tip:'#3f6896',ink:'#eef3f8',words:['Selected','Filter']}),2.24,0,.55,-.02,.72);put(S,M.bag({strip:'#f6f3ee',tip:'#7a5b1c',words:['House','Espresso']}),2.86,0,-.2,-.03,.72);
  put(S,M.notebook(),3.84,0,.8,-.04,.78)}},
 // dark red cloth: box, cup on stone, folded towels
 'ref-slow-pour-red-wide':{wall:'#050201',backdrop:false,leaves:false,cam:[0,2.3,15],look:[0,1.72,0],fov:23,focus:[2,1,.8],fStop:4,sun:[1.5,1.15,.9],sunPower:560,fill:.1,exposure:.95,build(S){
  S.add(M.drapes({color:'#7a3518',seed:1.4,calm:(x,z)=>Math.min(1,bump(x,z,.7,.6,1.7)+bump(x,z,3,.6,1.3)+bump(x,z,2.3,2.1,1.3))}));
  put(S,M.blackBox(2.5,1.75,.7,.15),1.0,-.03,.35,.14);put(S,M.bx(.95,.95,.95,mat({color:'#a99f92',roughness:.9})),3.2,-.02,.2,-.3);put(S,M.bx(1.05,.34,1.05,mat({color:'#2b2623',roughness:.7})),3.15,.93,.2,.2);put(S,M.cup({color:'#ece4d8',r:.52,h:1.08}),3.15,1.27,.2);
  put(S,M.towels(),2.35,.0,2.0,-.2,.85)}},
 // two chocolate boxes on the same cloth
 'ref-slow-pour-1':{wall:'#050201',backdrop:false,leaves:false,cam:[0,2.5,13],look:[0,1.3,0],fov:30,focus:[0,1.1,.7],fStop:4,sun:[-1.5,1.3,.95],sunPower:620,fill:.15,exposure:1.05,seed:11,build(S){
  S.add(M.drapes({color:'#7a3518',seed:2.6,back:-2.1,calm:(x,z)=>Math.min(1,bump(x,z,-.8,-.4,1.2)+bump(x,z,.8,.9,1.2))}));
  put(S,M.choc('Dark','Sea Salt','#1f1a19','#3c2c29'),-.92,.14,-.5,.26,1,-.2).rotation.z=.075;put(S,M.choc('Milk','Original','#2a1a1b','#6e2f33'),.6,.04,.85,-.18,1,-.13).rotation.z=.03}},
 // the black box alone, with room around it
 'ref-slow-pour-2':{wall:'#050201',backdrop:false,leaves:false,cam:[0,2.5,13],look:[0,1.15,0],fov:23,focus:[0,1,.6],fStop:4,sun:[1.2,1.2,1.2],sunPower:560,fill:.13,exposure:1,seed:5,build(S){
  S.add(M.drapes({color:'#7a3518',seed:3.7,back:-2.1,calm:(x,z)=>Math.min(1,bump(x,z,-.5,.4,1.5)+bump(x,z,.5,.4,1.5))}));
  put(S,M.blackBox(2.45,1.75,.7,.15),0,-.02,.3,.16)}},
 // everything on flat green, cut out later. top: bags, bottom: tools
 'ref-slow-pour-cut-wide':{wall:'#00ff00',backdrop:false,leaves:false,cam:[0,Math.sin(TA)*70,Math.cos(TA)*70],look:[0,0,0],fov:6.55,focus:[0,0,0],fStop:900,sun:[-1.2,1.5,1.6],sunPower:260,fill:.86,exposure:.8,build(S){const X=[-4.75,-2.37,0,2.37,4.75];
  [['#f6f3ee','#e07a1f','House','Espresso'],['#f6f3ee','#dcae6e','House','Blend'],['#f6f3ee','#2c1a14','House','Decaf'],['#3f6896','#3f6896','Selected','Filter'],['#7c2f26','#7c2f26','New','Release']].forEach(([a,b,c,d],i)=>put(S,M.bag({strip:a,tip:b,ink:i>2?'#f4efe8':'#3a332c',words:[c,d]}),X[i],-.2,0,0,1.32));
  const y=-3.9;put(S,M.wblock(1.9,.72,1.3,'#cfa06c','#8f5f34'),X[0],y,0,.12);put(S,M.dripper(),X[0]-.08,y+.72,0,.2,1.35);
  put(S,M.wblock(1.75,.62,1.2,'#ecd9b8','#c4a274'),X[1],y,0,-.06);put(S,M.cup({color:'#a87c4f',r:.52,h:.98,foot:.68,speck:true,coffee:'#2a130a'}),X[1],y+.62,0,0,1.4);
  put(S,M.wblock(1.5,1.0,1.1,'#d9b080','#a87645'),X[2],y,0,.1);put(S,M.papers(),X[2]+.0,y+1.0,0,.12,1.35);
  put(S,M.carafe(),X[3],y,0,0,1.85);
  put(S,M.box(1.75,2.15,.75,'#eceae8',(g,W,H)=>{g.fillStyle='#eceae8';g.fillRect(0,0,W,H);g.save();g.translate(W*.42,H*.24);g.rotate(Math.PI/2);g.font=`400 280px Cochin,${M.SER}`;g.fillStyle='#171514';g.fillText('Nalar',0,0);g.restore();g.fillStyle='#171514';g.font=`400 62px ${M.GRO}`;g.fillText('Single origin',W*.08,H*.09);g.fillText('10 drip coffee bags',W*.08,H*.94)}),X[4],y,0,.12,1.15)}},
 // six cafe fronts in one picture, two rows of three
 'ref-slow-pour-cafes-wide':{wall:'#cfd4d4',backdrop:false,leaves:false,cam:[0,Math.sin(.13)*62+.1,Math.cos(.13)*62],look:[0,.1,0],fov:7.7,focus:[0,0,0],fStop:900,sun:[-1.3,.8,1.5],sunPower:420,fill:.5,exposure:.78,build(S){const L=[
  {wall:'#d9d6cc',frame:'#1f2b2a',sign:'CORNER COFFEE',signBg:'#1f2b2a',seats:1,plant:1},{wall:'#caa777',kind:'tile',frame:'#17130f',sign:'kopi pagi',signBg:'#17130f',seats:0,awn:null,warm:'#ffc27a',floor:'#b9a88e'},{wall:'#e7dfcf',frame:'#8a6a45',sign:'Morning Bakery',serif:1,signInk:'#3a2c20',seats:1,seat:'#b98a58',awn:'#e9c9bd',awn2:'#f6efe4',plant:1},
  {wall:'#1f3350',kind:'plaster',frame:'#14243a',sign:'COFFEE',signBg:'#14243a',letters:1,seats:2,seat:'#8b7a5c',door:1},{wall:'#7d4a38',kind:'brick',frame:'#141311',sign:'Slow Corner',serif:1,signBg:'#1a1613',seats:1,awn:'#a3222a',plant:2},{wall:'#8d9496',kind:'brick',frame:'#22282b',sign:'THE YARD',signBg:'#e9e4d8',signInk:'#22282b',seats:2,door:0,floor:'#8a7a70'}];
  L.forEach((o,i)=>{const G=M.cafe(o);G.position.set((i%3-1)*4.2,i<3?.62:-3.72,0);S.add(G)})}},
 // left: cupping table by a bright window. right: cup and jug in dark olive
 'ref-slow-pour-pair-wide':{wall:'#17150d',backdrop:false,leaves:false,cam:[0,2.5,13],look:[0,1.5,0],fov:22,focus:[0,1,1],fStop:1.5,sun:[-1.5,1.0,1.0],sunPower:360,fill:.2,exposure:.95,bounces:7,build(S){
  S.add(mesh(new T.BoxGeometry(.05,12,16),mat({color:'#17150d',roughness:1}),[0,4,3-.2]));
  const wood=mat({map:M.rep(M.birch('#a8713c','#5b3416'),2,2),roughness:.45});
  S.add(mesh(new T.BoxGeometry(8,.2,6),wood,[-4.05,-.1,1.5]));
  S.add(mesh(new T.PlaneGeometry(12,9),mat({color:'#8a6a44',roughness:1}),[-6.05,4,-5]));for(const [x,w] of [[-5.1,1.05],[-3.7,1.05],[-1.0,.8]]){S.add(mesh(new T.PlaneGeometry(w,4.6),mat({color:'#000000',emissive:new T.Color('#ffe2ae'),emissiveIntensity:3.2}),[x,3.1,-4.9]));for(const y of [1.6,3.1,4.6])S.add(mesh(new T.BoxGeometry(w,.09,.1),mat({color:'#5b4228'}),[x,y,-4.8]))}
  S.add(mesh(new T.BoxGeometry(5,.12,.6),mat({color:'#6e4a28'}),[-2.6,1.0,-4]));for(let i=0;i<11;i++)S.add(mesh(new T.CylinderGeometry(rr(.1,.2),rr(.1,.2),rr(.3,.8),24),mat({color:['#c9762e','#8e3110','#e9dfca','#58603c','#d9a35a'][i%5],roughness:.4}),[-4.9+i*.42,1.4,-4]));
  [[-3.3,.6],[-2.1,.75],[-.95,.55],[-2.75,2.0],[-1.45,2.1]].forEach(([x,z],i)=>put(S,M.cup({color:'#efe8dc',r:.46,h:.62,foot:.72,coffee:i%2?'#3a1a0c':'#4b2612',rough:.3}),x*.92-.25,0,z,0,.8));put(S,M.spoon(1.3),-2.9,0,3.0,.5);put(S,M.jug({color:'#d8cdb9',s:.95}),-3.6,0,-.7,.3);put(S,M.bag({strip:'#f6f3ee',tip:'#e07a1f'}),-.95,0,-1.0,-.1,.72);
  S.add(mesh(new T.PlaneGeometry(14,12),mat({color:'#38331d',roughness:1}),[7.05,5,-3.2]));S.add(mesh(new T.PlaneGeometry(14,16),mat({color:'#3d371f',roughness:.95}),[7.05,0,3],[-Math.PI/2,0,0]));S.add(mesh(new T.PlaneGeometry(3,3),mat({color:'#000000',emissive:new T.Color('#fff0d8'),emissiveIntensity:3.4}),[5.2,5.5,6.5],[2.2,0,0]));
  const st=mat({color:'#a89d8e',roughness:.95});put(S,M.bx(3.4,.75,1.5,st),2.95,0,.1,-.42);put(S,M.cup({color:'#d3cabd',r:.68,h:.98,wide:1,foot:.8,coffee:'#321408',rough:.7}),2.25,.75,.35);put(S,M.jug({color:'#8e867a',s:1.02}),.72,0,1.55,.5)}},
 // the bar at the roastery: small espresso machine, cups on top, dripper, bags, window behind
 'ref-slow-pour-bar-wide':{wall:'#6e5436',backdrop:false,leaves:false,cam:[.3,2.35,13],look:[0,1.3,0],fov:22,focus:[-.6,1,.6],fStop:2.2,sun:[-1.5,1.05,1.1],sunPower:360,fill:.17,exposure:.86,bounces:6,seed:21,build(S){
  const wood=mat({map:M.rep(M.birch('#a8713c','#5b3416'),2,2),roughness:.45}),steel=mat({color:'#cfcdc8',roughness:.24,metalness:1}),dark=mat({color:'#191715',roughness:.5}),handle=mat({color:'#6b3d1f',roughness:.45});
  S.add(mesh(new T.BoxGeometry(16,.2,5),wood,[0,-.1,1.2]));S.add(mesh(new T.PlaneGeometry(22,12),mat({color:'#8a6a44',roughness:1}),[0,4,-5]));
  for(const x of [-5.2,-3.7,3.6,5.1]){S.add(mesh(new T.PlaneGeometry(1.25,4.8),mat({color:'#000000',emissive:new T.Color('#ffe2ae'),emissiveIntensity:2.6}),[x,3.2,-4.9]));for(const y of [1.7,3.2,4.7])S.add(mesh(new T.BoxGeometry(1.25,.09,.1),mat({color:'#5b4228'}),[x,y,-4.8]))}
  for(const y of [1.35,2.55]){S.add(mesh(new T.BoxGeometry(5.2,.1,.6),mat({color:'#6e4a28'}),[0,y,-4.2]));for(let i=0;i<11;i++){const h=rr(.35,.75),r=rr(.12,.19);S.add(mesh(new T.CylinderGeometry(r,r,h,28),mat({color:['#c9762e','#8e3110','#e9dfca','#58603c','#d9a35a'][(i+(y>2?2:0))%5],roughness:.4}),[-2.3+i*.46,y+.05+h/2,-4.2]))}}
  // machine: body, face, two groups with handles, drip tray, wand, cups on top
  const m=new T.Group();m.add(M.bx(2.9,.34,1.75,steel,[0,.12,0],[0,0,0],.05));m.add(M.bx(2.9,1.15,.8,dark,[0,.44,-.45],[0,0,0],.05));m.add(M.bx(3.0,.62,1.6,mat({color:'#ece4d6',roughness:.35,clearcoat:.4}),[0,1.42,0],[0,0,0],.12));m.add(M.bx(2.7,.05,1.35,dark,[0,.455,.12]));m.add(M.bx(2.8,.06,1.4,steel,[0,2.04,-.02]));
  for(const x of [-1.2,1.2])for(const z of [-.6,.6])m.add(mesh(new T.CylinderGeometry(.08,.08,.14,24),dark,[x,.07,z]));
  for(const x of [-.72,.62]){m.add(mesh(new T.CylinderGeometry(.27,.27,.24,48),steel,[x,1.32,.42]));m.add(mesh(new T.CylinderGeometry(.24,.2,.16,48),steel,[x,1.13,.42]));m.add(mesh(new T.CylinderGeometry(.045,.05,.3,20),steel,[x,1.13,.78],[Math.PI/2,0,0]));m.add(mesh(new T.CapsuleGeometry(.075,.42,8,24),handle,[x,1.1,1.16],[Math.PI/2-.08,0,0]));m.add(mesh(new T.CylinderGeometry(.03,.03,.12,16),steel,[x,1.0,.42]));const c=M.cup({color:'#efe8dc',r:.24,h:.34,foot:.7,coffee:'#3a1a0c'});c.position.set(x,.51,.42);m.add(c);m.add(mesh(new T.CylinderGeometry(.09,.09,.07,32),dark,[x,1.73,.83],[Math.PI/2,0,0]))}
  m.add(mesh(new T.CylinderGeometry(.03,.025,.95,16),steel,[1.38,.98,.72],[.12,0,.1]));m.add(mesh(new T.CylinderGeometry(.17,.17,.05,40),steel,[0,1.74,.81],[Math.PI/2,0,0]));m.add(mesh(new T.CylinderGeometry(.14,.14,.02,40),mat({color:'#f4efe4',roughness:.5}),[0,1.74,.84],[Math.PI/2,0,0]));m.add(mesh(new T.BoxGeometry(.015,.11,.01),dark,[.02,1.77,.856],[0,0,-.6]));
  for(let i=0;i<6;i++){const c=M.cup({color:i%3==1?'#a87c4f':'#efe8dc',r:.23,h:.33,foot:.7});c.position.set(-1.1+i*.44,2.1,i%2?-.25:.15);m.add(c)}
  put(S,m,-.55,0,.1,.16);
  put(S,M.wblock(1.15,.5,.9,'#cfa06c','#8f5f34'),2.05,0,.7,-.12);put(S,M.dripper(),2.02,.5,.7,.3,.8);put(S,M.bag({strip:'#f6f3ee',tip:'#e07a1f'}),2.95,0,-.45,-.1,.66);put(S,M.bag({strip:'#7c2f26',tip:'#7c2f26',ink:'#f4efe8',words:['New','Release']}),3.62,0,-.95,-.04,.66);
  put(S,M.jug({color:'#d8cdb9',s:.62}),-2.65,0,.95,.5);put(S,M.cup({color:'#efe8dc',r:.4,h:.54,foot:.72,coffee:'#3a1a0c'}),-3.45,0,1.35);put(S,M.towels(),-3.5,0,-.2,.25,.5)}},
});
