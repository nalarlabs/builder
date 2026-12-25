// Printed boxer shorts, loose shorts, trunks and socks as height maps, added to the flat garments of ref-plain-cotton.js. No browser needed:
// used by ../../sites/cinema-seats/garments.mjs (cut-outs) and ../sets/ref-cinema-seats.js (the same garments in a room).
// Prints are small drawings in a 40 x 40 box: [path, colour name]. spots() says where they go.
import { KINDS, both, flip, garment, vn, fbm } from './ref-plain-cotton.js';
export { garment, vn, fbm };
const at=P=>P.map(p=>[.5+p[0],p[1],p[2]]),pair=(L,o={})=>[{seam:at(L),...o},{seam:flip(at(L)),...o}],two=o=>[o,{...o,shape:flip(o.shape)}];
const mirror=o=>[o,{...o,at:[1-o.at[0],o.at[1],o.at[2],o.at[3]],g:Math.PI-o.g}];
const badge=(y,s=1)=>({shape:at([[-.031*s,y],[.031*s,y],[.031*s,y+.052*s],[-.031*s,y+.052*s]]),t:.0020,r:.004,on:1,id:4});
// fitted: elastic band with the back of it showing, curved front panels, short legs
function boxer(o={}){const L=o.leg??.783,c=.654;return{asp:.9,soft:.62,line:.75,uneven:.7,parts:[
 {shape:both([[0,.080],[.18,.083,1],[.336,.098],[.334,.13],[0,.18]]),t:.006,r:.012,id:3},
 {shape:both([[0,.205],[.18,.196,1],[.349,.176],[.366,.30,1],[.384,.46,1],[.396,.64,1],[.401,L-.02,1],[.400,L],[.30,L+.014,1],[.12,L+.021,1],[.041,L+.019],[.037,L-.06,1],[.026,c+.02,1],[0,c]]),t:.020,r:.052,id:1},
 // front panel stands a little higher
 {shape:both([[0,.20],[.09,.21,1],[.150,.40,1],[.136,.52,1],[.098,.60,1],[.045,c-.012,1],[0,c-.004,1]]),t:.017,r:.085,on:1},
 {shape:both([[0,.143],[.17,.130,1],[.338,.098],[.344,.12,1],[.350,.186],[.18,.212,1],[0,.221,1]]),t:.0215,r:.018,id:2,rib:{dir:[0,1],p:.0052,a:.0006}},
 {seam:at([[-.350,.184],[-.18,.211,1],[0,.220,1],[.18,.211,1],[.350,.184]]),a:.0060,w:.0026},{seam:at([[-.34,.112],[-.17,.143,1],[0,.156,1],[.17,.143,1],[.34,.112]]),a:.0018,w:.0014},
 ...pair([[.306,.208],[.316,.27,1],[.334,.36]],{a:.0044,w:.0020,st:.006}),...pair([[.372,.352],[.322,.336,1],[.262,.345,1],[.190,.400,1],[.150,.500,1],[.120,.578,1],[.070,.636,1],[.018,c-.006]],{a:.0062,w:.0024,st:.0065}),
 {seam:at([[.004,.224],[.006,.32,1],[.002,.44,1],[0,c-.01]]),a:.0040,w:.0020,st:.006},
 ...pair([[.040,L-.006],[.12,L-.004,1],[.30,L-.011,1],[.402,L-.025]],{a:.0034,w:.0016,st:.004}),
 {fold:[at([[.05,.62],[.13,.60],[.22,.54]]),at([[-.05,.62],[-.13,.60],[-.22,.54]]),at([[.045,.70],[.12,.68],[.20,.66]]),at([[-.045,.70],[-.12,.68],[-.20,.66]]),at([[.30,.42],[.32,.54],[.31,.68]]),at([[-.30,.42],[-.32,.54],[-.31,.68]])],w:.022,a:.010},
 ...mirror({creases:4,at:[.66,.40,.08,.12],g:1.3,spread:.4,len:.16,w:.014,a:.0035}),badge(.158)]}}
// loose woven shorts: gathered waist, fly with a button, curved side slits
function loose(){const wb=.166;return{asp:.9,soft:.55,line:.5,parts:[
 {shape:both([[0,.094],[.16,.097,1],[.268,.106],[.266,.13],[0,.15]]),t:.006,r:.012,id:3},
 ...two({shape:at([[-.02,.17],[.272,.162],[.314,.30,1],[.366,.48,1],[.418,.655],[.408,.700,1],[.380,.733,1],[.20,.768,1],[.046,.782],[.034,.70,1],[.018,.62,1],[0,.585]]),t:.013,r:.026,id:1,max:1}),
 {shape:both([[0,.17],[.272,.162],[.314,.30,1],[.20,.52,1],[.06,.575,1],[0,.583]]),t:.013,r:.026,id:1,max:1},
 {shape:both([[0,.122],[.15,.116,1],[.270,.106],[.274,.168],[.15,.180,1],[0,.184,1]]),t:.0185,r:.016,id:2,rib:{p:.010,a:.0016}},
 {seam:at([[-.274,.168],[-.15,.180,1],[0,.184,1],[.15,.180,1],[.274,.168]]),a:.0050,w:.0022},{seam:at([[-.27,.136],[0,.153,1],[.27,.136]]),a:.0030,w:.0014},
 {seam:at([[.004,.186],[.006,.36,1],[0,.583]]),a:.0058,w:.0026},{seam:at([[.040,.186],[.040,.37,1],[.028,.40,1],[.004,.412]]),a:.0034,w:.0016,st:.004},{shape:at([[.016,.262],[.030,.262],[.030,.276],[.016,.276]]),t:.0045,r:.006,on:1,id:6},
 ...pair([[.046,.764],[.20,.750,1],[.374,.716,1],[.402,.690,1],[.410,.655]],{a:.0032,w:.0016,st:.004}),
 ...mirror({creases:15,at:[.638,wb+.030,.135,.010],g:1.57,spread:.12,len:.075,w:.0065,a:.0080}),
 {fold:[at([[.03,.58],[.10,.55],[.17,.53]]),at([[-.03,.58],[-.10,.55],[-.17,.53]]),at([[.17,.24],[.20,.44],[.23,.66]]),at([[-.17,.24],[-.20,.44],[-.23,.66]]),at([[.10,.22],[.11,.40],[.12,.70]]),at([[-.10,.22],[-.11,.40],[-.12,.70]]),at([[.27,.30],[.31,.50],[.34,.66]]),at([[-.27,.30],[-.31,.50],[-.34,.66]])],w:.022,a:.012},badge(.126,.86)]}}
// a pair of socks, heel to the outside, crossing at the foot
function socks(o={}){const H=o.top??.05,turn=(P,a,x,y)=>P.map(([u,v,s])=>{const X=u-.5,Y=v-.5,c=Math.cos(a),d=Math.sin(a);return[.5+X*c-Y*d+x,.5+X*d+Y*c+y,s]});
 const one=(a,x,y,m,z)=>{const f=P=>{const q=turn(P,a,x,y);return m?flip(q):q},A=(P)=>f(P),leg=[[.43,H],[.57,H],[.573,.30,1],[.570,.56,1],[.585,.625,1],[.572,.690,1],[.520,.735,1],[.430,.800,1],[.340,.868,1],[.262,.892,1],[.215,.862,1],[.222,.805,1],[.290,.735,1],[.372,.660,1],[.424,.575,1],[.427,.30,1]];
  const c=Math.cos(m?-a:a),d=Math.sin(m?-a:a);
  return[{shape:A(leg),flat:z,t:.0125,r:.022,id:1,max:1},{shape:A([[.427,H-.004],[.573,H-.004],[.574,H+.105],[.426,H+.105]]),flat:z,t:.0145,r:.016,id:2,max:1,rib:{dir:[c,d],p:.0068,a:.0013}},
   {shape:A([[.590,.605],[.590,.700,1],[.522,.737],[.505,.655,1],[.568,.580]]),t:.0014,r:.010,on:1,id:5},{shape:A([[.292,.735],[.375,.840],[.262,.900,1],[.200,.868,1],[.215,.800,1]]),t:.0014,r:.010,on:1,id:5},
   {seam:A([[.426,H+.106],[.574,H+.106]]),a:.003,w:.0016},{fold:[A([[.45,.56],[.50,.60],[.555,.60]]),A([[.40,.68],[.45,.67],[.50,.70]]),A([[.46,.30],[.468,.44],[.46,.56]])],w:.013,a:.008}]};
 return{asp:1,soft:.6,line:.35,parts:[...one(.07,-.075,0,0,0),...one(.07,-.075,0,1,0)]}}
Object.assign(KINDS,{boxer:()=>boxer(),trunk:()=>boxer({leg:.735}),loose:()=>loose(),socks:()=>socks(),anklet:()=>socks({top:.30})});

/* ---- small drawings: colours are w white, a main, b second, c third, k dark ---- */
export const ART={
 popcorn:[['M12 17h16l-2.600 18H14.600z','w'],['M14.500 17h3l.8 18h-2.400zM20.500 17h3l-1.300 18h-2.400z','a'],['M12 17a4 4 0 0 1 1-7.400 5 5 0 0 1 8.600-3.200 4.500 4.500 0 0 1 6.900 4.200A3.700 3.700 0 0 1 28 17z','b']],
 chilli:[['M27 9c3 5 1 13-6 18-4 3-9 5-13 4 5-2 8-5 10-10 2-5 3-11 9-12z','a'],['M25 10c-.5-3 1-6 4-7l1 2c-2 1-2 2-1.500 4.500 1.500.5 1 2.500-3.500.5z','b']],
 lemon:[['M20 6a14 14 0 1 1 0 28 14 14 0 0 1 0-28z','a'],['M20 9a11 11 0 1 1 0 22 11 11 0 0 1 0-22z','w'],['M20 18 15 10.500a10 10 0 0 1 10 0zM21.700 19l5-7.500a10 10 0 0 1 3.200 9zM21.500 21.500l8 2a10 10 0 0 1-7.500 6.500zM18.500 21.500 18 30a10 10 0 0 1-7.500-6.500zM18.300 19l-8.200 1.500a10 10 0 0 1 3.200-9z','a']],
 fish:[['M4 21c5-8 15-10 23-3l8-6c-1.500 5-1.500 9 0 14l-8-5.500C19 27 9 27 4 21z','a'],['M10.500 17.500a1.900 1.900 0 1 1 0 3.800 1.900 1.900 0 0 1 0-3.800zM16 15.500c2 3 2 6 0 9.500l1.600.2c2.200-3.300 2.200-6.600 0-9.800zM21.500 16.800c1.300 2 1.300 4.300 0 6.500l1.500-.4c1-1.900 1-3.700 0-5.500z','w']],
 cup:[['M11 13h18l-2 22H13z','w'],['M12 20h16l-.9 9H12.900z','a'],['M9.500 9.500h21V13h-21z','b']],
 bowl:[['M8 19h24a12 12 0 0 1-7.500 11.500V33h-9v-2.500A12 12 0 0 1 8 19z','a'],['M9.500 18a4 4 0 0 1 4-4.500 6 6 0 0 1 10.500-1.500 5 5 0 0 1 6.500 6z','w'],['M29 5l1.500.8-8 11.500-1.500-1zM33 7l1.200 1-9 10-1.200-.8z','b']],
 banana:[['M10 9c1 11 8 18 21 17 1.500 0 2 2 .7 2.800C20 35 5 27 7.500 9.500 7.700 8 9.900 7.600 10 9z','a'],['M7 9.700 7.400 6l2.600-.4.2 3.900zM31.500 25.800l2.300.4-.6 2.600-2 .2z','k']],
 plane:[['M4 20 36 6 28 33l-9-7z','w'],['M36 6 19 26l-1 8 4.500-5.500z','a']],
 ticket:[['M6 13h28v4.500a2.700 2.700 0 0 0 0 5.300V27H6v-4.200a2.700 2.700 0 0 0 0-5.300z','a'],['M26 14.500h1.500v3H26zm0 4.500h1.500v3H26zm0 4.500h1.500V26H26zM11 17.500h11V19H11zm0 3.500h8v1.500h-8z','w']],
 glasses:[['M3 13h34v5c0 6-3 9-8 9-4.500 0-6.500-2.500-7.500-6h-3c-1 3.500-3 6-7.500 6-5 0-8-3-8-9z','w'],['M6.500 16h11c0 5-2 8-6 8s-5-3-5-8z','a'],['M22.500 16h11c0 5-1 8-5 8s-6-3-6-8z','b']],
 star:[['M20 5l4.400 9.400 10.300 1.300-7.600 7.100 2 10.200L20 28l-9.100 5 2-10.200-7.600-7.100 10.300-1.300z','a']],
 bean:[['M20 6c7 0 11 6 11 14S27 34 20 34 9 28 9 20 13 6 20 6z','a'],['M21 7c-5 5 3 9-2 13-4 4 3 8 0 13.500l-1.500-.5c1-5-5-9-1-13.500 3-3-2-8 3-12.700z','k']],
 dot:[['M20 12a8 8 0 1 1 0 16 8 8 0 0 1 0-16z','a']]};
const rnd=s=>()=>{s=(s*16807)%2147483647;return(s-1)/2147483646};
/** places for a scattered print: [x, y, turn, size] in garment widths */
export function spots({gap=.105,size=.055,turn=.7,seed=3,asp=1}={}){const R=rnd(seed*991),o=[],dy=gap*.86;for(let j=0;j*dy<asp+gap;j++)for(let i=0;i*gap<1+gap;i++)o.push([i*gap+(j%2?gap/2:0)+(R()-.5)*gap*.34,j*dy+(R()-.5)*gap*.34,(R()-.5)*2*turn*Math.PI,size*(.92+R()*.16)]);return o}
// every garment of the shop: kind, cloth colour c, band, heel (cord), badge, print
export const GOODS={
 'popcorn':{k:'boxer',c:'#1c2147',band:'#151936',art:'popcorn',col:{w:'#f4efe4',a:'#c9302c',b:'#f3cf73'}},
 'chilli':{k:'boxer',c:'#2f4135',band:'#26352b',art:'chilli',col:{a:'#d2452c',b:'#8fae5b'}},
 'glasses':{k:'boxer',c:'#2c4a6e',band:'#1d3350',badge:'#ece3d0',art:'glasses',o:{gap:.10,size:.052,turn:.25},col:{w:'#f1f0ea',a:'#cf3e35',b:'#2f9fb0'}},
 'fish':{k:'boxer',c:'#81925f',band:'#74854f',art:'fish',o:{gap:.10,size:.058,turn:.3},col:{a:'#26301f',w:'#b9c58f'}},
 'beans':{k:'boxer',c:'#5e6550',band:'#575f43',art:'bean',o:{gap:.042,size:.027,turn:.6},col:{a:'#23271f',k:'#5e6550'}},
 'banana':{k:'boxer',c:'#7fb0c6',band:'#1f3a5a',badge:'#ece3d0',art:'banana',col:{a:'#f6d24a',k:'#5a3b20'}},
 'lemon':{k:'boxer',c:'#1f55a8',band:'#1a478f',badge:'#ece3d0',art:'lemon',col:{a:'#f7d13c',w:'#fff6cf'}},
 'ticket':{k:'boxer',c:'#9c1c22',band:'#801419',badge:'#ece3d0',art:'ticket',o:{gap:.12,size:.062,turn:.35},col:{a:'#f2cf83',w:'#9c1c22'}},
 'bowl':{k:'boxer',c:'#5b1f33',band:'#4b172a',art:'bowl',o:{turn:.3},col:{a:'#e8893a',w:'#f6efe0',b:'#e9c98d'}},
 'plane':{k:'boxer',c:'#22333b',band:'#1b2a31',art:'plane',o:{gap:.12,size:.056,turn:.5},col:{w:'#f2efe6',a:'#b9c6c9'}},
 'stripe':{k:'boxer',c:'#1f5d63',band:'#16243f',badge:'#ece3d0',line:{step:.022,w:.0075,c:'#11303f'}},
 'cup':{k:'boxer',c:'#c7d6dc',band:'#b9cad1',badge:'#ece3d0',art:'cup',o:{turn:.25},col:{w:'#ffffff',a:'#b8683c',b:'#3a2a22'}},
 'plain-black':{k:'boxer',c:'#1f2022',band:'#191a1c'},'plain-navy':{k:'boxer',c:'#1d2440',band:'#171d35'},'plain-green':{k:'boxer',c:'#1d4034',band:'#17352b'},'plain-wine':{k:'trunk',c:'#5a1a2a',band:'#4b1423'},'plain-grey':{k:'trunk',c:'#9a9c9e',band:'#26282b',heather:.8},
 'loose-star':{k:'loose',c:'#172048',band:'#172048',badge:'#ece3d0',art:'star',o:{gap:.075,size:.026,turn:.3},col:{a:'#f1e6c6'}},
 'loose-stripe':{k:'loose',c:'#e9e4d8',band:'#e9e4d8',line:{step:.034,w:.009,c:'#9c1c22'}},
 'loose-mint':{k:'loose',c:'#b7dcd6',band:'#b7dcd6',badge:'#ece3d0',art:'chilli',o:{gap:.10,size:.044},col:{a:'#d2452c',b:'#3e6b45'}},
 'loose-green':{k:'loose',c:'#1f4a3b',band:'#1f4a3b'},
 'sock-navy':{k:'socks',c:'#1d2748',band:'#1d2748',cord:'#b9302b',art:'popcorn',o:{gap:.085,size:.050,turn:.2},col:{w:'#f4efe4',a:'#c9302c',b:'#f3cf73'}},
 'sock-mustard':{k:'socks',c:'#e0a02c',band:'#e0a02c',cord:'#f2e8d2',art:'banana',o:{gap:.09,size:.048,turn:.4},col:{a:'#fff3c4',k:'#5a3b20'}},
 'sock-green':{k:'socks',c:'#25463a',band:'#25463a',cord:'#e0a02c',art:'dot',o:{gap:.062,size:.036},col:{a:'#dfe6d2'}},
 'sock-white':{k:'socks',c:'#f1f0ec',band:'#f1f0ec',cord:'#f1f0ec',line:{step:.05,w:.012,c:'#9c1c22',y:[.095,.155]}},
 'sweat-wine':{k:'crew',c:'#57293a',art1:['popcorn',.60,.36,.066],col:{w:'#f4efe4',a:'#c9302c',b:'#f3cf73'}},
 'sweat-sage':{k:'crew',c:'#8fa08a',art1:['ticket',.60,.36,.062],col:{a:'#9c1c22',w:'#f2cf83'}},
 'sweat-brown':{k:'crew',c:'#4a372f',art1:['glasses',.60,.36,.066],col:{w:'#f1f0ea',a:'#cf3e35',b:'#2f9fb0'}},
 'sweat-blue':{k:'crew',c:'#5877a0',art1:['chilli',.60,.36,.066],col:{a:'#e0472c',b:'#cfe08a'}},
 'sweat-navy':{k:'crew',c:'#1b2940',art1:['banana',.60,.36,.066],col:{a:'#f6d24a',k:'#5a3b20'}}};
/** the drawings of one garment as [path, colour, x, y, turn, size]; stripes as {x,w,c} */
export function drawing(d,asp){const L=[];if(d.art)for(const[x,y,r,s]of spots({asp,...d.o}))for(const[p,c]of ART[d.art])L.push([p,d.col[c],x,y,r,s]);if(d.art1){const[a,x,y,s]=d.art1;for(const[p,c]of ART[a])L.push([p,d.col[c],x,y,-.12,s])}return L}
