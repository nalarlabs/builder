window.SITE=(()=>{
const F={black:['Gloss Black','Gloss black'],milled:['Gloss Black Milled','Black, cut edges'],red:['Gloss Black Milled Red','Black, red edges'],grey:['Matte Gunmetal','Gunmetal'],bronze:['Satin Bronze','Bronze'],matte:['Satin Black','Satin black']};
// name, number, bolts, kinds, finishes, sizes with price for one wheel, words
const W=[
 ['anvil',6107,'8 lug',['dually'],['milled','red'],{'17x9':6200,'18x9':6900,'20x10':8400},'Eight flat blades, each with a long cut-out. Made for a truck that carries things on weekdays.'],
 ['quarry',6305,'5 lug',['trail'],['grey','matte'],{'15x7':4900,'17x9':6100},'A small, tough wheel with nine forked spokes and a ring of bolts on the edge.'],
 ['delta',6115,'6 lug',['street'],['black','grey'],{'18x9':6400,'20x9':7600},'Six wide forks that split early and run straight to the edge. Simple from far away, sharp up close.'],
 ['tempest',6122,'6 lug',['street'],['black'],{'20x9':7900,'22x10':9800},'Ten thin blades, each with one cut line. The quiet one in the row.'],
 ['monsoon',6121,'6 lug',['street','dually'],['black','grey'],{'20x9':8100,'22x10':9900},'Twenty four spokes held by one thin ring. It looks busy standing still.'],
 ['caldera',6120,'6 lug',['street'],['black','bronze'],{'18x9':7200,'20x9':8200,'22x10':9900},'Ten forked spokes run into a ring of small windows. Deep in the middle, open at the edge.'],
 ['outrun',6310,'6 lug',['trail'],['matte','grey','bronze'],{'17x9':6600,'20x9':7800},'Six split spokes and twenty four bolts round the lip. It wants to get dirty.'],
 ['dune',6309,'6 lug',['trail'],['bronze','black'],{'17x9':6300,'18x9':6800},'Seven plain spokes with a pocket in each. Easy to wash after a long road.']];
const NEW=['tempest','monsoon','caldera','outrun'],SOLD=['quarry-matte'],ASK=['caldera-bronze'];
const items=[];for(const[d,no,lug,cat,fin,sizes,text]of W)for(const f of fin){const id=d+'-'+f,ask=ASK.includes(id),low=Math.min(...Object.values(sizes));
 items.push({id,design:d,no,finish:f,finishName:F[f][0],name:`${no} ${d[0].toUpperCase()+d.slice(1)}, ${F[f][1]}`,price:ask?null:low,priceText:ask?'':'From ฿'+low.toLocaleString('en-US'),prices:ask?undefined:sizes,img:`photos/${id}.webp`,text,lug,cat,isNew:NEW.includes(d),soldOut:SOLD.includes(id),options:[{name:'Size',values:Object.keys(sizes)}]})}
const order=['anvil-milled','anvil-red','quarry-grey','delta-black','monsoon-black','caldera-black','tempest-black','outrun-matte','outrun-grey','outrun-bronze','dune-bronze','dune-black','caldera-bronze','monsoon-grey','delta-grey','quarry-matte'];
items.sort((a,b)=>order.indexOf(a.id)-order.indexOf(b.id));
const vehicle={id:'vehicle',label:'What do you drive?',type:'choice',values:['Pickup','Double cab','SUV','Van','Work truck','Something else'],need:true};
const G=f=>'https://fonts.googleapis.com/css2?'+f+'&display=swap';
return{id:'night-torque',name:'Nalar',currency:'฿',main:'book',actions:['book','quote','buy','trade','notify','visit'],F,
 acts:{book:{label:'Book a fitting',short:'Book fitting',item:'Book a fitting',title:'Book a fitting',intro:'Pick a day and a time to have your wheels put on. It is set once the shop confirms it in chat.',itemLabel:'Which wheel?',fields:['item',vehicle,'day','time','name','phone','note']},
  quote:{label:'Ask for a price',title:'Ask for a price',intro:'Tell us the wheel and what you drive. We answer with a price for the set in chat.',itemLabel:'Which wheel?',fields:['item',vehicle,{id:'count',label:'How many wheels?',type:'choice',values:['4','5, with a spare','6, double rear'],need:true},'when','name','phone','note']},
  trade:{label:'Become a dealer',short:'Dealers',item:'Order for a workshop',title:'Become a dealer',intro:'For workshops and tyre shops that want to sell our wheels. We answer with dealer prices in chat.',itemLabel:'Which wheels interest you?',send:'Send request'},
  visit:{label:'Visit the shop',title:'Visit the shop',intro:'Come and see the wheels in person. Pick a day, and bring the truck if you can.'},
  notify:{intro:'Leave your number. The shop writes to you when this wheel is in again.'}},
 palettes:[
  {id:'original',name:'Original',primary:'#a62623',accent:'#1f4d2b',background:'#ffffff',text:'#000000',sale:'#a62623',soft:'#f5f5f5',soft2:'#e9e9e9'},
  {id:'dust',name:'Dust road',primary:'#b4551d',accent:'#4a5a3a',background:'#f6f0e6',text:'#1d1610',sale:'#a8321c'},
  {id:'night',name:'Night shift',primary:'#ffb000',accent:'#3f7cff',background:'#0f1216',text:'#eef1f4',sale:'#ff7a66'},
  {id:'racing',name:'Racing green',primary:'#c8e03a',accent:'#e4572e',background:'#f3f5ef',text:'#0c2018',sale:'#b3261e'},
  {id:'ocean',name:'Cold steel',primary:'#1457d9',accent:'#ff6a3d',background:'#f2f5f8',text:'#0a1524',sale:'#b3261e'},
  {id:'violet',name:'Neon plum',primary:'#e0218a',accent:'#6be0d0',background:'#fbf6fa',text:'#1c0b22',sale:'#b3142f'}],
 derive:(p,h)=>{const o=h.original,bgDark=h.contrast(p.background,'#ffffff')>8;let dk=o?'#080808':bgDark?h.mix(p.background,'#000000',.35):p.text;while(!o&&h.contrast(dk,'#ffffff')<16.5)dk=h.mix(dk,'#000000',.12);
  const od=o?'#ffffff':h.readable(dk,bgDark?p.text:h.mix(p.background,'#ffffff',.6));let bar=o?'#50565a':h.mix(dk,od,.32);while(h.contrast(bar,od)<5.5)bar=h.mix(bar,dk,.12);
  const plate=bgDark?h.mix(p.background,'#ffffff',.86):h.mix(p.background,'#ffffff',.55),op=h.readable(plate,bgDark?p.background:p.text);
  let pop=o?'#e24a45':p.primary;const edge=o?'#f6e9cd':h.mix(od,p.accent,.1);while(h.contrast(pop,edge)<3.1)pop=h.mix(pop,'#000000',.1);const seal=o?'#1b4a26':h.readable(edge,p.accent)===p.accent?p.accent:h.mix(p.accent,'#000000',.55);
  let cd=p.primary;const foot=o?'#000000':h.mix(dk,'#000000',.3);if(!o&&h.contrast(cd,dk)<2.2)cd=h.contrast(p.accent,dk)>=2.6?p.accent:h.mix(p.accent,od,.45);while(!o&&h.contrast(cd,dk)<2.2)cd=h.mix(cd,od,.12);let star=o?'#ff3b30':cd;while(h.contrast(star,foot)<4.5)star=h.mix(star,od,.12);
  return{cd,'on-cd':h.on(cd),field:o?'#f3f7fd':h.mix(od,'#ffffff',.6),star,dk,'on-dk':od,'dk-in':h.mix(dk,od,o?.25:.22),'dk-mid':h.mix(dk,od,.06),'dk-line':h.mix(dk,od,.2),'dk-soft':o?'#d3d3d3':h.mix(od,dk,.14),'dk-card':h.mix(dk,od,.1),foot,bar,plate,'on-plate':op,'plate-line':h.mix(plate,op,.18),'plate-soft':h.fade(op,plate,.35),'c1-plate':h.readable(plate,p.primary,op),'c1-dk':o?'#c02a26':h.contrast(p.primary,dk)>=3?p.primary:h.mix(p.primary,od,.35),pop,'pop-edge':edge,seal,'on-seal':h.readable(seal,edge)}},
 fonts:[
  {id:'original',name:'Original',head:"'IBM Plex Mono','IBM Plex Sans Thai',monospace",body:"'Montserrat','IBM Plex Sans Thai',sans-serif",href:G('family=IBM+Plex+Mono:ital,wght@0,400;0,600;0,700;1,700&family=Montserrat:ital,wght@0,400..900;1,700..900&family=Oxanium:wght@400..800&family=IBM+Plex+Sans+Thai:wght@400;700')},
  {id:'wide',name:'Wide and square',head:"'Chakra Petch',sans-serif",body:"'Barlow','Chakra Petch',sans-serif",href:G('family=Chakra+Petch:ital,wght@0,400;0,600;0,700;1,700&family=Barlow:ital,wght@0,400;0,600;0,700;0,800;1,800')},
  {id:'press',name:'Tall and tight',head:"'Kanit',sans-serif",body:"'Sarabun','Kanit',sans-serif",href:G('family=Kanit:ital,wght@0,400;0,600;0,700;1,700;1,800&family=Sarabun:ital,wght@0,400;0,600;0,700;0,800;1,800')}],
 blocks:{header:{name:'Menu',layouts:[{id:'original',name:'All in one line'},{id:'center',name:'Name in the middle'}]},
  finder:{name:'Vehicle finder',layouts:[{id:'original',name:'Over the photo'},{id:'band',name:'Colour band'},{id:'box',name:'Tall box'}]},
  hero:{name:'Opening',layouts:[{id:'original',name:'Full photo'},{id:'split',name:'Slanted photo beside words'},{id:'center',name:'Words in the middle'}]},
  story:{name:'Wheels up close',layouts:[{id:'original',name:'One wheel, held in place'},{id:'side',name:'Wheel beside a list'},{id:'row',name:'Four in a row'}]},
  directions:{name:'Kinds of wheels',layouts:[{id:'original',name:'Sideways panels'},{id:'tiles',name:'Slanted tiles'},{id:'bands',name:'Wide bands'}]},
  footer:{name:'Bottom of the page',layouts:[{id:'original',name:'Four columns'},{id:'center',name:'Big name'}]},
  wheels:{name:'All wheels',layouts:[{id:'original',name:'Four across'},{id:'large',name:'Three across'},{id:'rows',name:'Rows'}]},
  guide:{name:'Size help'},product:{name:'Wheel',layouts:[{id:'original',name:'Panel on the right'},{id:'flip',name:'Panel on the left'}]},facts:{name:'About this wheel'},specs:{name:'Sizes'},more:{name:'More wheels'},about:{name:'About'}},
 items,openDays:[1,2,3,4,5,6],hours:[9,17],actImage:'photos/street.webp',ready(K){window.nighttorqueReady?.(K)}}})();
