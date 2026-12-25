(()=>{
const S=['S','M','L','XL'],size=v=>[{name:'Size',values:v||S}],one={options:undefined};
const I=(id,cat,type,name,price,text,more={})=>({id,cat,type,name,price,img:`photos/${id}.webp`,back:`photos/${id}-back.webp`,text,options:size(),...more});
const care='Wash cold, inside out. Hang to dry.',hide='Wipe with a dry cloth. Keep out of long rain.';
const items=[
 I('body-olive',1,'Bodies','Senja Body Olive',2900,'A close-fitting body with a high neck and a long front zip. It stays in place when you lean forward.',{care,look:2}),
 I('body-sand',1,'Bodies','Senja Body Sand',2900,'A close-fitting body with a high neck and a long front zip. It stays in place when you lean forward.',{care,look:5}),
 I('body-black',1,'Bodies','Senja Body Black',2900,'A close-fitting body with a high neck and a long front zip. It stays in place when you lean forward.',{care}),
 I('body-bare',1,'Bodies','Senja Body Bare',2600,'The same body without sleeves. Made to go under a jacket.',{care,look:1}),
 I('road-jacket',1,'Coats and jackets','Rute Jacket',12900,'A short leather jacket with a wide collar. The brown wears lighter on the seams, so no two stay the same.',{care:hide,look:6}),
 I('road-coat',1,'Coats and jackets','Rute Coat',null,'The same brown leather, cut long. We make each one to your measures.',{care:hide,look:3,options:undefined,action:'quote',priceText:'Price on request'}),
 I('puffer',1,'Coats and jackets','Nila Puffer',6900,'Washed denim over soft filling, with a high collar and metal buttons.',{care,look:4}),
 I('flare-denim',1,'Trousers','Nila Trouser',3900,'High waist, straight thigh, wide hem. A seam across the knee gives it room to bend.',{care,look:4}),
 I('short-jacket',1,'Coats and jackets','Tikung Jacket',5900,'A short black jacket with a straight zip and two slanted pockets.',{care,look:9,soldOut:true}),
 I('flare-black',1,'Trousers','Tikung Trouser',3600,'Black, high in the waist and wide at the hem. Goes with every jacket here.',{care,look:3}),
 I('cargo-sand',1,'Trousers','Kilo Cargo Sand',3400,'A loose trouser with two deep side pockets and a drawstring waist.',{care,look:10}),
 I('cargo-olive',1,'Trousers','Kilo Cargo Olive',3400,'A loose trouser with two deep side pockets and a drawstring waist.',{care,look:2}),
 I('wide-coal',1,'Trousers','Aspal Trouser',3200,'A wide leg in washed charcoal cotton. It gets softer every month.',{care,look:8}),
 I('hoodie',1,'Tops','Aspal Hoodie',2800,'Heavy cotton with a deep hood and one front pocket.',{care,look:8}),
 I('long-sleeve',1,'Tops','Lintas Long Sleeve',1900,'A thin black layer with a pale line down each arm.',{care}),
 I('tee-sage',1,'Tops','Angin Tee Sage',1200,'A boxy cotton tee with wide sleeves.',{care,look:10,soldOut:true}),
 I('tee-grey',1,'Tops','Angin Tee Grey',1200,'A boxy cotton tee with wide sleeves.',{care,look:11}),
 I('cap',1,'Small things','Debu Cap',990,'A washed grey cap that folds flat in a pocket.',{care,...one}),
 I('clip',1,'Small things','Kait Clip',390,'A steel clip for keys, gloves or a bag strap.',{care:'Steel. Dry it after rain.',...one}),
 I('bag-red',1,'Small things','Tangki Bag Red',4900,'A half-moon leather bag with one zip. The strap goes over the shoulder or round the waist.',{care:hide,look:8,...one}),
 I('bag-black',1,'Small things','Tangki Bag Black',4900,'A half-moon leather bag with one zip. The strap goes over the shoulder or round the waist.',{care:hide,look:5,...one}),
 I('track-black',2,'Coats and jackets','Lampu Jacket Black',13900,'A fitted leather jacket with a stand collar and zipped pockets.',{care:hide,action:'preorder',ready:'about 5 weeks after you order'}),
 I('track-two',2,'Coats and jackets','Lampu Jacket Red',14900,'Black leather with red shoulders and a red waist. Cut after you order it.',{care:hide,look:7,action:'preorder',ready:'about 5 weeks after you order'}),
 I('pant-two',2,'Trousers','Lampu Trouser Red',9900,'Leather trousers with red knees and side panels. Cut after you order them.',{care:hide,look:7,action:'preorder',ready:'about 5 weeks after you order'}),
 I('pant-black',2,'Trousers','Lampu Trouser Black',9400,'Plain black leather with a seam across the knee.',{care:hide,look:1}),
 I('body-two',2,'Bodies','Lampu Body Two',3100,'A black body with red sides and a red collar.',{care}),
 I('body-red',2,'Bodies','Lampu Body Red',2900,'The same body, all red.',{care})];
const looks=[['The Late Hour',['body-bare','pant-black'],[['Body','S'],['Trouser','S']]],['The Mechanic',['body-olive','cargo-olive'],[['Body','S'],['Trouser','M']]],['The Long Way',['road-coat','flare-black'],[['Coat','Made to measure'],['Trouser','S']]],['The Blue Hour',['puffer','flare-denim'],[['Jacket','M'],['Trouser','M']]],['The Early Start',['body-sand','flare-black','bag-black'],[['Body','S'],['Trouser','S']]],['The Night Shift',['road-jacket','flare-black'],[['Jacket','S'],['Trouser','S']]],['The Signal',['track-two','pant-two'],[['Jacket','S'],['Trouser','S']]],['The Day Off',['hoodie','wide-coal','bag-red'],[['Hoodie','L'],['Trouser','M']]],['The Corner',['short-jacket','cargo-olive'],[['Jacket','M'],['Trouser','M']]],['The Delivery',['tee-sage','cargo-sand'],[['Tee','M'],['Trouser','M']]],['The Short Trip',['tee-grey','flare-denim'],[['Tee','M'],['Trouser','S']]]]
 .map(([name,items,fit],i)=>({name,items,fit,n:i+1,big:`photos/look-${i+1}.webp`,small:`photos/look-${i+1}-s.webp`}));
const G='https://fonts.googleapis.com/css2?family=';
window.SITE={id:'turning-row',name:'Nalar',currency:'฿',main:'buy',actions:['buy','visit','quote','preorder','notify'],items,looks,cats:{1:'First Light',2:'Night Run'},
 acts:{buy:{label:'Discover',short:'Shop',item:'Add to cart',href:'index.html#look-1'},
  visit:{label:'Book a fitting',short:'Fitting',item:'Try it on',title:'Book a fitting',intro:'Pick a day and an hour. We hang your sizes ready. It is set once we confirm it in chat.',send:'Send request'},
  quote:{label:'Made to measure',short:'To measure',item:'Made to measure',title:'Made to measure',intro:'Tell us the piece and your measures. We answer with a price and a date in chat.',itemLabel:'Which piece?',fields:['item',{id:'chest',label:'Chest, in cm',hint:'For example: 88'},{id:'waist',label:'Waist, in cm',hint:'For example: 70'},{id:'hips',label:'Hips, in cm',hint:'For example: 96'},'when','name','phone','note'],send:'Ask for a price'},
  preorder:{title:'Pre-order',intro:'These pieces are cut after you order. We confirm the price and the date in chat.'}},
 palettes:[
  {id:'original',name:'Original',primary:'#0a0a0a',accent:'#b8142a',background:'#f6f6f6',text:'#0a0a0a',sale:'#b8142a'},
  {id:'sodium',name:'Street light',primary:'#1b1408',accent:'#d9480f',background:'#f2b544',text:'#1b1408',sale:'#8c1d0a'},
  {id:'tail',name:'Tail light',primary:'#a80f1f',accent:'#141414',background:'#f4eeee',text:'#22080b',sale:'#a80f1f'},
  {id:'rain',name:'Rain',primary:'#17314d',accent:'#c2410c',background:'#d5dde4',text:'#0e1b29',sale:'#a3260b'},
  {id:'garage',name:'Garage',primary:'#e8ff3a',accent:'#ff5a36',background:'#33363a',text:'#f4f5f2',sale:'#ffb3a3'},
  {id:'field',name:'Field',primary:'#39401f',accent:'#a4501c',background:'#e3e1d3',text:'#1c1f10',sale:'#93300f'}],
 derive:(p,h)=>{const l=c=>h.contrast(c,'#000000'),dark=l(p.background)<5.2,panel=h.original?'#ffffff':dark?h.mix(p.background,'#000000',.28):h.mix(p.background,'#ffffff',.72),ink=h.readable(panel,p.text),b=h.original?'#0a0a0a':p.primary;
  return{'--':0,panel,'on-panel':ink,dim:h.original?'#b2b2b2':h.mix(ink,panel,.5),'dim-text':h.fade(ink,panel,.45),hair:h.original?'#eaeaea':h.mix(p.background,p.text,.1),'panel-line':h.original?'#eeeeee':h.mix(panel,ink,.12),bar:b,'on-bar':h.readable(b,p.background,'#ffffff'),cut:dark?'brightness(1.5) drop-shadow(0 0 1px rgba(255,255,255,.55))':'none'}},
 fonts:[{id:'original',name:'Original',head:"'Michroma',sans-serif",body:"'Anybody',sans-serif",href:G+'Anybody:wdth,wght@50..150,100..900&family=Michroma&display=swap'},
  {id:'poster',name:'Poster',head:"'Archivo',sans-serif",body:"'Archivo',sans-serif",href:G+'Archivo:wdth,wght@62..125,100..900&display=swap'},
  {id:'soft',name:'Soft',head:"'Unbounded',sans-serif",body:"'Sora',sans-serif",href:G+'Sora:wght@400..800&family=Unbounded:wght@400..900&display=swap'}],
 blocks:{
  header:{name:'Menu panel',layouts:[{id:'original',name:'Small panel'},{id:'bar',name:'One full line'}]},
  stage:{name:'Turning looks',layouts:[{id:'original',name:'One row'},{id:'ring',name:'Ring'},{id:'big',name:'Large, side by side'}]},
  drop:{name:'Product grid',layouts:[{id:'original',name:'Six across'},{id:'large',name:'Three large'},{id:'line',name:'One line to slide'}]},
  story:{name:'Story photo',layouts:[{id:'original',name:'Full photo'},{id:'split',name:'Words beside photo'},{id:'framed',name:'Photo in the page'}]},
  service:{name:'Made for you',layouts:[{id:'original',name:'Lines'},{id:'cells',name:'Four cells'}]},
  stories:{name:'All stories',layouts:[{id:'original',name:'Four cells'},{id:'wide',name:'Large photos'}]},
  next:{name:'Next page',layouts:[{id:'original',name:'Left'},{id:'center',name:'Middle'}]},
  list:{name:'Everything'},item:{name:'Product'},more:{name:'Shop the look'},'story-top':{name:'Story opening'},'story-a':{name:'Story photo 2'},'story-text':{name:'Story words'},'story-b':{name:'Story photo 3'},'story-c':{name:'Story photo 4'},guide:{name:'Size guide'},
  footer:{name:'Closing words',layouts:[{id:'original',name:'Middle'},{id:'left',name:'Large, left'},{id:'short',name:'Links only'}]}},
 openDays:[2,3,4,5,6],hours:[11,19],actImage:'photos/act.webp',ready(K){window.TURNINGROW&&TURNINGROW.ready(K)}};
})();
