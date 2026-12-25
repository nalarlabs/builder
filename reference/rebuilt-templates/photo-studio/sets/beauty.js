// Beauty set (brand Nalar Rawat): rose toner, green tea serum, night cream, berry lip tint.
import { plinth, boot } from '../kit.js';
import { at, toner, serum, jar, leanLid, tint, rose, petal, leaf, teaSprig, berry, lavender, lay, slab } from '../models/beauty.js';

boot({
 'beauty-1':{wall:'#eab9b2',cam:[0,2.3,9.9],look:[.02,1.33,0],seed:11,build(S){const P=(size,...p)=>S.add(at(petal({size}),...p));
  S.add(plinth(1.25,.16,'#f3dcd3'));S.add(at(toner(),-.12,.16,-.05,.02));S.add(at(rose({size:.8}),.76,.16,.5,.3));
  P(.42,-.66,.161,.68,.6);P(.46,-.8,0,1.3,2.2);P(.42,.05,0,1.5,-.7);P(.4,.85,0,1.45,1.2);}},
 'beauty-2':{wall:'#b7c79d',cam:[0,2.2,9.6],look:[.02,1.24,0],seed:5,build(S){
  const s=slab(2.1,.3,1.8,'#e6e6d0');s.rotation.y=.12;S.add(s);S.add(at(serum(),-.1,.3,.15,.3));
  const p=teaSprig({size:1.5});p.rotation.set(-.1,.2,-.42);p.position.set(.45,.31,-.5);S.add(p);
  S.add(at(leaf({size:.62,tone:1}),.72,.301,.72,-.5));S.add(at(leaf({size:.75}),-.35,0,1.35,1.9));S.add(at(leaf({size:.55,tone:2}),-.15,0,1.62,-1.2))}},
 'beauty-3':{wall:'#b6b3d6',cam:[.17,5.1,9.5],look:[.17,.5,0],seed:9,leafAt:[1.3,.9,-3],build(S){
  const j=at(jar(),-.45,0,-.05,-.22);S.add(j);leanLid(S,j,1.5,1.0,.62,{tilt:1.2});
  S.add(at(lay(lavender({size:1.6})),-1.0,0,1.05,-1.35));S.add(at(lay(lavender({size:1.4})),-.85,0,1.32,-1.7))}},
 'beauty-4':{wall:'#f0c6ae',cam:[0,2.35,10.9],look:[0,1.5,0],seed:3,build(S){const B=(o,...p)=>S.add(at(berry(o),...p));
  S.add(plinth(.95,.24,'#f6ddcc'));S.add(at(tint(),-.08,.24,0));
  B({size:.88,roll:-.5},.52,.238,.22);B({size:.92,roll:.4,tip:-1.35},-.6,0,1.12);B({dark:true,size:.88,roll:.9},-1.06,0,.66);B({dark:true,size:.9,roll:-.7},.92,0,1.02);B({size:.82,roll:.3,tip:-1.1},.4,0,1.3)}},
 'beauty':{wall:'#ecc3b2',cam:[0,3.0,11.6],look:[.06,1.42,0],seed:21,build(S){
  S.add(at(plinth(.78,.62,'#f5dccd'),-.6,0,-.75));S.add(at(plinth(.64,.3,'#f0cdbd'),1.02,0,-.5));
  S.add(at(toner(),-.6,.62,-.75,.08));S.add(at(serum(),1.07,.3,-.45,-.14,.92));S.add(at(jar(),-.72,0,.75,.06,.8));S.add(at(tint(),.25,0,.6,-.05,.74));
  S.add(at(berry({size:.66,roll:-.5}),.78,0,.95));S.add(at(berry({dark:true,size:.64,roll:-.9}),1.2,0,.75));
  S.add(at(petal({size:.36}),-.1,0,1.5,.6));S.add(at(petal({size:.34}),-1.12,0,1.55,2));S.add(at(leaf({size:.55}),.95,0,1.4,-1.2))}},
 'beauty-wide':{wall:'#ecc3b2',cam:[0,2.6,10.6],look:[-.02,1.25,0],seed:21,leafAt:[3.0,1.9,-3],build(S){
  S.add(at(plinth(.8,.5,'#f5dccd'),-1.5,0,-.5));S.add(at(plinth(.7,.26,'#f0cdbd'),1.68,0,-.3));
  S.add(at(toner(),-1.5,.5,-.5,.1));S.add(at(serum(),1.68,.26,-.25,-.14));S.add(at(jar(),-.38,0,.45,.03,.9));S.add(at(tint(),.66,0,.3,-.05,.82));
  S.add(at(rose({size:.55,side:.25}),-1.4,0,.75,.2));S.add(at(berry({size:.7,roll:-.5}),1.2,0,.72));S.add(at(berry({dark:true,size:.68,roll:.6}),1.02,0,1.12));
  S.add(at(petal({size:.36}),-.75,0,1.35,.6));S.add(at(petal({size:.38}),-2.05,0,.75,2));S.add(at(leaf({size:.65}),1.8,0,.85,-1.2));S.add(at(leaf({size:.55,tone:1}),2.15,0,.6,-1.7))}},
});
