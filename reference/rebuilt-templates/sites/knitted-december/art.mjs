// Our own line drawings for the calendar: used by build.mjs (as SVG) and by the photo studio (on canvas). All shapes are worked out here from circles and lines.
const T=Math.PI*2,n=v=>+v.toFixed(1),pt=(x,y,r,a)=>[n(x+Math.cos(a)*r),n(y+Math.sin(a)*r)];
export const line=(...p)=>'M'+p.map(q=>q.map(n).join(' ')).join('L');
export const poly=(...p)=>line(...p)+'Z';
export const ring=(x,y,r)=>`M${n(x-r)} ${n(y)}a${n(r)} ${n(r)} 0 1 0 ${n(2*r)} 0a${n(r)} ${n(r)} 0 1 0 ${n(-2*r)} 0`;
export const star=(x,y,R,r,k=8,a0=-T/4)=>poly(...Array.from({length:k*2},(_,i)=>pt(x,y,i%2?r:R,a0+i*T/k/2)));
export const rays=(x,y,r,R,k,a0=0,part=T)=>Array.from({length:k},(_,i)=>line(pt(x,y,r,a0+i*part/k),pt(x,y,R,a0+i*part/k))).join('');
export const rect=(x,y,w,h)=>poly([x,y],[x+w,y],[x+w,y+h],[x,y+h]);
const petals=(x,y,r,R,k,w=.5)=>Array.from({length:k},(_,i)=>{const a=i*T/k,q=T/k*w,[ax,ay]=pt(x,y,r,a-q),[bx,by]=pt(x,y,r,a+q),[tx,ty]=pt(x,y,R,a),[c1,c2]=pt(x,y,(r+R*1.6)/2.6,a-q),[d1,d2]=pt(x,y,(r+R*1.6)/2.6,a+q);return`M${ax} ${ay}Q${c1} ${c2} ${tx} ${ty}Q${d1} ${d2} ${bx} ${by}`}).join('');
// small pictures in a tile with its centre at x,y and half size s
export const M={
 pine:(x,y,s)=>[0,1,2].map(i=>poly([x,y-s*.85+i*s*.42],[x+s*(.32+i*.16),y-s*.2+i*s*.42],[x-s*(.32+i*.16),y-s*.2+i*s*.42])).join('')+rect(x-s*.09,y+s*.64,s*.18,s*.24)+rays(x,y-s*.88,s*.03,s*.14,5),
 flake:(x,y,s)=>Array.from({length:6},(_,i)=>{const a=i*T/6,e=pt(x,y,s*.86,a),m=pt(x,y,s*.5,a),k=pt(x,y,s*.72,a);return line([x,y],e)+line(pt(...m,s*.26,a+.9),m,pt(...m,s*.26,a-.9))+line(pt(...k,s*.18,a+.9),k,pt(...k,s*.18,a-.9))}).join('')+ring(x,y,s*.17),
 bauble:(x,y,s)=>ring(x,y+s*.14,s*.6)+line([x-s*.58,y],[x+s*.58,y])+line([x-s*.58,y+s*.28],[x+s*.58,y+s*.28])+star(x,y+s*.14,s*.15,s*.07,4)+rect(x-s*.13,y-s*.6,s*.26,s*.14)+ring(x,y-s*.72,s*.1)+rays(x,y+s*.14,s*.42,s*.6,7,.55,2.4),
 gift:(x,y,s)=>rect(x-s*.62,y-s*.2,s*1.24,s*.92)+rect(x-s*.72,y-s*.42,s*1.44,s*.24)+rect(x-s*.11,y-s*.42,s*.22,s*1.14)+`M${n(x)} ${n(y-s*.42)}C${n(x-s*.7)} ${n(y-s*.5)} ${n(x-s*.5)} ${n(y-s*1.05)} ${n(x)} ${n(y-s*.44)}C${n(x+s*.5)} ${n(y-s*1.05)} ${n(x+s*.7)} ${n(y-s*.5)} ${n(x)} ${n(y-s*.42)}`,
 candle:(x,y,s)=>rect(x-s*.16,y-s*.2,s*.32,s*.9)+rect(x-s*.42,y+s*.7,s*.84,s*.14)+`M${n(x)} ${n(y-s*.86)}Q${n(x+s*.24)} ${n(y-s*.42)} ${n(x)} ${n(y-s*.3)}Q${n(x-s*.24)} ${n(y-s*.42)} ${n(x)} ${n(y-s*.86)}`+line([x-s*.16,y+s*.06],[x+s*.16,y-s*.1])+line([x-s*.16,y+s*.32],[x+s*.16,y+s*.16])+line([x-s*.16,y+s*.58],[x+s*.16,y+s*.42])+rays(x,y-s*.56,s*.38,s*.52,9,Math.PI*1.02,Math.PI*1.1),
 house:(x,y,s)=>rect(x-s*.5,y-s*.1,s,s*.86)+poly([x-s*.68,y-s*.08],[x,y-s*.78],[x+s*.68,y-s*.08])+rect(x-s*.13,y+s*.32,s*.26,s*.44)+rect(x-s*.38,y+.06*s,s*.2,s*.2)+rect(x+s*.18,y+.06*s,s*.2,s*.2)+ring(x,y-s*.34,s*.12)+rect(x+s*.3,y-s*.76,s*.14,s*.26)};
/** The lid of the box, 540 by 540: same left and right. */
export function cover(){const o=[],C=270;
 o.push(rect(9,9,522,522),rect(13,13,514,514));
 for(const r of [154,148,118,112,62,56])o.push(ring(C,C,r));
 o.push(rays(C,C,118,148,48),petals(C,C,62,112,16,.5),petals(C,C,62,96,16,.26),star(C,C,54,20,8),star(C,C,54,24,8,-T/4+T/16),star(C,C,20,9,8),star(C,C,166,154,40));
 for(let i=0;i<16;i++){const [a,b]=pt(C,C,133,(i+.5)*T/16);o.push(poly([a,b-9],[a+6,b],[a,b+9],[a-6,b]))}
 for(const [x,y] of [[81,81],[459,81],[81,459],[459,459]]){o.push(rect(x-64,y-64,128,128),ring(x,y,56),star(x,y,52,25,8),star(x,y,33,16,8,-T/4+T/16),ring(x,y,9),rays(x,y,11,22,8));for(const [a,b] of [[-1,-1],[1,-1],[-1,1],[1,1]])o.push(ring(x+a*53,y+b*53,7),rays(x+a*53,y+b*53,2,7,6))}
 const top=[[185,'pine'],[270,'flake'],[355,'pine']],bot=[[185,'gift'],[270,'candle'],[355,'gift']],side=[[185,'bauble'],[270,'house'],[355,'candle']];
 for(const [x,k] of top)o.push(rect(x-40,17,80,80),M[k](x,57,33));for(const [x,k] of bot)o.push(rect(x-40,443,80,80),M[k](x,483,33));
 for(const [y,k] of side)for(const x of [57,483])o.push(rect(x-40,y-40,80,80),M[k](x,y,33));
 for(const [x,y] of [[113,161],[427,161],[113,379],[427,379],[161,113],[379,113],[161,427],[379,427]])o.push(star(x,y,9,4,4));
 return o}
/** 24 doors: number, column, row, width, height in 540ths */
export const DOORS=[[8,9,9,173,85],[23,184,9,85,85],[5,271,9,173,42],[18,446,9,85,42],[17,271,53,173,41],[10,446,53,85,41],[15,9,96,85,173],[4,96,96,86,86],[7,184,96,172,42],[2,358,96,86,86],[9,446,96,85,239],[11,184,140,172,129],[22,96,184,86,85],[12,358,184,86,151],[24,9,271,173,173],[14,184,271,85,64],[13,271,271,85,129],[21,184,337,85,63],[6,358,337,86,195],[16,446,337,85,129],[1,184,402,172,64],[19,9,446,173,86],[20,184,468,172,64],[3,446,468,85,64]];
