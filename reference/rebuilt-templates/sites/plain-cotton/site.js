// Everything a shop can change without touching the design: colours, letters, sections, products. Every colour of a garment is its own product.
(()=>{
const G='https://fonts.googleapis.com/css2?family=';
const COLOURS={black:['Black','#17181b'],white:['White','#f4f4f4'],grey:['Grey marl','#a3a4a6'],navy:['Navy','#181d33'],coal:['Coal','#39383b'],green:['Pine','#173524'],cream:['Cream','#efe6d2'],stone:['Stone','#c3b7a8'],ash:['Ash','#d8d6d3'],lilac:['Lilac','#c9b8e6'],sage:['Sage','#b3c1b8'],olive:['Olive','#4b4a24'],brown:['Cocoa','#43302a'],pink:['Clay pink','#dba9a4'],red:['Red','#b5121f'],orange:['Orange','#e0581c'],ink:['Ink','#20242c'],taupe:['Taupe','#957f6b'],lime:['Lime','#b9b516'],mist:['Mist','#aeb8b6'],teal:['Teal','#1d4a52']};
const SIZES=['XS','S','M','L','XL','XXL'];
// number, name, cloth, price, kind, badge, colours, words, what it is made like
const RANGE=[
 [101,'Heavyweight T-shirt','Heavy jersey',590,'tee','three',['black','white','grey','navy','coal','green','cream','stone'],'The one to start with. Thick jersey that hangs straight, a close neck that keeps its shape, and room in the shoulder.',['Heavy single jersey','Ribbed neck, taped inside','Straight body','Double stitched hems']],
 [102,'Midweight T-shirt','Light jersey',490,'tee','three',['white','ash','black','lilac','sage'],'The same cut in a lighter jersey. For hot days, and for wearing under a sweatshirt.',['Light single jersey','Ribbed neck, taped inside','Straight body','Double stitched hems']],
 [103,'Slub pocket T-shirt','Slub jersey',650,'tee','three',['cream','green','black','white'],'Uneven yarn gives this jersey a dry, lively surface. One pocket on the chest, big enough for a train ticket.',['Slub jersey','One chest pocket','Ribbed neck','Double stitched hems']],
 [104,'Relaxed T-shirt','Heavy jersey',650,'tee','three',['white','ash','cream','navy','black','olive'],'Wider in the body and lower in the shoulder. Take your normal size for the loose look.',['Heavy single jersey','Dropped shoulder','Wide body','Double stitched hems']],
 [201,'Quarter zip sweatshirt','Brushed fleece',1690,'zip','',['brown','green','black','ash','navy'],'A stand-up collar and a short metal zip. Soft on the inside, smooth on the outside.',['Brushed fleece','Metal zip','Ribbed cuffs and hem','Straight body']],
 [202,'Classic crewneck','Brushed fleece',1390,'crew','',['green','grey','cream','black','navy','pink'],'A plain sweatshirt, done properly. The small V at the neck is a real stitched one.',['Brushed fleece','Stitched V at the neck','Ribbed cuffs and hem','Straight body']],
 [301,'Relaxed fit pullover hoodie','Looped terry',1890,'hoodie','',['brown','olive','black','red','orange','grey'],'Heavy cloth with a looped inside, so it is warm without being fluffy. The hood is cut in two layers and stands up by itself.',['Looped terry','Two-layer hood','One big front pocket','Ribbed cuffs and hem']],
 [302,'Recycled cotton pullover','Recycled fleece',1790,'hoodie','re',['ink','taupe','lime','mist','teal','lilac'],'Spun from cutting scraps, so the colour has small flecks in it. No two are quite the same.',['Fleece spun from cotton scraps','Two-layer hood','One big front pocket','Ribbed cuffs and hem']],
 [401,'Classic sweatpant','Brushed fleece',1290,'pant','set',['black','grey','cream','pink','navy','olive'],'Same cloth as the crewneck, so they make a set. Wide waistband, side pockets, a cuff that stays where you put it.',['Brushed fleece','Side pockets and one at the back','Drawstring waist','Ribbed cuffs']],
 [402,'Fleece short','Brushed fleece',890,'short','',['grey','black','sage','cream'],'The sweatpant, cut off above the knee.',['Brushed fleece','Side pockets and one at the back','Drawstring waist','Double stitched hems']]];
const GONE=['301-red'],LATER=['302-lilac','302-teal','201-navy'],NOSIZE={'302-taupe':['XS'],'101-stone':['XXL'],'103-green':['XS','XXL'],'301-orange':['S','M']};
const items=[];for(const[n,name,cloth,price,kind,badge,cs,text,facts]of RANGE)for(const c of cs){const id=n+'-'+c;items.push({id,no:n,name:`${name}, ${COLOURS[c][0].toLowerCase()}`,title:`${n} ${name}`,cloth,price,kind,badge,colour:c,colours:cs,text,facts,img:`photos/${id}.webp`,back:`photos/${id}-b.webp`,noSize:NOSIZE[id]||[],options:[{name:'Size',values:SIZES.filter(s=>!(NOSIZE[id]||[]).includes(s))}],...(GONE.includes(id)?{soldOut:true}:{}),...(LATER.includes(id)?{action:'preorder',ready:'date agreed in chat'}:{})})}
const fam=RANGE.map(r=>({name:r[1],img:`photos/${r[0]}-${r[6][0]}.webp`}));
const FABRICS=[['Heavy jersey','For T-shirts that hang straight','fab-jersey'],['Light jersey','For hot days','fab-light'],['Slub jersey','Uneven yarn, dry touch','fab-slub'],['Brushed fleece','Soft inside','fab-fleece'],['Looped terry','Loops inside','fab-terry'],['Recycled fleece','Spun from cutting scraps','fab-recycled']];
window.SITE={id:'plain-cotton',name:'Nalar',currency:'฿',main:'buy',actions:['buy','trade','sample','preorder','notify','visit'],COLOURS,SIZES,FABRICS,
 acts:{
  trade:{label:'Order for a team',short:'Teams',item:'Order for a team',title:'Order for a team',intro:'For shops, crews, schools and brands. Choose the garments, tell us what goes on them, and we answer with a price in chat.',fields:[{id:'garment',label:'Which garments?',type:'choice',multi:true,need:true,values:fam},{id:'print',label:'What goes on it?',type:'choice',need:true,values:['Nothing, keep it blank','One-colour print','Print in more colours','Embroidery','Our own neck label']},'amount','when',{id:'team',label:'Team or brand name',need:true},'name','phone','note'],send:'Ask for a price'},
  sample:{label:'Order fabric samples',short:'Samples',title:'Feel the cloth first',intro:'Choose up to 4 fabrics. We cut a piece the size of a postcard from each. The shop confirms the cost in chat.',itemLabel:'Which fabrics?',choices:FABRICS.map(f=>({name:f[0],note:f[1],img:`photos/${f[2]}.webp`}))},
  preorder:{label:'Pre-order the next colours',title:'Pre-order',intro:'These colours are being dyed next. Pick one and a size. The shop confirms the price and the date in chat.'},
  notify:{title:"Tell me when it's back",intro:'Leave your number and your size. The shop writes to you when it is sewn again.'},
  visit:{label:'Visit the sewing room',title:'Come and try things on',intro:'Try the cuts, feel the cloth, see how it is sewn. Pick a day and a time.'}},
 palettes:[
  {id:'original',name:'Original',primary:'#231f20',accent:'#7d6548',background:'#f2f2f2',text:'#231f20',sale:'#a8261c'},
  {id:'orange-couch',name:'Orange couch',primary:'#b83c0c',accent:'#173524',background:'#f6f0e8',text:'#221a15',sale:'#a8261c'},
  {id:'dye-bath',name:'Dye bath',primary:'#22337a',accent:'#8a6a00',background:'#eef0f3',text:'#161a2c',sale:'#b3261e'},
  {id:'moss-fleece',name:'Moss fleece',primary:'#173524',accent:'#75702a',background:'#eff0e8',text:'#17201a',sale:'#a8261c'},
  {id:'night-shift',name:'Night shift',primary:'#d9d422',accent:'#8c96a0',background:'#17181b',text:'#eceae4',sale:'#ff9b84'}],
 derive:(p,h)=>{const light=h.contrast(p.background,'#000000')>h.contrast(p.background,'#ffffff'),o=h.original,bg=p.background,fg=p.text;
  const sand=o?'#dfd8ce':h.mix(bg,p.accent,light?.2:.24),dark=light?h.mix(p.accent,fg,.62):h.mix(bg,p.accent,.3),foot=o?'#ffffff':light?h.mix(bg,'#ffffff',.6):h.mix(bg,'#000000',.35),drawer=h.mix(p.accent,'#1c1714',o?.12:.3);
  const os=h.readable(sand,fg,bg),of=h.readable(foot,fg),grey=light?h.mix(fg,bg,.27):h.mix(fg,bg,.7);
  return{dim:h.fade(fg,bg,.25),sand,'on-sand':os,'dim-sand':h.fade(os,sand,.25),'dim-soft':h.fade(fg,h.mix(bg,fg,.05),.25),tile:o?'#d2d2d2':light?h.mix(bg,fg,.13):h.mix(fg,bg,.2),'on-tile':light?fg:bg,foot,'on-foot':of,'dim-foot':h.fade(of,foot,.3),drawer,'on-drawer':h.readable(drawer,'#ffffff',fg,bg),band:o?'#4c3b32':dark,'on-band':h.readable(o?'#4c3b32':dark,'#ffffff',bg,fg),tag:grey,'on-tag':h.readable(grey,'#ffffff',bg,fg)}},
 fonts:[
  {id:'original',name:'Original',head:"'JetBrains Mono',monospace",body:"'JetBrains Mono',monospace",href:G+'JetBrains+Mono:wght@300..700&family=Inter:wght@600&display=swap'},
  {id:'work-label',name:'Work label',head:"'Archivo',sans-serif",body:"'IBM Plex Mono',monospace",href:G+'Archivo:wght@500;600&family=IBM+Plex+Mono:wght@400;500&display=swap'},
  {id:'plain-sans',name:'Plain and clear',head:"'Instrument Sans',sans-serif",body:"'Instrument Sans',sans-serif",href:G+'Instrument+Sans:wght@400;500;600&display=swap'},
  {id:'soft-code',name:'Soft typewriter',head:"'Courier Prime',monospace",body:"'Courier Prime',monospace",href:G+'Courier+Prime:wght@400;700&display=swap'}],
 blocks:{
  header:{name:'Top bar',layouts:[{id:'original',name:'Name in the middle'},{id:'left',name:'Name on the left'}]},
  hero:{name:'Opening pictures',layouts:[{id:'original',name:'Photo with corner marks'},{id:'split',name:'Photo beside words'},{id:'over',name:'Words on the photo'}]},
  sets:{name:'Sets',layouts:[{id:'original',name:'Four in a row'},{id:'rail',name:'Sideways row'},{id:'lead',name:'One big, four small'}]},
  best:{name:'Best sellers',layouts:[{id:'original',name:'Four in a row'},{id:'rail',name:'Sideways row'},{id:'lead',name:'One big, four small'}]},
  fresh:{name:'New arrivals',layouts:[{id:'original',name:'Four in a row'},{id:'rail',name:'Sideways row'},{id:'lead',name:'One big, four small'}]},
  making:{name:'How it is made',layouts:[{id:'original',name:'Three photos'},{id:'steps',name:'Rows, photo beside words'},{id:'dark',name:'Three photos, dark'}]},
  recycled:{name:'Recycled collection',layouts:[{id:'original',name:'Four in a row'},{id:'wall',name:'Colour wall'},{id:'rail',name:'Sideways row'}]},
  three:{name:'Buy 3 offer',layouts:[{id:'original',name:'Four in a row'},{id:'panel',name:'Offer beside the shirts'},{id:'rail',name:'Sideways row'}]},
  teams:{name:'Your own print',layouts:[{id:'original',name:'Shirt on the left'},{id:'flip',name:'Shirt on the right'},{id:'sand',name:'On a warm band'}]},
  news:{name:'Newsletter',layouts:[{id:'original',name:'Photo right'},{id:'flip',name:'Photo left'},{id:'plain',name:'No photo'}]},
  fabrics:{name:'Fabrics',layouts:[{id:'original',name:'Dark photo'},{id:'swatches',name:'Six fabrics'}]},
  footer:{name:'Bottom of the page',layouts:[{id:'original',name:'Light'},{id:'dark',name:'Dark'}]},
  range:{name:'All garments',layouts:[{id:'original',name:'Four in a row'},{id:'three',name:'Three in a row'}]},
  piece:{name:'Garment',layouts:[{id:'original',name:'Pictures on top'}]},also:{name:'More garments',layouts:[{id:'original',name:'Four in a row'}]},
  about:{name:'About',layouts:[{id:'original',name:'Narrow column'},{id:'wide',name:'Wide photo'}]},cloth:{name:'Fabrics',layouts:[{id:'original',name:'Three'}]},size:{name:'Size guide',layouts:[{id:'original',name:'Table'}]}},
 shelves:{sets:['401-black','301-brown','401-grey','301-olive','202-cream'],best:['101-black','101-white','101-grey','102-white','202-grey'],fresh:['201-brown','201-green','103-cream','103-green','201-ash'],recycled:['302-ink','302-taupe','302-lime','302-mist','302-teal','302-lilac'],three:['101-navy','104-olive','101-coal','101-green','104-white']},
 kinds:[['tee','T-shirts'],['hoodie','Hoodies'],['crew','Crewnecks'],['zip','Zip sweatshirts'],['pant','Sweatpants'],['short','Shorts']],
 badges:{three:'Buy 3 - save 10%',re:'Recycled',set:'Makes a set'},
 items,openDays:[1,2,3,4,5,6],hours:[10,18],actImage:'photos/row-tees-m.webp',ready:K=>window.SiteUI.start(K)};
})();
