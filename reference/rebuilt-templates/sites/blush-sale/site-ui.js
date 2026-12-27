// Behaviour of this look: name that stands still over the opening, wide striped menus, sideways strips, product tiles, product page.
window.UI=(()=>{
const $=(q,e=document)=>e.querySelector(q),$$=(q,e=document)=>[...e.querySelectorAll(q)],root=document.documentElement;let K;
const link=i=>'item.html?id='+i.id,kin=i=>K.items.filter(x=>x.type===i.type);
const KINDS={clothes:'Clothes',denim:'Denim',shoes:'Shoes',bags:'Bags',scarves:'Scarves',small:'Small leather',new:'New arrivals',preorder:'Made after you order',sale:'End of season sale'};
// a reduced article shows the old price struck through, then the new one
const price=i=>i.was?`<s><span class="vh">Before </span>${K.money(i.was)}</s> <em><span class="vh">Now </span>${K.money(i.price)}</em>`:K.money(i.price);
const fits=(i,k)=>k==='new'?i.isNew:k==='preorder'?i.action==='preorder':k==='sale'?!!i.was:i.cat===k;
const state=i=>i.soldOut?'Sold out':i.action==='preorder'?'Pre-order':i.was?'Sale':i.isNew?'New':'';
const note=i=>{const n=kin(i).length;return[state(i),n>1?n+' colours':i.tone].filter(Boolean).join(' - ')};
// a product tile: second picture and small colour pictures on hover, a black line round the tile
const tile=i=>{const k=kin(i).filter(x=>x!==i),b=i.back;return`<article class="pt"><a href="${link(i)}" class="pt-i"><img src="${i.img}" alt="${K.esc(i.name)}" loading="lazy">${b?`<img class="two" src="${b}" alt="" loading="lazy">`:''}</a>${k.length?`<span class="pt-c">${[i,...k].slice(0,3).map(x=>`<a href="${link(x)}" aria-label="${K.esc(x.name)}"><img src="${x.img}" alt=""></a>`).join('')}</span>`:''}<p class="pt-t"><a href="${link(i)}">${K.esc(i.title)}</a><span class="pr">${price(i)}</span></p><p class="pt-n">${K.esc(note(i))}</p></article>`};

function home(){const r=$('[data-block=strip] .row');r.innerHTML=['hobo-tan','scarf-tartan','jacket-sand','jean-blue','flap-red','jacket-black','scarf-mono','jean-black','moon-red','sweat-pink'].map(K.item).map(i=>`<a class="st" href="${link(i)}" aria-label="${K.esc(i.name)}"><img src="${i.img}" alt="" loading="lazy"><span><b>${K.esc(i.title)}</b><i class="pr">${price(i)}</i></span></a>`).join('')}

function list(){const q=K.q.get('q')?.trim().toLowerCase(),kind=K.q.get('kind');let L=K.items;if(KINDS[kind])L=L.filter(i=>fits(i,kind));if(q)L=L.filter(i=>(i.name+' '+i.cat+' '+i.text).toLowerCase().includes(q));
 const t=q?`“${K.q.get('q').trim()}”`:KINDS[kind]||'Shop everything';$('[data-block=head] h1').textContent=t;document.title=t+' | Nalar';if(kind==='sale'&&!q)$('.li').textContent='The last jackets, sweatshirts and scarves of the season at a lower price. Not every size is left.';
 $('.sub').innerHTML=[['','All'],...Object.entries(KINDS).slice(0,6)].map(([k,n])=>`<a href="list.html${k?'?kind='+k:''}" ${(kind||'')===k&&!q?'aria-current="page"':''}>${n}</a>`).join('');
 const f=$('#flt'),b=$('.cnt button'),sizes=[...new Set(L.flatMap(i=>i.options?i.options[0].values:[]))];let pick={},order='';
 const draw=()=>{let l=L.filter(i=>(!pick.size||i.options?.[0].values.includes(pick.size))&&(!pick.how||(pick.how==='new'?i.isNew:pick.how==='now'?K.actOf(i)==='buy':i.action==='preorder')));if(order)l=[...l].sort((a,b)=>order==='up'?a.price-b.price:b.price-a.price);$('.grid').innerHTML=l.map(tile).join('');$('.cnt span').textContent=l.length+(l.length===1?' item':' items');$('.none').hidden=!!l.length};
 f.innerHTML=[['how','Show',[['now','Ready now'],['new','New'],['later','Pre-order']]],['order','Price',[['up','Low to high'],['down','High to low']]],...(sizes.length?[['size','Size',sizes.map(s=>[s,s])]]:[])].map(([k,n,v])=>`<div><b>${n}</b>${v.map(([x,y])=>`<button type="button" data-k="${k}" data-v="${x}" aria-pressed="false">${y}</button>`).join('')}</div>`).join('');
 f.onclick=e=>{const x=e.target.closest('button');if(!x)return;const on=x.getAttribute('aria-pressed')!=='true';$$(`[data-k=${x.dataset.k}]`,f).forEach(y=>y.setAttribute('aria-pressed',y===x&&on));x.dataset.k==='order'?order=on?x.dataset.v:'':pick[x.dataset.k]=on?x.dataset.v:'';draw()};
 b.onclick=()=>{f.hidden=!f.hidden;b.setAttribute('aria-expanded',!f.hidden)};draw()}

function item(){const i=K.items.find(x=>x.id===K.q.get('id'))||K.item('jean-blue'),k=kin(i),o=i.options?.[0],a=K.actOf(i),cat=KINDS[i.cat];document.title=i.name+' | Nalar';
 $('.crumb').innerHTML=`<a href="list.html?kind=${i.cat}">&larr; ${cat}</a><span aria-current="page">${K.esc(i.title)}</span>`;
 // a styled photo only where it shows this very article in this very colour
 const extra={'holdall-black':'holdall-m','flap-red':'wallets','fold-red':'wallets','case-red':'wallets','scarf-aqua':'news-scarf','puffer-red':'look-red','jacket-black':'look-black','jean-blue':'look-red'}[i.id];
 $('.shots').innerHTML=[`<figure><img src="${i.img}" alt="${K.esc(i.name)}"></figure>`,extra&&`<figure class="ph"><img src="photos/${extra}.webp" alt="${K.esc(i.title)}, another view" loading="lazy"></figure>`,i.back&&`<figure><img src="${i.back}" alt="${K.esc(i.title)} from the back" loading="lazy"></figure>`,`<figure class="near n-${i.cat}"><img src="${i.img}" alt="${K.esc(i.title)}, close up" loading="lazy"></figure>`].filter(Boolean).join('');
 const go=(act,t,s)=>`<a data-act="${act}:${i.id}"><b>${t}</b><span>${s}</span>${NEXT}</a>`,NEXT='<svg viewBox="0 0 7 12" width="7" height="12" aria-hidden="true"><path d="m1 1 5 5-5 5"/></svg>';
 $('.info').innerHTML=`<div class="in"><div class="nm"><h1>${K.esc(i.title)}</h1><p class="pr">${price(i)}</p></div><p class="tn">${K.esc(i.tone)}${state(i)?' - '+state(i):''}</p>
 ${k.length>1?`<div class="sw${k.length>4?' full':''}">${k.map(x=>`<a href="${link(x)}" aria-label="${K.esc(x.tone)}" ${x===i?'aria-current="true"':''}><img src="${x.img}" alt=""></a>`).join('')}</div>`:'<div class="gap"></div>'}
 ${o?`<fieldset class="sz"><legend>${K.esc(o.name)}</legend><div>${o.values.map(v=>`<label><input type="radio" name="size" value="${K.esc(v)}"><span>${K.esc(v)}</span></label>`).join('')}</div></fieldset><p class="hint"><small>Between two sizes</small>Take the larger one, or try both in the shop.</p>`:''}
 ${i.ready?`<p class="hint"><small>Ready</small>${K.esc(i.ready[0].toUpperCase()+i.ready.slice(1))}</p>`:''}
 <div class="by">${a==='buy'?`<button class="btn" type="button" data-add="${i.id}" ${o?'data-wait':''}><span class="a">Add to cart</span><span class="b">Choose a size</span></button>`:K.button(i,'btn')}<button class="heart" type="button" aria-pressed="false" aria-label="Save for later"><svg viewBox="0 0 14 13" width="14" height="13" aria-hidden="true"><path d="M7 12 1.700 6.800a3.100 3.100 0 0 1 4.400-4.400L7 3.300l.9-.9a3.100 3.100 0 0 1 4.400 4.400z"/></svg></button></div>
 <div class="tb">${i.soldOut?'':go('reserve','Reserve in store','Ask for it, then try it on here.')}${go('visit','Book a store appointment','Try it on with one of us.')}${go('trade','Order for a team','Ten pieces or more.')}</div>
 <p class="tx">${K.esc(i.text)}</p><div class="pts"><ul>${i.points.map(p=>`<li>${K.esc(p)}</li>`).join('')}<li>Write the exact measurements here</li><li>Write where it is made</li></ul><button type="button" aria-expanded="false"><span aria-hidden="true">+</span> <span>Show more</span></button></div><a class="nh" href="about.html#find">Need help?</a></div>`;
 // on the phone the first size is chosen for you, so one tap is enough; on a computer you choose first
 const add=$('.info [data-add]'),R=$$('input[name=size]'),choose=r=>{r.checked=true;if(add){add.dataset.opt=o.name+': '+r.value;add.removeAttribute('data-wait')}};R.forEach(r=>r.onchange=()=>choose(r));if(R[0]&&matchMedia('(max-width:800px)').matches)choose(R[0]);
 const wait=e=>{const b=e.target.closest?.('[data-wait]');if(!b)return;e.preventDefault();e.stopImmediatePropagation();const f=$('.sz');f.classList.add('ask');R[0].focus();K.toast('Choose a size first')};addEventListener('click',wait,true);$('.sz')?.addEventListener('change',()=>$('.sz').classList.remove('ask'));
 const h=$('.heart'),key='blush-saved';let S=[];try{S=JSON.parse(localStorage.getItem(key))||[]}catch{}h.setAttribute('aria-pressed',S.includes(i.id));h.onclick=()=>{const on=h.getAttribute('aria-pressed')!=='true';S=S.filter(x=>x!==i.id);if(on)S.push(i.id);h.setAttribute('aria-pressed',on);try{localStorage.setItem(key,JSON.stringify(S))}catch{}K.toast(on?'Saved on this device':'Removed')};
 const p=$('.pts'),pb=$('button',p);pb.onclick=()=>{const on=p.classList.toggle('open');pb.setAttribute('aria-expanded',on);pb.children[0].textContent=on?'-':'+';pb.children[1].textContent=on?'Show less':'Show more'};
 $('[data-block=with] .grid').innerHTML=[...K.items.filter(x=>x.cat!==i.cat&&!x.soldOut)].filter((x,n,A)=>A.findIndex(y=>y.type===x.type)===n).slice(0,8).map(tile).join('');$('.back').innerHTML=`<a href="list.html?kind=${i.cat}">&lt; <span>Back to ${cat}</span></a>`}

// the news arrows lie on photos of any tone: look at the photo behind each arrow and take black or white, whichever is hard to read on fewer spots
function ink(){const box=$('.nw-r'),c=document.createElement('canvas').getContext('2d',{willReadFrequently:true});if(!box)return;c.canvas.width=c.canvas.height=8;
 const lin=v=>(v/=255)<=.04045?v/12.92:((v+.055)/1.055)**2.4;
 const look=()=>$$('.ar',box).forEach(a=>{if(a.hidden)return;const s=$('svg',a).getBoundingClientRect(),x=s.x+s.width/2,y=s.y+s.height/2;if(!s.width)return;
  const m=$$('.ne img',box).find(m=>{const r=m.getBoundingClientRect();return x>=r.left&&x<=r.right&&y>=r.top&&y<=r.bottom});if(!m)return;if(!m.complete||!m.naturalWidth){m.addEventListener('load',look,{once:true});return}
  const r=m.getBoundingClientRect(),k=Math.max(r.width/m.naturalWidth,r.height/m.naturalHeight),px=m.naturalWidth/2+(x-r.left-r.width/2)/k,py=m.naturalHeight/2+(y-r.top-r.height/2)/k,h=8/k;
  try{c.clearRect(0,0,8,8);c.drawImage(m,px-h,py-h,2*h,2*h,0,0,8,8);const d=c.getImageData(0,0,8,8).data;let dark=0,light=0;for(let i=0;i<256;i+=4)if(d[i+3]>200){const L=.2126*lin(d[i])+.7152*lin(d[i+1])+.0722*lin(d[i+2]);if((L+.05)/.05<2.6)dark++;if(1.05/(L+.05)<2.6)light++}a.style.setProperty('--ar',dark>light?'#fff':'#000')}catch{}});
 let t;const soon=()=>{clearTimeout(t);t=setTimeout(look,80)};$('.row',box).addEventListener('scroll',soon,{passive:true});addEventListener('scroll',soon,{passive:true});addEventListener('resize',soon);document.addEventListener('kit:layout',soon);box.addEventListener('load',soon,true);look()}

function strips(){for(const r of $$('.row')){const b=r.parentElement,p=$('.prev',b),n=$('.next',b),f=()=>{p.hidden=r.scrollLeft<4;n.hidden=r.scrollLeft>r.scrollWidth-r.clientWidth-4};if(!p)continue;for(const[x,d]of[[p,-1],[n,1]])x.onclick=()=>{const w=r.firstElementChild.offsetWidth;r.scrollBy({left:d*Math.max(1,Math.floor(r.clientWidth/w)-1)*w,behavior:K.still?'auto':'smooth'})};r.addEventListener('scroll',f,{passive:true});addEventListener('resize',f);document.addEventListener('kit:layout',()=>setTimeout(f));f()}}

function bar(){const h=$('header[data-block]'),shut=$('.shut'),veil=$('.veil'),d=$('.drawer'),f=$('.find'),bg=$('.burger'),B=$$('.m-i>.m-b');let from;
 // the small name in the bar shows once the large one has gone under it
 const wm=$('.wm'),hero=$('[data-block=hero]'),name=()=>{let big=false;if(wm&&!hero.hidden){const r=wm.getBoundingClientRect();big=r.bottom>h.offsetHeight&&r.top<innerHeight*1.5}root.classList.toggle('name-up',big)};addEventListener('scroll',name,{passive:true});addEventListener('resize',name);
 const over=()=>{const b=$$('main>[data-block]').find(b=>!b.hidden);root.dataset.first=b?b.dataset.block:'';name()};document.addEventListener('kit:layout',over);over();document.fonts?.ready.then(name);
 const close=back=>{B.forEach(b=>{b.setAttribute('aria-expanded',false);b.nextElementSibling.hidden=true});d.hidden=f.hidden=veil.hidden=shut.hidden=true;bg.setAttribute('aria-expanded',false);root.classList.remove('mega-on','menu','finding');if(back&&from)from.focus();from=null};
 const open=(b,c,x)=>{close();from=b;b.setAttribute('aria-expanded',true);x.hidden=shut.hidden=false;veil.hidden=false;root.classList.add(c)};
 B.forEach(b=>b.onclick=()=>b.getAttribute('aria-expanded')==='true'?close(1):open(b,'mega-on',b.nextElementSibling));bg.onclick=()=>open(bg,'menu',d);const t=$('.t-find');t.onclick=()=>{if(!f.hidden)return close(1);open(t,'finding',f);$('input',f).focus()};shut.onclick=veil.onclick=()=>close(1);
 addEventListener('keydown',e=>{if(e.key==='Escape'&&!shut.hidden)close(1)});h.addEventListener('focusout',e=>{if(from&&e.relatedTarget&&!h.contains(e.relatedTarget))close()});addEventListener('pageshow',e=>e.persisted&&close());
 const j=$('.join');j.onsubmit=e=>{e.preventDefault();const ok=/^\S+@\S+\.\S+$/.test(j.email.value.trim());$('.msg',j).textContent=ok?'Thank you. This is a sample page, so nothing is sent.':'Add an email address.';if(!ok)j.email.focus()};
 const mq=matchMedia('(max-width:800px)'),fold=()=>$$('.f-b details').forEach(x=>x.open=!mq.matches);mq.onchange=fold;fold();$$('.f-b summary').forEach(s=>s.onclick=e=>{if(!mq.matches)e.preventDefault()})}
return{ready(k){K=k;if(K.page==='index')home();if(K.page==='list')list();if(K.page==='item')item();strips();ink();bar()}}})();
