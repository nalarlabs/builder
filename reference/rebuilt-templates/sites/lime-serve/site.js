// Everything the shop owner can change. The rest of the page reads from here.
(()=>{
const grip={name:'Grip',values:['Standard','Thick']},size={name:'Size',values:['S','M','L','XL']};
const dropText='A pointed head for players who like the net. The rough face grips the ball, which helps it dip after the bounce.',roundText='A round head that is easy to swing. It gives you a little help on late balls, and that is what you want in the first months.';
const dropSpec=[['Core','36 mm'],['Frame','Carbon'],['Face','Carbon, rough'],['Balance','Medium'],['Weight','350 to 370 g'],['Shape','Drop']],roundSpec=[['Core','37 mm'],['Frame','Carbon and glass fibre'],['Face','Glass fibre'],['Balance','Low'],['Weight','345 to 360 g'],['Shape','Round']];
const drop=(id,c,dot,x)=>({id,name:'Pointed Racket - Court Two - '+c,colour:c,dot,group:'rackets',kin:'drop',price:5900,img:`photos/${id}.webp`,shots:[id,id+'-throat',id+'-face',id+'-top'],text:dropText,spec:dropSpec,options:[grip],...x});
const round=(id,c,dot,x)=>({id,name:'Rounded Racket - Court One - '+c,colour:c,dot,group:'rackets',kin:'round',price:3400,img:`photos/${id}.webp`,shots:[id,id+'-throat',id+'-face',id+'-top'],text:roundText,spec:roundSpec,options:[grip],...x});
const hood=(k,c,dot,x)=>({id:'hoodie-'+k,name:'Hooded Sweater - '+c,colour:c,dot,group:'clothes',kin:'hood',price:1890,img:`photos/hoodie-${k}.webp`,shots:['hoodie-'+k,'hoodie-'+k+'-near'],text:'Heavy cotton for the walk to the court and the long talk after it.',spec:[['Cotton','400 g'],['Fit','Loose'],['Wash','Cold, inside out']],options:[size],...x});
const cap=(k,c,dot,x)=>({id:'cap-'+k,name:'Panel Cap - '+c,colour:c,dot,group:'clothes',kin:'cap',price:690,img:`photos/cap-${k}.webp`,shots:['cap-'+k,'cap-'+k+'-near'],text:'Soft crown, short peak and a strap that fits most heads.',spec:[['Cotton','Twill'],['Size','One size, strap at the back'],['Wash','By hand']],...x});
window.SITE={id:'lime-serve',name:'Nalar',currency:'฿',main:'buy',
 actions:['buy','visit','quote','trade','preorder','notify'],
 acts:{
  visit:{label:'Book a try-out',short:'Try-out',item:'Try it on court',title:'Book a try-out on court',intro:'Pick a day and a time. We bring the rackets and the balls, you bring shoes. It is set once we confirm it in chat.',fields:['day','time',{id:'play',label:'How often do you play?',type:'choice',values:['First time','Now and then','Every week']},'itemOpt','name','phone','note'],send:'Ask for this time'},
  quote:{label:'Which racket fits me?',short:'Advice',item:'Ask about this one',title:'Which racket fits me?',intro:'Four short answers. A person who plays reads them and writes back in chat.',fields:[{id:'level',label:'How long have you played?',type:'choice',need:true,values:['Just starting','Under a year','A few years']},{id:'style',label:'What do you like most?',type:'choice',need:true,values:['Long rallies','Hard smashes','A bit of both']},{id:'arm',label:'What do you want from a racket?',type:'choice',multi:true,values:['Light','Easy to place','Fast at the net','Good spin']},{id:'budget',label:'Around how much do you want to spend?',hint:'For example: up to ฿4,000'},'name','phone','note'],send:'Ask for advice'},
  trade:{label:'Order for a club or team',short:'Clubs',item:'Order for a club',title:'Order for a club or team',intro:'Rackets to lend out, balls by the box, sweaters with your club name. We answer with a price in chat.',itemLabel:'What do you need?',fields:['business','items','amount',{id:'print',label:'Do you want your club name on it?',type:'choice',values:['Yes','No','Not sure yet']},'name','phone','note'],send:'Ask for a price'},
  preorder:{intro:'This colour is being made now. Leave your order and we tell you in chat when it is ready.'}},
 palettes:[
  {id:'original',name:'Original',primary:'#e3fc03',accent:'#2b00d8',background:'#e6e6e6',text:'#000000',sale:'#b3261e'},
  {id:'clay',name:'Clay court',primary:'#d9552b',accent:'#17493d',background:'#efe6db',text:'#21140d',sale:'#a3172b'},
  {id:'deep',name:'Night court',primary:'#d6f534',accent:'#3f7bff',background:'#12161c',text:'#eef1f4',sale:'#ff8d7d'},
  {id:'pool',name:'Blue court',primary:'#1554d1',accent:'#ff8a3c',background:'#e3ebf2',text:'#0a1730',sale:'#b3261e'},
  {id:'blush',name:'Soft pink',primary:'#f29a84',accent:'#374f45',background:'#f2e9e5',text:'#2a1a17',sale:'#a3172b'}],
 derive:(p,h)=>{const dark=h.contrast(p.background,'#ffffff')>6,card=h.original?'#ffffff':dark?h.mix(p.background,p.text,.09):h.mix(p.background,'#ffffff',.8),zone=h.original?'#dcdde2':h.mix(p.background,dark?p.text:p.accent,dark?.06:.09);
  const ink=h.contrast(p.primary,'#5a5a5a')>=3.4?p.primary:'#ffffff';
  return{card,'on-card':h.readable(card,p.text),'card-soft':h.fade(h.readable(card,p.text),card,.4),zone,'on-zone':h.readable(zone,p.text),'zone-soft':h.fade(h.readable(zone,p.text),zone,.3),'head-ink':h.original?'#323232':h.readable(p.background,p.text),'photo-ink':ink,rule:h.original?'#c9c9c9':h.mix(p.background,p.text,.18),track:h.mix(p.background,p.text,.1)}},
 fonts:[
  {id:'original',name:'Original',head:"'Hanken Grotesk',sans-serif",body:"'Hanken Grotesk',sans-serif",href:'https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@400..700&display=swap'},
  {id:'wide',name:'Wide and sporty',head:"'Unbounded',sans-serif",body:"'Figtree',sans-serif",href:'https://fonts.googleapis.com/css2?family=Figtree:wght@400;500;600;700&family=Unbounded:wght@400;500;600&display=swap'},
  {id:'press',name:'Tall and tight',head:"'Barlow Condensed',sans-serif",body:"'Barlow',sans-serif",href:'https://fonts.googleapis.com/css2?family=Barlow:wght@400;500;600;700&family=Barlow+Condensed:wght@500;600&display=swap'},
  {id:'thai',name:'Thai and Latin',head:"'Kanit',sans-serif",body:"'IBM Plex Sans Thai Looped',sans-serif",href:'https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Thai+Looped:wght@400;500;600;700&family=Kanit:wght@400;500&display=swap'}],
 blocks:{
  header:{name:'Top menu',layouts:[{id:'original',name:'Name on the left'},{id:'centre',name:'Name in the middle'},{id:'bright',name:'Bright bar'}]},
  hero:{name:'Opening',layouts:[{id:'original',name:'Words over the photo'},{id:'split',name:'Bright box beside the photo'},{id:'corner',name:'Words in the corner'}]},
  drop:{name:'First rackets',layouts:[{id:'original',name:'Three cards'},{id:'lead',name:'One large, two small'},{id:'strip',name:'Row that slides'}]},
  press:{name:'Kind words',layouts:[{id:'original',name:'Row that slides'},{id:'boxes',name:'Outlined boxes'},{id:'big',name:'Large and centred'}]},
  round:{name:'Second rackets',layouts:[{id:'original',name:'Three cards'},{id:'panel',name:'On a bright panel'},{id:'strip',name:'Row that slides'}]},
  gear:{name:'Balls and bags',layouts:[{id:'original',name:'Three cards'},{id:'rows',name:'List with small photos'},{id:'lead',name:'One large, two small'}]},
  ways:{name:'Try, ask, order for a club',layouts:[{id:'original',name:'Outlined list'},{id:'cards',name:'Three boxes'},{id:'bright',name:'Bright panel'}]},
  social:{name:'Moving pictures',layouts:[{id:'original',name:'Moving row'},{id:'wall',name:'Still wall'},{id:'steps',name:'Up and down'}]},
  join:{name:'Newsletter',layouts:[{id:'original',name:'Over a dark photo'},{id:'flat',name:'Bright and flat'},{id:'beside',name:'Beside the photo'}]},
  footer:{name:'Bottom',layouts:[{id:'original',name:'Four columns'},{id:'dark',name:'Dark'},{id:'loud',name:'Large name'}]},
  listing:{name:'All products',layouts:[{id:'original',name:'Three in a row'},{id:'small',name:'Four in a row'},{id:'wide',name:'Two in a row'}]},
  product:{name:'Product',layouts:[{id:'original',name:'Photo and white panel'},{id:'swap',name:'Panel on the left'},{id:'large',name:'Large photo'}]},
  words:{name:'Reviews',layouts:[{id:'original',name:'Score and list'},{id:'cards',name:'Cards'}]},
  details:{name:'How it is made',layouts:[{id:'original',name:'Photos and list'},{id:'bright',name:'Blue panel'}]},
  court:{name:'On the court',layouts:[{id:'original',name:'Three photos and a note'},{id:'note',name:'Note first'}]},
  also:{name:'More to look at'},
  about:{name:'Our story, opening',layouts:[{id:'original',name:'Blue with a large photo'},{id:'bright',name:'Bright with a large photo'}]},
  story:{name:'Our story, words',layouts:[{id:'original',name:'Words on the right'},{id:'two',name:'Words in two columns'}]},
  scene:{name:'Our story, photo'}},
 items:[
  drop('drop-jade','Soft Green','#8fb39a',{soldOut:true,shots:['drop-jade','drop-jade-throat','court-jade','drop-jade-face']}),
  drop('drop-sand','Stone Grey','#a3a5ab',{shots:['drop-sand','drop-sand-throat','court-day','drop-sand-face']}),
  drop('drop-rose','Peach Pink','#f1b4a0',{action:'preorder',ready:'end of next month'}),
  round('round-red','Cherry Red','#d8202c',{}),
  round('round-blue','Deep Blue','#1f4fbd',{soldOut:true}),
  round('round-green','Leaf Green','#17b356',{shots:['round-green','round-green-throat','court-night','round-green-face']}),
  round('round-orange','Warm Orange','#f0661a',{}),
  {id:'case',name:'Case for One Racket',group:'gear',price:1690,img:'photos/case.webp',shots:['case','street-6'],text:'Room for one racket, three balls and your keys. The bright zip is easy to find in a dark bag.',spec:[['Holds','1 racket and 3 balls'],['Cloth','Woven, padded'],['Strap','Long, for the shoulder']]},
  {id:'balls-8',name:'Court Balls, 8 tubes',group:'balls',price:2160,img:'photos/box.webp',shots:['box','street-3'],text:'Eight tubes in one box. Share them with your Tuesday group, or take them all to a club weekend.',spec:[['In the box','8 tubes, 24 balls'],['Felt','Yellow'],['Good for','Hard court and turf']]},
  {id:'balls-4',name:'Court Balls, 4 tubes',group:'balls',price:1120,img:'photos/tubes.webp',shots:['tubes','street-10'],text:'Four tubes to share with your four.',spec:[['In the set','4 tubes, 12 balls'],['Felt','Yellow'],['Good for','Hard court and turf']]},
  {id:'balls-1',name:'Court Balls, 1 tube',group:'balls',price:290,img:'photos/street-10.webp',shots:['street-10','street-3'],text:'Three fresh balls. Keep one tube in the car.',spec:[['In the tube','3 balls'],['Felt','Yellow'],['Good for','Hard court and turf']]},
  hood('sand','Pale Sand','#cdbba9',{}),hood('jade','Soft Green','#8fb9ae',{}),hood('rose','Peach Pink','#e79f86',{soldOut:true}),
  cap('sand','Pale Sand','#c4b1a0',{}),cap('jade','Soft Green','#7fa9a0',{}),cap('rose','Peach Pink','#cf9682',{soldOut:true})],
 pay:['Bank transfer','QR payment','Cash on delivery'],
 openDays:[1,2,3,4,5,6,0],hours:[8,20],actImage:'photos/street-2.webp',
 ready(K){window.LimeServe&&LimeServe(K)}};
})();
