// Data for this page: colours, letters, layouts and everything that is sold.
(()=>{const P=(id,name,primary,accent,background,text,x={})=>({id,name,primary,accent,background,text,sale:'#b3261e',...x});
const G=(...f)=>'https://fonts.googleapis.com/css2?'+f.map(x=>'family='+x).join('&')+'&display=swap';
const T=(id,name,kind,mat,colour,finish,price,sizes,text,x={})=>({id,name,kind,mat,colour,finish,price,unit:'per m²',sizes,img:`photos/tile-${id}.webp`,text,action:'quote',options:[{name:'Size',values:sizes.map(s=>s.join(' x ')+' cm')}],...x});
window.SITE={id:'tile-library',name:'Nalar',currency:'฿',main:'quote',actions:['quote','sample','visit','trade','notify','buy'],
acts:{
 quote:{title:'Ask for a price',intro:'Pick a tile and tell us how much floor or wall it has to cover. We answer with a price in chat.',itemLabel:'Which tile?',fields:['item','size',{id:'place',label:'Where will it go?',type:'choice',values:['Floor','Wall','Outside','Pool']},'when','name','phone','note'],send:'Ask for a price'},
 sample:{title:'Order samples',intro:'See the colour in your own light first. Choose up to 4 pieces. We confirm the cost in chat.',label:'Order samples',item:'Order a sample'},
 visit:{label:'Visit the showroom',title:'Visit the showroom',intro:'Touch the tiles, lay them side by side, bring your floor plan. Pick a day and a time.'},
 trade:{label:'Trade programme',short:'Trade',title:'Trade programme',intro:'For architects, builders and shops. Tell us about the project and we send a trade price in chat.',fields:['business',{id:'role',label:'What do you do?',type:'choice',values:['Architect or designer','Builder or tiler','Shop','Something else']},'items','amount','name','phone','note']},
 buy:{label:'See all materials',short:'Materials'}},
palettes:[P('original','Original','#000000','#c17a50','#fafafa','#000000'),
 P('kiln','Kiln','#8f3f22','#d9a03a','#f7efe6','#2b1610'),
 P('glaze','Green Glaze','#1d5443','#d98f5f','#f1f4ee','#10241c'),
 P('pool','Pool','#0d5c7a','#e3ac22','#f1f8fa','#0a2733'),
 P('basalt','Basalt','#e2b48c','#8fa79a','#1d1c1b','#f3efe8',{sale:'#ff9a86'})],
derive:(p,h)=>({'on-photo':'#fafafa',shade:'#0c0805',bar:h.original?'#ffffff':p.background,'on-bar':h.original?'#000000':p.text,rule:h.mix(p.text,p.background,.12),chip:h.original?'#f6f2ee':h.mix(p.background,p.accent,.12),'on-chip':h.readable(h.original?'#f6f2ee':h.mix(p.background,p.accent,.12),p.text)}),
fonts:[{id:'original',name:'Original',head:"'Inter Tight',Helvetica,sans-serif",body:"'Inter Tight',Helvetica,sans-serif",href:G('Inter+Tight:wght@350;400;480;500','JetBrains+Mono:wght@400;500')},
 {id:'soft',name:'Warmer',head:"'Bricolage Grotesque',sans-serif",body:"'Figtree',sans-serif",href:G('Bricolage+Grotesque:opsz,wght@12..96,400..500','Figtree:wght@350..500','JetBrains+Mono:wght@400;500')},
 {id:'classic',name:'Classic',head:"'Playfair Display',serif",body:"'Source Sans 3',sans-serif",href:G('Playfair+Display:wght@400..500','Source+Sans+3:wght@350..500','JetBrains+Mono:wght@400;500')}],
blocks:{
 hero:{name:'Banner',layouts:[{id:'original',name:'Full photo'},{id:'split',name:'Photo beside words'},{id:'frame',name:'Words above photo'}]},
 projects:{name:'Projects',layouts:[{id:'original',name:'Two by two'},{id:'rows',name:'Rows'},{id:'strip',name:'Sideways strip'}]},
 offer:{name:'What we sell',layouts:[{id:'original',name:'Small pictures'},{id:'wide',name:'Edge to edge'},{id:'list',name:'List with arrows'}]},
 estimate:{name:'Price helper',layouts:[{id:'original',name:'Lines'},{id:'band',name:'Colour band'}]},
 visit:{name:'Samples, visit, trade',layouts:[{id:'original',name:'Three boxes'},{id:'photo',name:'Photo beside list'}]},
 links:{name:'Small links',layouts:[{id:'original',name:'One line'},{id:'left',name:'Boxes'}]},
 contact:{name:'Contact and news',layouts:[{id:'original',name:'Two halves'},{id:'stack',name:'Big and centred'}]}},
items:[
 T('terra','Tanah','Tiles','Terracotta','Clay','Matt',1290,[[30,30,1.5],[7,28,1.5],[15,30,1.5]],'Unglazed clay with small marks from the kiln. The colour moves a little from piece to piece, and it grows deeper as people walk on it.',{room:'photos/bath.webp',tones:['terra','terradark'],use:'Wall and floor',isNew:true}),
 T('kapur','Kapur','Tiles','Ceramic','Cream','Gloss',1650,[[10,10,.9],[13,13,.9]],'Small glazed squares with soft edges. No two are quite flat, so the wall catches light in many places.',{room:'photos/bath.webp',tones:['kapur'],use:'Wall'}),
 T('rimba','Rimba','Tiles','Ceramic','Green','Gloss',1790,[[10,20,.8],[7,28,.8]],'A deep green glaze that pools at the edges. Good behind a sink, around a column or on a whole wall.',{room:'photos/hall.webp',tones:['rimba','bata'],use:'Wall',isNew:true}),
 T('bata','Bata','Tiles','Ceramic','Red','Gloss',1590,[[7.5,24,.9],[10,10,.9]],'Dark brick red with a wet shine. Pale grout makes the grid stand out, dark grout makes it quiet.',{room:'photos/kitchen.webp',tones:['bata','rimba','kuning'],use:'Wall and counter'}),
 T('kerikil','Kerikil','Tiles','Terrazzo','Cream','Honed',2290,[[60,60,2],[40,40,2]],'Stone chips set in pale cement, then ground flat. It hides dust and dinner, which is why old houses loved it.',{room:'photos/hall.webp',tones:['kerikil','malam'],use:'Floor and wall'}),
 T('malam','Malam','Tiles','Terrazzo','Dark','Honed',2390,[[60,60,2],[40,40,2]],'The dark sister of Kerikil: near-black cement with clay and cream chips.',{room:'photos/hall.webp',tones:['malam','kerikil'],use:'Floor and wall'}),
 T('batu','Batu','Tiles','Porcelain','Grey','Matt',990,[[60,60,1],[60,120,1],[30,60,1]],'A plain grey stone look that does not ask for attention. Hard, dense and easy to mop.',{room:'photos/basin.webp',tones:['batu','pasir'],use:'Floor, wall and outside'}),
 T('pasir','Pasir','Tiles','Porcelain','Cream','Matt',990,[[60,60,1],[60,120,1],[30,60,1]],'Warm sand in a large, calm format. Few joints, so a small room feels bigger.',{room:'photos/install.webp',tones:['pasir','batu'],use:'Floor, wall and outside'}),
 T('kolam','Kolam','Tiles','Glass mosaic','Blue','Gloss',2650,[[2.5,2.5,.6],[5,5,.6]],'Six blues mixed by hand on a net, ready to follow a curve or a step.',{room:'photos/pool.webp',tones:['kolam'],use:'Pool and wall'}),
 T('kuning','Kunyit','Tiles','Ceramic','Yellow','Gloss',1590,[[10,10,.9],[17,48,1.2]],'Turmeric yellow. One row is enough to wake a white room.',{room:'photos/facade.webp',tones:['kuning','bata'],use:'Wall and outside',soldOut:true}),
 T('awan','Awan','Countertops','Marble','White','Polished',5900,[[60,120,2],[120,240,2]],'White marble with thin grey lines. We cut it to your drawing.',{room:'photos/slabs.webp',tones:['awan','lumut'],use:'Counter and wall'}),
 T('lumut','Lumut','Countertops','Marble','Green','Polished',6400,[[60,120,2],[120,240,2]],'Moss-green stone with pale veins. Every slab is different, so choose yours in the showroom.',{room:'photos/slabs.webp',tones:['lumut','awan'],use:'Counter and wall'}),
 {id:'lesung',name:'Lesung basin',kind:'Bathroom',mat:'Clay',colour:'Grey',finish:'Matt',price:7900,unit:'each',img:'photos/basin.webp',room:'photos/basin.webp',action:'quote',use:'Bathroom',text:'A low oval basin in matt grey clay. Shown on a metal stand with room for towels below.'},
 {id:'klip',name:'Level clip set',kind:'Installation',mat:'Plastic',colour:'Dark',finish:'Matt',price:390,unit:'per bag of 100',img:'photos/install.webp',room:'photos/install.webp',action:'buy',use:'Floor',text:'Clips that hold two tiles at the same height while the glue dries. Snap them off when it is dry.'}],
openDays:[1,2,3,4,5,6],hours:[10,18],actImage:'photos/hall.webp',ready(K){window.drawSite&&drawSite(K)}}})();
