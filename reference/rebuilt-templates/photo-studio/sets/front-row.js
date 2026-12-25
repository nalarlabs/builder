// Template front-row: velvet curtain, one round spotlight, satin and gold, strong shadow
import { T, mat, mesh, lathe, prof, boot } from '../kit.js';
import { rod } from '../models/clothes.js';
import { crepeDress } from '../models/clothes-dress.js';
import { satinScarf, partyClutch, earringCard, velvetDrape, spotGobo, gold } from '../models/clothes-extra.js';
const at=(S,o,x,y,z,ry=0,s=1)=>{o.position.set(x,y,z);o.rotation.y=ry;o.scale.setScalar(s);S.add(o);return o};
const SUN=[-.55,.75,1.5],base={wall:'#5a0a1c',leaves:false,sun:SUN,sunPower:1000,fill:.3,exposure:.8,cam:[0,1.9,9.6],look:[0,1.5,0],fov:22};
const set=(S,aim=[0,1.6,-.4],r=1.55,drape={})=>{S.add(velvetDrape({color:'#5f0a1e',sheen:'#ff7d95',...drape}));S.add(spotGobo(SUN,r,aim,15))};
const podium=(r,h,c='#f3aebb')=>{const G=new T.Group();G.add(mesh(lathe(prof([[0,0],[r,0,.02],[r,h,.03],[0,h]]),160),mat({color:c,roughness:.32,clearcoat:.5,clearcoatRoughness:.15})));G.add(mesh(new T.TorusGeometry(r+.002,.018,14,200),gold('#e0b04c'),[0,.07,0],[Math.PI/2,0,0]));return G};
const hang=(S,o,x,y,z,ry,s=1)=>{at(S,o,x,y,z,ry,s);const r=rod({color:'#e0b04c'});r.position.set(0,y+o.userData.rodY*s,z);S.add(r)};
boot({
 'front-row-1':{...base,build(S){set(S,[0,1.55,-.4],1.75);hang(S,crepeDress({color:'#a30d27'}),0,.15,0,.12,.8)}},
 'front-row-2':{...base,build(S){set(S,[0,1.45,-.3]);S.add(podium(1.25,.55));at(S,partyClutch({color:'#b30c28'}),0,.55,.1,-.18,1.0)}},
 'front-row-3':{...base,build(S){set(S,[0,1.6,-.4],1.7);hang(S,satinScarf({}),0,.3,0,.1,.98)}},
 'front-row-4':{...base,build(S){set(S,[0,1.6,-.3]);S.add(podium(1.1,.4));at(S,earringCard({}),0,.4,.1,-.12,1.02)}},
 'front-row':{...base,cam:[0,2.1,10.6],look:[0,1.75,0],build(S){set(S,[0,1.8,-.4],2.0);hang(S,crepeDress({color:'#a30d27',tag:null}),-.62,.3,-.5,.12,.86);const p=podium(.66,.7);p.position.set(.56,0,.7);S.add(p);at(S,partyClutch({color:'#f3aebb'}),.56,.7,.75,-.2,.64)}},
 'front-row-wide':{...base,cam:[0,1.9,10],look:[0,1.5,0],fov:19,build(S){set(S,[0,1.6,-.4],2.1);hang(S,crepeDress({color:'#a30d27',tag:null}),-1.0,.12,-.4,.14,.79);const p=podium(1.0,.6);p.position.set(.95,0,.5);S.add(p);at(S,partyClutch({color:'#f3aebb'}),.95,.6,.55,-.2,1.02)}},
});
