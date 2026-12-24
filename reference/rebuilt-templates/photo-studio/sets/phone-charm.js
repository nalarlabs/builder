// phone-charm: pastel sky and pink, clouds, bubbles and beads, low straight camera, soft bright light. Nalar Pop.
import { T, mat, mesh, boot } from '../kit.js';
import { phoneCase, lean, put, disc, outline } from '../models/gadgets.js';
import { cloudCase, beadStrap, flowerGrip, cloudProp, bubble, sweep, panel, POP } from '../models/gadgets-extra.js';
const PK='#ffb3c6',SK='#a9d3f7',YE='#FFD45C',RD='#e8486f';
const base={cam:[0,1.45,9.6],look:[0,1.12,0],fov:20,leaves:false,sun:[-.8,1.5,1.5],sunPower:300,fill:.92,exposure:.74,fStop:3};
const peachy=o=>phoneCase({finish:'gloss',color:'#ff9f80',ink:'#a32746',size:1.15,word:'nalar pop',font:POP,phone:'#f3ece6',charm:['#ffd45c','#ffb3c6','#fff6ea','#9fcdf4','#e8486f'],...o});
const cloud=()=>cloudCase({color:'#86bff0',phone:'#f3f6fa'});
const gripPhone=()=>{const p=phoneCase({finish:'gloss',color:'#ffd766',word:'',phone:'#f7f1e4'}),f=flowerGrip({raw:true,open:.6});f.scale.setScalar(.92);f.position.set(0,-.22,.074);p.children[0].add(f);return p};
const arch=(c)=>{const P=[];for(let i=0;i<=40;i++){const a=Math.PI*(1-i/40);P.push(new T.Vector3(Math.cos(a)*.78,1.42+Math.sin(a)*.78,0))}return mesh(sweep([new T.Vector3(-.78,0,0),...P,new T.Vector3(.78,0,0)],outline(.17,.1,.09,12),new T.Vector3(0,0,1),{n:200}),mat({color:c,roughness:.55}))};
const hang=()=>{const G=new T.Group(),a=arch('#ffffff');G.add(a);const pin=mesh(new T.CapsuleGeometry(.03,.3,8,24),mat({color:'#f3c65a',metalness:1,roughness:.2}),[0,1.98,.2],[Math.PI/2,0,0]);G.add(pin);const b=beadStrap();b.position.set(0,2.01-1.827*.98,.28);b.scale.setScalar(.98);G.add(b);return G};
const st=(p,o)=>lean(p,{ang:.13,hb:.6,color:'#ffffff',w:.5,d:.3,...o});
boot({
 'phone-charm-1':{...base,wall:SK,build(S){S.add(disc(1.12,.2,PK));S.add(put(cloudProp(1.0),-.75,0,-1.5),put(cloudProp(.7),1.25,0,-1.2));S.add(put(st(peachy()),-.12,.2,0,.16,1));S.add(put(bubble(.17,YE),-.82,.2,.42),put(bubble(.1,RD),.78,.2,.5))}},
 'phone-charm-2':{...base,wall:PK,build(S){S.add(disc(1.12,.2,'#ffd9e2'));S.add(put(cloudProp(1.0),.8,0,-1.5),put(cloudProp(.7),-1.2,0,-1.2));S.add(put(st(cloud()),0,.2,0,-.18,.95));S.add(put(bubble(.15,SK),.8,.2,.45),put(bubble(.09,YE),-.72,.2,.55))}},
 'phone-charm-3':{...base,wall:'#ffd978',build(S){S.add(disc(1.12,.2,'#ffe9ae'));S.add(put(cloudProp(.8),-1.15,0,-1.4),put(cloudProp(.8),1.2,0,-1.4));S.add(put(hang(),0,.2,0,0,.92));S.add(put(bubble(.13,PK),-.45,.2,.6),put(bubble(.08,SK),.42,.2,.66))}},
 'phone-charm-4':{...base,wall:SK,build(S){S.add(disc(1.12,.2,PK));S.add(put(cloudProp(1.0),.85,0,-1.5),put(cloudProp(.7),-1.2,0,-1.2));S.add(put(st(gripPhone()),-.2,.2,-.1,-.2,1));S.add(put(flowerGrip({petal:'#ffffff'}),.62,.2,.5,-.55,.7))}},
 'phone-charm':{...base,wall:SK,fov:21,build(S){S.add(disc(1.45,.16,PK));S.add(put(cloudProp(1.2),-.9,0,-1.7),put(cloudProp(.9),1.2,0,-1.6));S.add(put(st(peachy({charm:null})),-.64,.16,-.25,.14,1),put(st(cloud()),.6,.16,-.3,-.12,.95),put(flowerGrip(),-.02,.16,.8,-.1,.56));const b=beadStrap();b.rotation.x=-.12;S.add(put(b,-.68,.17,.3,.08,.42),put(bubble(.11,YE),1.02,.16,.55))}},
 'phone-charm-wide':{...base,wall:SK,fov:19.4,look:[-.03,1.06,0],build(S){S.add(put(cloudProp(1.2),-2,0,-1.7),put(cloudProp(1),1.9,0,-1.6));S.add(put(hang(),-1.6,0,-.1,.08,.82),put(st(peachy({charm:null})),-.27,0,-.1,.1,1),put(st(cloud()),.87,0,-.1,-.1,.95),put(flowerGrip(),1.9,0,.2,-.25,.85),put(bubble(.12,YE),.3,0,.7),put(bubble(.09,RD),-.86,0,.65))}},
});
