// Glossy make-up shot for lip-tint (Nalar Tint): candy pink seamless, hard flash, shades in a row, smears.
import { boot } from '../kit.js';
import { at } from '../models/beauty.js';
import { tintSquare, gloss, blushStick, stickCap, smear, blob, tip, step } from '../models/beauty-extra.js';
const L={wall:'#ff6a9a',leaves:false,sun:[-.55,1.25,1.3],sunPower:1000,fill:.36,exposure:.72,fov:24,cam:[0,3.3,9.6],look:[0,1.05,0],fStop:5};
const BERRY='#7d0229',PEACH='#f0522e',RED='#b8051a',PINK='#d81b60',NUDE='#b5503f',WINE='#6a0a1a',PLUM='#4a0726',GLOSS='#e8336d';
boot({
 'lip-tint-1':{...L,seed:4,build(S){S.add(at(tintSquare({liquid:BERRY}),-.12,0,-.1,.2));S.add(at(smear({l:2.0,w:.36,color:BERRY}),.1,0,1.15,1.25));S.add(at(blob(.13,BERRY),-.95,0,.75))}},
 'lip-tint-2':{...L,seed:8,build(S){S.add(at(tintSquare({liquid:PEACH}),-.12,0,-.1,.2));S.add(at(smear({l:2.0,w:.36,color:PEACH}),.1,0,1.15,1.25));S.add(at(blob(.13,PEACH),-.95,0,.75))}},
 'lip-tint-3':{...L,seed:6,build(S){S.add(at(blushStick({shade:'#dc3d63'}),-.3,0,0,.08,1.15));S.add(at(stickCap({r:.42,h:.9,color:'#fff7f8',shine:.16}),.78,0,-.1));S.add(at(smear({l:1.7,w:.34,color:'#dc3d63',t:.035}),.1,0,1.2,1.25))}},
 'lip-tint-4':{...L,seed:9,build(S){S.add(at(gloss({liquid:GLOSS}),-.1,0,-.1,.06,1.15));S.add(at(smear({l:1.8,w:.34,color:GLOSS}),.15,0,1.2,1.25));S.add(at(blob(.15,GLOSS),-1.0,0,.7));S.add(at(blob(.08,GLOSS),-.78,0,.95))}},
 'lip-tint':{...L,cam:[0,3.3,13],look:[0,1.75,0],seed:12,build(S){S.add(at(step(3.2,1.05,.9,'#ff86ac'),0,0,-.5));[PLUM,BERRY,RED,PEACH].forEach((c,i)=>S.add(at(tintSquare({liquid:c}),-1.08+i*.72,1.05,-.5,.06)));S.add(at(blushStick({shade:'#dc3d63'}),-1.0,0,.75,.08,.66));S.add(at(gloss({liquid:GLOSS}),1.0,0,.95,-.05,.58));S.add(at(smear({l:1.2,w:.24,color:BERRY}),0,0,.65,1.35));S.add(at(smear({l:1.0,w:.2,color:PEACH}),0,0,1.2,1.4))}},
 'lip-tint-wide':{...L,cam:[0,3.0,10.9],look:[0,1.72,0],seed:12,build(S){S.add(at(step(5.7,1.0,.9,'#ff86ac'),0,0,-.5));[PLUM,BERRY,RED,PEACH,PINK,NUDE,WINE].forEach((c,i)=>S.add(at(tintSquare({liquid:c}),-2.4+i*.8,1.0,-.5,.04)));S.add(at(blushStick({shade:'#dc3d63'}),-1.2,0,.7,.08,.66));S.add(at(gloss({liquid:GLOSS}),1.2,0,.9,-.06,.58));S.add(at(smear({l:1.5,w:.24,color:BERRY}),0,0,.6,1.35));S.add(at(smear({l:1.3,w:.2,color:PEACH}),0,0,1.15,1.4))}},
});
