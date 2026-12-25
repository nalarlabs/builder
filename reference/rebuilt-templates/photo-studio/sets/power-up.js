// power-up: night set, indigo backdrop, glossy floor, periwinkle and yellow rim light, neon hoop. Nalar Play.
import { T, mat, mesh, boot } from '../kit.js';
import { earbuds, earbud, put, disc } from '../models/gadgets.js';
import { headset, speaker, deskLamp, deskMat, panel } from '../models/gadgets-extra.js';
const PE='#8FA2FF',YE='#FFC83D';
const base={wall:'#43347c',cam:[0,1.55,8.6],look:[0,1.02,0],fov:21,leaves:false,sun:[-1,1.2,-.6],sunPower:0,fill:.07,exposure:1.0,fStop:4};
function night(S,{hoop=1.25,x=0,w=1}={}){const f=mesh(new T.PlaneGeometry(30,7),mat({color:'#0d0a26',roughness:.13,clearcoat:1,clearcoatRoughness:.04}),[0,.004,1.6],[-Math.PI/2,0,0]);S.add(f);
 S.add(panel(PE,22,1.6,3.4,[-3.6*w,2.2,-.9],[0,.8,0]),panel(YE,20,1.4,3.2,[3.6*w,2.0,-1.1],[0,.8,0]),panel('#cfd4ff',9,3,2,[-1.6,4.6,3.6],[0,.7,0]),panel('#8f7dff',5,5,1.2,[0,3.6,-1.4],[0,1.4,-3.2]));
 if(hoop)S.add(mesh(new T.TorusGeometry(hoop,.022,20,200),mat({color:'#000',emissive:new T.Color('#8a9bff'),emissiveIntensity:1.7}),[x,1.16,-1.15]))}
const ear=o=>earbuds({color:'#2b2660',inner:'#17133a',accent:YE,tip:'#12102a',face:'#3a3480',ink:'#ffffff',lidWord:'Nalar Play',glow:null,light:YE,buds:'both',...o});
const spk=()=>speaker({color:'#332c78',grille:'#191540',glow:PE,word:'Nalar Play'});
const book=()=>{const G=new T.Group();G.add(deskMat(.74,.52,YE,.05,.03));const p=deskMat(.7,.48,'#fbf3e0',.03,.02);p.position.y=.05;G.add(p);return G};
boot({
 'power-up-1':{...base,build(S){night(S);S.add(put(headset({word:'Nalar'}),0,.005,0,-.72,1.0))}},
 'power-up-2':{...base,build(S){night(S);S.add(put(ear({buds:'one'}),-.16,.005,-.1,-.2,1.0),put(earbud({color:'#2b2660',accent:YE,tip:'#12102a',face:'#3a3480'}),.66,.005,.55,-.1,1.0))}},
 'power-up-3':{...base,build(S){night(S);S.add(put(spk(),0,.005,0,-.35,1.32))}},
 'power-up-4':{...base,build(S){night(S);S.add(put(deskLamp(),0,.005,0,-.15,1.05),put(book(),.42,.005,.22,-.25))}},
 'power-up':{...base,fov:22.5,build(S){night(S,{hoop:1.35});S.add(put(headset(),-.42,.005,-.35,-.6,.95),put(deskLamp({side:-1}),.68,.005,-.6,.1,1.12),put(spk(),.62,.005,.4,-.3,.72),put(ear(),-.42,.005,.95,.2,.55))}},
 'power-up-wide':{...base,look:[.08,.98,0],fov:19.8,build(S){night(S,{hoop:1.3,w:1.25});S.add(put(headset(),-.42,.005,-.2,-.6,.98),put(deskLamp({side:-1}),1.45,.005,-.35,.1,1.08),put(spk(),.92,.005,.4,-.25,.8),put(ear(),-1.5,.005,.45,.3,.66))}},
});
