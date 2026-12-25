// Where each wheel stands on the two sheets. Shared by the photo set and by the mask maker, so the cut-outs fit exactly.
import { wheel } from './ref-night-torque.js';
const Y=.54,X=.07;
export const SHEETS={
 a:{cam:[0,0,30],look:[0,0,0],fov:2*Math.atan(1.32/30)*180/Math.PI*1,cells:[{id:'caldera',x:-.99,y:0,s:.86,finish:'black',h:.0075},{id:'monsoon',x:.99,y:0,s:.86,finish:'black',h:.0075}]},
 b:{cam:[0,0,40],look:[0,0,0],fov:2*Math.atan(2.4/40)*180/Math.PI,cells:[['tempest','black'],['outrun','grey'],['anvil','milled'],['delta','black'],['dune','bronze'],['quarry','grey']].map(([id,finish],i)=>({id,finish,x:(i%3-1)*2.4,y:i<3?1.2:-1.2,s:1.03,h:.01}))}};
export function put(S,cells,D){for(const c0 of cells){const z=c0.x*2.6,q=(D-z)/D,c={...c0,x:c0.x*q,y:c0.y*q,s:c0.s*q}; // further right = nearer, so wheels do not mirror each other
 const w=wheel({design:c.id,finish:c.finish,h:c.h});w.rotation.set(X,Y,0,'XYZ');w.scale.setScalar(c.s);const o=-.5*c.s;w.position.set(c.x-Math.sin(Y)*o,c.y,z);w.userData.id=c.id;S.add(w)}}
