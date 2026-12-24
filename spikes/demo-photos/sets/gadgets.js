// Gadgets set. Products live in ../models/gadgets.js.
import { boot } from '../kit.js';
import { phoneCase, lean, propUp, earbuds, earbud, usbCable, peach, ball, block, disc, put } from '../models/gadgets.js';
boot({
 'gadgets-1':{wall:'#f0d09a',look:[0,1.1,0],build(S){
  S.add(put(lean(phoneCase({phone:false}),{ang:.16,hb:1.0,color:'#f6e6c8',w:.7,d:.4,inside:true}),.62,0,-.7,-.3,1.12));
  S.add(put(lean(phoneCase(),{ang:.2,hb:.8,color:'#f6e6c8',w:.5,d:.3}),-.3,0,.3,.3,1.15));S.add(ball(.17,'#5fa9df',[.72,.17,.75]))}},
 'gadgets-2':{wall:'#a5d0c8',cam:[0,6.6,5.2],look:[0,.1,.05],fov:20,build(S){
  S.add(put(propUp(phoneCase({finish:'clear',phone:'#e9ddd2'}),{color:'#dcece6'}),.1,0,.05,.45,1.02));S.add(put(peach(.28),-.66,0,.98,2.0))}},
 'gadgets-3':{wall:'#bdaed8',cam:[0,3.0,8.8],look:[0,.92,0],exposure:.7,build(S){S.add(disc(1.2,.3,'#d9cdea'));S.add(put(earbuds(),-.12,.3,-.12,-.18,1.15));S.add(put(earbud(),.68,.3,.68,-.1,1.15))}},
 'gadgets-4':{wall:'#e9ab91',cam:[0,6.2,6.0],look:[0,.12,.06],build(S){S.add(disc(1.36,.16,'#f6d9c9'));S.add(put(usbCable(),0,.16,.02,.1,.98))}},
 'gadgets':{wall:'#f0c9a2',cam:[0,3.0,9.4],look:[0,.86,.1],fov:22,build(S){group(S,0)}},
 'gadgets-wide':{wall:'#f0c9a2',cam:[0,2.9,9.4],look:[.1,.84,.1],fov:19.2,build(S){group(S,1)}},
});
function group(S,w){const st='#f8e4cd',a=lean(phoneCase(),{ang:.17,hb:.9,color:st}),b=lean(phoneCase({finish:'clear',phone:'#e9ddd2'}),{ang:.17,hb:.7,color:st});
 if(w){S.add(put(a,-.5,0,-.45,.2,1.02),put(b,.55,0,-.3,-.2,1));S.add(put(block(1.1,.3,.9,st),1.62,0,.2,-.2),put(earbuds(),1.62,.3,.1,-.25,.62),put(earbud(),1.05,0,1.0,-.2,.62),put(usbCable(),-1.36,0,.6,.3,.7))}
 else{S.add(put(a,-.55,0,-.55,.2,1.02),put(b,.52,0,-.55,-.2,1));S.add(put(earbuds(),.72,0,.85,-.2,.54),put(earbud(),.2,0,1.3,-.2,.54),put(usbCable(),-.6,0,.72,.3,.6))}}
