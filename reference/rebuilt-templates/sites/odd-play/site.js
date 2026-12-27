// Everything the shop can change without touching the design: colours, letters, sections, products, sessions, characters.
(()=>{
const G='https://fonts.googleapis.com/css2?family=';
const p=(id,name,price,kind,text,facts,more={})=>({id,name,price,kind,img:`photos/${id}.webp`,text,facts,...more});
const zoom=(x,y,z=1.7)=>({zoom:[x,y,z]});
const items=[
 p('crayon-tub','Rainy Day Crayons',590,'art','Twelve fat crayons in a card tub. They lie down when they get tired, and so can you. The tub is covered in our own drawings, and there is room on the bottom for one of yours.',['12 colours','Tub 11 cm wide, 15 cm tall','Wax, with paper sleeves'],{more:'photos/crayon-ring.webp',...zoom(45,62)}),
 p('whale-paste','The Whale\'s Paste',190,'art','White paste for paper, card and leaves. The lid comes off easily and the jar is good for buttons when the paste is gone.',['200 ml','Glass jar with a metal lid','Rinse hands and brushes with water'],{more:'photos/whale-paste-open.webp',...zoom(46,52)}),
 p('paint-sticks','Stand-Up Paint Sticks',420,'art','Solid paint in a tube. No water, no brush, no table under water. Twist it up, draw, put the hat back on.',['5 colours','9 cm tall','Twist-up tubes with a lid'],{more:'photos/paint-sticks-box.webp',...zoom(65,39,2.6)}),
 p('oops-pencils','Oops Pencils',240,'art','Five pencils for people who change their mind. Each one has a different drawing down the side.',['Set of 5','Soft 2B lead','17.5 cm long'],{more:'photos/oops-pencils-box.webp',...zoom(55,50,1.8)}),
 p('snail-cloth','Snail Cloth',450,'wear','A thin cotton cloth for a head, a neck, a picnic or a cape. It folds up small enough for a pocket.',['Cotton','90 x 34 cm','Cold wash'],{options:[{name:'Edge',values:['Plain edge','Stitched edge']}],more:'photos/snail-cloth-open.webp',...zoom(50,26)}),
 p('odd-pins','Odd Pins',320,'wear','A fish, a star, a cup, a snail and a moth. They do not match, and that is the point.',['Set of 5','Metal, about 3 cm each','Small parts: not for children under 3'],{soldOut:true,more:'photos/odd-pins-card.webp',...zoom(6,0,2.2)}),
 p('face-sharpener','The Face That Sharpens',160,'art','Two holes, one for thin pencils and one for fat ones. It smiles all the time, also when it is full.',['Fits 7 mm and 10 mm pencils','Opens at the back','6 cm wide'],{more:'photos/face-sharpener-busy.webp',...zoom(48,50)}),
 p('tray-pencils','Seven Pencils in a Tray',690,'art','Colour pencils in a wooden tray with a lid that slides shut. The lid is also a very good ruler.',['7 colours','Tray 21 x 9 cm','Wood, uncoated inside'],{more:'photos/tray-pencils-shut.webp',...zoom(50,38)}),
 p('cloud-eraser','Cloud Eraser',90,'art','A soft eraser shaped like a cloud. It gets smaller, as clouds do.',['5 cm wide','Leaves long crumbs that are easy to pick up'],{more:'photos/cloud-eraser-paper.webp',...zoom(48,52)}),
 p('field-stamps','Four Field Stamps',480,'art','A cat, a fish, a flower and a sun, cut into wooden blocks. Press them on paper, bags and birthday cards.',['4 blocks, 4 x 4 cm','Use with any ink pad'],{more:'photos/field-stamps-paper.webp',...zoom(34,40)}),
 p('slow-scissors','Slow Scissors',220,'art','Round tips, big loops and a face that asks you to take your time.',['14 cm long','For left and right hands','Rounded tips'],{more:'photos/slow-scissors-open.webp',...zoom(50,30)}),
 p('not-yet-book','Big Book of Not Yet',280,'art','A sketchbook for things that are not finished. The pages turn all the way round and tear out clean.',['60 sheets','A4, wire bound','Thick, slightly rough paper'],{more:'photos/not-yet-book-open.webp',...zoom(50,30)}),
 p('two-step','Two-Step',3900,'furniture','Sit on it, climb on it, draw on it, hide behind it. The sides are painted, the top is left as wood.',['Birch plywood','44 x 36 x 40 cm','Made to order'],{action:'preorder',more:'photos/two-step-set.webp',...zoom(55,60)}),
 p('big-easel','The Big Easel',7800,'furniture','Paint on the front, chalk on the back and a tray for everything that rolls. It folds flat behind a door.',['Beech and plywood','62 x 58 x 118 cm','Made to order'],{action:'preorder',more:'photos/big-easel-chalk.webp',...zoom(48,40)}),
 p('quiet-ones','Colour the Quiet Ones',260,'art','A colouring book about characters who do not say much. There is space next to each one to write what they are thinking.',['32 pages','A4','One side printed'],{more:'photos/quiet-ones-open.webp',...zoom(50,60)}),
 p('snake-pot','Snake Pot and Brushes',540,'art','Five brushes standing in a pot. A snake goes all the way round, if you turn it.',['5 brushes, 3 widths','Ceramic pot, 10 cm wide'],{more:'photos/snake-pot-laid.webp',...zoom(48,70)}),
 p('floor-paper','Paper for the Floor',290,'art','One very large sheet with small drawings to colour in. Bring the whole family, everybody gets a corner.',['100 x 140 cm','Brown paper, 1 sheet','Comes rolled'],{more:'photos/floor-paper-rolled.webp',...zoom(40,30)}),
 p('six-arches','Six Arches',1450,'furniture','Stack them, line them up, roll a marble under them. A cave, a bridge, a rainbow, then a cave again.',['Wood, water-based paint','Largest arch 28 cm wide'],{more:'photos/six-arches-apart.webp',...zoom(40,60)}),
 p('blue-apron','The Blue Apron',650,'wear','A long apron with one wide pocket. The straps cross at the back and tie at the front, so small hands can do it.',['Cotton canvas','One wide front pocket'],{options:[{name:'Size',values:['Age 3 to 5','Age 6 to 9','Grown-up']}],prices:{'Grown-up':790},more:'photos/blue-apron-folded.webp',...zoom(50,66)}),
 // sessions: booked, never put in the cart
 {id:'scribble',name:'Saturday scribble',price:350,kind:'session',action:'book',minutes:60,img:'photos/crayon-drawing.webp',text:'One big sheet of paper, one table, everybody draws at the same time. A grown-up stays with each child.',facts:['Ages 3 and up','Everything is on the table','Bring an old shirt']},
 {id:'stamp-day',name:'Make your own stamp',price:520,kind:'session',action:'book',minutes:90,img:'photos/field-stamps.webp',text:'Draw something small, cut it out and press it on a bag to take home.',facts:['Ages 6 and up','You take home the stamp and the bag']},
 {id:'stool-day',name:'Paint a Two-Step',price:4400,kind:'session',action:'book',minutes:120,img:'photos/two-step.webp',text:'We build it, you paint the sides. It dries here and goes home when it is ready.',facts:['One stool for each family','Ages 4 and up']}
];
window.SITE={id:'odd-play',name:'Nalar',currency:'฿',main:'buy',
 actions:['buy','book','trade','quote','visit','preorder','notify'],
 items,actImage:`photos/${{notify:'odd-pins',preorder:'big-easel',quote:'rain-wrap',trade:'tray-pencils',visit:'two-step-set'}[new URLSearchParams(location.search).get('do')]||'crayon-drawing'}.webp`,openDays:[3,4,5,6,0],hours:[10,17],
 kinds:[['all','All'],['wear','To wear'],['art','Art supplies'],['furniture','Furniture']],
 acts:{
  book:{label:'Book a play session',short:'Sessions',title:'Book a play session',intro:'Choose a session, a day and a time. It is set once we confirm it in chat.',itemLabel:'Which session?',fields:['item','day','time',{id:'kids',label:'How many children?',type:'choice',values:['1','2','3','4 or more'],need:true},'name','phone','note']},
  trade:{label:'Order for a school',short:'Schools',item:'Order for a school',title:'Order for a school',intro:'For schools, libraries and playrooms. Tell us what you need and we answer with a price in chat.',itemLabel:'What do you need?',fields:[{id:'school',label:'School or group name',need:true},'items',{id:'groupsize',label:'How many children?',type:'choice',values:['Up to 15','16 to 30','31 to 60','More than 60'],need:true},'name','phone','note']},
  quote:{label:'Add gift wrap',short:'Gift wrap',item:'Wrap it as a gift',title:'Wrap it as a gift',intro:'Pick what goes inside and the paper around it. We tell you the price in chat.',itemLabel:'What is the gift?',fields:['item',{id:'paper',label:'Which paper?',type:'choice',values:[{name:'Brown with drawings',img:'photos/floor-paper.webp'},{name:'Cream with snails',img:'photos/snail-cloth.webp'},{name:'Pale blue with rain',img:'photos/rain-wrap.webp'}],need:true},{id:'card',label:'What should the card say?',type:'area'},'name','phone'],send:'Ask for gift wrap'},
  visit:{label:'Visit the shop',title:'Visit the shop',intro:'Pick a day to come by. You can try the tools on our table.'},
  preorder:{intro:'We make furniture after you order. We confirm the price and the date in chat.'}
 },
 palettes:[
  {id:'original',name:'Original',primary:'#ecca53',accent:'#2d5193',background:'#eae9e5',text:'#000000',sale:'#a5001b'},
  {id:'tomato-soup',name:'Tomato soup',primary:'#ff7a4d',accent:'#145c4b',background:'#f3ebe0',text:'#1d100b',sale:'#a3131f'},
  {id:'swimming-pool',name:'Swimming pool',primary:'#8fd0f2',accent:'#c8321f',background:'#eaf1f1',text:'#0a1c33',sale:'#b3201c'},
  {id:'pea-and-pink',name:'Pea and pink',primary:'#f6a9c4',accent:'#2f6a3a',background:'#e9eedd',text:'#13240f',sale:'#a3173c'},
  {id:'lights-out',name:'Lights out',primary:'#ffd84f',accent:'#8db4ff',background:'#17192b',text:'#f6f1e2',sale:'#ff9a8c'}
 ],
 // tile = the light card behind a product. flash1-4 = the four colours a card shows before its photo arrives.
 derive:(p,h)=>{const dark=h.contrast(p.background,'#000000')<8,tile=h.original?'#f5f5f5':h.contrast(p.background,'#ffffff')<1.06?h.mix(p.background,p.text,.045):dark?'#f1efe9':h.mix(p.background,'#ffffff',.62);
  const f=h.original?['#2d5193','#ecca53','#054331','#a5001b']:[p.accent,p.primary,h.mix(p.accent,dark?p.background:p.text,.5),p.sale];
  return{tile,'on-tile':h.readable(tile,p.text,'#101010'),flash1:f[0],flash2:f[1],flash3:f[2],flash4:f[3],'on-flash3':h.readable(f[2],'#ffffff'),'on-flash4':h.readable(f[3],'#ffffff'),hair:h.mix(p.background,p.text,.2),ink:h.original?'#1d1d1b':p.text,quiet:h.original?'#696866':h.mix(p.text,p.background,.3)}},
 fonts:[
  {id:'original',name:'Original',head:"'Schibsted Grotesk',sans-serif",body:"'Schibsted Grotesk',sans-serif",href:G+'Schibsted+Grotesk:wght@400;500;600&family=Delius+Unicase&display=swap'},
  {id:'round',name:'Round and soft',head:"'Fredoka',sans-serif",body:"'Nunito Sans',sans-serif",href:G+'Fredoka:wght@400;500;600&family=Nunito+Sans:wght@400;500;600&family=Delius+Unicase&display=swap'},
  {id:'storybook',name:'Storybook',head:"'Young Serif',serif",body:"'Figtree',sans-serif",href:G+'Young+Serif&family=Figtree:wght@400;500;600&family=Delius+Unicase&display=swap'}
 ],
 blocks:{
  header:{name:'Menu',layouts:[{id:'original',name:'Name in the middle'},{id:'left',name:'Name on the left'}]},
  hero:{name:'Opening words',layouts:[{id:'original',name:'Centred'},{id:'left',name:'Left, with a button'},{id:'friends',name:'With drawings'}]},
  filters:{name:'Filters',layouts:[{id:'original',name:'Pills'},{id:'words',name:'Large words'},{id:'bar',name:'Full-width bar'}]},
  grid:{name:'Products',layouts:[{id:'original',name:'Four in a row'},{id:'large',name:'Large and small'},{id:'rows',name:'List'}]},
  sessions:{name:'Play sessions',layouts:[{id:'original',name:'Words and drawing'},{id:'band',name:'Colour band'},{id:'tiles',name:'Three sessions'}]},
  more:{name:'Schools, gifts, visits',layouts:[{id:'original',name:'Three columns'},{id:'cards',name:'Cards'},{id:'lines',name:'Lines'}]},
  footer:{name:'Footer',layouts:[{id:'original',name:'Four columns'},{id:'letter',name:'Letter first'},{id:'centre',name:'Centred'}]},
  letters:{name:'The big name',layouts:[{id:'original',name:'Rolls in'},{id:'straight',name:'Standing straight'},{id:'typed',name:'Typed, any name'}]},
  product:{name:'Product',layouts:[{id:'original',name:'Photo left'},{id:'right',name:'Photo right'}]},
  also:{name:'More products',layouts:[{id:'original',name:'Four in a row'}]},
  cast:{name:'Characters',layouts:[{id:'original',name:'Standing in rows'},{id:'cards',name:'Cards'}]},
  mission:{name:'What we do',layouts:[{id:'original',name:'Large words'},{id:'centre',name:'Centred'}]},
  scene:{name:'Drawing',layouts:[{id:'original',name:'Everybody at the table'}]},
  made:{name:'How it is made',layouts:[{id:'original',name:'Large words'},{id:'centre',name:'Centred'}]},
  ask:{name:'Ask us',layouts:[{id:'original',name:'Words and drawing'},{id:'band',name:'Colour band'}]},
  guide:{name:'How to shop',layouts:[{id:'original',name:'Questions'}]}
 },
 cast:[
  {d:'cloud',h:92,name:'poFF',say:'Poff, like something soft falling over',know:'Light. Easily moved. Cries sometimes, and the garden says thank you.',tool:'cloud-eraser'},
  {d:'snail',h:58,name:'mOLo',say:'Moh-loh, slowly',know:'Has never been late, because Molo does not say when. Carries a house and still helps others move.',tool:'snail-cloth'},
  {d:'boot',h:76,name:'gRuB',say:'Grub, with a stamp of the foot',know:'Left boot. Has been looking for the right one since spring. Knows every puddle by name.',tool:'two-step'},
  {d:'radish',h:86,name:'LoBi',say:'Loh-bee',know:'Lives mostly underground. A little sharp, but only at first. Very good at waiting.',tool:'paint-sticks'},
  {d:'cup',h:80,name:'TeKo',say:'Teh-koh',know:'Always warm. Holds everything in and then tells you all of it.',tool:'snake-pot'},
  {d:'bug',h:42,name:'nIt',say:'Nit. That is all',know:'The smallest. Has twelve socks. Sees details that others step over.',tool:'oops-pencils'},
  {d:'fish',h:72,name:'oRLa',say:'Or-lah',know:'Went for a walk once and liked it. Keeps a glass of water close.',tool:'floor-paper'},
  {d:'cat',h:78,name:'BanTaL',say:'Ban-tal',know:'Sits on what you are drawing. Thinks this helps, and it does.',tool:'not-yet-book'},
  {d:'potato',h:62,name:'uBi',say:'Oo-bee, whispered',know:'Asleep. Please come back later. Dreams in seven colours.',tool:'tray-pencils'},
  {d:'whale',h:88,name:'oMa',say:'Oh-mah, very low',know:'Remembers every song. Keeps things together when they fall apart.',tool:'whale-paste'},
  {d:'elephant',h:128,name:'gaDaNg',say:'Gah-dang, from the belly',know:'Takes up a lot of room and is sorry about it. A good person to stand behind when it rains.',tool:'big-easel'}
 ],
 ready:K=>window.ODDPLAY.draw(K)};
// The request forms show the first 12 products (8 for a visit). Put a picked mix first, so every kind can be chosen.
const PICK={trade:['crayon-tub','big-easel','two-step','six-arches','blue-apron','floor-paper','snake-pot','paint-sticks','tray-pencils','slow-scissors','field-stamps','not-yet-book'],
 quote:['crayon-tub','six-arches','blue-apron','snail-cloth','tray-pencils','field-stamps','snake-pot','quiet-ones','not-yet-book','floor-paper','paint-sticks','two-step'],
 visit:['crayon-tub','two-step','big-easel','blue-apron','six-arches','snake-pot','floor-paper','slow-scissors']}[new URLSearchParams(location.search).get('do')];
if(PICK&&/act/.test(location.pathname)){const at=i=>{const n=PICK.indexOf(i.id);return n<0?99:n};items.sort((a,b)=>at(a)-at(b))}
})();
