// Everything a shop can change without touching the design: colours, letters, sections, products.
(()=>{
const G='https://fonts.googleapis.com/css2?family=';
const COLOURS={Terracotta:'#b5623f',Rust:'#a85a24',Sand:'#cbbda8',Mustard:'#b8792a',Olive:'#8b9256',Plum:'#5f2831',Navy:'#1f2740',Mist:'#cfd8d6',Cream:'#efe6d6',Grey:'#a9aaa9',Brown:'#5a493b',Moss:'#8d9a7c',Oak:'#c39355',Walnut:'#6b4028',Black:'#1d1b1a',Green:'#2f5140',Royal:'#26348a'};
const soft=(...v)=>({name:'Colour',values:v}),size=(...v)=>({name:'Size',values:v}),ready='date agreed in chat';
const rug=(id,name,price,sizes,prices,text,x={})=>({id,name,kind:'rugs',cat:'rugs',price,prices,priceText:`From ฿${price.toLocaleString('en-US')}`,options:[size(...sizes)],img:`photos/${id}.webp`,flat:1,w:.9,note:`${sizes.length} sizes`,dims:'Choose a size',text,made:'Wool look pile on a cotton back',...x});
const mirror=(id,name,price,dims,text,x={})=>({id,name,kind:'mirrors',cat:'mirrors',price,img:`photos/${id}.webp`,flat:1,w:.86,dims,text,made:'Mirror glass on a flat back plate',...x});
const S3=['120 x 170 cm','160 x 230 cm','200 x 300 cm'],P3=(a,b,c)=>({[S3[0]]:a,[S3[1]]:b,[S3[2]]:c});
window.SITE={id:'plum-sofa',name:'Nalar',currency:'฿',main:'buy',actions:['buy','visit','sample','quote','preorder','notify','trade'],colours:COLOURS,
 acts:{
  buy:{label:'All products',short:'Shop'},
  visit:{label:'Visit the showroom',short:'Visit',title:'Sit on it first',intro:'Pick a day and a time, and tell us what you want to try. We have it ready when you arrive.'},
  sample:{label:'Order fabric samples',short:'Samples',title:'Fabric samples',intro:'Colours look different in your light. Choose up to 4 fabrics. The shop confirms the cost of sending them in chat.',fields:[{id:'cloth',label:'Which fabrics?',type:'choice',need:1,multi:true,values:['Terracotta','Rust','Sand','Mustard','Olive','Plum','Navy','Mist','Cream','Grey']},'name','phone','address','note']},
  quote:{label:'Ask for a custom size',short:'Custom size',item:'Ask for a price',title:'Your size, your price',intro:'A longer table, a narrower sofa, a rug that fits the corner. Tell us the size and we answer with a price in chat.'},
  preorder:{label:'Order yours',short:'Order',item:'Order this piece',title:'Order your piece',intro:'Made after you order. Pick the piece and the colour. The shop confirms the price and the date in chat.'},
  trade:{title:'For offices, cafes and rentals',intro:'Tell us about the place and the pieces you have in mind. We answer with a price in chat.'}},
 palettes:[
  {id:'original',name:'Original',primary:'#153a30',accent:'#3c1a1d',background:'#fff5e9',text:'#292929',sale:'#a3341f'},
  {id:'blue-hour',name:'Blue hour',primary:'#1d3350',accent:'#22304f',background:'#f3f1ea',text:'#1c2430',sale:'#a3341f'},
  {id:'terracotta-floor',name:'Terracotta floor',primary:'#5a2a1c',accent:'#a5482a',background:'#fbf0e6',text:'#2e1d16',sale:'#9b1f1f'},
  {id:'mustard-room',name:'Mustard room',primary:'#4a4a22',accent:'#e0a93b',background:'#fbf6e6',text:'#2a2818',sale:'#a3341f'},
  {id:'late-evening',name:'Late evening',primary:'#e6c79c',accent:'#4c2530',background:'#1d1718',text:'#f5e9dc',sale:'#ff9d85'}],
 derive:(p,h)=>{if(h.original)return{sage:'#587364','on-sage':'#fff5e9','sage-text':'#587364',mint:'#8aa79f',tile:'#ffffff','on-tile':'#292929','muted-tile':'#60665f',mist:'#e7ebe5',clay:'#ece3da','on-mist':'#292929','muted-mist':'#55534f',hair:'#dfdad3','muted-c2':'#e0cfc7','muted-c1':'#dbd9cf',mark:'#587364','badge-ink':'#153a30'};
  const light=h.contrast(p.background,'#000000')>h.contrast(p.background,'#ffffff'),on=(c)=>h.readable(c,p.background,p.text),onc1=on(p.primary),onc2=on(p.accent),sage=h.mix(p.primary,p.background,light?.24:.3),tile=light?'#ffffff':h.mix(p.text,'#ffffff',.55),ot=light?h.readable(tile,p.text):h.readable(tile,p.background),mist=h.mix(p.background,p.primary,.1),clay=h.mix(p.background,p.accent,.14),om=h.readable(mist,p.text);
  return{sage,'on-sage':on(sage),'sage-text':h.readable(p.background,sage,p.primary,h.fade(p.text,p.background,.35)),mint:h.fade(onc1,p.primary,.42),tile,'on-tile':ot,'muted-tile':h.fade(ot,tile,.35),mist,clay,'on-mist':om,'muted-mist':h.contrast(h.fade(om,mist,.25),clay)>=4.5?h.fade(om,mist,.25):h.readable(clay,om),hair:h.mix(p.background,p.text,.13),'muted-c2':h.fade(onc2,p.accent,.18),'muted-c1':h.fade(onc1,p.primary,.16),mark:h.mix(p.primary,onc1,.3),'badge-ink':h.readable(p.background,p.primary,p.text)}},
 fonts:[
  {id:'original',name:'Original',head:"'Inter',sans-serif",body:"'Inter',sans-serif",href:G+'Inter:opsz,wght@14..32,400..600&display=swap'},
  {id:'soft-round',name:'Soft and round',head:"'Nunito Sans',sans-serif",body:"'Nunito Sans',sans-serif",href:G+'Nunito+Sans:opsz,wght@6..12,400..600&display=swap'},
  {id:'gallery',name:'Gallery serif',head:"'Fraunces',serif",body:"'DM Sans',sans-serif",href:G+'Fraunces:opsz,wght@9..144,400..500&family=DM+Sans:wght@400..600&display=swap'},
  {id:'workshop',name:'Workshop',head:"'Bricolage Grotesque',sans-serif",body:"'Figtree',sans-serif",href:G+'Bricolage+Grotesque:wght@400..500&family=Figtree:wght@400..600&display=swap'}],
 blocks:{
  header:{name:'Top bar',layouts:[{id:'original',name:'Name left'},{id:'centre',name:'Name in the middle'}]},
  hero:{name:'Opening with search',layouts:[{id:'original',name:'Words left, sofa right'},{id:'centre',name:'All in the middle'},{id:'flip',name:'Sofa left'}]},
  assortment:{name:'Kinds of products',layouts:[{id:'original',name:'Two rows'},{id:'strip',name:'One row you can swipe'},{id:'cards',name:'Soft cards'}]},
  favorites:{name:'Our favourites',layouts:[{id:'original',name:'Four in a row'},{id:'three',name:'Three large'},{id:'rail',name:'One row you can swipe'}]},
  panels:{name:'Three stories',layouts:[{id:'original',name:'Three cards'},{id:'lead',name:'One large, two small'},{id:'colour',name:'Three coloured cards'}]},
  brands:{name:'Brands',layouts:[{id:'original',name:'Open row'},{id:'cells',name:'In boxes'}]},
  services:{name:'How we help',layouts:[{id:'original',name:'Four cards'},{id:'lines',name:'Four columns with lines'},{id:'list',name:'Quiet list'}]},
  newsletter:{name:'Newsletter',layouts:[{id:'original',name:'Photo left'},{id:'flip',name:'Photo right'},{id:'plain',name:'No photo'}]},
  footer:{name:'Bottom of the page',layouts:[{id:'original',name:'Dark, large name'},{id:'light',name:'Light'}]},
  range:{name:'All products',layouts:[{id:'original',name:'Four in a row'},{id:'three',name:'Three in a row'}]},
  opening:{name:'Opening',layouts:[{id:'original',name:'Words left'}]},room:{name:'Room photo',layouts:[{id:'original',name:'Wide'}]},showroom:{name:'Showroom',layouts:[{id:'original',name:'Photo left'},{id:'flip',name:'Photo right'}]}},
 // kinds shown in the row, menu and filter: id, name, picture, picture width on the row, menu group, looks for
 kinds:[['sofas','Sofas','sofa-navy',1.11],['armchairs','Armchairs','armchair',.68],['chairs','Chairs','chair-oak',.45],['tables','Tables','table-oval',.8],['storage','Storage','sideboard',.76],['benches','Benches','bench',.68],['rugs','Rugs','rug-green',.53],['mirrors','Mirrors','mirror-pebble',.62],['lighting','Lighting','lamp',.33],['beds','Beds','bed-white',.86]],
 menus:[['Furniture',['sofas','armchairs','chairs','tables','storage','benches','beds']],['Rugs',['rugs']],['Lighting',['lighting']],['Mirrors',['mirrors']],['Living room',['sofas','armchairs','tables','rugs','lighting']],['Dining',['chairs','tables','storage']],['Bedroom',['beds','benches','lighting','rugs']]],
 items:[
  {id:'kelo-sofa',name:'Kelo sofa',kind:'sofas',price:46900,action:'preorder',ready,img:'photos/pebble-sofa.webp',w:.87,options:[soft('Terracotta','Sand','Mustard','Olive','Plum','Mist','Cream')],dims:'186 x 101 x 75 cm',text:'One long seat with a soft roll behind you. It bends a little in the middle, so two people end up facing each other.',made:'Foam on a timber frame, chenille look cloth'},
  mirror('mirror-pair','Two Arches mirror',35200,'93 x 150 cm','Two tall shapes in one thin black frame. One stands, one hangs.'),
  {id:'lea-chair',name:'Halm armchair',kind:'chairs',price:6900,img:'photos/chair-arm.webp',w:.49,wl:.76,options:[soft('Cream','Sand','Olive')],dims:'57 x 55 x 76 cm',text:'A round seat and a back that goes all the way around. Four thin black legs hold it up.',made:'Boucle look cloth, powder-coated steel'},
  {id:'solange-bed',name:'Fold bed with headboard',kind:'beds',price:46900,action:'preorder',ready,img:'photos/bed-grey.webp',w:1.0,options:[soft('Grey','Sand','Cream','Navy'),{name:'Mattress size',values:['160 x 200 cm','180 x 200 cm']}],dims:'196 x 232 x 98 cm',text:'Soft all the way down to the floor, with two big cushions to lean on while you read.',made:'Foam on a timber frame, woven cloth'},
  rug('rug-bend','Bend low-pile rug',6990,S3.slice(0,2),{[S3[0]]:6990,[S3[1]]:11900},'Carved lines that wander from edge to edge, in two warm tones.'),
  {id:'kelo-chair',name:'Kelo armchair',kind:'armchairs',price:26900,action:'preorder',ready,img:'photos/pebble-chair.webp',w:.6,options:[soft('Terracotta','Sand','Mustard','Olive','Plum')],dims:'84 x 92 x 75 cm',text:'The small one of the family. Low, round, and hard to get up from.',made:'Foam on a timber frame, chenille look cloth'},
  {id:'melva-table',name:'Fan extending table',kind:'tables',price:63900,action:'preorder',ready,img:'photos/table-round.webp',w:.54,wl:.86,options:[{name:'Wood',values:['Oak','Walnut']}],dims:'120 to 160 cm, 76 cm high',text:'A round table that grows when friends come. The base is a ring of slim timber slats.',made:'Oak look top and slats'},
  mirror('mirror-steps','Staircase mirror',44500,'140 x 171 cm','Clear glass that climbs up a dark green frame, one step at a time.'),
  {id:'martina-corner',name:'Dune corner sofa bed',kind:'sofas',price:89900,action:'preorder',ready,img:'photos/corner-sand.webp',w:.97,options:[soft('Sand','Grey','Olive','Brown')],dims:'312 x 178 x 74 cm',text:'Room for the whole family, and for one guest who stays the night.',made:'Foam on a timber frame, thick woven cloth'},
  {id:'leon-chair',name:'Brim dining chair',kind:'chairs',price:5490,img:'photos/chair-walnut.webp',w:.47,wl:.74,options:[{name:'Seat',values:['Cream','Moss','Black']}],dims:'50 x 53 x 80 cm',text:'A wide curved back that catches you when lunch gets long.',made:'Walnut stained beech, soft seat'},
  {id:'bellis-bed',name:'Tile bed with headboard',kind:'beds',price:36900,action:'preorder',ready,img:'photos/bed-white.webp',w:.95,options:[soft('Cream','Grey','Sand'),{name:'Mattress size',values:['160 x 200 cm','180 x 200 cm']}],dims:'182 x 218 x 104 cm',text:'Small soft squares behind your head, like a wall made of pillows.',made:'Foam on a timber frame, woven cloth'},
  {id:'blair-chair',name:'Cub armchair',kind:'armchairs',price:26900,action:'preorder',ready,img:'photos/armchair.webp',w:.64,options:[soft('Rust','Navy','Sand','Plum','Olive')],dims:'98 x 92 x 78 cm',text:'Three soft shapes pushed together. Your arms land exactly where they should.',made:'Foam on a timber frame, boucle look cloth'},
  mirror('mirror-terrazzo','Confetti round mirror',19400,'100 x 100 cm','Coloured chips scattered around the rim, clear glass in the middle.'),
  {id:'kate-sofa',name:'Pair modular sofa',kind:'sofas',price:49900,action:'preorder',ready,img:'photos/sofa-duo.webp',w:1.0,options:[soft('Cream','Grey','Sand','Olive')],dims:'222 x 96 x 74 cm',text:'Two halves that stand together, or on their own in two rooms.',made:'Foam on a timber frame, boucle look cloth'},
  rug('rug-scale','Scale wool rug',2990,['60 x 90 cm',...S3],{'60 x 90 cm':2990,[S3[0]]:7900,[S3[1]]:12900,[S3[2]]:18900},'Quiet cream bricks you feel with your feet before you see them.'),
  {...mirror('rug-organic','Pond wool rug',4290,'200 x 125 x 1.7 cm','A soft green shape without corners. The next batch has not started yet.'),kind:'rugs',cat:'rugs',made:'Wool look pile on a cotton back',soldOut:true},
  {id:'stone-cubes',name:'Slab coffee tables',kind:'tables',price:21500,img:'photos/cubes.webp',w:.98,isNew:1,dims:'Set of two, 90 and 60 cm',text:'Two low blocks. Push them together or let them drift apart.',made:'Stone look finish on a light core'},
  {id:'leia-corner',name:'Dune corner sofa, brown',kind:'sofas',price:58900,action:'preorder',ready,img:'photos/corner-brown.webp',w:.98,isNew:1,options:[soft('Brown','Sand','Olive')],dims:'291 x 170 x 74 cm',text:'The Dune in a deep brown that forgives a spilled coffee.',made:'Foam on a timber frame, thick woven cloth'},
  {id:'olivia-table',name:'Clover dining table',kind:'tables',price:21200,img:'photos/table-column.webp',w:.9,isNew:1,dims:'110 cm across, 75 cm high',text:'Four round columns under one thin top. No legs in the way of knees.',made:'Walnut stained top and columns'},
  {id:'polly-chair',name:'Cord dining chair',kind:'chairs',price:4690,img:'photos/chair-cord.webp',w:.46,wl:.74,isNew:1,options:[{name:'Frame',values:['Green','Brown','Black']}],dims:'45 x 49 x 82 cm',text:'A painted frame and a woven cord seat. Light enough to carry with one hand.',made:'Painted beech, woven cord'},
  {id:'tillo-chair',name:'Bolster dining chair',kind:'chairs',price:4690,img:'photos/chair-roll.webp',w:.48,wl:.78,dims:'55 x 55 x 75 cm',text:'Round legs, round seat, round back.',made:'Beech legs, boucle look cloth',options:[soft('Cream','Rust','Moss')]},
  {id:'bobby-chair',name:'Spoke chair',kind:'chairs',price:3990,img:'photos/chair-spindle.webp',w:.52,wl:.82,dims:'53 x 55 x 76 cm',text:'A bent rail held up by thin rods, with a loose cushion on the seat.',made:'Black stained beech, loose cushion'},
  {id:'robert-chair',name:'Spring cane chair',kind:'chairs',price:4290,img:'photos/chair-cane.webp',edge:'22% 20%',w:.49,wl:.78,dims:'46 x 54 x 84 cm',text:'It gives a little when you sit down. Cane look seat and back in an oak frame.',made:'Bent steel tube, cane look panels'},
  {id:'moss-chair',name:'Brim chair, oak and moss',kind:'chairs',price:5490,img:'photos/chair-oak.webp',w:.46,wl:.74,dims:'50 x 53 x 80 cm',text:'The Brim in light oak with a soft green seat.',made:'Oak look beech, soft seat'},
  rug('rug-frame','Corridor wool rug',4690,S3,P3(4690,8900,13900),'A pale middle with two dark borders and one thin rust line.'),
  rug('rug-horizon','Horizon wool rug',4690,S3,P3(4690,8900,13900),'Four bands, like looking out over a dry field.'),
  rug('rug-stones','Pebble wool rug',8690,S3,P3(8690,13900,19900),'Big round shapes in mustard, taupe and ink.'),
  rug('rug-dunes','Four Hills wool rug',4390,S3,P3(4390,8400,12900),'Soft hills from cream to brick red.'),
  {id:'custom-table',name:'Long oval table, your size',kind:'tables',price:null,priceText:'Price on request',action:'quote',img:'photos/table-oval.webp',w:.95,dims:'Made to your size',text:'Tell us how many people sit down on a Sunday. We work out the length and send you a price.',made:'Oak look top, two pairs of plank legs'},
  {id:'round-sideboard',name:'Pebble sideboard',kind:'storage',price:33900,action:'preorder',ready,img:'photos/sideboard.webp',w:.95,options:[{name:'Wood',values:['Oak','Walnut']}],dims:'160 x 45 x 75 cm',text:'Three doors and no sharp corners. Cables go out through the back.',made:'Oak look veneer, solid feet'},
  {id:'bolster-bench',name:'Cub bench',kind:'benches',price:15900,img:'photos/bench.webp',w:.92,isNew:1,options:[soft('Royal','Rust','Cream')],dims:'120 x 55 x 50 cm',text:'For the end of the bed, or the hall, or one more guest.',made:'Foam on a timber frame, boucle look cloth'},
  {id:'moon-lamp',name:'Moon table lamp',kind:'lighting',price:4900,img:'photos/lamp.webp',edge:'50% 88%',w:.52,isNew:1,dims:'24 cm across, 40 cm high',text:'A glass ball on a stone cone. Warm light, no glare.',made:'Opal glass, stone look base'},
  {id:'cub-navy',name:'Cub 3-seater, navy',kind:'sofas',price:56900,action:'preorder',ready,img:'photos/sofa-navy.webp',w:1.0,isNew:1,options:[soft('Navy','Rust','Sand','Plum','Olive')],dims:'238 x 98 x 76 cm',text:'Everything soft about the Cub, three seats wide.',made:'Foam on a timber frame, boucle look cloth'},
  {id:'cub-plum',name:'Cub 3-seater, plum',kind:'sofas',price:56900,action:'preorder',ready,img:'photos/sofa-plum.webp',w:.84,options:[soft('Plum','Navy','Rust','Sand','Olive')],dims:'238 x 98 x 76 cm',text:'Dark plum, deep seats, and round arms you can sleep on.',made:'Foam on a timber frame, boucle look cloth'},
  rug('rug-green','Garden Maze rug',5490,S3,P3(5490,9900,14900),'Small green fields with paths that never quite meet.',{isNew:1}),
  mirror('mirror-pebble','Ripple mirror',23900,'78 x 92 cm','Blue rings around clear glass, like a stone dropped in water.',{isNew:1}),
  mirror('mirror-sun','Sunray round mirror',8900,'90 x 90 cm','Silver rods outside, gold rods inside. Give it a wall of its own.')],
 openDays:[1,2,3,4,5,6],hours:[11,18],pay:['Bank transfer','QR payment','Cash on delivery'],actImage:'photos/swatch.webp',
 ready(K){window.PLUM&&PLUM.draw(K)}};
// every product has a second picture with the same name and -2: another side, or how it lies or hangs
for(const i of SITE.items)i.more=i.img.replace('.webp','-2.webp');
})();
