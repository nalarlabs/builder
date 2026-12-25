// Our own tin labels, drawn with code. Used twice: on the live turning tins of the page and on the tins in the photo studio.
// TIN.draw(g,W,H,key,{mark,sans}) paints one label once around the tin. The front is in the middle.
(()=>{
const K={
 tomato:{name:'CRUSHED TOMATO',band:'#d8222c',ink:'#7d0f16',back:['#e0322a','#3f46a8']},
 whole:{name:'WHOLE TOMATO',band:'#e8542a',ink:'#8a2a10',back:['#ffb52e','#e23a2e']},
 jackfruit:{name:'YOUNG JACKFRUIT',band:'#157a3c',ink:'#0d4a26',back:['#0f6b3a','#8fd14a']},
 corn:{name:'SWEETCORN',band:'#f2b705',ink:'#6b4b00',back:['#f7c325','#e7842a']},
 lychee:{name:'LYCHEE IN SYRUP',band:'#e2538a',ink:'#8c1f4c',back:['#ff9cc0','#b2265e']},
 coconut:{name:'COCONUT CREAM',band:'#1aa99b',ink:'#0c5750',back:['#19b3a4','#0b4d63']},
 mackerel:{name:'MACKEREL IN TOMATO',band:'#2450b8',ink:'#142e70',back:['#2b62d9','#e8452f']},
 beans:{name:'RED BEANS',band:'#7a2a86',ink:'#4a1454',back:['#8a3a98','#e8542a']},
 mango:{name:'MANGO SLICES',band:'#f08a1c',ink:'#8a4300',back:['#ffb03a','#1b8f4d']}};
const TAU=Math.PI*2,F={
 disc(g,x,y,r,c,a=0,b=TAU){g.fillStyle=c;g.beginPath();g.moveTo(x,y);g.arc(x,y,r,a,b);g.fill()},
 leaf(g,x,y,l,w,rot,c){g.save();g.translate(x,y);g.rotate(rot);g.fillStyle=c;g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(l*.5,-w,l,0);g.quadraticCurveTo(l*.5,w,0,0);g.fill();g.restore()}};
// each drawing sits in a circle of about 200 around 0,0
const ART={
 tomato(g){const P=Math.PI/2;F.disc(g,-6,-6,196,'#e0322a',P*2,P*3);F.disc(g,6,-6,196,'#a5121c',-P,0);F.disc(g,6,6,196,'#f2604a',0,P);F.disc(g,-6,6,196,'#c81e26',P,P*2);
  for(let i=0;i<4;i++){const a=P*i+P/2,x=Math.cos(a)*104,y=Math.sin(a)*104;F.disc(g,x,y,56,'#ffd9c2');for(const k of[-1,0,1])F.leaf(g,x+Math.cos(a+P)*k*28-Math.cos(a)*14,y+Math.sin(a+P)*k*28-Math.sin(a)*14,34,12,a,'#e0322a')}},
 whole(g){F.disc(g,0,18,186,'#e8452f');g.save();g.beginPath();g.arc(0,18,186,0,TAU);g.clip();F.disc(g,90,130,190,'#ffb52e');F.disc(g,130,210,190,'#2f58c8');g.restore();for(let i=0;i<6;i++)F.leaf(g,0,-150,112,24,i*TAU/6+.3,'#157a3c');F.disc(g,0,-150,22,'#0d4a26')},
 jackfruit(g){g.save();g.beginPath();g.ellipse(0,14,152,196,.12,0,TAU);g.fillStyle='#157a3c';g.fill();g.clip();for(let y=-6;y<7;y++)for(let x=-5;x<6;x++){const X=x*62+(y%2?31:0),Y=y*36+14;g.fillStyle=(x+y*2)%3?'#8fd14a':'#e6f27a';g.beginPath();g.moveTo(X,Y-27);g.lineTo(X+22,Y);g.lineTo(X,Y+27);g.lineTo(X-22,Y);g.fill()}g.restore();F.leaf(g,20,-176,150,34,-.5,'#0d4a26');F.leaf(g,20,-176,-130,30,.45,'#2fa35a')},
 corn(g){g.save();g.beginPath();g.ellipse(0,-10,92,206,0,0,TAU);g.fillStyle='#e7a100';g.fill();g.clip();for(let y=-6;y<6;y++)for(let x=-3;x<4;x++)F.disc(g,x*38+(y%2?19:0),y*36-6,17,(x+y+20)%4?'#ffd84a':'#fff0a8');g.restore();for(const s of[-1,1]){g.fillStyle=s<0?'#2b9348':'#157a3c';g.beginPath();g.moveTo(0,206);g.bezierCurveTo(s*40,120,s*70,20,s*170,-120);g.bezierCurveTo(s*190,60,s*120,206,0,206);g.fill()}},
 lychee(g){for(const[x,y,r,c,d]of[[-92,-52,104,'#e2538a','#ff9cc0'],[94,-40,104,'#b2265e','#e2538a']]){g.save();g.beginPath();g.arc(x,y,r,0,TAU);g.fillStyle=c;g.fill();g.clip();for(let j=-4;j<5;j++)for(let i=-4;i<5;i++)F.disc(g,x+i*34+(j%2?17:0),y+j*30,8,d);g.restore()}F.disc(g,0,96,116,'#f27aa6');F.disc(g,0,96,96,'#fff4ee');F.leaf(g,-46,96,92,34,0,'#6b2a1a');F.leaf(g,0,-140,136,32,-.35,'#1b8f4d');F.leaf(g,0,-140,-136,32,.35,'#0d5a2e')},
 coconut(g){for(let i=0;i<9;i++)F.leaf(g,0,-6,206,20,Math.PI+Math.PI*i/8,i%2?'#1aa99b':'#0c6f66');F.disc(g,0,8,176,'#5a2f1a',0,Math.PI);F.disc(g,0,8,140,'#fffaf0',0,Math.PI);F.disc(g,0,8,84,'#bfe9e4',0,Math.PI)},
 mackerel(g){for(const[y,s,a,b]of[[-96,1,'#2450b8','#8fb4ff'],[16,-1,'#e8452f','#ffb59a'],[128,1,'#142e70','#5f8af0']]){g.save();g.translate(0,y);g.scale(s,1);g.fillStyle=a;g.beginPath();g.moveTo(-176,0);g.quadraticCurveTo(-40,-86,112,0);g.lineTo(190,-46);g.lineTo(168,0);g.lineTo(190,46);g.lineTo(112,0);g.quadraticCurveTo(-40,86,-176,0);g.fill();g.fillStyle=b;for(let i=0;i<5;i++){g.beginPath();g.arc(-60+i*34,0,22-i*2.4,-Math.PI/2,Math.PI/2);g.fill()}F.disc(g,-116,-8,10,'#fff');g.restore()}},
 beans(g){const c=['#7a2a86','#c42f4a','#e8542a','#4a1454'];let i=0;for(let y=-1;y<2;y++)for(let x=-1;x<2;x++){g.save();g.translate(x*122+(y?0:0),y*118);g.rotate((i%4)*.8-.6);g.strokeStyle=c[i++%4];g.lineWidth=58;g.lineCap='round';g.beginPath();g.arc(0,30,42,Math.PI*1.12,Math.PI*1.88);g.stroke();g.restore()}},
 mango(g){g.save();g.rotate(-.5);g.beginPath();g.ellipse(0,20,146,186,0,0,TAU);g.fillStyle='#f08a1c';g.fill();g.clip();F.disc(g,110,60,190,'#ffc93a');F.disc(g,170,120,150,'#e8452f');g.restore();F.leaf(g,-70,-150,190,36,-.25,'#157a3c');F.leaf(g,-70,-150,-90,26,.7,'#2fa35a')}};
const T=(g,s,x,y,f,c,ls='0px',al='center')=>{g.font=f;g.fillStyle=c;g.letterSpacing=ls;g.textAlign=al;g.fillText(s,x,y)};
window.TIN={kinds:K,draw(g,W,H,key,{mark='"Didot","Bodoni 72",serif',sans='"Helvetica Neue",Arial,sans-serif',paper='#fbfaf6',brand='NALAR'}={}){
 const k=K[key]||K.tomato,S=H/912;g.save();g.fillStyle=paper;g.fillRect(0,0,W,H);g.scale(S,S);const w=W/S,h=912,m=w/2;
 g.fillStyle=k.band;g.fillRect(0,0,w,46);g.fillRect(0,h-46,w,46);g.fillRect(0,58,w,6);g.fillRect(0,h-64,w,6);
 T(g,brand,m,196,`700 ${Math.min(118,560/brand.length)}px ${mark}`,k.ink,'16px');
 g.save();g.translate(m,478);g.scale(1.12,1.12);ART[key in ART?key:'tomato'](g);g.restore();
 let z=46;g.font=`600 ${z}px ${sans}`;g.letterSpacing='7px';while(g.measureText(k.name).width>560&&z>24){z-=2;g.font=`600 ${z}px ${sans}`}T(g,k.name,m,796,`600 ${z}px ${sans}`,k.ink,'7px');
 // the back: a quiet table
 for(const b of[150,w-560]){const x=b;T(g,brand,x+205,150,`700 52px ${mark}`,k.ink,'8px');g.fillStyle=k.band;g.fillRect(x,180,410,58);T(g,k.name,x+205,220,`600 26px ${sans}`,paper,'3px');g.fillStyle=k.ink;for(let i=0;i<9;i++){g.globalAlpha=.55;g.fillRect(x,290+i*50,410,2);g.globalAlpha=.8;g.fillRect(x+4,268+i*50,120+(i*53)%90,8);g.fillRect(x+330,268+i*50,40+(i*31)%36,8)}g.globalAlpha=1;T(g,'KEEP COOL ONCE OPENED',x+205,790,`500 22px ${sans}`,k.ink,'2px')}
 g.restore()}}})();
