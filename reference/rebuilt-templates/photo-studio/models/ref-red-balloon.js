// Flat-laid cotton basics for the study "red balloon", drawn with the height-map engine of ref-plain-cotton.js. No bodies.
// Adds its own shapes to KINDS (right half as offsets from the middle, y goes down).
import { KINDS, both, flip } from './ref-plain-cotton.js';
export { garment, vn, fbm } from './ref-plain-cotton.js';
const at=P=>P.map(p=>[.5+p[0],p[1],p[2]]),twin=o=>[o,{...o,...(o.shape?{shape:flip(o.shape)}:{seam:flip(o.seam)})}];
const label=(y,s=1)=>({shape:[[.5-.03*s,y],[.5+.03*s,y],[.5+.03*s,y+.032*s],[.5-.03*s,y+.032*s]],t:.0008,r:.003,on:1,id:4});
const gather=(y,w,n=9)=>[{creases:n,at:[.5,y,w,.006],g:1.57,spread:.12,len:.045,w:.006,a:.0045}];
// briefs of every cut: w waist, y top, s side point, leg curve points, c crotch
function brief({w,y,dip=.012,band=.034,s,leg,c,back=0,soft=.34}){const top=y+band;
 return{asp:1,soft,uneven:.8,parts:[
  {shape:both([[0,y+(back?.006:-.004)],[w-.022,y-.010],[w-.022,y+.05],[0,y+.075]]),t:.004,r:.01,id:3},...(back?[]:[label(y+.002,.62)]),
  {shape:both([[0,y+dip],[w*.6,y+dip*.55,1],[w,y],[(w+s[0])/2+.006,(y+s[1])/2,1],[s[0]+.001,s[1]-.012,1],[s[0]-.012,s[1]+.008,1],...leg.map(p=>[p[0],p[1],1]),[c[0],c[1]],[c[0]*.5,c[1]+.012,1],[0,c[1]+.014,1]]),t:.0095,r:.018,id:1},
  // waistband and leg edges
  {shape:both([[0,y+dip],[w*.6,y+dip*.55,1],[w,y],[w+(s[0]-w)*band/(s[1]-y),top],[w*.6,top+dip*.55,1],[0,top+dip,1]]),t:.0022,r:.006,on:1,id:2,rib:{p:.0052,a:.0006}},
  {seam:at([[-w-.004,top],[-w*.6,top+dip*.55,1],[0,top+dip,1],[w*.6,top+dip*.55,1],[w+.004,top]]),a:.0050,w:.0022,st:.006},
  ...twin({seam:at([[s[0]-.012,s[1]-.018],...leg.map(p=>[p[0]-.010,p[1]-.017,1]),[c[0]-.017,c[1]-.004]]),a:.0044,w:.0020,st:.005}),
  {seam:at([[-c[0]*1.25,c[1]-.115],[0,c[1]-.100,1],[c[0]*1.25,c[1]-.115]]),a:.0036,w:.0018,st:.005},
  ...gather(top+.018,w*.8,10),{creases:7,at:[.5,(top+c[1])/2-.04,w*.6,.09],g:1.2,spread:1.2,len:.2,w:.013,a:.0042},
  {fold:[at([[-w*.7,top+.05],[-w*.45,top+.13],[-c[0]*1.6,c[1]-.2]]),at([[w*.7,top+.05],[w*.5,top+.12],[c[0]*1.8,c[1]-.22]])],w:.020,a:.006}]}}
const HIGH={w:.262,y:.15,band:.036,s:[.352,.465],leg:[[.255,.54],[.170,.665],[.112,.785]],c:[.082,.862]};
const HIP={w:.322,y:.255,band:.034,s:[.372,.465],leg:[[.262,.520],[.175,.605],[.112,.695]],c:[.080,.765]};
const THONG={w:.368,y:.300,dip:.030,band:.032,s:[.385,.392],leg:[[.262,.430],[.160,.505],[.092,.610]],c:[.048,.735]};
// legs: shorts and boxers
function legs({w,y,band,out,hem,inn,cr,pouch,soft=.36}){const top=y+band;
 return{asp:1,soft,uneven:.8,parts:[{shape:both([[0,y-.003],[w-.020,y-.010],[w-.02,y+.05],[0,y+.07]]),t:.004,r:.01,id:3},label(y+.001,.6),
  ...twin({shape:at([[-.02,y+.004],[w,y],[(w+out)/2+.012,(y+hem)/2-.02,1],[out,hem],[(out+inn)/2,hem+.020,1],[inn,hem+.026],[inn*.6,(cr+hem)/2+.02,1],[0,cr],[-.02,cr-.02]]),t:.0105,r:.020,id:1,max:1}),
  {shape:both([[0,y+.02],[w-.02,y+.02],[w,(y+cr)/2,1],[0,cr-.004]]),t:.0105,r:.02,id:1,max:1},
  {shape:both([[0,y+.008],[w,y],[w+(out-w)*band/(hem-y)+.003,top],[0,top+.008]]),t:.0026,r:.007,on:1,id:2,rib:{p:.0054,a:.0008}},
  {seam:at([[-w-.004,top],[0,top+.008,1],[w+.004,top]]),a:.005,w:.0022,st:.006},{seam:at([[0,top+.01],[.001,(top+cr)/2,1],[0,cr]]),a:.004,w:.0022,...(pouch?{a:.002}:{})},
  ...(pouch?[...twin({seam:at([[.060,top+.004],[.100,(top+cr)/2,1],[.082,cr-.02,1],[.024,cr+.055]]),a:.0056,w:.0024,st:.007})]:[]),
  ...twin({seam:at([[out+.006,hem-.026],[(out+inn)/2,hem-.006,1],[inn-.004,hem]]),a:.0042,w:.002,st:.005}),
  ...gather(top+.018,w*.8,10),{creases:9,at:[.5,cr-.05,w*.9,.12],g:1.3,spread:1.1,len:.2,w:.013,a:.0045},
  {fold:[at([[.012,cr],[.09,cr-.03],[.17,cr-.05]]),at([[-.012,cr],[-.08,cr-.035],[-.17,cr-.04]])],w:.018,a:.008}]}}
// soft bras
function bra({deep,apex,strap=.036,neck,under=.612,back=0,seam=1}){const[ax,ay]=apex,y1=under+.050,ty=.045;
 const cup=[[0,deep],...neck.map(p=>[p[0],p[1],1]),[ax-strap/2,ay],[ax+strap/2,ay+.004],[ax+strap/2+.018,ay+.13,1],[.312,.485,1],[.366,.560],[.358,y1-.006],[.18,y1+.006,1],[0,y1+.010,1]];
 const rib=(x0,yy0,x1,yy1,w)=>{const dx=x1-x0,dy=yy1-yy0,l=Math.hypot(dx,dy),nx=-dy/l*w/2,ny=dx/l*w/2;return[[x0+nx,yy0+ny],[(x0+x1)/2+nx+.006,(yy0+yy1)/2+ny,1],[x1+nx,yy1+ny],[x1-nx,yy1-ny],[(x0+x1)/2-nx+.006,(yy0+yy1)/2-ny,1],[x0-nx,yy0-ny]]};
 return{asp:.78,soft:.34,uneven:.7,parts:[
  {shape:both([[0,.525],[.16,.50,1],[.30,.505,1],[.352,.55],[.352,.64],[0,.655]]),t:.004,r:.01,id:3},
  ...twin({shape:at(rib(ax-.052,.52,ax-.020,ty+.010,strap*.92)),t:.0034,r:.005,id:3}),
  ...twin({shape:at(rib(ax,ay+.03,ax-.014,ty,strap)),t:.0050,r:.006,id:1}),label(.532,.62),
  {shape:both(cup),t:.0115,r:.022,id:1},
  {shape:both([[0,under],[.20,under-.004,1],[.364,under-.022],[.358,y1-.006],[.18,y1+.006,1],[0,y1+.010,1]]),t:.0026,r:.007,on:1,id:2,rib:{p:.0050,a:.0008}},
  {seam:at([[-.364,under-.022],[-.20,under-.004,1],[0,under,1],[.20,under-.004,1],[.364,under-.022]]),a:.0056,w:.0024,st:.006},
  ...twin({seam:at([[.003,deep+.016],...neck.map(p=>[p[0]+.010,p[1]+.013,1]),[ax-strap/2+.011,ay+.012]]),a:.0040,w:.002,st:.005}),
  ...twin({seam:at([[ax+strap/2-.010,ay+.012],[ax+strap/2+.007,ay+.135,1],[.302,.497,1],[.352,.572]]),a:.0040,w:.002,st:.005}),
  ...(seam?twin({seam:at([[ax+.004,ay+.03],[ax-.034,(ay+under)/2+.02,1],[ax-.058,under-.006]]),a:.0050,w:.0024}):[]),
  {creases:8,at:[.5,under-.03,.30,.012],g:1.4,spread:.5,len:.07,w:.008,a:.005},
  {creases:4,at:[.5-ax,ay+.2,.05,.06],g:1.1,spread:.5,len:.12,w:.012,a:.005},{creases:4,at:[.5+ax,ay+.2,.05,.06],g:2,spread:.5,len:.12,w:.012,a:.005}]}}
// ribbed vest
const vest=()=>{const cup=[[0,.262],[.06,.250,1],[.108,.190,1],[.120,.10],[.170,.104],[.176,.20,1],[.200,.285,1],[.245,.335],[.232,.52,1],[.236,.70,1],[.243,.862],[0,.870]];return{asp:1,soft:.36,parts:[
 {shape:both([[0,.175],[.07,.165,1],[.116,.108],[.165,.108],[.17,.3],[0,.33]]),t:.004,r:.01,id:3},label(.182,.7),{shape:both(cup),t:.0095,r:.018,id:2,rib:{p:.0088,a:.0012}},
 ...twin({seam:at([[.002,.274],[.066,.262,1],[.118,.198,1],[.130,.104]]),a:.0044,w:.002,st:.005}),...twin({seam:at([[.160,.108],[.166,.205,1],[.190,.292,1],[.236,.345]]),a:.0044,w:.002,st:.005}),{seam:at([[-.24,.842],[0,.849,1],[.24,.842]]),a:.0036,w:.0018,st:.005},
 {creases:7,at:[.5,.6,.17,.18],g:1.5,spread:.35,len:.2,w:.014,a:.005},{fold:[at([[.16,.36],[.10,.46],[.09,.60]]),at([[-.17,.37],[-.11,.48],[-.08,.62]])],w:.018,a:.008}]}};
Object.assign(KINDS,{high:()=>brief(HIGH),highback:()=>brief({...HIGH,back:1,dip:-.004,leg:[[.285,.60],[.215,.725],[.135,.815]],c:[.090,.862]}),
 hip:()=>brief(HIP),hipback:()=>brief({...HIP,back:1,dip:-.004,leg:[[.290,.560],[.220,.655],[.140,.725]],c:[.086,.765]}),
 low:()=>brief(THONG),lowback:()=>brief({...THONG,back:1,dip:.004,leg:[[.225,.415],[.120,.460],[.052,.560]],c:[.026,.735]}),
 shortie:()=>legs({w:.262,y:.235,band:.036,out:.372,hem:.700,inn:.040,cr:.655}),
 boxer:()=>legs({w:.262,y:.120,band:.062,out:.330,hem:.800,inn:.030,cr:.600,pouch:1}),
 triangle:()=>bra({deep:.475,apex:[.212,.215],neck:[[.075,.395],[.150,.300]]}),triangleback:()=>bra({deep:.530,apex:[.205,.215],neck:[[.09,.505],[.160,.40]],seam:0}),
 scoop:()=>bra({deep:.395,apex:[.205,.170],strap:.062,neck:[[.085,.375],[.145,.290]],seam:0}),vest});
