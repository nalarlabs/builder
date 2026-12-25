// Everything the pages are made of: colours, letters, layouts, what is offered.
(()=>{
const pal=(id,name,primary,accent,background,text,sale='#a8321f')=>({id,name,primary,accent,background,text,sale});
const L=(id,name)=>({id,name}),ph=n=>'photos/'+n+'.webp';
const good=(id,name,price,img,cat,text,more={})=>({id,name,price,img:ph(img),kind:'good',cat,text,...more});
const work=(id,name,img,facts,text,text2,gallery)=>({id,name,img:ph(img),price:null,action:'work',kind:'work',facts,text,text2,gallery:gallery.map(ph)});
window.SITE={id:'shape-shelf',name:'Nalar',currency:'฿',main:'book',actions:['book','quote','visit','buy'],
 acts:{
  book:{label:'Book a first talk',short:'Book a talk',item:'Book',title:'Book a first talk',intro:'Pick what you want to talk about, then a day and a time. It is set once the studio confirms it in chat.',itemLabel:'What is it about?',
   fields:['item','day','time',{id:'where',type:'choice',label:'Where shall we talk?',values:['Video call','At the studio','At my home'],need:1},'name','phone','note'],send:'Ask for this time'},
  quote:{label:'Ask price for a room',short:'Ask price',item:'Ask for a price',title:'Ask price for a room',intro:'Tell us about the room. We answer with a price and a first idea in chat.',itemLabel:'What should we do?',
   fields:['item',{id:'room',type:'choice',label:'Which room?',values:['Living room','Kitchen','Bedroom','Bathroom','Whole home','Shop or cafe'],need:1},'size','when','area','name','phone'],send:'Ask for a price'},
  visit:{label:'Visit the studio',short:'Visit',item:'See it in the studio',title:'Visit the studio',intro:'Come and touch the samples. Pick a day and we keep the table free for you.',send:'Ask for this time'},
  buy:{label:'See the shop',short:'Shop',item:'Add to cart',href:'list.html'},
  work:{label:'See the project',short:'Project',item:'See the project',title:'A room like this',intro:'Tell us about your room.',fields:['size','area','name','phone'],send:'Ask for a price'}},
 palettes:[pal('original','Coffee and butter','#3e3a34','#f1e5bb','#ffffff','#302c27'),pal('pistachio','Pistachio','#40583f','#e6cf9b','#fcfdf8','#232c20'),pal('blue-room','Blue room','#1f4c59','#f2bd52','#fdfbf5','#18292e'),pal('rose-clay','Rose clay','#87402f','#f1c2b4','#fffaf6','#3a1f18'),pal('late-night','Late night','#e9d9c5','#7f9c83','#25221e','#f5ede0','#ffa48f')],
 // the soft shape colours, the band and the pale big letters. The original set uses fixed values, the others are worked out.
 derive:(p,h)=>{
  if(h.original)return{band:'#3e3a34','on-band':'#fffaf0',cream:'#fffaf0',s1:'#f1e5bb',s2:'#e1bcc4',s3:'#d3e3d1',s4:'#b9d3d9',sand:'#e0ccb3',hi:'#ffe599'};
  const bg=p.background,fg=h.readable(bg,p.text),soft=(c,t)=>{let x=h.mix(bg,c,t);while(t>.04&&h.contrast(x,fg)<4.8)x=h.mix(bg,c,t-=.04);return x};
  const band=p.primary,tones=[h.mix(band,bg,.5),h.mix(p.accent,bg,.2),h.mix(p.accent,fg,.3),h.mix(band,bg,.62)],sand=tones.sort((a,b)=>Math.min(h.contrast(b,bg),h.contrast(b,band))-Math.min(h.contrast(a,bg),h.contrast(a,band)))[0];
  return{band,'on-band':h.on(band,h.mix(bg,'#ffffff',.3),bg),cream:soft(p.accent,.16),s1:soft(p.accent,.6),s2:soft(p.sale,.3),s3:soft(p.primary,.26),s4:soft(h.mix(p.primary,p.accent,.5),.42),sand,hi:soft(p.accent,.75)}},
 fonts:[
  {id:'original',name:'Delicate wide serif (has Thai)',head:"'Trirong',serif",body:"'Urbanist','Noto Sans Thai',sans-serif",href:'https://fonts.googleapis.com/css2?family=Trirong:wght@100;200;300;500;600&family=Urbanist:wght@300;400;500;600&family=Noto+Sans+Thai:wght@300;400;500&display=swap'},
  {id:'fahkwang',name:'Thin and modern (has Thai)',head:"'Fahkwang',sans-serif",body:"'Albert Sans','Noto Sans Thai',sans-serif",href:'https://fonts.googleapis.com/css2?family=Fahkwang:wght@200;300;500;600&family=Albert+Sans:wght@300;400;500;600&family=Noto+Sans+Thai:wght@300;400;500&display=swap'},
  {id:'fraunces',name:'Soft and storybook',head:"'Fraunces',serif",body:"'Figtree',sans-serif",href:'https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,100..700&family=Figtree:wght@300;400;500;600&display=swap'},
  {id:'playfair',name:'Sharp magazine',head:"'Playfair',serif",body:"'Outfit',sans-serif",href:'https://fonts.googleapis.com/css2?family=Playfair:opsz,wght@5..1200,300..700&family=Outfit:wght@300;400;500;600&display=swap'}],
 blocks:{
  hero:{name:'Shape shelf',layouts:[L('original','Shapes in one row'),L('split','Words left, shapes right'),L('stand','Shapes standing on the edge')]},
  colour:{name:'Scattered photos',layouts:[L('original','Big photo left, scattered right'),L('mirror','Scattered left, big photo right'),L('row','Four photos in a wave')]},
  story:{name:'About, with the brown band',layouts:[L('original','Band in the middle'),L('left','Band on the left edge'),L('wide','Words inside a wide band')]},
  services:{name:'Services in big letters',layouts:[L('original','Letters over the band'),L('rows','One line each'),L('tiles','Four shapes')]},
  shop:{name:'Shop band',layouts:[L('original','Dark, four bars'),L('photos','Dark, round photos'),L('light','Light, round photos')]},
  projects:{name:'Latest projects',layouts:[L('original','Two uneven columns'),L('three','Three columns'),L('strip','Slide sideways')]},
  talk:{name:'Three ways to start',layouts:[L('original','Band on the right'),L('dark','Dark, side by side')]},
  outro:{name:'See all projects',layouts:[L('original','Shapes run off the page'),L('middle','In the middle')]},
  scatter:{name:'Photo pieces',layouts:[L('original','Two staggered rows'),L('circles','Circles')]}},
 items:[
  good('mug','Two Tone Mug',420,'mug','Table','A heavy mug, dipped by hand. Holds a proper morning coffee.',{options:[{name:'Colour',values:['Blue','Pistachio','Pink']}],size:'9 cm wide, 9.5 cm tall',care:'Dishwasher is fine'}),
  good('vase','Ball Vase',890,'vase','Table','A round vase for three stems. More than three and it starts to look busy.',{size:'18 cm wide, 22 cm tall',care:'Rinse with warm water'}),
  good('plates','Sage Plates',1280,'plates','Table','Four stoneware plates in a soft green. No two are quite the same.',{size:'Set of 4, 24 cm wide',care:'Dishwasher is fine'}),
  good('towel','Striped Kitchen Cloth',320,'towel','Textile','Thick cotton with a woven stripe. It looks better after ten washes.',{options:[{name:'Stripe',values:['Green','Ochre']}],size:'50 x 70 cm',care:'Wash at 40 degrees'}),
  good('poster','Shapes Poster',650,'poster','Wall','Circles, bars and one good red. Printed on heavy matte paper.',{options:[{name:'Size',values:['30 x 40 cm','50 x 70 cm']}],size:'Sold without a frame',care:'Keep out of direct sun'}),
  good('clock','Bold Clock',1450,'clock','Wall','A small clock with a loud face. Silent movement, so it can live in a bedroom.',{soldOut:true,size:'20 cm wide',care:'Runs on one AA battery'}),
  good('lamp','Woven Lamp',2900,'lamp','Light','Rattan shade that throws a patterned light on the ceiling.',{size:'45 cm wide, 1.5 m cable',care:'Dust with a dry brush'}),
  good('side-table','Honey Side Table',4200,'side-table','Furniture','A small oak table, the right height for a sofa arm and a cup.',{size:'50 cm wide, 48 cm tall',care:'Wipe dry, oil once a year'}),
  good('pot','Clay Pot',380,'pot','Garden','Thick clay with a saucer. It turns paler as it ages.',{options:[{name:'Size',values:['12 cm','16 cm','22 cm']}],size:'Saucer included',care:'Bring inside in heavy rain'}),
  good('gift','Gift Card',1000,'gift','Gift card','For someone who just moved. Works for goods and for talks.',{size:'Comes as a card or a picture for chat',care:'Good for one year'}),
  {id:'first-talk',name:'First talk',price:0,minutes:45,img:ph('board'),action:'book',kind:'service',cat:'Talks and plans',text:'Show us the room and tell us what bothers you. You leave with a clear next step, even if it is not with us.',size:'Video call or at the studio',care:'Bring photos and rough sizes'},
  {id:'colour-talk',name:'Colour talk',price:1800,minutes:90,img:ph('swatches'),action:'book',kind:'service',cat:'Talks and plans',text:'One room, one table full of samples. We choose wall, wood and textile colours together.',size:'At the studio or at home',care:'You keep the colour card'},
  {id:'home-visit',name:'Home visit',price:2500,minutes:120,img:ph('chair'),action:'book',kind:'service',cat:'Talks and plans',text:'We walk through your home, measure what matters and write down what to keep.',size:'At your home',care:'You get the notes in chat'},
  {id:'interior-design',name:'Interior design',price:null,img:ph('blue-room'),action:'quote',kind:'service',cat:'Rooms',text:'From the first drawing to the last lamp. We plan the room, choose the materials and stay with you while it is built.',size:'Plans, materials and a shopping list',care:'Price depends on the room'},
  {id:'styling',name:'Styling',price:null,img:ph('chair-lamp'),action:'quote',kind:'service',cat:'Rooms',text:'You keep the walls and the big furniture. We move things around, take a few away and add what is missing.',size:'Usually one or two days',care:'Price depends on the room'},
  {id:'colour-plan',name:'Colour plan',price:null,img:ph('board'),action:'quote',kind:'service',cat:'Rooms',text:'A full colour plan for a room or a home, with paint names, amounts and where each colour stops.',size:'A plan you can hand to a painter',care:'Price depends on the room'},
  {id:'content-days',name:'Content days',price:null,img:ph('party'),action:'quote',kind:'service',cat:'Rooms',text:'We build a small set and style your products in it, so your shop pictures look like one family.',size:'For small brands and cafes',care:'Price depends on the list'},
  work('rust-arches','Quiet arches in rust','rust-arches',[['Room','Cafe back room'],['Work','Interior design'],['Colours','Rust, blush, bottle green'],['Note','Sample project']],'A long dark room at the back of a cafe that nobody wanted to sit in. We did not fight the dark. We made it warm.','Three arches break the long wall. The light sits low and behind things, so faces look good and the corners stay soft.',['rust-lamp','rust-arches','rust-sofa','rust-flowers']),
  work('blue-room','The blue evening room','blue-room',[['Room','Living room'],['Work','Interior design, colour plan'],['Colours','Deep teal, mustard, coral'],['Note','Sample project']],'They wanted a white living room. They also wanted to rest. We painted everything the same deep blue, even the skirting.','With one strong colour on the walls the room gets calm. The painting and two pillows do all the talking.',['blue-art','blue-room','blue-pillow','blue-lamp']),
  work('blush-kitchen','A kitchen the colour of blush','blush-kitchen',[['Room','Kitchen and dining'],['Work','Interior design'],['Colours','Blush, honey wood, butter'],['Note','Sample project']],'The kitchen is where this family talks, argues and does homework. It had to be soft and very easy to clean.','Tall cupboards hide the mess in one long quiet wall. The round table sits right under the lamp, so everyone ends up there.',['blush-table','blush-shelf','blush-kitchen','blush-chair']),
  work('yellow-door','Behind the yellow door','yellow-door',[['Room','Kitchen'],['Work','Interior design, styling'],['Colours','Sunny yellow, white, a bit of red'],['Note','Sample project']],'A small white kitchen with one brave idea. The glass door lets the light through and tells everyone who lives here.','Everything else stays quiet on purpose. White fronts, warm wood, and one red lamp that nobody could agree on. It stayed.',['yellow-lamp','yellow-glass','yellow-door','yellow-counter']),
  work('mint-corner','Mint corner for doing nothing','mint-corner',[['Room','Reading corner'],['Work','Colour plan, styling'],['Colours','Mint, ochre, plum'],['Note','Sample project']],'Two metres of empty hallway. We painted the top third ochre and the rest mint, and put one very soft seat in it.','The hooks are for coats, but the coats never came. Now it is the place with the best light and no job at all.',['mint-hooks','mint-seat','mint-corner','mint-plant']),
  work('pink-wash','Pink wash room','pink-wash',[['Room','Bathroom'],['Work','Interior design'],['Colours','Pink, pistachio, black and cream'],['Note','Sample project']],'A windowless bathroom with old white tiles. We kept half of them and gave the rest of the room some skin colour.','Pink walls are kind to everyone in the morning. The round mirror and two lamps make it feel like a small stage.',['pink-mirror','pink-wash','pink-stool','pink-floor'])],
 openDays:[2,3,4,5,6],hours:[10,18],actImage:ph('mint-corner'),pay:['Bank transfer','QR payment','Cash when I pick it up'],
 ready(Kit){window.UI(Kit)}};
})();
