// sticker-pack: collector's flat lay seen straight from above on lilac. Products: ../models/street-extra.js and ../models/clothes.js
import { T, mat, mesh, normalFrom, noise, boot } from '../kit.js';
import { foldedTee } from '../models/clothes.js';
import { pin, sticker, stickerSheet, keyring, ART, nameArt, drawArt, ROUND } from '../models/street-extra.js';
const at=(S,o,x,y,z,ry=0,s=1)=>{o.position.set(x,y,z);o.rotation.y=ry;o.scale.setScalar(s);S.add(o);return o};
const V='#5b2be0',L='#b7a3f8';
const paperN=()=>{const t=normalFrom(1024,1024,(g,w,h)=>noise(g,w,h,[[9000,1,3,.3],[300,10,60,.05]]),.8);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(5,5);return t};
// lilac paper, plus a long soft light above the camera that draws a glossy streak on enamel and vinyl
const ground=(S,lx=.5)=>{const l=new T.RectAreaLight('#ffffff',4.5,.9,14);l.position.set(lx,12.4,.9);l.rotation.set(-Math.PI/2,0,-.75);S.add(l);S.add(mesh(new T.PlaneGeometry(24,24),mat({color:L,roughness:.9,normalMap:paperN()}),[0,0,0],[-Math.PI/2,0,0]))};
const base={wall:L,backdrop:false,leaves:false,sun:[-1.1,1.7,-.75],sunPower:560,fill:.5,exposure:.70,fov:22,cam:[0,11,.02],look:[0,0,0],fStop:8};
const name=nameArt(V,'#ffffff');
const logo=(g,w,h)=>{drawArt(g,ART.star,w*.5,h*.30,w/200*.42,-.12,{border:9});g.fillStyle=V;g.font=`400 ${w*.185}px ${ROUND}`;g.textAlign='center';g.fillText('NALAR',w/2,h*.64)};
const tee=()=>foldedTee({color:'#f3efff',collar:V,label:{bg:V,fg:'#fff',name:'Nalar',font:ROUND,size:300},print:logo});
boot({
 'sticker-pack-1':{...base,build(P){ground(P,1.7);const y=0,S=new T.Group();S.scale.setScalar(.86);P.add(S);at(S,pin(name,{size:1.18}),0,y,0,.05);const n=['cup','cloud','becak','chilli','star'];[[-.52,-.82,.10],[.56,-.76,-.08],[.72,.82,-.05],[-.02,.93,.1],[-.72,.80,.14]].forEach(([x,z,r],i)=>at(S,pin(ART[n[i]],{size:.92}),x,y,z,r))}},
 'sticker-pack-2':{...base,build(S){ground(S);at(S,stickerSheet({w:1.95}),-.06,0,.0,.08);at(S,sticker(ART.star,{w:.8}),1.12,.0,-1.30,-.25);at(S,sticker(ART.chilli,{w:.8,dir:2.4}),-1.16,.0,1.26,.3)}},
 'sticker-pack-3':{...base,build(S){ground(S);at(S,keyring(),0,0,.12,-.04,1.12)}},
 'sticker-pack-4':{...base,cam:[0,11,.6],look:[0,0,.02],build(S){ground(S);at(S,tee(),0,0,0,-.06,1.08)}},
 'sticker-pack':{...base,build(S){ground(S);at(S,tee(),-.60,0,-.92,.07,.88);at(S,stickerSheet({w:1.25}),.86,0,.98,-.08);at(S,keyring(),-.72,0,1.08,.12,.78);
  at(S,pin(name,{size:.7}),.98,0,-1.72,.05);at(S,pin(ART.cup,{size:.62}),.72,0,-1.02,-.1);at(S,pin(ART.chilli,{size:.62}),1.3,0,-.95,.1);at(S,pin(ART.becak,{size:.62}),.95,0,-.32,.05)}},
 'sticker-pack-wide':{...base,cam:[0,9.6,.02],build(S){ground(S);at(S,tee(),-1.82,0,-.05,.06,.98);at(S,stickerSheet({w:1.72}),.12,0,.02,-.05);at(S,keyring(),1.86,0,.56,-.08,.82);
  at(S,pin(name,{size:.86}),1.78,0,-1.36,.05);at(S,pin(ART.cup,{size:.62}),1.36,0,-.78,-.1);at(S,pin(ART.chilli,{size:.62}),2.34,0,-.84,.12)}},
});
