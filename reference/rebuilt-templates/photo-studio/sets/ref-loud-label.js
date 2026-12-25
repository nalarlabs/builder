// ref-loud-label: records, tapes and merch on white (2 sheets), a sheet of coloured squares, two microphones on a painted blue wall, a red turntable, an empty stage
import { T, RoundedBoxGeometry, mat, mesh, normalFrom, noise, canvas, R, rr, boot } from '../kit.js';
import { hangingTee } from '../models/clothes.js';
import { cap, foldedHoodie, tote, sock } from '../models/street-extra.js';
import { headset, panel } from '../models/gadgets-extra.js';
import { sky } from '../models/ref-low-light.js';
import * as M from '../models/ref-loud-label.js';
// Render the hero first: in the first scene of a run, everything with a clear coat (records, covers) comes out black.
const PI=Math.PI,{FAT,CON,SER,SCR,IMP,fitText,record,gatefold,sleeve,cassette,cd,pin,splash}=M,G0=()=>new T.Group();
/* ---- cover drawings, all our own ---- */
const crown=(g,w)=>{const q=g.createRadialGradient(w/2,w*.55,w*.05,w/2,w*.55,w*.75);q.addColorStop(0,'#c99a3a');q.addColorStop(1,'#6f4a10');g.fillStyle=q;g.fillRect(0,0,w,w);for(let i=0;i<4000;i++){g.fillStyle=`rgba(${R()<.5?'60,35,0':'255,220,130'},${R()*.12})`;g.beginPath();g.arc(R()*w,R()*w,rr(1,9),0,7);g.fill()}
 g.fillStyle='#231503';g.beginPath();g.roundRect(w*.27,w*.42,w*.46,w*.36,w*.05);g.fill();g.fillStyle='#e8bd55';for(let i=0;i<9;i++)g.fillRect(w*(.3+i*.046),w*.46,w*.02,w*.17);g.beginPath();g.arc(w*.38,w*.71,w*.035,0,7);g.arc(w*.62,w*.71,w*.035,0,7);g.fill();g.strokeStyle='#231503';g.lineWidth=w*.022;g.beginPath();g.moveTo(w*.66,w*.42);g.lineTo(w*.8,w*.2);g.stroke();
 fitText(g,'Monsun Radio',w/2,w*.17,w*.6,SCR,700,'#fff6df');fitText(g,'NIGHT ON THE LONG WAVE',w/2,w*.9,w*.66,SER,700,'#fff0c4')};
const sun=(a,b,c,n,t)=>(g,w)=>{g.fillStyle=a;g.fillRect(0,0,w,w);g.fillStyle=b;g.beginPath();g.arc(w/2,w*.5,w*.33,0,7);g.fill();g.fillStyle=a;for(let i=0;i<6;i++)g.fillRect(0,w*(.5+i*.06),w,w*(.008+i*.006));fitText(g,n,w/2,w*.14,w*.84,FAT,900,c);fitText(g,t,w/2,w*.95,w*.5,CON,600,c)};
const wild=(g,w)=>{g.fillStyle='#d8322a';g.fillRect(0,0,w,w);const C=['#0d5a4a','#f3b52e','#12224d','#f7e9cf','#ef6a3a'];for(let i=0;i<34;i++){g.fillStyle=C[i%5];g.beginPath();const x=R()*w,y=R()*w,r=rr(w*.04,w*.16);for(let k=0;k<9;k++){const a=k/9*PI*2;g[k?'lineTo':'moveTo'](x+Math.cos(a)*r*(k%2?1:.45),y+Math.sin(a)*r*(k%2?1:.45))}g.fill()}g.fillStyle='#12224d';g.fillRect(0,w*.36,w,w*.27);fitText(g,'PASAR 88',w/2,w*.565,w*.86,IMP,400,'#f3b52e')};
const type=(a,b,t,s)=>(g,w)=>{g.fillStyle=a;g.fillRect(0,0,w,w);t.forEach((x,i)=>fitText(g,x,w*.06,w*(.3+i*.2),w*.88*Math.min(1,x.length/7),FAT,900,b,'left'));g.font=`600 ${w*.04}px ${CON}`;g.textAlign='left';g.fillText(s,w*.065,w*.94)};
const moon=(g,w)=>{const q=g.createLinearGradient(0,0,0,w);q.addColorStop(0,'#0c1233');q.addColorStop(.6,'#5b2f7a');q.addColorStop(1,'#f0764d');g.fillStyle=q;g.fillRect(0,0,w,w);g.fillStyle='#ffe9c9';g.beginPath();g.arc(w*.66,w*.36,w*.13,0,7);g.fill();g.fillStyle='#120b22';for(let i=0;i<7;i++){g.beginPath();g.ellipse(w*(.1+i*.15),w*(1.02-.02*(i%3)),w*.17,w*.2,0,0,7);g.fill()}fitText(g,'LOW TIDE CLUB',w/2,w*.16,w*.8,CON,700,'#ffe9c9')};
/* ---- prints ---- */
const sunT=(g,w)=>{g.fillStyle='#f3b52e';g.save();g.beginPath();for(let y=0,i=0;y<w;i++){const on=y<w*.5?w*.5:w*(.07-.006*(i-1)),off=w*(.008+.006*i);g.rect(0,y,w,on);y+=on+off;if(i>8)break}g.clip();g.beginPath();g.arc(w/2,w*.5,w*.33,0,7);g.fill();g.restore();fitText(g,'BAPAK',w/2,w*.145,w*.62,FAT,900,'#f3b52e');fitText(g,'DISKO',w/2,w*.97,w*.5,CON,700,'#f3b52e')};
const small=c=>(g,w,h)=>{g.save();g.translate(w*.78,h*.17);g.strokeStyle=c;g.lineWidth=w*.012;for(const r of [.09,.062,.03]){g.beginPath();g.arc(0,0,w*r,0,7);g.stroke()}g.restore()};
const back=(a,b)=>(g,w,h)=>{g.fillStyle=a;g.fillRect(w*.14,h*.16,w*.72,h*.36);g.fillStyle='#0d0d0e';for(let i=0;i<6;i++)g.fillRect(w*(.19+i*.112),h*.24,w*.065,h*.28);g.beginPath();g.moveTo(w*.1,h*.2);g.lineTo(w*.5,h*.04);g.lineTo(w*.9,h*.2);g.lineTo(w*.86,h*.2);g.lineTo(w*.5,h*.075);g.lineTo(w*.14,h*.2);g.fillStyle=a;g.fill();fitText(g,'Own Label',w/2,h*.69,w*.68,SCR,700,b)};
const big=(t,c)=>(g,w,h)=>t.forEach((x,i)=>fitText(g,x,w/2,h*(.36+i*.3),w*.94,IMP,400,c));
const lab={bg:'#111',fg:'#fff',name:'NALAR',font:FAT};
// a shirt on nothing: the wooden hanger is taken out, a dark neck shows
const tee=(o={})=>{const G=hangingTee({label:lab,seed:4,detail:1,...o}),I=G.children[0];I.remove(I.children[I.children.length-1]);const g=G0();g.add(G);return g};
const pair=(a,b,dx=1.32)=>{const G=G0();a.position.set(-dx/2,0,.3);b.position.set(dx/2,.04,-.2);G.add(a,b);return G};
const up=(o,a=PI/2)=>{const G=G0(),I=G0();I.add(o);I.rotation.x=a;G.add(I);return G};
const rot=(o,x,y,z=0)=>{const G=G0();o.rotation.set(x,y,z);G.add(o);return G};
/* ---- sheets: cells seen straight from the front ---- */
const DIST=60,FY=9,fov=2*Math.atan(FY/2/DIST)*180/PI;
const front={leaves:false,backdrop:false,wall:'#ffffff',cam:[0,0,DIST],look:[0,0,0],focus:[0,0,0],fov,fStop:400,sun:[-.5,1.0,1.5],sunPower:260,fill:.98,exposure:.86};
const sheet=(list,{bg=null,fit=.9,z=-1.6}={})=>({...front,build(S){if(!bg)S.add(mesh(new T.PlaneGeometry(60,60),mat({color:'#000',emissive:new T.Color('#fff'),emissiveIntensity:5}),[0,0,-12]));const cw=4.5,ch=4.5;
 const B=typeof bg==='function'?bg():bg;list().forEach((it,i)=>{if(!it)return;const [o,k=1,dy=0]=it,x=(i%3-1)*cw,y=(i<3?.5:-.5)*ch,G=G0();if(B!==bg)S.add(mesh(new T.PlaneGeometry(cw,ch),mat({color:B[i][0],roughness:.95,normalMap:B[i][1]||null}),[x,y,z]));
  G.add(o);G.updateMatrixWorld(true);const b=new T.Box3().setFromObject(G,true),c=b.getCenter(new T.Vector3()),s=Math.min(cw*fit/(b.max.x-b.min.x),ch*fit/(b.max.y-b.min.y))*k;o.position.sub(c);G.scale.setScalar(s);G.position.set(x,y+dy,0);S.add(G)})}});
const conc=()=>normalFrom(1024,1024,(c,w,h)=>noise(c,w,h,[[900,20,90,.16],[9000,1,4,.3]]),1.8);
const boxset=()=>{const G=G0(),b=mesh(new RoundedBoxGeometry(2.1,2.1,.5,5,.02),mat({color:'#d8322a',roughness:.5}));G.add(b);const f=sleeve(type('#d8322a','#fff3dc',['TIN','ROOF','CHOIR'],'5 records, 1 book'),{w:2.08,d:.02,side:'#d8322a'});f.position.z=.262;G.add(f);const g=G0();G.rotation.set(.06,-.42,0);g.add(G);[['#f3b52e',.95],['#12224d',1.3]].forEach(([c,x],i)=>{const r=record({paint:(q,w)=>{q.fillStyle=c;q.fillRect(0,0,w,w)},label:'#fff3dc',ink:'#111'});r.position.set(x,-.05,-.3-i*.25);r.rotation.y=-.25;g.add(r)});return g};
const cass=()=>{const G=G0();[[cassette({color:'#f4f1ea',label:'#e33b2e',word:'BAPAK DISKO'}),-.32,.55,.12],[cassette({color:'#1b1c1f',label:'#f3b52e',ink:'#111',word:'BAPAK DISKO'}),.32,-.55,-.1]].forEach(([c,x,y,r],i)=>{c.position.set(x,y,i*.2);c.rotation.z=r;G.add(c)});return G};
const argyle=(g,W,H)=>{g.fillStyle='#2a2a33';g.fillRect(0,0,W,H);const a=W/7,b=a*1.35;for(let i=-1;i<9;i++)for(let j=-1;j<6;j++){const x=i*a,y=j*b;g.fillStyle=(i+j)%2?'#c22f86':'#41414f';g.beginPath();g.moveTo(x,y-b/2);g.lineTo(x+a/2,y);g.lineTo(x,y+b/2);g.lineTo(x-a/2,y);g.fill()}g.strokeStyle='#e9e4ea';g.lineWidth=5;g.setLineDash([16,10]);for(let i=-9;i<18;i++){g.beginPath();g.moveTo(i*a,0);g.lineTo(i*a+H*a/b,H);g.moveTo(i*a,0);g.lineTo(i*a-H*a/b,H);g.stroke()}g.setLineDash([])};
const cloudy=(a,b,c)=>canvas(2048,1366,(g,w,h)=>{g.fillStyle=a;g.fillRect(0,0,w,h);g.filter='blur(46px)';for(let i=0;i<420;i++){g.fillStyle=[b,c,a][i%3];g.globalAlpha=.22;g.beginPath();g.ellipse(R()*w,R()*h,rr(40,230),rr(30,130),R()*3,0,7);g.fill()}g.filter='none';g.globalAlpha=1});
boot({
 'ref-loud-label-a-wide':sheet(()=>[
  [gatefold(crown,{paint:pin('#c79a42','#0f0e0d'),label:'#1a1409',ink:'#e8bd55',word:'MONSUN'})],[gatefold(crown,{paint:splash('#1f6ea8',['#e6c84a','#79b9c9','#f3e6a8','#2a7f9a']),label:'#1a1409',ink:'#e8bd55',word:'MONSUN'})],[gatefold(wild,{paint:splash('#0d6a4a',['#1f9a5a','#123f7a','#0a4a6a']),label:'#d8322a',ink:'#fff3dc',word:'PASAR 88'})],
  [boxset(),.96],[cass(),.82],[pair(tee({color:'#141517',print:small('#ffffff')}),tee({color:'#141517',print:back('#d9d9d9','#e33b2e'),seed:7}),1.42)]]),
 'ref-loud-label-b-wide':sheet(()=>[
  [rot(cap({color:'#d3161c',brim:'#c81219',curve:.22,thread:'#e8464a',art:(g,w,h)=>{fitText(g,'NALAR',w/2,h*.62,w*.56,FAT,900,'#fff')}}),.12,.42),.9],[up(foldedHoodie({color:'#17181a',cordColor:'#dcdcdc',art:(g,w,h)=>{fitText(g,'OWN LABEL',w/2,h*.42,w*.86,IMP,400,'#e33b2e');fitText(g,'NALAR RECORDS AND SHOWS',w/2,h*.5,w*.86,CON,700,'#dcdcdc')},inked:[.02,.98,.15,.6]})),.96],[rot(tote({color:'#efe7d4',art:(g,w,h)=>fitText(g,'NALAR',w/2,h*.45,w*.8,FAT,900,'#141517')}),0,.12)],
  [tee({color:'#f3f2ef',collar:'#e9e8e5',print:big(['PASAR','MALAM'],'#6a2fa8'),seed:9}),.94],[tee({color:'#141517',print:sunT,seed:12}),.94],[(()=>{const a=up(sock({color:'#f7f6f2',heel:'#e33b2e',flip:true,paint:(g,w,h)=>{for(let i=0;i<3;i++){g.fillStyle=i%2?'#141517':'#e33b2e';g.fillRect(0,h*(.05+i*.05),w,h*.03)}}}));return pair(a,a.clone(),.8)})(),.86]]),
 'ref-loud-label-c-wide':sheet(()=>[
  [rot(cd(moon),-.1,.12,.1),.74],[rot(headset({color:'#e8b23a',cushion:'#1a1409',accent:'#f6e3b0',glow:null,ink:'#1a1409'}),.1,-.6),.84],[rot(cass(),0,0,.35),.8],
  [record({paint:splash('#e9e2d2',['#e33b2e','#141517','#e9e2d2']),label:'#141517',ink:'#fff',word:'TIN ROOF'}),1.12],[rot(sleeve(sun('#12224d','#ef6a3a','#fff0d0','VELVET ANTENNA','SIX SONGS FOR LATE TRAINS')),0,0,-.14),.84],[rot(sleeve(type('#d7d2c6','#141517',['SET','LIST'],'one night, one room')),0,0,.08),.84]],
  {fit:.92,z:-.5,bg:()=>[['#8d8f92',conc()],['#4a2a0c'],['#c9281f'],['#2f5f8f'],['#d9c9ab'],['#1d3a31']]}),
 'ref-loud-label-hero-wide':{leaves:false,backdrop:false,wall:'#4a6fae',cam:[0,2.7,13],look:[0,2.42,0],fov:24,sun:[-1,1,1],sunPower:0,fill:.3,exposure:1.02,fStop:3,build(S){
  S.add(mesh(new T.PlaneGeometry(16,10.6),mat({color:'#fff',roughness:.95,map:cloudy('#4f78bb','#7fa4d8','#2f538f')}),[0,3,-3]),mesh(new T.PlaneGeometry(30,12),mat({color:'#1b2540',roughness:.9}),[0,0,2],[-PI/2,0,0]));
  S.add(panel('#fff4e6',16,4,4,[-4.5,6.5,6],[0,2.4,0]),panel('#cfe0ff',9,2,5,[6,4,2.5],[0,2.4,0]),panel('#ffffff',5,6,1.5,[0,7.5,-1],[0,2.5,-3]));
  const a=M.amp({w:5.3,h:2.15,d:1.3,cloth:argyle});a.position.set(0,-.55,0);S.add(a);
  for(const [x,y,s,r,z] of [[-1.0,1.6,1.52,.2,.0],[1.05,1.6,1.24,-.24,.18]]){const m=M.mic();m.position.set(x,y,z);m.scale.setScalar(s);m.rotation.set(0,r,-r*.35);S.add(m)}}},
 'ref-loud-label-table-wide':{leaves:false,backdrop:false,wall:'#120304',cam:[-1.2,2.75,5.1],look:[.1,.5,-.15],fov:30,sun:[-1,1,1],sunPower:0,fill:.05,exposure:1.1,fStop:5,focus:[.3,.7,.5],build(S){S.add(mesh(new T.PlaneGeometry(40,40),mat({color:'#2a0708',roughness:.35}),[0,0,0],[-PI/2,0,0]));
  S.add(panel('#ff2a1c',34,6,1.6,[0,3.2,-5],[0,.4,0]),panel('#ff5a30',22,1.4,4,[-6,3,-.5],[0,.4,0]),panel('#ffd9c8',7,2,2,[4.5,5,2.5],[0,.4,0]),panel('#ff1e50',12,1.4,4,[6,2,-2],[0,.4,0]));
  S.add(M.turntable({rec:{label:'#e33b2e',ink:'#fff3dc',word:'BAPAK DISKO'}}))}},
 'ref-loud-label-stage-wide':{leaves:false,backdrop:false,wall:'#05060c',cam:[0,1.9,15],look:[0,3.0,0],fov:27,sun:[-1,1,1],sunPower:0,fill:.02,exposure:1.05,fStop:8,build(S){
  S.add(sky((g,w,h)=>{g.fillStyle='#04050b';g.fillRect(0,0,w,h);g.globalCompositeOperation='lighter';const B=[[.12,.34,'90,120,255'],[.26,.42,'255,60,140'],[.4,.47,'120,140,255'],[.6,.53,'120,140,255'],[.74,.58,'255,60,140'],[.88,.66,'90,120,255']];for(const [x,tx,c] of B)for(let k=0;k<7;k++){const s=(k+1)*.011,q=g.createLinearGradient(0,h*.12,0,h);q.addColorStop(0,`rgba(${c},.2)`);q.addColorStop(1,`rgba(${c},0)`);g.fillStyle=q;g.beginPath();g.moveTo(w*x-6,h*.12);g.lineTo(w*x+6,h*.12);g.lineTo(w*(tx+s),h);g.lineTo(w*(tx-s),h);g.fill()}
   g.filter='blur(60px)';for(let i=0;i<70;i++){g.fillStyle=`rgba(${R()<.5?'60,70,190':'190,40,110'},.09)`;g.beginPath();g.ellipse(R()*w,h*rr(.6,1),rr(80,300),rr(30,90),0,0,7);g.fill()}g.filter='none'},1.5,[20,10],[0,4.1,-4],[2048,1024]));
  S.add(mesh(new T.PlaneGeometry(50,30),mat({color:'#0c0d14',roughness:.22,clearcoat:.4}),[0,0,0],[-PI/2,0,0]));
  const bar=mat({color:'#1a1b20',metalness:.7,roughness:.4});for(const y of [7.75,8.05])S.add(mesh(new T.CylinderGeometry(.05,.05,24,16),bar,[0,y,-3.4],[0,0,PI/2]));
  [[-7.6,.32,'#8fa4ff'],[-4.8,.24,'#ff5a9c'],[-2,.1,'#a9b6ff'],[2,-.1,'#a9b6ff'],[4.8,-.24,'#ff5a9c'],[7.6,-.32,'#8fa4ff']].forEach(([x,r,c])=>{const L=G0();L.add(mesh(new T.CylinderGeometry(.26,.34,.8,40),bar,[0,.1,0]),mesh(new T.CircleGeometry(.3,40),mat({color:'#000',emissive:new T.Color(c),emissiveIntensity:9}),[0,-.31,0],[PI/2,0,0]));L.position.set(x,7.35,-3.3);L.rotation.set(-.5,0,r);S.add(L)});
  S.add(panel('#8fa4ff',30,3,5,[-7,6,-3],[0,1.5,0]),panel('#ff5a9c',30,3,5,[7,6,-3],[0,1.5,0]),panel('#ffffff',5,2,2,[0,9,5],[0,2,0]));
  const st=M.stand(2.7),m=M.mic();m.position.set(0,2.62,0);m.scale.setScalar(.62);S.add(st,m);
  for(const [x,z,w,h,r] of [[-4.3,-1.6,2.6,2.3,.25],[4.3,-1.6,2.6,2.3,-.25],[-4.35,-1.7,2.4,1.1,.25]]){const a=M.amp({w,h,d:1,cloth:(g,W,H)=>{g.fillStyle='#24252b';g.fillRect(0,0,W,H);for(const [cx,cy] of [[.27,.5],[.73,.5]]){g.fillStyle='#17181c';g.beginPath();g.arc(W*cx,H*cy,H*.4,0,7);g.fill()}}});a.position.set(x,h<2?2.3:0,z);a.rotation.y=r;S.add(a)}
  const w1=mat({color:'#1a1b1f',roughness:.4}),k=G0();k.add(mesh(new T.CylinderGeometry(1,1,1,80,1,true),mat({color:'#8f1f35',roughness:.25,clearcoat:1,side:T.DoubleSide}),[0,1.05,0],[PI/2,0,0]),mesh(new T.CircleGeometry(.98,80),mat({color:'#e9e6df',roughness:.5}),[0,1.05,.49]),mesh(new T.TorusGeometry(1,.05,16,90),w1,[0,1.05,.5]));for(const [x,y,z,r] of [[-.7,2.35,0,.42],[.65,2.35,0,.42],[1.5,1.2,.3,.55]])k.add(mesh(new T.CylinderGeometry(r,r,.5,60),mat({color:'#8f1f35',roughness:.25,clearcoat:1}),[x,y,z],[.3,0,0]));for(const [x,y,t] of [[-1.7,3.3,.18],[1.8,3.5,-.2]])k.add(mesh(new T.CylinderGeometry(.75,.8,.02,80),mat({color:'#d8a93c',metalness:1,roughness:.22}),[x,y,-.2],[.35,0,t]),mesh(new T.CylinderGeometry(.025,.025,y,16),w1,[x,y/2,-.2]));k.position.set(0,0,-2.4);k.scale.setScalar(.95);S.add(k)}},
 // slide 7: headphones on a record cover, red all around, quiet lower third for the words
 'ref-loud-label-phones-wide':{...front,build(S){const put=(o,x,y,z,k)=>{const G=G0();G.add(o);const b=new T.Box3().setFromObject(G,true),c=b.getCenter(new T.Vector3()),s=k/(b.max.y-b.min.y);o.position.sub(c);G.scale.setScalar(s);G.position.set(x,y,z);S.add(G)};
  S.add(mesh(new T.PlaneGeometry(40,30),mat({color:'#c9281f',roughness:.95,normalMap:conc()}),[0,0,-1.6]));
  put(rot(record({paint:splash('#e9e2d2',['#ef6a3a','#12224d','#e9e2d2']),label:'#12224d',ink:'#fff0d0',word:'VELVET'}),0,0,.3),-1.3,.75,-1.1,4.8);
  put(rot(sleeve(sun('#12224d','#ef6a3a','#fff0d0','VELVET ANTENNA','WAITING ROOM')),0,0,.1),-3.5,.4,-.7,5.1);
  put(rot(headset({color:'#e8b23a',cushion:'#1a1409',accent:'#f6e3b0',glow:null,ink:'#1a1409'}),.1,-.6,-.12),3.4,.5,.2,5.6)}},
 // the cap alone, large. Seam stitches that would stick out past the outline are taken away (only the ones facing us stay)
 'ref-loud-label-cap-wide':{...front,build(S){S.add(mesh(new T.PlaneGeometry(60,60),mat({color:'#000',emissive:new T.Color('#fff'),emissiveIntensity:5}),[0,0,-12]));
  const c=cap({color:'#a80005',brim:'#8c0003',curve:.12,thread:'#8f0406',art:(g,w,h)=>{g.letterSpacing='9px';fitText(g,'NALAR',w/2,h*.62,w*.56,FAT,900,'#fff')}});let k=0;for(const x of [...c.children[0].children])if(x.isGroup&&k<10){if(++k>2)c.children[0].remove(x);else for(const e of [...x.children].slice(Math.floor(x.children.length*.74)))x.remove(e)}
  const o=rot(c,.12,.36),G=G0();G.add(o);G.updateMatrixWorld(true);const b=new T.Box3().setFromObject(G,true),m=b.getCenter(new T.Vector3());o.position.sub(m);G.scale.setScalar(Math.min(11.4/(b.max.x-b.min.x),8.2/(b.max.y-b.min.y)));S.add(G)}},
});
