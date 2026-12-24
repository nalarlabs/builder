// Everything a shop can change without touching the design: colours, letters, sections, products.
(()=>{
const G='https://fonts.googleapis.com/css2?family=';
const size=(a,b)=>({name:'Size',values:[a,b]});
window.SITE={id:'amber-shelf',name:'Nalar',currency:'฿',main:'buy',actions:['buy','book','sample','preorder','notify'],
 acts:{
  buy:{label:'Explore all products',short:'Shop',item:'Add to cart'},
  book:{label:'Book product advice',short:'Advice',title:'Twenty minutes, your shelf',intro:'Tell us what you use now. We go through it together in a video call or at the shop, and say what you can leave out. It is help with choosing products, not a skin check.',
   fields:[{id:'place',label:'Where?',type:'choice',values:['Video call','At the shop'],need:true},{id:'about',label:'What would you like to talk about?',type:'choice',multi:true,values:['A simple morning','A simple evening','Which size to buy','A present for someone']},'day','time','name','phone','note'],send:'Ask for this time'},
  sample:{label:'Build a sample set',short:'Samples',title:'Four small ones first',intro:'Pick up to four. Each comes as a small size, so you can try before you buy the full bottle. The shop confirms the cost in chat.',itemLabel:'Which ones would you like to try?'},
  preorder:{label:'Order from the next batch',short:'Next batch',title:'Save one from the next batch',intro:'We fill bottles in small batches. Choose yours now. The shop confirms the price and the date in chat.'},
  notify:{title:"Tell me when it's back",intro:'Leave your number. The shop writes to you when the next batch is on the shelf.'}},
 palettes:[
  {id:'original',name:'Original',primary:'#3b3b3b',accent:'#f1cccf',background:'#ffffff',text:'#3b3b3b',sale:'#b3261e'},
  {id:'clay',name:'Clay and cream',primary:'#7a3b22',accent:'#e9b48c',background:'#fdf8f1',text:'#3c241a',sale:'#a8231b'},
  {id:'pandan',name:'Pandan',primary:'#2c4a35',accent:'#c5dab0',background:'#fafbf5',text:'#22332a',sale:'#a8321f'},
  {id:'plum',name:'Plum milk',primary:'#54305c',accent:'#dcc0ea',background:'#fdfafd',text:'#38243d',sale:'#ae1f3d'},
  {id:'night',name:'Night shelf',primary:'#f0c9a4',accent:'#d9a08a',background:'#1d1a1b',text:'#f6ede6',sale:'#ff9d8c'}],
 derive:(p,h)=>{const w=c=>h.mix('#ffffff',c,.42),dim=h.contrast(p.background,'#ffffff')>6,base=dim?h.mix('#ffffff',p.accent,.75):p.accent;
  const P=h.original?['#f1cccf','#d8d0c4','#cfc4de','#c3cfdd','#f3d3a5']:[h.mix('#ffffff',base,.85),h.mix('#ffffff',h.mix(p.primary,'#b9a78f',.7),.45),w(h.mix(p.accent,'#9b7fd0',.5)),w(h.mix(p.primary,'#7fa3cc',.75)),w(h.mix(p.accent,'#f0a030',.6))];
  const dark=h.original?'#222222':dim?h.mix(p.background,'#000000',.45):h.mix(p.text,'#000000',.25),od=h.readable(dark,dim?p.text:p.background),deep=h.original?'#d4969b':h.mix(P[0],p.text.toLowerCase()==='#ffffff'?'#444444':dim?'#7a4a3a':p.primary,.28);
  const o={'--muted':h.fade(p.text,h.original?'#f2f2f2':h.mix(p.background,p.text,.06),.4),'--dark':dark,'--on-dark':od,'--dark-muted':h.fade(od,dark,.4),'--dark-line':h.mix(dark,od,.35),'--curtain':h.original?'#2f2f2f':dark,'--deep':deep,'--on-deep':h.readable(deep,'#2a2a2a'),'--pale':h.original?'#edeff0':h.mix('#ffffff',P[1],.45),'--photo-ink':'#ffffff','--soft':h.original?'#f5f5f5':h.mix(p.background,p.text,.045),'--btn-line':h.original?'#c8c8c8':h.mix(p.background,p.text,.26)};
  P.forEach((c,i)=>{o['--p'+(i+1)]=c;o['--on-p'+(i+1)]=h.readable(c,h.original?'#3b3b3b':dim?'#2a2020':p.text)});o['--chip']='#ffffff';o['--on-chip']=h.readable('#ffffff',h.original?'#3b3b3b':dim?'#2a2020':p.text);
  return Object.fromEntries(Object.entries(o).map(([k,v])=>[k.slice(2),v]))},
 fonts:[
  {id:'original',name:'Original',head:"'Instrument Serif',serif",body:"'Instrument Sans',sans-serif",href:G+'Instrument+Sans:wght@400;500;600&family=Instrument+Serif:ital@0;1&display=swap'},
  {id:'press',name:'Soft and bookish',head:"'Newsreader',serif",body:"'Albert Sans',sans-serif",href:G+'Albert+Sans:wght@400;500;600&family=Newsreader:ital,opsz,wght@0,6..72,400;1,6..72,400&display=swap'},
  {id:'sharp',name:'Sharp contrast',head:"'Playfair Display',serif",body:"'Schibsted Grotesk',sans-serif",href:G+'Schibsted+Grotesk:wght@400;500;600&family=Playfair+Display:ital@0;1&display=swap'}],
 blocks:{
  header:{name:'Menu',layouts:[{id:'original',name:'Links in the middle'},{id:'left',name:'Links beside the name'}]},
  hero:{name:'Opening',layouts:[{id:'original',name:'Full photo'},{id:'split',name:'Words beside photo'},{id:'frame',name:'Framed photo'}]},
  values:{name:'What we care about',layouts:[{id:'original',name:'Cards around a shape'},{id:'row',name:'Four in a row'}]},
  shelves:{name:'Shelves',layouts:[{id:'original',name:'Photo beside products'},{id:'wide',name:'Products in full width'}]},
  ethos:{name:'Big statement',layouts:[{id:'original',name:'Giant words'},{id:'calm',name:'Two columns'}]},
  quality:{name:'Ingredients and next batch',layouts:[{id:'original',name:'Photo on the right'},{id:'swap',name:'Photo on the left'}]},
  help:{name:'Help with choosing',layouts:[{id:'original',name:'Three cards'},{id:'list',name:'Lines'}]},
  journal:{name:'Journal',layouts:[{id:'original',name:'One big, two small'},{id:'row',name:'Three in a row'}]},
  connect:{name:'Instagram',layouts:[{id:'original',name:'Photo with words on the edge'},{id:'trio',name:'Three photos'}]},
  footer:{name:'Footer',layouts:[{id:'original',name:'With photo'},{id:'plain',name:'Without photo'}]},
  lineup:{name:'Opening'},range:{name:'Products'},item:{name:'Product'},line:{name:'One line'},tabs:{name:'Details'},left:{name:'Left out'},more:{name:'More products'},
  be:{name:'Opening'},half:{name:'Photo and words'},clean:{name:'Ingredients'},family:{name:'Wide photo'},pack:{name:'Packaging'},few:{name:'Ingredient cards'},signs:{name:'Small signs'},story:{name:'Story'},next:{name:'Read next'}},
 ranges:[
  {id:'first',a:'First',b:'Light',for:'For the start of the day,',p:1},{id:'slow',a:'Slow',b:'Blends',for:'For an unhurried evening,',p:2},{id:'pairs',a:'Good',b:'Pairs',for:'For two things at once,',p:3},{id:'small',a:'Small',b:'Sizes',for:'For trying it first,',p:4},{id:'gift',a:'Gift',b:'Days',for:'For somebody else,',p:5}],
 items:[
  {id:'cleanser',name:'Daily gel cleanser',range:'first',type:'Cleanser',price:420,img:'photos/p-pump.webp',size:'120 ml',options:[size('120 ml','250 ml')],prices:{'250 ml':720},text:'A clear gel that turns to a light foam. Write one honest sentence here about how it feels on wet hands.'},
  {id:'mask',name:'Overnight cream mask',range:'first',type:'Cream',price:590,img:'photos/p-jar.webp',size:'50 ml',soldOut:true,text:'A thick cream for the last step of the evening. Say here how much to use and how long it takes to sink in.'},
  {id:'toner',name:'Soft water toner',range:'first',type:'Toner',price:450,img:'photos/p-tall.webp',size:'120 ml',text:'Light as water, for after washing. Say here what it smells of, if it smells of anything.'},
  {id:'oil',name:'Evening face oil',range:'slow',type:'Oil',price:690,img:'photos/p-drop.webp',size:'30 ml',options:[size('30 ml','50 ml')],prices:{'50 ml':990},text:'Three drops, warmed between the hands. Say here which oils are in it, in the order of the label.'},
  {id:'cream',name:'Everyday day cream',range:'slow',type:'Cream',price:560,img:'photos/p-cream.webp',size:'50 ml',text:'A plain cream for every day. Say here how it sits under sunscreen or make-up.'},
  {id:'rice',name:'Rice water essence',range:'slow',type:'Toner',price:520,img:'photos/p-rice.webp',size:'100 ml',action:'preorder',ready:'with the next batch',text:'Milky and light, between toner and cream. It is filled in small batches, so you order it ahead.'},
  {id:'pair',name:'Morning pair, cleanser and cream',range:'pairs',type:'Set',price:890,img:'photos/p-pair.webp',size:'2 pieces',text:'The gel cleanser and the day cream together. Say here what the two cost apart.'},
  {id:'evening',name:'Evening pair, oil and mask',range:'pairs',type:'Set',price:1150,img:'photos/p-pair2.webp',size:'2 pieces',action:'preorder',ready:'with the next batch',text:'The face oil and the cream mask together, from the next batch.'},
  {id:'samples',name:'Sample set, your pick of four',range:'small',type:'Set',price:null,priceText:'Price in chat',img:'photos/p-four.webp',size:'4 x small',action:'sample',text:'Four small sizes, chosen by you. The shop confirms the cost in chat.'},
  {id:'gift',name:'Gift box with a written card',range:'gift',type:'Set',price:1290,img:'photos/p-gift.webp',size:'3 pieces',action:'preorder',ready:'date agreed in chat',text:'Three full sizes in a plain box, with a card we write for you.'}],
 openDays:[1,2,3,4,5,6],hours:[10,18],actImage:'photos/blob.webp',
 ready(K){window.Skin?.draw(K)}};
})();
