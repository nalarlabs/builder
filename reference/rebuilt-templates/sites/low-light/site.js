// Everything a shop can change without touching the design: colours, letters, sections, products, fabrics.
(()=>{
const G='https://fonts.googleapis.com/css2?family=',IT=G+'Inter+Tight:wght@400;500&display=swap';
const FABRICS=[
 {line:'Harbour cloth',text:'Heavy woven cloth with a dry hand. For seats that stay outside.',list:[['Sand','#cfc6b6'],['Fog','#8b8d88'],['Rust','#a24a22'],['Mustard','#b07f2c'],['Moss','#6a6a42'],['Ink','#2c3340']]},
 {line:'Field linen look',text:'Lighter weave with a little slub. Soft for cushions and pillows.',list:[['Oat','#ddd3c1'],['Stone','#a9a196'],['Clay','#b87756'],['Olive','#59613a'],['Slate','#2b4359'],['Charcoal','#33302d']]},
 {line:'Looped wool look',text:'Thick loops, warm to touch. Best under a roof or indoors.',list:[['Cream','#e6dfd0'],['Camel','#b08957'],['Cocoa','#5b3b2a'],['Fern','#46543a'],['Dusk','#5a5566'],['Black','#1d1b1a']]}];
const cloth={name:'Fabric',values:['Sand','Fog','Rust','Mustard','Moss','Ink']},wood={name:'Timber',values:['Dark','Honey']},ready='date agreed in chat';
window.SITE={id:'low-light',name:'Nalar',currency:'฿',main:'preorder',actions:['preorder','visit','sample','trade','notify','buy'],
 acts:{
  preorder:{label:'Order yours',short:'Order',item:'Order this piece',title:'Order your piece',intro:'Each piece is made after you order. Pick the piece, the cloth and the timber. The workshop confirms the price and the date in chat.'},
  visit:{label:'Visit the showroom',short:'Visit',title:'Come and lie down',intro:'Try the hammock, sit in the bean bag, feel the cloth. Pick a day and a time that suits you.'},
  sample:{label:'Order fabric samples',short:'Samples',title:'Feel the cloth first',intro:'Choose up to 4 fabrics. The workshop confirms the cost of sending them in chat.',fields:[{id:'cloth',label:'Which fabrics?',type:'choice',need:1,values:FABRICS.flatMap(f=>f.list.map(c=>c[0]))},'name','phone','address','note']},
  trade:{label:'Order for a business',short:'Trade',title:'For hotels, cafes and studios',intro:'Tell us about the place and the pieces you have in mind. We answer with a price in chat.',itemLabel:'Which pieces?'},
  notify:{title:"Tell me when it's back"}},
 fabrics:FABRICS,
 palettes:[
  {id:'original',name:'Original',primary:'#000000',accent:'#b2ada4',background:'#fbf7ef',text:'#000000',sale:'#a3341f',soft:'#f3f0ea',soft2:'#e7e2d8'},
  {id:'last-light',name:'Last light',primary:'#e0a458',accent:'#5f412a',background:'#17120e',text:'#f3ead9',sale:'#ff9a7a'},
  {id:'clay-pot',name:'Clay pot',primary:'#96421d',accent:'#dcb893',background:'#f7ede3',text:'#2b1a12',sale:'#a3241b'},
  {id:'olive-grove',name:'Olive grove',primary:'#4a562d',accent:'#c8c49c',background:'#f3f3e9',text:'#1e2114',sale:'#a3341f'},
  {id:'low-tide',name:'Low tide',primary:'#2b4359',accent:'#a9bdc6',background:'#eef2f3',text:'#12202a',sale:'#a3341f'}],
 derive:(p,h)=>{const light=h.contrast(p.background,'#000000')>h.contrast(p.background,'#ffffff');let t=.52,d=h.mix(p.text,p.background,t);while(h.contrast(d,p.background)<3.2&&t>.05)d=h.mix(p.text,p.background,t-=.04);
  const soft=p.soft||h.mix(p.background,p.text,.05);
  return{dim:d,'photo':light?h.mix(p.background,'#ffffff',.2):h.mix(p.text,'#ffffff',.2),'ink-photo':light?h.mix(p.text,'#000000',.4):h.mix(p.background,'#000000',.4),'blend':light?'multiply':'normal',tile:light?soft:h.mix(p.text,p.background,.1),'on-cut':light?p.text:p.background,'muted-soft':h.fade(p.text,soft,.36)}},
 fonts:[
  {id:'original',name:'Original',head:"'Inter Tight',sans-serif",body:"'Inter Tight',sans-serif",href:IT},
  {id:'quiet-serif',name:'Quiet serif',head:"'Newsreader',serif",body:"'Inter Tight',sans-serif",href:G+'Inter+Tight:wght@400;500&family=Newsreader:opsz,wght@6..72,400;6..72,500&display=swap'},
  {id:'soft-round',name:'Soft and open',head:"'Figtree',sans-serif",body:"'Figtree',sans-serif",href:G+'Figtree:wght@400;500&display=swap'},
  {id:'drawing-desk',name:'Drawing desk',head:"'Bricolage Grotesque',sans-serif",body:"'Karla',sans-serif",href:G+'Bricolage+Grotesque:wght@400;500&family=Karla:wght@400;500&display=swap'}],
 blocks:{
  header:{name:'Top bar',layouts:[{id:'original',name:'Name left'},{id:'centre',name:'Name in the middle'}]},
  hero:{name:'Opening photo',layouts:[{id:'original',name:'Full photo'},{id:'low',name:'Big words at the bottom'},{id:'split',name:'Photo beside words'}]},
  picker:{name:'Kinds of furniture',layouts:[{id:'original',name:'Photo left'},{id:'flip',name:'Photo right'},{id:'wide',name:'Wide photo on top'}]},
  values:{name:'What we care about',layouts:[{id:'original',name:'Moving row'},{id:'grid',name:'Quiet grid'},{id:'night',name:'Moving row, dark'}]},
  banner:{name:'Field photo',layouts:[{id:'original',name:'Words low right'},{id:'left',name:'Words left'},{id:'panel',name:'Words below'}]},
  products:{name:'Pieces',layouts:[{id:'original',name:'Three tall cards'},{id:'four',name:'Four smaller cards'},{id:'rows',name:'Rows'}]},
  story:{name:'Story steps',layouts:[{id:'original',name:'Photo stays on the right'},{id:'flip',name:'Photo stays on the left'},{id:'columns',name:'Three columns'}]},
  showroom:{name:'Showroom visit',layouts:[{id:'original',name:'Photo left'},{id:'flip',name:'Photo right'}]},
  words:{name:'Customer words',layouts:[{id:'original',name:'Left'},{id:'centre',name:'In the middle'}]},
  journal:{name:'Notes',layouts:[{id:'original',name:'Small photos in cards'},{id:'full',name:'Full photos'}]},
  social:{name:'Photo strip',layouts:[{id:'original',name:'Six in a row'},{id:'mosaic',name:'Edge to edge'}]},
  footer:{name:'Bottom of the page',layouts:[{id:'original',name:'Email first'},{id:'dark',name:'Dark'}]},
  opening:{name:'First words',layouts:[{id:'original',name:'Left'}]},making:{name:'How we make it',layouts:[{id:'original',name:'Left'}]},care:{name:'What we care about',layouts:[{id:'original',name:'Swipe'}]},
  range:{name:'All pieces',layouts:[{id:'original',name:'Three'},{id:'two',name:'Two'}]},
  library:{name:'Fabrics',layouts:[{id:'original',name:'Name beside'},{id:'stack',name:'Name above'}]}},
 kinds:[['bean','Bean bags'],['hammock','Hammocks'],['lounger','Loungers & daybeds'],['small','Chairs & small pieces']],
 items:[
  {id:'arc-hammock',name:'Arc hammock',kind:'hammock',line:'Arc series',cloth:'Harbour cloth',price:48000,action:'preorder',ready,img:'photos/cut-hammock.webp',life:'photos/field-tall.webp',text:'A sling of cloth between two ends of one bent beam. It stands by itself, so you do not need a tree.',facts:['One bent beam and two feet','Cloth bed with a loose pillow','Moves with two people','Cloth comes off for washing'],size:'About 3.2 m long, 1.2 m wide, 1.3 m high',options:[cloth,wood]},
  {id:'bean-bag',name:'Bean bag, large',kind:'bean',line:'Settle series',cloth:'Harbour cloth',price:14900,action:'preorder',ready,img:'photos/cut-bean.webp',life:'photos/bag.webp',text:'High at the back, low at the front. You sink in, and it holds you there.',facts:['High back, deep seat','Cover comes off for washing','Can be filled again','Light enough to drag outside'],size:'About 1.1 m wide, 1.2 m deep, 0.95 m high',options:[cloth]},
  {id:'lounge-chair',name:'Lounge chair',kind:'small',line:'Porch series',cloth:'Field linen look',price:32000,action:'preorder',ready,isNew:1,img:'photos/cut-chair.webp',life:'photos/chair.webp',text:'Wide flat arms for a cup and a book. A seat that tips you back a little.',facts:['Solid timber frame','Two loose cushions','Wide flat arms','Made to be repaired'],size:'About 80 cm wide, 90 cm deep, 82 cm high',options:[{...cloth,values:['Oat','Stone','Clay','Olive','Slate','Charcoal']},wood]},
  {id:'sun-lounger',name:'Sun lounger',kind:'lounger',line:'Tide series',cloth:'Harbour cloth',price:39000,action:'preorder',ready,img:'photos/cut-lounger.webp',life:'photos/lounger.webp',text:'A long flat bed with a back that lifts. Made for one slow afternoon after another.',facts:['Back lifts and lies flat','Slats let the rain through','Thick cushion and head pillow','Solid timber frame'],size:'About 2 m long, 68 cm wide, 32 cm high',options:[cloth,wood]},
  {id:'daybed',name:'Daybed',kind:'lounger',line:'Tide series',cloth:'Harbour cloth',price:58000,action:'preorder',ready,isNew:1,img:'photos/cut-daybed.webp',life:'photos/daybed.webp',text:'Half sofa, half bed. Room to sit up with friends or stretch out alone.',facts:['Long enough to lie down','Two back cushions, one small one','Low solid timber base','Covers come off for washing'],size:'About 1.9 m wide, 90 cm deep, 70 cm high',options:[cloth,wood]},
  {id:'side-table',name:'Side table',kind:'small',line:'Porch series',cloth:'Solid timber',price:9800,img:'photos/cut-table.webp',life:'photos/table.webp',text:'A small round top on three legs. It goes wherever the chair goes.',facts:['Solid round top','Three legs, stands steady on uneven ground','In stock'],size:'About 55 cm across, 45 cm high'},
  {id:'footstool',name:'Round footstool',kind:'bean',line:'Settle series',cloth:'Looped wool look',price:6900,img:'photos/cut-stool.webp',life:'photos/bag-detail.webp',text:'For feet, for books, or for one more person when everyone turns up.',facts:['Firm filling','Cover comes off for washing','In stock'],size:'About 65 cm across, 38 cm high'},
  {id:'woven-bench',name:'Woven bench',kind:'small',line:'Porch series',cloth:'Woven cord',price:21000,soldOut:true,img:'photos/bench.webp',life:'photos/chair.webp',photo:1,text:'A cord seat on a timber frame. The next batch has not started yet.',facts:['Hand-woven cord seat','Solid timber frame'],size:'About 1.2 m wide, 38 cm deep, 44 cm high'}],
 openDays:[2,3,4,5,6,0],hours:[10,18],actImage:'photos/terrace-tall.webp',
 ready(K){window.LOWLIGHT&&LOWLIGHT.draw(K)}};
})();
