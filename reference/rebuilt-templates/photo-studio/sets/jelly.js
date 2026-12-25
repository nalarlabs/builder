// Bouncy colour blocks for jelly (Nalar Jelly): mint and pink, see-through soaps, balls, water drops.
import { boot } from '../kit.js';
import { at, dew, box } from '../models/beauty.js';
import { room, disc, ball, jellySoap, jellyDome, soapBar, candle, bathSalt, saltPile } from '../models/beauty-extra.js';
const MINT='#5fcfb0',PINK='#ff7da6',TEAL='#0f8f7d',L={wall:MINT,backdrop:false,leaves:false,sun:[1.0,1.25,1.35],sunPower:720,fill:.72,exposure:.74,fov:22,cam:[0,2.1,10.6],look:[0,1.05,0],fStop:4};
const set=(S,x=0,y=1.75,r=1.32)=>room(S,{wall:MINT,floor:PINK,z:-1.6,circle:{x,y,r,color:'#fff0f3'}});
const flat=o=>{o.rotation.x=-Math.PI/2;return box(o)};
const W='#37c9ae';
boot({
 'jelly-1':{...L,seed:3,build(S){set(S);S.add(at(disc(1.2,.26,'#fff1f4'),0,0,0));S.add(at(flat(jellySoap({color:'#7ff0da',depth:1.3,plain:true})),0,.26,-.05,.12));S.add(at(jellySoap(),0,.885,-.05,-.08));S.add(at(jellyDome({color:'#ff6a9b',depth:.9}),-.85,0,1.25,.2,.6));dew(S,0,[[.75,1.35,.15],[1.02,1.12,.08],[.42,1.52,.07]],W)}},
 'jelly-2':{...L,seed:5,build(S){set(S);S.add(at(disc(1.2,.26,'#fff1f4'),0,0,0));S.add(at(flat(soapBar({color:'#bfeee0',plain:true})),0,.26,-.05,.14));S.add(at(soapBar({color:'#ffb3c9',ink:'#c2184f'}),0,.765,-.05,-.08));S.add(at(ball(.27,TEAL),-.95,0,1.05));dew(S,0,[[.75,1.35,.15],[1.02,1.12,.08]],W)}},
 'jelly-3':{...L,seed:7,build(S){set(S);S.add(at(disc(1.2,.26,'#fff1f4'),0,0,0));S.add(at(candle(),-.05,.26,0,0,1.3));S.add(at(ball(.27,TEAL),.95,0,1.0));S.add(at(jellyDome({color:'#2fd0b2',depth:.9}),-.9,0,1.15,.2,.55))}},
 'jelly-4':{...L,seed:9,build(S){set(S);S.add(at(disc(1.2,.26,'#fff1f4'),0,0,0));S.add(at(bathSalt(),-.05,.26,0,0,1.15));S.add(at(saltPile({n:330}),.5,0,1.4));S.add(at(ball(.2,'#ff6f9c'),-.95,0,1.05))}},
 'jelly':{...L,cam:[0,2.6,12.8],look:[0,1.5,0],seed:11,build(S){set(S,0,2.35,1.4);S.add(at(disc(.76,1.05,'#fff1f4'),.78,0,-.45));S.add(at(bathSalt(),.78,1.05,-.45,-.08,1.05));S.add(at(disc(.76,.85,'#fff1f4'),-.78,0,-.45));S.add(at(candle(),-.78,.85,-.45,.08,1.08));S.add(at(soapBar({color:'#ffb3c9',ink:'#c2184f'}),.72,0,.85,-.08,.82));S.add(at(jellySoap(),-.72,0,.85,.1,.85));dew(S,0,[[.05,1.5,.11],[-.18,1.68,.06]],W)}},
 'jelly-wide':{...L,cam:[0,2.2,11],look:[0,1.12,0],seed:11,build(S){set(S,0,1.75,1.7);S.add(at(disc(.85,.4,'#fff1f4'),1.72,0,-.3));S.add(at(bathSalt(),1.72,.4,-.3,-.12,1.05));S.add(at(candle(),-1.8,0,-.1,.14,1.25));S.add(at(disc(1.02,.4,'#fff1f4'),0,0,-.45));S.add(at(flat(soapBar({color:'#bfeee0',plain:true})),0,.4,-.45,.1));S.add(at(soapBar({color:'#ffb3c9',ink:'#c2184f'}),0,.9,-.45,-.02));S.add(at(jellySoap(),-.5,0,.95,.08,.72));S.add(at(jellyDome({color:'#2fd0b2',depth:.9}),.62,0,.95,.2,.75));dew(S,0,[[1.3,1.0,.1],[1.52,.85,.06]],W)}},
});
