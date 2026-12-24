// Quiet still life for soft-glow-beauty (Nalar Rawat): blush plaster, one low stone, long soft light.
import { boot } from '../kit.js';
import { at, toner, serum, jar, leanLid, rose, petal, teaSprig, slab } from '../models/beauty.js';
import { room, windowLight, balm, stickCap } from '../models/beauty-extra.js';
const L={wall:'#dfb5a9',backdrop:false,leaves:false,sun:[-1.7,.85,1.0],sunPower:760,fill:.92,exposure:.76,fov:18,fStop:1.6};
const set=(S,w)=>{room(S,{wall:'#e8c3b8',floor:'#efd2c8',plaster:true,z:-1.7});windowLight(S,L.sun,{w:2.7,h:3.3,p:[0,1.25,0],turn:.3,...w})};
const stone=(S,w,h,d,x=0,z=0,r=0)=>{const s=slab(w,h,d,'#eee0d6');s.position.x=x;s.position.z=z;s.rotation.y=r;S.add(s)};
const T1={label:'#fbf3ec',ink:'#7d3a47',cap:'#f6ece5',liquid:'#ee9dab'},J1={body:'#a85c66',ink:'#fff4ec',cream:'#f3e7d8'},S1={label:null};
boot({
 'soft-glow-beauty-1':{...L,cam:[0,2.0,12.6],look:[0,1.42,0],build(S){set(S);stone(S,2.3,.24,1.5,0,0,.06);S.add(at(toner(T1),-.12,.24,0,.06));S.add(at(rose({size:.55}),.62,.24,.42,.3))}},
 'soft-glow-beauty-2':{...L,cam:[0,2.0,12],look:[0,1.3,0],build(S){set(S);stone(S,2.3,.24,1.5,0,0,.06);S.add(at(serum(),-.14,.24,.1,.16));const p=teaSprig({size:1.15});p.rotation.set(-.1,.3,-.5);p.position.set(.35,.25,-.4);S.add(p)}},
 'soft-glow-beauty-3':{...L,cam:[0,2.6,11.6],look:[.06,1.05,0],build(S){set(S);stone(S,2.5,.24,1.7,0,0,.06);const j=at(jar(J1),-.3,.24,-.05,-.1);S.add(j);S.add(at(petal({size:.42}),.85,.242,.45,.8));S.add(at(petal({size:.38}),.2,0,1.25,2))}},
 'soft-glow-beauty-4':{...L,cam:[0,2.0,10],look:[0,1.15,0],build(S){set(S);stone(S,2.0,.24,1.4,0,0,.06);S.add(at(balm(),-.18,.24,.1,.05));S.add(at(stickCap({r:.31,h:.75,color:'#f7ebe3',shine:.45}),.55,.24,-.05));S.add(at(petal({size:.36}),.42,.242,.5,1))}},
 'soft-glow-beauty':{...L,cam:[0,2.6,14.6],look:[0,1.4,0],build(S){set(S,{w:3.1,h:3.7});stone(S,2.0,.5,1.1,-.45,-.7,.04);S.add(at(toner(T1),-.75,.5,-.65,.08));S.add(at(serum(),.95,0,-.15,-.1));S.add(at(jar(J1),-.6,0,.75,.05,.85));S.add(at(balm(),.32,0,.6,-.05,.85));S.add(at(rose({size:.4}),.93,0,1.3,.2))}},
 'soft-glow-beauty-wide':{...L,cam:[0,2.3,12.6],look:[0,1.32,0],build(S){set(S,{w:4.6});stone(S,2.3,.4,1.2,-1.15,-.6,.04);S.add(at(toner(T1),-1.3,.4,-.5,.1));S.add(at(serum(),1.45,0,-.1,-.1,1.05));S.add(at(jar(J1),-.35,0,.65,.05,.95));S.add(at(balm(),.68,0,.35,-.05,1));S.add(at(rose({size:.55}),-1.7,0,.75,.1))}},
});
