// Everything a shop owner would fill in: words for the actions, colours, letters, layouts, products.
(()=>{
const L=(...a)=>a.map(([id,name])=>({id,name})),O='original';
const p=n=>'photos/'+n+'.webp',col=(name,hex,img)=>({name,hex,img:p(img)});
window.SITE={id:'gallery-floor',name:'Nalar',currency:'฿',main:'buy',actions:['buy','visit','book','quote','notify'],
acts:{
 visit:{title:'Visit the showroom',label:'Visit the showroom',intro:'Sit on the sofas, open the drawers, touch the fabrics. Pick a day and a time.'},
 book:{title:'Book a design session',label:'Book a design session',item:'Book this',itemLabel:'Which session suits you?',intro:'Tell us about the room. A designer goes through layout, materials and furniture with you. The time is set once we confirm it in chat.',
  fields:['item',{id:'room',label:'Which room is it?',type:'choice',values:['Living room','Dining room','Bedroom','Whole home'],need:true},'day','time','name','phone','note'],send:'Ask for this time'},
 quote:{title:'Made to your size',label:'Made to your size',item:'Ask for a price',itemLabel:'Which piece?',intro:'Send the size of your room or of the piece. We answer with a price and a drawing in chat.',
  fields:['item',{id:'size',label:'Size you need',hint:'For example: 220 x 95 cm'},{id:'wood',label:'Material',type:'choice',values:['Walnut','Oak','Stone','Not sure yet']},'when','name','phone','note'],send:'Ask for a price'}},
palettes:[
 {id:O,name:'Gallery',primary:'#1a3fd9',accent:'#a58c78',background:'#ffffff',text:'#1e1b18',sale:'#6f3434'},
 {id:'olive',name:'Olive grove',primary:'#4b5320',accent:'#c08552',background:'#fbfaf5',text:'#1f2013',sale:'#9a3412'},
 {id:'clay',name:'Clay room',primary:'#9c3b1b',accent:'#d7b08a',background:'#fdf8f3',text:'#2b1610',sale:'#9a1f1f'},
 {id:'fjord',name:'Fjord',primary:'#1f4a4d',accent:'#e0a458',background:'#f7fafa',text:'#10201f',sale:'#a8321f'},
 {id:'evening',name:'Evening',primary:'#e2b07a',accent:'#7f8f6a',background:'#1b1816',text:'#f5efe6',sale:'#f0907a'}],
derive(p,h){const o=h.original,bg=p.background,fg=p.text,v={
  btn:o?'#383531':p.primary,buy:o?'#0b2a78':p.primary,logo:o?'#4d4a45':h.mix(fg,bg,.2),
  tint:o?'#f0edea':h.mix(h.mix(bg,p.accent,.14),fg,.03),tint2:o?'#f9f5f2':h.mix(bg,p.accent,.08),card:o?'#f5f5f5':h.mix(bg,fg,.045),
  plum:o?'#411c24':h.mix(p.sale,'#120c0c',.5),night:o?'#262d40':h.mix(p.primary,'#0d0f14',.58),
  pan1:o?'#b2a295':h.mix(bg,p.accent,.6),pan2:o?'#c1c5c8':h.mix(bg,p.primary,.24),cap:o?'#b79b83':h.mix(bg,p.accent,.72),
  gold:o?'#7d6a3f':h.mix(p.accent,'#1a1410',.35),leaf:o?'#4a6a55':h.mix(p.primary,fg,.45)};
 for(const k of['btn','buy','plum','night','pan1','pan2','cap','gold','leaf','tint'])v['on-'+k]=h.on(v[k],'#ffffff',fg);
 v['on-pan1']=h.on(v.pan1,fg);v['on-pan2']=h.on(v.pan2,fg);v['on-tint']=h.on(v.tint,fg);
 v['tint-muted']=h.fade(h.on(v.tint,fg),v.tint,.35);v['card-muted']=h.fade(fg,bg,.42);
 return Object.fromEntries(Object.entries(v).map(([k,x])=>[k,x]))},
fonts:[
 {id:O,name:'Wide and calm',head:"'Mona Sans',sans-serif",body:"'Mona Sans',sans-serif",href:'https://fonts.googleapis.com/css2?family=Mona+Sans:ital,wght@0,400..600;1,400&display=swap'},
 {id:'editorial',name:'Magazine',head:"'Newsreader',serif",body:"'Instrument Sans',sans-serif",href:'https://fonts.googleapis.com/css2?family=Instrument+Sans:ital,wght@0,400..600;1,400&family=Newsreader:opsz,wght@6..72,400..600&display=swap'},
 {id:'round',name:'Soft and round',head:"'Outfit',sans-serif",body:"'Figtree',sans-serif",href:'https://fonts.googleapis.com/css2?family=Figtree:ital,wght@0,400..600;1,400&family=Outfit:wght@400..600&display=swap'},
 {id:'workshop',name:'Workshop',head:"'Bricolage Grotesque',sans-serif",body:"'Work Sans',sans-serif",href:'https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400..600&family=Work+Sans:ital,wght@0,400..600;1,400&display=swap'}],
blocks:{
 header:{name:'Top of the page',layouts:L([O,'Wide search'],['centre','Name in the middle'])},
 hero:{name:'Slideshow',layouts:L([O,'Full photo'],['split','Words beside photo'],['centre','Tall, words in the middle'])},
 departments:{name:'Departments',layouts:L([O,'Loose row'],['circles','Circles'],['tiles','Large tiles'])},
 mosaic:{name:'Photo blocks',layouts:L([O,'One big, two small'],['mirror','Big one on the right'],['three','Three in a row'])},
 edit:{name:'New pieces',layouts:L([O,'Sliding row'],['grid','Grid'])},
 sale:{name:'Sale',layouts:L([O,'Photo left'],['flip','Photo right'],['over','Words on the photo'])},
 essentials:{name:'Everyday pieces',layouts:L([O,'Sliding row'],['grid','Grid'])},
 star:{name:'One big product',layouts:L([O,'Cards slide over'],['side','Words beside it'])},
 reels:{name:'Tall pictures',layouts:L([O,'Middle one larger'],['even','Same size'])},
 makers:{name:'Materials strip'},
 room:{name:'Shop the room',layouts:L([O,'Dots on the photo'],['list','Photo and list'])},
 inspire:{name:'Floating furniture',layouts:L([O,'Long scroll'],['still','Short and still'])},
 ticker:{name:'Moving words'},
 duo:{name:'Two large photos',layouts:L([O,'Edge to edge'],['framed','With space around'])},
 moods:{name:'Four moods',layouts:L([O,'Four in a row'],['steps','Stepped'],['two','Two by two'])},
 quick:{name:'Quick links',layouts:L([O,'Middle'],['left','Left, with lines'])},
 quote:{name:'Customer words'},
 atelier:{name:'Design service',layouts:L([O,'Photo left'],['flip','Photo right'],['over','Words on the photo'])},
 notes:{name:'More customer words'},
 details:{name:'Three details',layouts:L([O,'Colour under photo'],['rows','Wide rows'])},
 promises:{name:'Good to know',layouts:L([O,'Four in a row'],['lines','List with lines'])},
 visit:{name:'Showroom',layouts:L([O,'Card on the photo'],['split','Beside the photo'])},
 footer:{name:'Bottom of the page',layouts:L([O,'Giant name'],['short','Short'])},
 list:{name:'All products'},item:{name:'Product'},more:{name:'You may also like'},
 ahero:{name:'Photo'},aintro:{name:'Intro'},steps:{name:'How it works',layouts:L([O,'Line in the middle'],['cards','Three cards'])},statement:{name:'Large words'},sessions:{name:'Sessions'},gallery:{name:'Pictures'},aform:{name:'Closing words'}},
departments:[['sofa','Sofa','b2-olive-none'],['chair','Chair','slipper'],['table','Table','pedestal'],['bed','Bed','bed'],['storage','Storage','chest'],['lighting','Lighting','lamp']],
items:[
 {id:'oat-armchair',line:'Nalar Living',name:'Kapas Armchair',price:18900,dept:'chair',img:p('tub'),badges:['new'],w:98,options:[{name:'Colour',values:['Oat','Sage','Slate','Amber']}],colors:[col('Oat','#e6dfd2','tub'),col('Sage','#8fa58f','tub-sage'),col('Slate','#7b8794','tub-slate'),col('Amber','#d9954a','tub-amber')],text:'A low, wrap-around armchair with a wide seat. Sit straight, or fold your legs under you.'},
 {id:'curve-sofa',line:'Nalar Living',name:'Lengkung Sofa',price:42500,dept:'sofa',img:p('curve'),w:190,options:[{name:'Colour',values:['Ink blue','Moss','Stone grey','Plum']}],colors:[col('Ink blue','#2b3f7c','curve'),col('Moss','#5f7448','curve-moss'),col('Stone grey','#87888c','curve-grey'),col('Plum','#7c4a63','curve-plum')],text:'One back in a single long curve, on slim metal legs. It looks as good from behind as from the front.'},
 {id:'plank-chair',line:'Nalar Workshop',name:'Papan Lounge Chair',price:12900,was:14900,dept:'chair',badges:['sale'],img:p('plank'),w:74,options:[{name:'Finish',values:['Black','Walnut']}],colors:[col('Black','#24201e','plank'),col('Walnut','#7a4a2e','plank-walnut')],text:'Straight boards, round edges, one slow curve in the back. Made to stand by a window.'},
 {id:'amber-table',line:'Nalar Workshop',name:'Embun Side Table',price:9800,dept:'table',img:p('glass'),w:48,options:[{name:'Glass',values:['Amber','Sea green','Smoke']}],colors:[col('Amber','#a8752f','glass'),col('Sea green','#5f8f78','glass-green'),col('Smoke','#6f6a68','glass-smoke')],text:'Thick coloured glass on a heavy foot. The colour changes with the light in the room.'},
 {id:'swivel-chair',line:'Nalar Living',name:'Lila Swivel Chair',price:16400,dept:'chair',img:p('swivel'),w:70,options:[{name:'Colour',values:['Lilac','Rust','Charcoal']}],colors:[col('Lilac','#85759f','swivel'),col('Rust','#a4563a','swivel-rust'),col('Charcoal','#4a494c','swivel-dark')],text:'A soft shell on a turning base. For a desk, a dining table, or both.'},
 {id:'ribbed-chest',line:'Nalar Workshop',name:'Tiga Drawer Chest',price:28000,dept:'storage',badges:['few','new'],img:p('chest'),w:115,colors:[col('Walnut','#5e3a26','chest')],text:'Three deep drawers behind a ribbed walnut front. No handles: pull from the lower edge.'},
 {id:'stone-stump',line:'Nalar Stone',name:'Batu Occasional Table',price:null,action:'quote',dept:'table',badges:['size'],img:p('stump'),w:45,colors:[col('Travertine','#cdb48f','stump')],text:'A turned block of travertine, cut to the height you need. Every stone has its own lines.'},
 {id:'roll-armchair',line:'Nalar Living',name:'Gulung Armchair',price:19900,dept:'chair',img:p('roll'),w:92,options:[{name:'Colour',values:['Mint','Rose','Sand']}],colors:[col('Mint','#9ab8a2','roll'),col('Rose','#c08f93','roll-rose'),col('Sand','#c2a986','roll-sand')],text:'Eleven upright rolls hold your back. Small enough for a bedroom corner.'},
 {id:'mushroom-lamp',line:'Nalar Light',name:'Jamur Table Lamp',price:4900,soldOut:true,dept:'lighting',badges:['out'],img:p('lamp'),w:36,colors:[col('Cream','#e9e1d2','lamp')],text:'A wide shade that sends the light down, not into your eyes.'},
 {id:'slipper-chair',line:'Nalar Living',name:'Senja Slipper Chair',price:15500,dept:'chair',img:p('slipper'),w:80,options:[{name:'Colour',values:['Sunset','Olive','Berry']}],colors:[col('Sunset','#d9661c','slipper'),col('Olive','#7c7a3a','slipper-olive'),col('Berry','#97415a','slipper-berry')],text:'No arms, a deep seat and a tall round back. Bright enough to be the only thing in the corner.'},
 {id:'pedestal-table',line:'Nalar Workshop',name:'Tiang Dining Table',price:null,action:'quote',dept:'table',badges:['size'],img:p('pedestal'),w:140,colors:[col('Chalk','#efece6','pedestal')],text:'A round top on a column of slim posts, so nobody sits against a leg. We make it to your size.'},
 {id:'calm-bed',line:'Nalar Living',name:'Teduh Bed',price:31000,dept:'bed',img:p('bed'),w:160,options:[{name:'Size',values:['150 cm','160 cm','180 cm']}],colors:[col('Walnut','#8a5a36','bed')],text:'A low walnut frame with a plain headboard. Mattress and bedding are not included.'},
 {id:'hill-sofa',line:'Nalar Living',name:'Bukit Sofa',price:58000,dept:'sofa',badges:['new'],img:p('big'),w:220,options:[{name:'Colour',values:['Terracotta','Olive','Ink blue']}],colors:[col('Terracotta','#c8401b','big'),col('Olive','#6d6a2c','big-olive'),col('Ink blue','#33477f','big-blue')],text:'Nineteen soft rolls around one wide seat. The back rises in the middle like a hill.'},
 {id:'teras-chair',line:'Nalar Workshop',name:'Teras Lounge Chair',price:13800,dept:'chair',img:p('ph-lounge'),w:76,photo:true,text:'Honey wood with a loose slate-blue cushion. The covers come off for washing.'},
 {id:'anyam-bench',line:'Nalar Workshop',name:'Anyam Bench',price:11200,dept:'chair',img:p('ph-bench'),w:120,photo:true,text:'A woven cord seat on a slim wooden frame. For the hallway or the foot of the bed.'},
 {id:'rattan-lamp',line:'Nalar Light',name:'Rotan Pendant',price:6400,dept:'lighting',img:p('ph-lamp'),w:52,photo:true,text:'A woven shade with a warm, broken light. Cable length is chosen in chat.'},
 {id:'round-side',line:'Nalar Workshop',name:'Bundar Side Table',price:7600,dept:'table',img:p('ph-table'),w:55,photo:true,text:'Three legs, one round top. It stands still on any floor.'},
 {id:'design-hour',line:'Design service',name:'Design session, one room',price:1500,minutes:90,action:'book',dept:'service',img:p('service-room'),photo:true,text:'Bring your floor plan and a few photos. You leave with a layout and a list of pieces.'},
 {id:'home-visit',line:'Design service',name:'Home visit',price:3500,minutes:120,action:'book',dept:'service',img:p('service-home'),photo:true,text:'A designer comes to you, measures the room and brings fabric and wood samples.'}],
openDays:[2,3,4,5,6,0],hours:[10,18],actImage:p('act'),
ready(K){window.WonderUI&&WonderUI(K)}};
SITE.departments[0][2]='curve-moss';
})();
