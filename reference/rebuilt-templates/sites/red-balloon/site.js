// Everything the shop owner can change: words for the buttons, colours, letters, layouts and products.
(()=>{const sizes=['XS','S','M','L','XL','2XL'],P=n=>'photos/'+n+'.webp',L=(...a)=>a.map(([id,name])=>({id,name}));
const C={carbon:'#26262a',navy:'#1c2440',cocoa:'#4c2522',rust:'#a04a26',red:'#b52f10',blush:'#d6bcab',wheat:'#cdb390',white:'#f1efea',cream:'#efe6d2',grey:'#a3a4a6',olive:'#4b4a24'};
const cols=(k,a)=>a.map(c=>({name:c[0].toUpperCase()+c.slice(1),hex:C[c],img:P(k+'-'+c)}));
const it=(id,name,price,kind,k,colors,text,o={})=>{const c=cols(k,colors);return{id,name,price,kind,colors:c,img:c[0].img,text,options:[{name:'Size',values:sizes},{name:'Colour',values:c.map(x=>x.name)}],...o}};
window.SITE={id:'red-balloon',name:'Nalar',currency:'฿',main:'buy',
 actions:['buy','event','book','sample','notify','preorder','trade'],
 acts:{
  buy:{label:'Shop now',short:'Shop'},
  event:{label:'Send a gift card',short:'Gift card',item:'Give as a gift card',title:'Send a gift card',intro:'Choose an amount and write a few words. The shop makes the card and sends it in chat on the day you pick.',send:'Send the request',
   fields:[{id:'worth',label:'How much is on the card?',type:'choice',values:['฿500','฿1,000','฿2,000','฿3,000','Another amount'],need:true},{id:'look',label:'Which card?',type:'choice',values:[{name:'Balloon',img:P('gift-red')},{name:'Sky',img:P('mat-sky')},{name:'Meadow',img:P('mat-grass')}],need:true},{id:'to',label:'Who is it for?',hint:'Their name',need:true},{id:'words',label:'A few words on the card',type:'area'},'day','name','phone']},
  book:{label:'Get fit help',short:'Fit help',item:'Ask about my size',title:'Get fit help',intro:'Not sure about your size? Pick a time and talk it through with the shop. No photos needed, only the numbers on your tape.',send:'Ask for this time',
   fields:[{id:'where',label:'How do you want to talk?',type:'choice',values:['In chat','By phone','In the shop'],need:true},{id:'about',label:'What do you need help with?',type:'choice',multi:true,values:['Underwear size','Bra size','Which cut','A gift for someone']},'day','time','name','phone','note']},
  sample:{label:'Ask for a recycling bag',short:'Recycle',item:'Recycle my old ones',title:'Ask for a recycling bag',intro:'Fill the bag with clean, worn-out basics of any brand and bring or post it back. The shop tells you the cost and where it goes.',send:'Ask for a bag',
   fields:[{id:'bags',label:'How many bags?',type:'choice',values:['1 bag','2 bags','3 bags'],need:true},{id:'back',label:'How will you send it back?',type:'choice',values:['By post','I bring it to the shop'],need:true},'name','phone','address','note']},
  notify:{title:"Tell me when it's back",intro:'Choose your size and colour. The shop writes to you when it is on the shelf again.'},
  preorder:{intro:'This one is sewn in small rounds. Choose yours now and the shop confirms the date in chat.'},
  trade:{label:'Gifts for a team',short:'Teams',title:'Gifts for a team',intro:'Sets for a team, a spa or a small hotel. Tell us how many and we answer with a price in chat.'}},
 palettes:[
  {id:'original',name:'Original',primary:'#233735',accent:'#5477ab',background:'#ffffff',text:'#241f20',sale:'#b24a10'},
  {id:'indigo-party',name:'Indigo party',primary:'#1d2145',accent:'#4a5bb0',background:'#ffffff',text:'#1c1d2b',sale:'#b23a1a'},
  {id:'forest-party',name:'Forest party',primary:'#3b211b',accent:'#3f6b4f',background:'#fffdf7',text:'#26201b',sale:'#a8431a'},
  {id:'plum-party',name:'Plum party',primary:'#34142a',accent:'#97436f',background:'#fffbfa',text:'#2a1a24',sale:'#a8322a'},
  {id:'clay-party',name:'Clay party',primary:'#33413a',accent:'#a4502d',background:'#fffaf2',text:'#2b231d',sale:'#a03a1a'}],
 // room = colour of the opening picture and the gift panel, bar = top line, pop = cart, stars and small round icons, card = gift card
 derive:(p,h)=>{const own={original:['#ad1723','#8bbd78','#ff965b','#6487ba'],'indigo-party':['#2b3a8c','#b7c4ee','#f2b45c','#8fa1e6'],'forest-party':['#2c5641','#e8cfa6','#e59b57','#d8b37c'],'plum-party':['#7a2557','#efc3d6','#f2a183','#d489b0'],'clay-party':['#a03f1f','#e9d9a4','#8db39a','#dfa67f']}[p.id];
  const dim=c=>{let x=c,t=0;while(h.contrast(x,'#ffffff')<5&&t<1){t+=.06;x=h.mix(c,'#101010',t)}return x};
  // a light accent (yellow, pale pink) turns muddy when darkened: the main colour takes the room and the gift panel instead
  const pale=!own&&h.contrast(p.accent,'#ffffff')<2.2&&h.contrast(p.primary,'#ffffff')>h.contrast(p.accent,'#ffffff');
  const[room,bar,pop,card]=own||[dim(pale?p.primary:p.accent),h.mix(p.accent,p.background,.55),p.accent,h.mix(p.primary,p.background,.35)];
  // the button must stay visible on the coloured panel
  const btn=h.contrast(p.primary,room)<1.35?h.readable(room,'#ffffff'):p.primary;
  const dark=h.contrast(p.background,'#ffffff')>4.5,sand=h.original?'#f5f4ee':h.mix(p.background,p.text,dark?.2:.045);
  // product pictures always lie on a pale tile: black and navy pieces would vanish on a dark one. ring = line around the colour dots
  const tl=dark?h.mix('#f7f6f2',p.background,.06):sand,ti=dark?h.readable(tl,p.background,p.text):p.text,tile={tile:tl,'on-tile':ti,'tile-soft':h.fade(ti,tl,.35),thumb:dark?tl:p.background,ring:h.mix(p.background,p.text,dark?.62:.16)};
  return{tint:h.original?'none':'block',sat:h.original?1:.72,sand,room,...tile,'on-room':h.readable(room,'#ffffff'),'room-btn':btn,'on-room-btn':h.readable(btn,p.background,p.text),bar,'on-bar':h.readable(bar,p.text),pop,'on-pop':h.readable(pop,p.text),card,'on-card':h.contrast(card,'#ffffff')>3?'#ffffff':'#101010','card-in':pale?p.accent:p.primary,ok:h.readable(p.background,h.mix(bar,'#0a2a10',.62),p.text),hair:h.mix(p.background,p.text,.1)}},
 fonts:[
  {id:'original',name:'Original',head:"'Fraunces',Georgia,serif",body:"'Host Grotesk',sans-serif",href:'https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,200..300&family=Host+Grotesk:ital,wght@0,400;0,500;0,700;1,400&family=Julius+Sans+One&display=swap'},
  {id:'round',name:'Soft and friendly',head:"'Quicksand',sans-serif",body:"'Nunito Sans',sans-serif",href:'https://fonts.googleapis.com/css2?family=Nunito+Sans:ital,wght@0,400;0,500;0,700;1,400&family=Quicksand:wght@400;500&display=swap'},
  {id:'book',name:'Quiet book',head:"'Cormorant Garamond',serif",body:"'Figtree',sans-serif",href:'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500&family=Figtree:ital,wght@0,400;0,500;0,700;1,400&display=swap'}],
 blocks:{
  header:{name:'Top bar',layouts:L(['original','Name in the middle'],['left','Name on the left'])},
  hero:{name:'Opening',layouts:L(['original','Words on the right'],['split','Colour beside photo'],['below','Words under the photo'])},
  press:{name:'Kind words line',layouts:L(['original','Moving line'],['still','Three in a row'])},
  most:{name:'Favourites',layouts:L(['original','Three wide'],['four','Two big, four small'],['row','One sliding row'])},
  gift:{name:'Gift card',layouts:L(['original','Half and half'],['flip','Card on the right'],['full','One colour'])},
  drawer:{name:'Four big picks',layouts:L(['original','Four cards'],['over','Words on the photo'],['mix','One tall, three small'])},
  care:{name:'Three photos with words',layouts:L(['original','Words over photos'],['under','Words under photos'],['wide','Photo rows'])},
  words:{name:'Customer words',layouts:L(['original','Three sliding'],['cards','Cards'],['one','One big'])},
  kinds:{name:'More categories',layouts:L(['original','Five cards'],['list','Big word list'])},
  fit:{name:'Fit help',layouts:L(['original','Half and half'],['flip','Photo on the right'],['over','Card on the photo'])},
  social:{name:'Shop photos',layouts:L(['original','Sliding strip'],['wall','Photo wall'])},
  reviews:{name:'Reviews',layouts:L(['original','Names on the left'],['cards','Three cards'])},
  recycle:{name:'Recycling bag',layouts:L(['original','Dark band'],['light','Light band'])},
  promises:{name:'Three small facts',layouts:L(['original','Round icons'],['line','One line'])},
  footer:{name:'Bottom',layouts:L(['original','Links on the right'],['middle','All in the middle'])},
  opening:{name:'Title',layouts:L(['original','In the middle'])},photo:{name:'Big photo',layouts:L(['original','Full width'])},story:{name:'Our story',layouts:L(['original','Side by side'],['same','Photos all right'])},sky:{name:'Sky',layouts:L(['original','Full width'])},range:{name:'All products',layouts:L(['original','Four wide'],['three','Three wide'])}},
 kinds:{underwear:['Underwear','Low, middle and high cuts in soft cotton with a little stretch. Not sure where to begin? The starter set has five shapes in one go.'],bras:['Soft bras','No wires, no hooks at the back, nothing stiff. Two shapes, wide straps, a band that lies flat.'],lounge:['Lounge','Easy cotton for mornings, long flights and the days with no plans.'],mens:["Men's",'Boxers and tees in the same soft cotton, cut a little straighter.'],gifts:['Gifts','Sets, boxes and a card for when you do not know the size.']},
 items:[
  {id:'starter-set',name:'Underwear Starter Set',price:990,was:1150,kind:'underwear',kind2:'gifts',tag:'Cotton',colors:[{name:'Carbon',hex:C.carbon,img:P('set-carbon')},{name:'Mixed',hex:'linear-gradient(135deg,#d6bcab 50%,#4c2522 50%)',img:P('set-mixed')}],img:P('set-carbon'),img2:P('pouch'),text:'Five cuts in one pouch, one of each. Wear them for a week and see which shape you reach for.',options:[{name:'Size',values:sizes},{name:'Colour',values:['Carbon','Mixed']}],set:[['High-rise brief','High at the waist, cut up at the leg.','high-carbon'],['Hipster','Sits on the hip, covers well.','hip-carbon'],['Low-rise thong','Low, light, narrow at the back.','low-carbon'],['Mid-rise shortie','Little shorts, cut straight.','shortie-carbon'],['Scoop soft bra','Wide straps and a soft band.','scoop-carbon']]},
  it('high-rise-brief','High-Rise Brief',220,'underwear','high',['carbon','navy','cocoa','rust','blush','red'],'High at the waist with a leg that is cut up a little. The band is folded over, so the edge feels soft.',{img2:P('highback-carbon'),also:['triangle-bra','hipster']}),
  it('triangle-bra','Triangle Soft Bra',620,'bras','triangle',['blush','carbon','navy','cocoa','rust'],'Two soft triangles, a wide rib band and flat straps. It goes on over the head.',{img2:P('triangleback-blush'),badge:'2 for ฿1,100',also:['hipster','mid-rise-shortie']}),
  it('mid-rise-shortie','Mid-Rise Shortie',240,'underwear','shortie',['blush','carbon','cocoa','rust'],'Small shorts with a short, straight leg. For under a skirt, or on their own at home.',{img2:P('shortie-cocoa')}),
  it('low-rise-thong','Low-Rise Thong',200,'underwear','low',['red','carbon','navy','cocoa','blush'],'Low on the hip with a narrow back, for wearing under thin or close clothes.',{img2:P('lowback-red')}),
  {id:'drawer-box',name:'Fresh Drawer Box',price:2290,was:2650,kind:'gifts',kind2:'underwear',colors:[{name:'Mixed',hex:'conic-gradient(#b52f10,#cdb390,#1c2440,#4c2522,#d6bcab,#b52f10)',img:P('box-mixed')},{name:'Calm',hex:'linear-gradient(135deg,#a04a26 50%,#d6bcab 50%)',img:P('box-calm')}],img:P('box-mixed'),img2:P('box-calm'),text:'Six pieces to start a drawer again: four pairs, a vest and a soft bra.',options:[{name:'Size',values:sizes},{name:'Colour',values:['Mixed','Calm']}]},
  it('hipster','Hipster',220,'underwear','hip',['wheat','carbon','red','navy','rust'],'Sits on the hip and covers well. A calm first choice if you like plain shapes.',{img2:P('hipback-wheat')}),
  it('scoop-bra','Scoop Soft Bra',650,'bras','scoop',['carbon','navy','cocoa','white'],'A deep round neck, wide straps and a double front layer.',{img2:P('scoop-cocoa'),soldOut:true,also:['high-rise-brief','mid-rise-shortie']}),
  it('boxer-brief','Boxer Brief',280,'mens','boxer',['carbon','navy','grey'],'A longer leg, a soft wide band and seams that are sewn flat.',{img2:P('boxer-grey')}),
  it('rib-vest','Rib Vest',420,'lounge','vest',['white','carbon','cocoa'],'Fine rib that follows you without holding on. Under a shirt or as the shirt.',{img2:P('vest-carbon')}),
  it('easy-tee','Easy Tee',490,'mens','tee',['carbon','cream','navy'],'A boxy tee in thicker cotton with a narrow ribbed neck.',{img2:P('tee-cream'),kind2:'lounge'}),
  it('slow-short','Slow Short',560,'lounge','short',['cream','carbon'],'Loopback cotton, deep pockets and a cord you can actually tie.',{img2:P('short-carbon')}),
  it('sunday-crew','Sunday Crew',890,'lounge','crew',['cream','navy'],'A brushed crewneck sewn in small rounds. Choose yours and we sew it with the next one.',{img2:P('crew-navy'),action:'preorder',ready:'in about 3 weeks'}),
  it('sunday-pant','Sunday Pant',850,'lounge','pant',['olive','cream','carbon'],'Loose at the hip, gathered at the ankle, made for doing very little.',{img2:P('pant-cream')}),
  {id:'gift-card',name:'Digital Gift Card',price:500,kind:'gifts',img:P('gift-blue'),img2:P('gift-red'),colors:[],text:'For when you know the person but not the size. The shop sends the card in chat, to you or straight to them.',options:[{name:'Amount',values:['฿500','฿1,000','฿2,000','฿3,000']}],prices:{'฿500':500,'฿1,000':1000,'฿2,000':2000,'฿3,000':3000},priceText:'From ฿500'}],
 openDays:[1,2,3,4,5,6],hours:[10,18],actImage:P({event:'gift-red',book:'fit-phone',sample:'pouch',preorder:'k-lounge',notify:'d-bras'}[new URLSearchParams(location.search).get('do')]||'fold'),
 ready(K){window.Site?.(K)}}})();
