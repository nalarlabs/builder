// Data for the climbing and rope-work shop: colours, letters, layouts, everything sold, stories and the words for the forms.
(()=>{
const P=n=>`photos/${n}.webp`,HEX={Yellow:'#f2d800',Orange:'#f5820b',White:'#ffffff',Red:'#e0261c',Blue:'#1f5fd0',Green:'#1f9a4a',Teal:'#2f9fc0',Steel:'#c4c8cb',Gold:'#d9b45c'};
// c: colours with a picture for each. Other options come after the colour.
const I=(id,kind,brand,name,price,was,units,text,more={})=>{const{c,size,img,...r}=more;const o=[];if(c)o.push({name:'Colour',values:Object.keys(c)});if(size)o.push(size);return{id,kind,brand,name,price,was,units,text,img:P(img||id),colours:c&&Object.entries(c).map(([n,f])=>({name:n,hex:HEX[n],img:P(f)})),options:o.length?o:undefined,soldOut:units===0||undefined,...r}};
const SM={name:'Size',values:['S','M','L','XL']};
const items=[
 I('lanyard','lanyards','Nalar','Twin lanyard with absorber',1450000,1700000,2,'Two arms with wide hooks, so one is always clipped while you move the other.',{size:{name:'Length',values:['80 cm','150 cm']},prices:{'150 cm':1620000},use:'work',isNew:1,weight:'1,240 g'}),
 I('backup','backup','Nalar','Rope grab with arm',2890000,3400000,26,'Follows you up and down the safety rope and locks when the rope runs fast.',{use:'work',isNew:1,weight:'420 g'}),
 I('chalk','bags','Nalar','Chalk bag with belt',185000,220000,45,'A stiff rim that stays open, a soft lining and a loop for your brush.',{c:{Blue:'chalk',Red:'chalk-red',Green:'chalk-green'},use:'sport',isNew:1,weight:'110 g'}),
 I('ascender','ascenders','Nalar','Handled ascender',890000,990000,9,'A rubber grip and a toothed cam. Sold as a left hand, a right hand or a pair.',{size:{name:'Hand',values:['Left','Right','Pair']},prices:{Pair:1690000},use:'work',isNew:1,weight:'165 g each'}),
 I('body','harnesses','Nalar','Full body harness with chest clamp',5250000,6200000,22,'Wide belt, padded legs and five places to clip in. Come and hang in it before you buy.',{size:{name:'Size',values:['1','2','3']},use:'work',isNew:1,weight:'2,050 g'}),
 I('rope','ropes','Simpul','Single rope 9.8 mm',1950000,2300000,24,'An everyday rope for the wall and the crag. Soft to tie, easy to feed.',{c:{Teal:'rope',Red:'rope-red',Green:'rope-green'},size:{name:'Length',values:['40 m','60 m','70 m']},prices:{'60 m':2650000,'70 m':2990000},use:'sport',isNew:1,weight:'62 g per metre'}),
 I('haul','bags','Nalar','Haul bag 45 L',980000,1150000,8,'Thick coated cloth with a drawstring top. Stands up by itself when it is full.',{c:{Yellow:'haul',Red:'haul-red',Blue:'haul-blue'},use:'work',isNew:1,weight:'980 g'}),
 I('helmet','helmets','Nalar','Vented helmet, bright',890000,1050000,64,'Ten air holes, a bright strip on both sides and a wheel at the back to fit your head.',{c:{Yellow:'helmet',Orange:'helmet-orange'},size:{name:'Head size',values:['53 to 58 cm','58 to 63 cm']},use:'work',weight:'390 g'}),
 I('helmet-light','helmets','Nalar','Vented helmet',790000,930000,0,'The same shell without the wait for a colour to come back. White shows chalk, red hides it.',{c:{White:'helmet-white',Yellow:'helmet',Red:'helmet-red'},img:'helmet-white',use:'sport',weight:'380 g'}),
 I('helmet-site','helmets','Nalar','Site helmet, orange',920000,1080000,7,'Made to be seen on a busy site. Takes the clear visor without tools.',{c:{Orange:'helmet-orange',Yellow:'helmet'},img:'helmet-orange',use:'work',weight:'405 g'}),
 I('visor','helmets','Tinggi','Clear visor',340000,380000,18,'Clicks on to our helmets and swings up out of the way.',{use:'work',weight:'85 g'}),
 I('harness','harnesses','Lereng','Sport harness, two buckles',780000,null,16,'Light and simple, with four gear loops and leg loops that move with you.',{c:{Red:'harness',Blue:'harness-blue',Green:'harness-green'},size:SM,use:'sport',isNew:1,weight:'360 g'}),
 I('belay','belay','Nalar','Belay device with handle',1190000,1400000,30,'The cam pinches the rope when it runs. You still keep a hand on the rope.',{c:{Red:'belay',Blue:'belay-blue'},use:'sport',isNew:1,weight:'200 g'}),
 I('descender','descenders','Nalar','Self-braking descender',3150000,3500000,7,'Pull the handle to go down, let go to stop. For one person on one rope.',{use:'work',isNew:1,weight:'530 g'}),
 I('carabiner','carabiners','Kaitan','Screw gate carabiner',210000,null,96,'A wide pear shape with room for two knots.',{c:{Steel:'carabiner',Gold:'carabiner-gold'},use:'sport',isNew:1,weight:'78 g'}),
 I('quickdraw','carabiners','Selasar','Quickdraw 12 cm',265000,310000,54,'Straight gate on the bolt side, bent gate on the rope side.',{size:{name:'How many',values:['One','Set of 6']},prices:{'Set of 6':1490000},use:'sport',isNew:1,weight:'102 g'}),
 I('lamp','lamps','Sinar','Headlamp with two beams',420000,495000,3,'One wide beam for your hands, one narrow beam for the path.',{use:'sport',isNew:1,weight:'86 g'}),
 I('pulley','pulleys','Nalar','Swing side pulley',640000,null,0,'Two plates that open, so you can put it on the middle of a rope.',{use:'work',isNew:1,weight:'190 g'}),
 I('rescue','backup','Nalar','Rescue set for a team',null,null,4,'Rope, descender, pulleys and a bag, packed for your site. The price depends on the height and the number of people.',{img:'haul-red',use:'work',weight:'Depends on the set'})];
const F='https://fonts.googleapis.com/css2?family=',pics=(...a)=>a.map(([name,img])=>({name,img:P(img)}));
// each form opens with its own picture
const PIC={reserve:'bags',quote:'roof',trade:'edge',book:'gym'};
window.SITE={id:'rope-counter',name:'Nalar',currency:'Rp',main:'buy',money:n=>'Rp\u00a0'+Number(n).toLocaleString('id-ID'),
 actions:['buy','quote','reserve','book','trade','notify'],openDays:[1,2,3,4,5,6],hours:[10,18],actImage:P(PIC[new URLSearchParams(location.search).get('do')]||'fit'),pay:['Bank transfer','QRIS','Cash on delivery'],
 acts:{
  buy:{label:'Shop all gear',short:'Shop',item:'Add to cart'},
  quote:{label:'Inquiry',short:'Inquiry',item:'Ask for a price',title:'Ask for a price',intro:'For companies, clubs and anyone who needs more than one. Tell us the job and we answer with a price in chat.',
   fields:[{id:'job',type:'choice',label:'What is it for?',values:['Building work','Tower or pole','Climbing wall','Rescue team','Something else'],need:true},'item',{id:'count',label:'How many, and which sizes?',hint:'For example: 6 pieces, two in M and four in L'},'when','area',{id:'company',label:'Company or club',hint:'Leave empty if it is just for you'},'name','phone'],send:'Ask for a price',itemLabel:'Which piece?'},
  reserve:{label:'Rent gear',short:'Rent',item:'Rent it for a day',title:'Rent gear',intro:'Take it for a day or a weekend. The shop confirms the price and the deposit in chat.',
   fields:[{id:'gear',type:'choice',multi:true,need:true,label:'What do you need?',values:pics(['Sport harness','harness'],['Helmet','helmet-white'],['Belay device','belay'],['Quickdraws, set of 6','quickdraw'],['Headlamp','lamp'],['Haul bag','haul'])},'day',{id:'long',type:'choice',label:'For how long?',values:['One day','Weekend','One week'],need:true},'people','name','phone',{id:'sizes',type:'area',label:'Sizes for each person'}],send:'Ask to rent',done:{title:'Your rental request is in',text:'The shop checks what is free and answers in chat. Nothing is set until they confirm.'}},
  book:{label:'Book a class or a gear check',short:'Book',item:'Try it on with us',title:'Book a time with us',intro:'A first class, a check of the gear you own, or half an hour to try things on.',
   fields:[{id:'what',type:'choice',label:'What would you like to do?',values:['First climbing class','Rope work basics','Check my old gear','Try gear on','Help me choose'],need:true},'day','time','people','name','phone','note'],send:'Ask for this time'},
  trade:{label:'Business order',title:'Order for a team',intro:'Gear for a crew, a school or a climbing gym. Tick what you need and we answer with a price in chat.',itemLabel:'Which gear?',fields:['business','items','amount',{id:'check',type:'choice',label:'Do you want us to keep a yearly check list?',values:['Yes, please','Not now']},'name','phone','note'],send:'Send the list'}},
 palettes:[
  {id:'original',name:'Original',primary:'#ffc003',accent:'#3aa9bd',background:'#ffffff',text:'#070707',sale:'#e32b2b'},
  {id:'granite',name:'Granite and Moss',primary:'#3f6b45',accent:'#e0a63a',background:'#f6f6f2',text:'#1c211c',sale:'#b3371f'},
  {id:'glacier',name:'Glacier',primary:'#0f5fa8',accent:'#ff8a3c',background:'#f5f9fc',text:'#0d1d2b',sale:'#c72a2a'},
  {id:'sandstone',name:'Sandstone',primary:'#b4481f',accent:'#2f7f86',background:'#fbf5ee',text:'#2a1a12',sale:'#a3271c'},
  {id:'night-shift',name:'Night Shift',primary:'#ffd21f',accent:'#5cc7d6',background:'#15181c',text:'#f2f3f1',sale:'#ff8d7d'}],
 derive:(p,h)=>{const o=h.original,bg=p.background,fg=h.readable(bg,p.text),dark=h.contrast(bg,'#ffffff')>h.contrast(bg,'#000000');
  const btn=o?'#070707':h.contrast(p.primary,bg)>=4.5?p.primary:fg,band=o?'#2e2e2e':dark?h.mix(bg,'#000000',.4):h.mix(h.mix(fg,p.primary,.18),'#000000',.12),card=o?'#f5f5f5':dark?h.mix(bg,'#ffffff',.07):h.mix(bg,fg,.045);
  const okC=c=>h.readable(card,c,h.mix(c,fg,.18),h.mix(c,fg,.36),fg);
  const mk=h.contrast(bg,'#d0202b')>=3?'#d0202b':'#ff7a70';return{'mk-red':mk,'on-mk-red':h.readable(mk,'#ffffff','#101010'),'mk-org':['#e07300','#d96a00','#c65d00','#ff9a3c'].find(c=>h.contrast(c,bg)>=3)||fg,'mk-yel':dark?'#ffd21f':'#d9a400',btn,'on-btn':h.readable(btn,'#ffffff',bg,'#101010'),'btn-2':o?'#343434':h.mix(btn,dark?'#ffffff':'#ffffff',.18),band,'band-2':o?'#070707':h.mix(band,'#000000',.55),'on-band':h.readable(band,'#ffffff'),card,'card-line':h.mix(card,fg,.15),well:dark?'#e9eae8':card,'well-n':dark?'1':'0',
   'on-card':h.readable(card,p.text),'card-muted':h.fade(h.readable(card,p.text),card,o?.32:.3),'card-soft':h.fade(h.readable(card,p.text),card,.2),field:o?'#e6e6e6':h.mix(bg,fg,.1),'on-field':h.readable(h.mix(bg,fg,.1),fg),'field-muted':h.fade(fg,h.mix(bg,fg,.1),.35),
   ok:okC(o?'#0b7d39':dark?'#5fd08c':'#0b7d39'),dot:o?'#0da44a':dark?'#5fd08c':'#0da44a',low:okC(p.sale),'on-sale':h.readable(h.contrast(p.sale,bg)>=3?p.sale:h.readable(bg,p.sale),'#ffffff','#101010'),tag:h.contrast(p.sale,bg)>=3?p.sale:h.readable(bg,p.sale),nav2:h.fade(fg,bg,.3)}},
 fonts:[
  {id:'original',name:'Original',head:"'Poppins',sans-serif",body:"'Barlow',sans-serif",href:F+'Barlow:ital,wght@0,400;0,500;0,700;1,400&family=Poppins:wght@400;500;700&display=swap'},
  {id:'narrow',name:'Narrow and strong',head:"'Barlow Condensed',sans-serif",body:"'Inter',sans-serif",href:F+'Barlow+Condensed:wght@500;600;700&family=Inter:wght@400;500;700&display=swap'},
  {id:'thai',name:'Thai ready',head:"'Prompt',sans-serif",body:"'Sarabun',sans-serif",href:F+'Prompt:wght@400;500;700&family=Sarabun:ital,wght@0,400;0,500;0,700;1,400&display=swap'},
  {id:'trail',name:'Trail sign',head:"'Zilla Slab',serif",body:"'Work Sans',sans-serif",href:F+'Work+Sans:ital,wght@0,400..700;1,400&family=Zilla+Slab:wght@400;500;700&display=swap'}],
 blocks:{
  header:{name:'Menu bar',layouts:[{id:'original',name:'Two rows with search'},{id:'dark',name:'Dark menu row'},{id:'slim',name:'One slim row'}]},
  hero:{name:'Banner',layouts:[{id:'original',name:'Full photo, words low left'},{id:'split',name:'Words beside the photo'},{id:'centre',name:'Big words in the middle'}]},
  kinds:{name:'Categories',layouts:[{id:'original',name:'One sliding row'},{id:'grid',name:'Two rows'},{id:'list',name:'Compact list'}]},
  duo:{name:'Two ways to shop',layouts:[{id:'original',name:'Two photos'},{id:'stack',name:'Two wide bands'},{id:'below',name:'Words under the photos'}]},
  brands:{name:'Brands',layouts:[{id:'original',name:'Sliding row'},{id:'grid',name:'Lined boxes'}]},
  fresh:{name:'Just arrived',layouts:[{id:'original',name:'Sliding row of cards'},{id:'grid',name:'Four in a row'},{id:'lead',name:'One large, four small'}]},
  choose:{name:'Which one fits',layouts:[{id:'original',name:'Photo at the left'},{id:'flip',name:'Photo at the right'},{id:'top',name:'Photo band on top'}]},
  ticker:{name:'Running line',layouts:[{id:'original',name:'Dark with photos'},{id:'loud',name:'Large in the main colour'}]},
  stories:{name:'Shop stories',layouts:[{id:'original',name:'Three cards'},{id:'lead',name:'One large, two small'},{id:'rows',name:'Rows'}]},
  facts:{name:'Four short facts',layouts:[{id:'original',name:'Dark bar'},{id:'light',name:'Light boxes'}]},
  footer:{name:'Footer',layouts:[{id:'original',name:'Light'},{id:'dark',name:'Dark'}]},
  range:{name:'All products',layouts:[{id:'original',name:'Filters at the left'},{id:'wide',name:'Four in a row'}]},product:{name:'Product'},also:{name:'You may also like'},words:{name:'Customer words'},opening:{name:'Opening photo'},text:{name:'Our words'},mosaic:{name:'Photos'},article:{name:'Story'}},
 items,
 kinds:[['harnesses','Harnesses','harness'],['helmets','Helmets','helmet'],['belay','Belay devices','belay'],['ascenders','Ascenders','ascender'],['descenders','Descenders','descender'],['backup','Back up devices','backup'],['ropes','Ropes','rope'],['carabiners','Carabiners and quickdraws','carabiner','Carabiners'],['lanyards','Lanyards','lanyard'],['bags','Bags','haul'],['lamps','Headlamps','lamp'],['pulleys','Pulleys','pulley']],
 stories:[
  {id:'rope',img:'story-rope',title:'How to read an old rope with your hands before you trust it',sum:'Run it through your hands, metre by metre. You are looking for flat spots, fuzz and places where the core feels soft. It takes about ten minutes, and you only need good light and a clean floor. Here is the way we do it at the shop, from the first end to the last.',body:['Start at one end. Let the rope slide between your thumb and two fingers, and bend a short piece every metre. A healthy rope makes a round, even curve. A tired one folds like a straw.','Look at the cover next. A little fuzz is normal. A flat, shiny patch means heat, and a hole that shows the white core means the rope has done its last climb.','Write the date on a small tag. When in doubt, bring it to the shop. We look at it with you and tell you what we would do.']},
  {id:'bags',img:'bags',title:'Pack a haul bag so it stands up',sum:'Heavy things low, soft things against your back, and the piece you need first on top. It sounds simple, and most bags still fall over the moment you let go. It mostly comes down to the order, so this is ours, piece by piece.',body:['Put the rope in first, loose, without coils. It fills the corners and makes a flat floor.','Metal goes in the middle, inside a small bag of its own, so it does not rub on the cloth. Helmets go last, upside down, with gloves inside.','Close the drawstring, fold the top once, and set the bag down. If it falls over, the heavy things are too high.']},
  {id:'first',img:'dusk',title:'Your first day on real rock, and why it should feel too easy',sum:'The wall in the gym has colours that tell you where to go. Rock does not. Go early, go with somebody who knows the place, and climb something that feels too easy. You will spend the day learning to look, to stand on small edges and to trust the rubber under your feet.',body:['Rock is warmer, rougher and quieter than you think. Give your hands an hour to get used to it.','Bring more water than you need and a helmet for everybody, also for the person standing below.','You can rent a harness, a helmet and a belay device from us, and book a first class in the gym before you go.']}],
 ready(k){window.UI.draw(k)}};
})();
