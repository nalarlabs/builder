// Template calm-home-living: off-white plaster, pale oak shelf, late sun through a window. Products: Nalar Rumah.
import { T, mesh, boot } from '../kit.js';
import { mug, plate, stack, bowl, towelOnBlock, sticksOnRest, lean, put, GAP } from '../models/home.js';
import { plasterMat, wall, oak, windowLight } from '../models/home-extra.js';
const B={k:.26,m:.56,y:.55},SAGE='#5f7f69',OCHRE='#bd8547',CREAM='#efe7d6',PLATE={glaze:'#b4c0a6',rim:'#a8763f',ink:'#35503f'},TOWEL={base:'#f3ecdd',stripeA:SAGE,stripeB:OCHRE,tagColor:'#46634f',brand:B};
const SUN=[-1.75,.95,1.25],D=2.6,WZ=-1.35;
const base={wall:'#e6dccb',backdrop:false,leaves:false,sun:SUN,sunPower:700,fill:.68,exposure:.86,fov:24,cam:[0,1.9,9.4],look:[0,.72,0],focus:[0,.6,.6]};
function room(S,at=[.25,1.15,-.6],o={}){S.add(wall(plasterMat('#ebe2d2'),WZ));const t=oak({d:D,len:11});t.position.z=WZ+D/2;S.add(t);S.add(windowLight(at,SUN,{roll:.06,...o}))}
const FRONT=WZ+D;
const mugC={glazeTop:CREAM,glazeBottom:SAGE,ink:'#f7f0e0',brand:B},bowlC={glaze:OCHRE,inside:'#f3ead8',brand:B};
boot({
 'calm-home-living-1':{...base,build(S){room(S);put(S,mug(mugC),-.16,.1,0,-.12)}},
 'calm-home-living-2':{...base,fov:27,look:[0,.95,0],build(S){room(S);wallPlate(S,plate(PLATE),-.15);put(S,stack(3,PLATE),.1,.0)}},
 'calm-home-living-3':{...base,look:[0,.55,0],cam:[0,2.5,9.3],build(S){room(S,[.25,.9,-.6]);put(S,bowl(bowlC),0,-.15,0,.05);sticksOnRest(S,.1,.98,.06,2.2)}},
 'calm-home-living-4':{...base,look:[0,-.25,0],cam:[0,1.2,9.4],build(S){room(S,[.3,-.3,1]);const t=towelOnBlock(1.75,1.5,{W:1.75,tag:[.1,.46,.52,.76],...TOWEL});t.position.set(0,0,FRONT);S.add(t)}},
 'calm-home-living':{...base,cam:[0,2.2,11],look:[0,.62,0],fov:27,build(S){room(S,[.2,1.1,-.3],{w:2.1,h:1.9});group(S,1)}},
 'calm-home-living-wide':{...base,cam:[0,2.1,11],look:[-.08,.7,0],fov:17.4,build(S){room(S,[.2,1,-.3],{cols:3,w:1.7,h:1.8,edge:1});group(S,1.25)}},
});
// a plate standing on the shelf, leaning on the wall
function wallPlate(S,p,x,s=1){const z=lean(S,p,x,WZ+.6,9,[x,9],.2,0,0,s);S.children[S.children.length-1].position.z+=WZ+.004-z}
function group(S,k){wallPlate(S,plate(PLATE),-.75*k,1.0);put(S,stack(3,PLATE),-.55*k,.0,0,0,.86);put(S,bowl({...bowlC,lite:true}),-.55*k,.0,.86*(2*GAP+.1),.12,.62);put(S,mug(mugC),.82*k,.2,.022,-.18,.8);
 const t=towelOnBlock(1.05,1.6,{W:1.35,tag:k>1?[.1,.48,.57,.77]:[.1,.5,.42,.64],...TOWEL});t.position.set(.86*k,0,FRONT);S.add(t)}
