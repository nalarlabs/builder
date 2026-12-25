(()=>{
const L={hazel:['Hazel','#a77646'],black:['Black','#1d1b1a'],sun:['Sunflower','#dd9a1c'],chilli:['Chilli','#c23a28'],cherry:['Black Cherry','#3c1218'],amber:['Amber Suede','#b4651c'],chestnut:['Chestnut','#96683d'],olive:['Olive','#5f5c33'],oat:['Oat','#cdb48f'],cognac:['Cognac','#7b4a22'],rust:['Rust','#8d2f1f']};
const I=(id,cat,type,name,c,price,text,more={})=>{const colors=[c,...(more.also||[])];delete more.also;const{size,...rest}=more;return{id,cat,type,name:name+' in '+L[c][0],title:name,tone:L[c][0],price,img:'photos/'+id+'.webp',text,colors:colors.map(k=>({name:L[k][0],hex:L[k][1]})),options:size?[{name:'Size',values:size}]:undefined,...rest}};
const soft='Soft leather that shows its marks and gets darker with use.';
const items=[
 I('lula','bags','lula','Lula Hobo','hazel',6900,'A soft shoulder bag with a round base and one long strap. '+soft,{also:['black'],isNew:1}),
 I('kita','bags','kita','Kita Chain Bag','sun',5400,'A flat zip bag in suede. The chain sits on the front or goes over the shoulder, and the strap comes off.',{also:['oat'],isNew:1}),
 I('sumur','bags','sumur','Sumur Bucket','amber',6400,'A tall bucket with a drawstring and a round handle. Wide enough for a water bottle and a book.',{also:['cherry']}),
 I('panjang','bags','panjang','Panjang Tote','chestnut',7200,'A long tote with two tall handles. We cut each one after you order it.',{also:['olive'],action:'preorder',ready:'about 4 weeks after you order'}),
 I('lipat','bags','lipat','Lipat Top Handle','black',7900,'A small structured bag with a front flap and a short round handle.',{also:['cognac'],soldOut:true}),
 I('saku','small','saku','Saku Pouch','chilli',1900,'A zip pouch for the things that get lost in a bigger bag.',{also:['black']}),
 I('lintas','shoes','lintas','Lintas Slide','cognac',3200,'Two leather bands over a flat footbed. They feel tight at first and loosen in a week or two.',{size:['36','37','38','39','40','41'],isNew:1}),
 I('gulung','small','gulung','Gulung Belt','cognac',1800,'One strip of leather, 3 cm wide, with a solid brass buckle.',{size:['80 cm','90 cm','100 cm']}),
 I('kartu','small','kartu','Kartu Holder','rust',990,'Holds six cards and a few folded notes.',{also:['black']}),
 I('lula-black','bags','lula','Lula Hobo','black',6900,'A soft shoulder bag with a round base and one long strap. '+soft,{also:['hazel']}),
 I('sumur-cherry','bags','sumur','Sumur Bucket','cherry',6400,'A tall bucket with a drawstring and a round handle. Wide enough for a water bottle and a book.',{also:['amber']}),
 I('kita-oat','bags','kita','Kita Chain Bag','oat',5400,'A flat zip bag in suede. The chain sits on the front or goes over the shoulder, and the strap comes off.',{also:['sun']}),
 I('panjang-olive','bags','panjang','Panjang Tote','olive',7200,'A long tote with two tall handles. We cut each one after you order it.',{also:['chestnut'],action:'preorder',ready:'about 4 weeks after you order'}),
 I('lipat-cognac','bags','lipat','Lipat Top Handle','cognac',7900,'A small structured bag with a front flap and a short round handle.',{also:['black']}),
 I('saku-black','small','saku','Saku Pouch','black',1900,'A zip pouch for the things that get lost in a bigger bag.',{also:['chilli']}),
 I('kartu-black','small','kartu','Kartu Holder','black',990,'Holds six cards and a few folded notes.',{also:['rust']}),
 {id:'clean',cat:'care',name:'Clean and feed the leather',price:null,action:'quote',text:'We clean it, feed it and brush out light scratches.'},
 {id:'strap',cat:'care',name:'New strap or handle',price:null,action:'quote',text:'Cut from the closest leather we have.'},
 {id:'stitch',cat:'care',name:'Stitching, zip or buckle',price:null,action:'quote',text:'We re-sew it or change the part.'}];
const F='https://fonts.googleapis.com/css2?family=';
window.SITE={id:'ochre-saddle',name:'Nalar',currency:'฿',main:'buy',actions:['buy','visit','quote','preorder','notify'],
 acts:{buy:{label:'Shop all bags',short:'Shop'},
  visit:{label:'Book a styling appointment',short:'Styling',item:'Styling appointment',title:'Styling appointment',intro:'Half an hour with one of us. Try the bags with your own clothes, in the shop or on a video call.',fields:[{id:'where',label:'Where do you want to meet?',type:'choice',values:['In the shop','On a video call'],need:true},'day','time','itemOpt','name','phone','note'],send:'Ask for this time'},
  quote:{label:'Send for repair',short:'Repair',item:'Ask for a repair price',title:'Repair and care',intro:'Tell us what happened to it. We answer with a price before any work starts. Bags from other makers are welcome too.',itemLabel:'What does it need?',fields:['item','area','when','name','phone'],send:'Ask for a price'},
  preorder:{intro:'We cut this one after you order it. The shop confirms the price and the date in chat.'}},
 palettes:[{id:'original',name:'Ochre and Black',primary:'#000000',accent:'#8c6a30',background:'#ffffff',text:'#000000',sale:'#d3121c'},
  {id:'dp-cherry',name:'Black Cherry',primary:'#4a141c',accent:'#a04a3c',background:'#fdf8f4',text:'#2a0d11',sale:'#b3201f'},
  {id:'dp-olive',name:'Olive Grove',primary:'#3f4423',accent:'#77763a',background:'#fbfaf2',text:'#22240f',sale:'#a8331b'},
  {id:'dp-sun',name:'Sunflower',primary:'#22180a',accent:'#e0a02a',background:'#fffaf0',text:'#22180a',sale:'#b3261e'},
  {id:'dp-sea',name:'Indigo Dye',primary:'#1f3350',accent:'#4c6a8a',background:'#f8f9f9',text:'#131e2e',sale:'#b3261e'},
  {id:'dp-night',name:'Night Workshop',primary:'#dba650',accent:'#7a4a20',background:'#17130f',text:'#f4ecdf',sale:'#ff9a83'}],
 derive:(p,h)=>{const dark=h.contrast(p.background,'#ffffff')>6,tile=h.original?'#f0efeb':dark?h.mix(p.background,'#ffffff',.86):h.mix(p.background,h.mix(p.accent,p.text,.45),.09),foot=h.original?'#f9f9f6':h.mix(p.background,p.text,.03),on=h.readable(p.accent,'#ffffff',p.background,p.text),light=h.contrast(on,'#000000')>h.contrast(on,'#ffffff');
  const top=h.original?'#c0b29d':h.mix(p.accent,light?'#000000':'#ffffff',.22),ink=h.readable(tile,p.text,p.background,'#101010');
  return{tile,'on-tile':ink,'tile-muted':h.fade(ink,tile,.45),foot,'foot-muted':h.fade(p.text,foot,.5),'hero-a':top,'hero-b':p.accent,'on-hero':on,'nav-hero':h.readable(top,h.original?'#141414':on,'#ffffff','#141414'),note:h.original?'#f0efec':h.mix(p.background,p.text,.06),'on-note':h.readable(h.mix(p.background,p.text,.06),p.text)}},
 fonts:[{id:'original',name:'Slab and typewriter',head:"'Kreon','Rockwell',serif",body:"'Sometype Mono',ui-monospace,monospace",href:F+'Kreon:wght@300&family=Sometype+Mono:wght@400;500&display=swap'},
  {id:'ledger',name:'Old ledger',head:"'Cutive Mono','Courier New',monospace",body:"'IBM Plex Mono',ui-monospace,monospace",href:F+'Cutive+Mono&family=IBM+Plex+Mono:wght@400&display=swap'},
  {id:'soft',name:'Soft serif (Thai ready)',head:"'Trirong',serif",body:"'Sarabun',sans-serif",href:F+'Trirong:wght@300&family=Sarabun:wght@400;500&display=swap'}],
 blocks:{top:{name:'Menu bar',layouts:[{id:'original',name:'Name on the left'},{id:'centre',name:'Name in the middle'}]},
  hero:{name:'Opening',layouts:[{id:'original',name:'Two halves'},{id:'wide',name:'One wide photo'},{id:'frame',name:'Framed photo'}]},
  season:{name:'Big product photo',layouts:[{id:'original',name:'Full width'},{id:'half',name:'Photo beside words'},{id:'inset',name:'With a margin'}]},
  types:{name:'Four kinds',layouts:[{id:'original',name:'Four in a row'},{id:'lead',name:'One large, three small'},{id:'list',name:'Words with small photos'}]},
  notes:{name:'Journal row',layouts:[{id:'original',name:'Five touching photos'},{id:'steps',name:'Uneven heights'},{id:'rows',name:'Lines of text'}]},
  service:{name:'Styling and repair',layouts:[{id:'original',name:'Photo and panel'},{id:'swap',name:'Panel first'},{id:'pair',name:'Two panels'}]},
  foot:{name:'Bottom of the page',layouts:[{id:'original',name:'Sign-up and links'},{id:'big',name:'Name first, full width'}]},
  head:{name:'Heading',layouts:[]},goods:{name:'Products',layouts:[{id:'original',name:'Four across with photos'},{id:'three',name:'Three across, larger'}]},
  detail:{name:'Product',layouts:[{id:'original',name:'Photos left'},{id:'right',name:'Photos right'}]},with:{name:'Wear with',layouts:[]},family:{name:'The family',layouts:[{id:'original',name:'Photo left'},{id:'swap',name:'Photo right'}]},
  story:{name:'Our story',layouts:[]},bench:{name:'Workbench photo',layouts:[]},belief:{name:'What we care about',layouts:[]},more:{name:'Discover more',layouts:[]}},
 items,openDays:[2,3,4,5,6],hours:[11,19],actImage:'photos/pouch.webp',
 ready(K){window.UI&&UI.ready(K)}};
})();
