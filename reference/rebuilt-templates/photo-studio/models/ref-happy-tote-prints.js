// Prints drawn for this shop. Each fills a square that repeats without a seam.
let sd=5;const rnd=()=>{sd=(sd*16807)%2147483647;return(sd-1)/2147483646},rr=(a,b)=>a+(b-a)*rnd(),PI=Math.PI;
const tile=(g,s,x,y,f)=>{for(const i of[-1,0,1])for(const j of[-1,0,1]){const a=x+i*s,b=y+j*s;if(a>-s*.35&&a<s*1.35&&b>-s*.35&&b<s*1.35){g.save();g.translate(a,b);f(g);g.restore()}}};
const spots=(n,jit,seed)=>{sd=seed;const p=[];for(let j=0;j<n;j++)for(let i=0;i<n;i++)p.push([(i+(j%2)*.5+.25+rr(-jit,jit))/n,(j+.5+rr(-jit,jit))/n,rnd(),rnd()]);return p};
const blob=(g,r,a,b,e=.12)=>{g.beginPath();for(let i=0;i<=40;i++){const t=i/40*2*PI,q=r*(1+e*Math.sin(t*2+a*6)+e*.6*Math.sin(t*3+b*6));g.lineTo(Math.cos(t)*q,Math.sin(t)*q)}g.closePath()};
const bg=(g,s,c)=>{g.fillStyle=c;g.fillRect(0,0,s,s)};
const pebble=(a,b,n=5,e=.1)=>(g,s)=>{bg(g,s,a);g.fillStyle=b;for(const[x,y,u,v]of spots(n,.10,11))tile(g,s,x*s,y*s,g=>{g.rotate(u*6);g.scale(1,.86+.14*v);blob(g,s/n*(.24+.05*v),u,v,e);g.fill()})};
const noodle=(a,b,c)=>(g,s)=>{bg(g,s,a);g.lineCap=g.lineJoin='round';let k=0;for(const[x,y,u]of spots(5,.05,23)){const col=c&&k++%3===0?c:b;tile(g,s,x*s,y*s,g=>{g.rotate(u*6.3);g.strokeStyle=col;g.lineWidth=s*.020;g.beginPath();const w=s*.15;for(let i=0;i<=60;i++){const t=i/60;g.lineTo((t-.5)*w,Math.sin(t*PI*3)*s*.034)}g.stroke()})}};
const lime=(a,rind,pith,flesh,seed=31)=>(g,s)=>{bg(g,s,a);for(const[x,y,u]of spots(4,.04,seed))tile(g,s,x*s,y*s,g=>{g.rotate(u*6.3);const r=s*.098;for(const[q,c]of[[1,rind],[.88,pith]]){g.fillStyle=c;g.beginPath();g.arc(0,0,r*q,0,7);g.fill()}g.fillStyle=flesh;for(let i=0;i<8;i++){g.save();g.rotate(i*PI/4);g.beginPath();g.moveTo(r*.10,0);g.lineTo(r*.66,-r*.23);g.quadraticCurveTo(r*.86,0,r*.66,r*.23);g.closePath();g.fill();g.restore()}})};
const chilli=(a,red,cap,line)=>(g,s)=>{bg(g,s,a);for(const[x,y,u,v]of spots(5,.05,47))tile(g,s,x*s,y*s,g=>{g.rotate(u*6.3);const L=s*.085;g.lineWidth=s*.006;g.strokeStyle=line;g.lineJoin='round';g.fillStyle=red;g.beginPath();g.moveTo(-L*.8,-L*.30);g.bezierCurveTo(L*.2,-L*.55,L*.9,-L*.1,L*1.15,L*.55);g.bezierCurveTo(L*.55,L*.25,-L*.2,L*.42,-L*.8,L*.22);g.closePath();g.fill();g.stroke();g.fillStyle=cap;g.beginPath();g.moveTo(-L*.62,-L*.36);g.lineTo(-L*.78,L*.28);g.quadraticCurveTo(-L*1.02,L*.10,-L*1.35,L*.05);g.lineTo(-L*1.36,-L*.10);g.quadraticCurveTo(-L*1.0,-L*.12,-L*.62,-L*.36);g.fill();g.stroke()})};
const check=(a,b,n=10)=>(g,s)=>{bg(g,s,a);g.fillStyle=b;const q=s/n;g.globalAlpha=.55;for(let i=0;i<n;i+=2){g.fillRect(i*q,0,q,s);g.fillRect(0,i*q,s,q)}g.globalAlpha=1;for(let i=0;i<n;i+=2)for(let j=0;j<n;j+=2)g.fillRect(i*q,j*q,q,q)};
const tide=(cols,n=8)=>(g,s)=>{const h=s/n;for(let j=-1;j<=n+1;j++){g.fillStyle=cols[((j%cols.length)+cols.length)%cols.length];g.beginPath();g.moveTo(0,s);for(let i=0;i<=80;i++){const x=i/80;g.lineTo(x*s,j*h+Math.sin(x*PI*2*4)*h*.30)}g.lineTo(s,s);g.fill()}};
const petal=(a,p,c,p2)=>(g,s)=>{bg(g,s,a);let k=0;for(const[x,y,u,v]of spots(4,.05,59)){const col=p2&&k++%2?p2:p;tile(g,s,x*s,y*s,g=>{g.rotate(u*6);g.fillStyle=col;for(let i=0;i<5;i++){g.save();g.rotate(i*2*PI/5);g.beginPath();g.ellipse(0,-s*.052,s*.038,s*.050,0,0,7);g.fill();g.restore()}g.fillStyle=c;g.beginPath();g.arc(0,0,s*.024,0,7);g.fill()})}};
const pasar=(a,b,c,d)=>(g,s)=>{bg(g,s,a);const n=4,q=s/n;for(let i=0;i<n;i++)for(const v of[0,1]){const R=(o,w,col,al)=>{g.globalAlpha=al;g.fillStyle=col;v?g.fillRect((i+o)*q,0,w*q,s):g.fillRect(0,(i+o)*q,s,w*q)};R(.08,.34,b,.62);R(.54,.07,c,.9);R(.68,.07,c,.9);R(.84,.05,d,.9)}g.globalAlpha=1};
const shell=(a,b)=>(g,s)=>{bg(g,s,a);g.strokeStyle=b;g.lineWidth=s*.012;const n=4,q=s/n;for(let j=-1;j<=n*2+1;j++)for(let i=-1;i<=n;i++)for(const r of[.49,.35,.21,.08]){g.beginPath();g.arc((i+(j%2?1:.5))*q,j*q/2+q*.5,q*r,PI,0);g.stroke()}};
const plain=(a,k=0)=>(g,s)=>bg(g,s,a);
export const PRINTS={
 pebble:pebble('#17161a','#f1ebdd'),pebblePink:pebble('#f39ac7','#c7231f',6),pebbleBlue:pebble('#2a3aa0','#f1ebdd',6,.05),
 noodle:noodle('#ee7fc6','#2f2ab0'),noodleLime:noodle('#d3da45','#1d5c3a','#e8512b'),
 lime:lime('#f6c7a3','#2f8a3c','#f7f4d8','#a9cf3f'),orange:lime('#9ed4e6','#e87a1c','#fff0d6','#f7a23a',77),
 chilli:chilli('#f7ddc6','#d9281d','#2c7a3b','#241513'),
 check:check('#f6f2e8','#17161a',14),checkRed:check('#fbe3e6','#c5202c',12),checkGreen:check('#f3f2d8','#1f7a45',12),
 tide:tide(['#f7efe0','#e8552d','#f7efe0','#1f6fb8']),tideNight:tide(['#5a2d86','#f58fb4']),tideBrown:tide(['#4a2b17','#e9c79a','#4a2b17','#d58a2f']),
 petal:petal('#1d6b4a','#f7ecd6','#f2b021','#f49ac2'),petalLilac:petal('#cdb6ee','#fff7ea','#f0a81c','#d9e04a'),
 pasar:pasar('#f3efe6','#2059b5','#d5302c','#2059b5'),pasarGreen:pasar('#f5edd0','#1f8a55','#e8722a','#1f8a55'),
 shell:shell('#0f5f6b','#f4e9cf'),shellTan:shell('#a5692f','#2a1710')
};
