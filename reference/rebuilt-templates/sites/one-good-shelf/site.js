(()=>{const G='https://fonts.googleapis.com/css2?',P=(id,name,primary,accent,background,text,x={})=>({id,name,primary,accent,background,text,sale:'#b3261e',...x}),L=(...a)=>a.map(([id,name])=>({id,name}));
const COL={name:'Finish',values:['Raw aluminium','Black','Orange']};
window.SITE={id:'one-good-shelf',name:'Nalar',currency:'฿',main:'notify',actions:['notify','preorder','quote','visit'],
 product:'Tegak',year:'2027',actImage:'photos/bench.webp',openDays:[2,3,4,5,6],hours:[10,17],
 acts:{
  notify:{label:'Join the waiting list',short:'Join the waiting list',item:'Join the waiting list',title:'Join the waiting list',intro:'No cost and no promise to buy. We write to you when Tegak is ready to order, before we tell anyone else.',itemLabel:'Which one are you waiting for?',fields:['item','options',{id:'room',label:'Where would it stand?',type:'choice',values:['Living room','Bedroom','Kitchen','Office']},'name','phone'],send:'Join the waiting list',done:{title:'You are on the list',text:'We write to you once, when it is ready to order. You can leave the list at any time.'}},
  preorder:{label:'Pre-order parts',short:'Pre-order',item:'Pre-order',title:'Pre-order parts',intro:'Spare plates, rods and nuts come from the same first batch. We confirm the price and the date in chat.'},
  quote:{label:'Ask for your own size',short:'Own size',item:'Ask for your own size',title:'Your own size',intro:'Give us the space it has to fit. We answer in chat with a drawing and a price.',fields:[{id:'width',label:'Width in cm',need:1,hint:'For example: 60'},{id:'depth',label:'Depth in cm',need:1,hint:'For example: 30'},{id:'height',label:'Height in cm',need:1,hint:'For example: 91'},{id:'plates',label:'How many plates?',type:'choice',values:['2','3','4','5']},{id:'finish',label:'Finish',type:'choice',values:COL.values},'name','phone','note'],send:'Ask for a price'},
  visit:{label:'See it in the workshop',short:'Visit',item:'See it in the workshop',title:'See it in the workshop',intro:'The test racks are standing in our workshop. Lean on one, load it, take a plate off.'}},
 palettes:[
  P('original','Original','#fe6f2d','#0171e3','#fbfbfb','#121212',{soft:'#f2f2f2',onAccent:'#ffffff'}),
  P('night','Night shift','#d9f24a','#f4f4f2','#141516','#f4f4f2',{sale:'#ff8a7a'}),
  P('racing','Racing green','#1d5a42','#c2410c','#f8f8f4','#13201a',{onAccent:'#ffffff'}),
  P('signal','Signal yellow','#ffd012','#1a1a1a','#fbfbf9','#1a1a1a'),
  P('sky','Pale sky','#b7d3e8','#c4361b','#f9fbfc','#14202a',{onAccent:'#ffffff'})],
 derive:(p,h)=>{const o=h.original,b=p.background,f=p.text,c=p.primary,on=h.readable(c,p.onPrimary,f,b),soft=p.soft||h.mix(b,f,.05),t=h.mix(c,on,.07),tab=h.contrast(on,t)>=4.6?t:h.mix(c,h.contrast('#ffffff',on)>4?'#ffffff':'#000000',.1);return{
  'tag':o?'rgba(254,111,45,.2)':h.mix(b,c,.22),'on-tag':o?'#fe6f2d':h.readable(h.mix(b,c,.22),p.primary,f),'dot':h.mix(soft,f,.06),'field':o?'#ffffff':h.mix(b,p.background,.5),
  'c1-line':h.mix(c,on,.28),'c1-quiet':h.fade(on,tab,.35),'shade':h.readable('#ffffff',f,b),'c1-tab':tab,'soft-quiet':h.fade(f,soft,.42),'photo':'#ffffff','knob':o?'#c4c0bc':h.mix(b,f,.3)}},
 fonts:[
  {id:'original',name:'Original',head:"'Inter Tight',Arial,sans-serif",body:"'Inter Tight',Arial,sans-serif",href:G+'family=Inter+Tight:wght@400;500;600&family=Share+Tech+Mono&display=swap'},
  {id:'space',name:'Workshop',head:"'Space Grotesk',Arial,sans-serif",body:"'Space Grotesk',Arial,sans-serif",href:G+'family=Space+Grotesk:wght@400;500;600&family=Space+Mono:wght@400;700&display=swap'},
  {id:'reading',name:'Catalogue',head:"'Newsreader',Georgia,serif",body:"'Hanken Grotesk',Arial,sans-serif",href:G+'family=Newsreader:opsz,wght@6..72,400;6..72,500&family=Hanken+Grotesk:wght@400;500;600&family=DM+Mono:wght@400;500&display=swap'}],
 blocks:{
  hero:{name:'Room photo',layouts:L(['original','Full photo'],['frame','Photo in a frame'],['split','Name on a colour panel'])},
  hello:{name:'Greeting',layouts:L(['original','Greeting, then words at the right'],['row','Side by side'],['centre','In the middle'])},
  parts:{name:'Parts strip',layouts:L(['original','Moving strip'],['grid','Still grid'],['colour','Strip on colour'])},
  coming:{name:'Sign-up',layouts:L(['original','Card on dots'],['side','Words left, card right'],['colour','Dots on colour'])},
  film:{name:'How it goes together',layouts:L(['original','Full width'],['words','With steps beside it'])},
  about:{name:'About',layouts:L(['original','Photo right'],['left','Photo left'],['wide','Wide photo on top'])},
  nook:{name:'Photo with dots',layouts:L(['original','Full photo'],['frame','Photo in a frame'],['list','Photo with a list'])},
  specs:{name:'Specs',layouts:L(['original','Colour block'],['side','Drawing left, facts right'],['quiet','On light grey'])},
  footer:{name:'Footer',layouts:L(['original','Light grey'],['colour','Colour, big name'])}},
 // w, d, h in mm; n = plates. Items with these numbers get the size chooser.
 items:[
  {id:'side-table',name:'Tegak side table',price:7400,img:'photos/part-table.webp',action:'notify',status:'Coming 2027',w:400,d:300,h:310,n:2,options:[COL],text:'Two plates, four rods. Beside the sofa, beside the bed, or under a printer. The top is perforated, the base is solid.'},
  {id:'side-shelf',name:'Tegak side shelf',price:9200,img:'photos/part-shelf.webp',action:'notify',status:'Coming 2027',w:400,d:300,h:610,n:3,options:[COL],text:'One floor higher. Three plates for books, shoes or the coffee machine, on the same small footprint.'},
  {id:'own-size',name:'Tegak in your size',price:null,img:'photos/part-tall.webp',action:'quote',status:'Made to order',w:400,d:300,h:910,n:4,text:'Wider, taller or with more plates. Set the size below and send it to us. We answer with a drawing and a price.'},
  {id:'top-plate',name:'Perforated plate',price:1900,img:'photos/part-plate.webp',action:'preorder',status:'Pre-order',ready:'with the first batch',options:[COL],text:'One extra level, or a new top. 400 x 300 mm, 3.5 mm aluminium.',facts:[['Size','400 x 300 mm'],['Thickness','3.5 mm'],['Material','Anodised aluminium']]},
  {id:'base-plate',name:'Solid plate',price:1700,img:'photos/part-base.webp',action:'preorder',status:'Pre-order',ready:'with the first batch',options:[COL],text:'The same plate without the holes, for the bottom level or for small things that would fall through.',facts:[['Size','400 x 300 mm'],['Thickness','3.5 mm'],['Material','Anodised aluminium']]},
  {id:'rods',name:'Set of 4 rods',price:900,img:'photos/part-rods.webp',action:'preorder',status:'Pre-order',ready:'with the first batch',options:[{name:'Length',values:['303 mm','603 mm','903 mm']}],text:'Stainless steel, threaded at both ends. Change the length and the table becomes a shelf.',facts:[['Diameter','8 mm'],['Material','Stainless steel'],['In the set','4 rods']]},
  {id:'nuts',name:'Set of nuts',price:450,img:'photos/part-nuts.webp',action:'preorder',status:'Pre-order',ready:'with the first batch',text:'Four cap nuts and eight flange nuts. Enough for one table, or for one you took apart in the dark.',facts:[['Cap nuts','4'],['Flange nuts','8'],['Tool','12 mm spanner']]},
  {id:'orange-plate',name:'Orange plate, test run',price:2100,img:'photos/part-orange.webp',soldOut:true,status:'Sold out',text:'A small test run in powder-coated orange. All gone. Join the list if you want us to paint more.',facts:[['Size','400 x 300 mm'],['Finish','Powder coat'],['Material','Aluminium']]}],
 strip:['top-plate','side-table','rods','side-shelf','nuts','orange-plate','base-plate','own-size'],
 ready(Kit){window.siteUI(Kit)}}})();
