// Motion and lists for this page. Words, colours and products live in site.js.
window.UI=Kit=>{
const $=(q,e=document)=>e.querySelector(q),$$=(q,e=document)=>[...e.querySelectorAll(q)],{esc,items,still}=Kit,S=Kit.S,root=document.documentElement;
const arrow='<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 10h13M11.5 5.5 16 10l-4.5 4.5"/></svg>',pack='<svg class="pk" viewBox="0 0 20 20" aria-hidden="true"><path d="M3 6.5 10 3l7 3.5v7L10 17l-7-3.5zM3 6.5l7 3.5 7-3.5M10 10v7"/></svg>';
const kindName=k=>(S.kinds.find(x=>x[0]===k)||['','All products'])[1];
const price=i=>i.price==null?`<p class="price"><b>${esc(S.currency)}</b><span class="hid" aria-hidden="true">0.000</span><span class="sr">Price for shops only</span></p>`:`<p class="price"><b>${Kit.money(i.price)}</b></p>`;
const ask=i=>{const a=Kit.actOf(i);return a==='buy'?`<button type="button" class="mini" data-add="${i.id}">Add to order ${arrow}</button>`:`<a class="mini" href="${Kit.url(a,i.id)}">${esc(Kit.ACTS[a].item)} ${arrow}</a>`};
const card=i=>`<li class="card"><a class="ph" href="item.html?id=${i.id}">${Kit.img(i.img,i.name)}${i.soldOut?'<span class="tag">Sold out</span>':i.pick?'<span class="tag">Our pick</span>':i.action==='preorder'?'<span class="tag">Made to order</span>':''}</a>${i.colours?`<p class="dots" aria-label="${i.colours.length} colours">${i.colours.map(c=>`<i style="background:${c}"></i>`).join('')}</p>`:''}${price(i)}<h3><a href="item.html?id=${i.id}">${esc(i.name)}</a></h3><p class="by"><a class="ul" href="list.html?q=${encodeURIComponent(i.maker)}">${esc(i.maker)}</a></p><p class="unit">${pack}${esc(i.unit[0].toUpperCase()+i.unit.slice(1))}</p>${ask(i)}</li>`;

/* menu, languages, search */
const menu=$('#menu'),toggle=(on)=>{menu.hidden=!on;root.classList.toggle('menu-on',on);$$('[data-menu]').forEach(b=>b.setAttribute('aria-expanded',on))};
$$('[data-menu]').forEach(b=>b.onclick=()=>toggle(menu.hidden));
const lang=$('[data-lang]'),langs=$('#langs');lang.onclick=()=>{langs.hidden=!langs.hidden;lang.setAttribute('aria-expanded',!langs.hidden)};
$$('button',langs).forEach((b,i)=>b.onclick=()=>{langs.hidden=true;lang.setAttribute('aria-expanded',false);if(i)Kit.toast('This sample page is in English for now.')});
const fb=$('[data-find]');fb.onclick=()=>{const on=root.classList.toggle('search-on');fb.setAttribute('aria-expanded',on);if(on)$('#q').focus()};
document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(!menu.hidden){toggle(false);$$('[data-menu]').find(b=>b.offsetParent)?.focus()}langs.hidden=true;root.classList.remove('search-on')}});
document.addEventListener('click',e=>{if(!menu.hidden&&!e.target.closest('#menu,[data-menu]'))toggle(false);if(!e.target.closest('.lang'))langs.hidden=true});
if(Kit.q.get('q'))$('#q').value=Kit.q.get('q');

/* something that changes by itself: waits only while the mouse or the keyboard is on one of the parts in `on`, stops for good once you choose */
const mouse=matchMedia('(hover:hover)').matches,auto=(box,ms,step,on)=>{if(still)return()=>{};let stop=false,seen=false;const held=()=>$$(on,box).some(e=>mouse&&e.matches(':hover')||e.matches(':focus-visible,:has(:focus-visible)'));
 new IntersectionObserver(e=>seen=e[0].isIntersecting,{threshold:.25}).observe(box);setInterval(()=>{if(!stop&&seen&&!document.hidden&&!root.classList.contains('k-edit')&&!held())step()},ms);return v=>stop=v??true};
const show=(chip,row)=>{if(row.scrollWidth>row.clientWidth+4)row.scrollTo({left:chip.offsetLeft-row.offsetLeft-16,behavior:still?'auto':'smooth'})};

/* featured makers */
const mk=$('[data-makers]');if(mk){const K=S.kinds.slice(0,10);let at=0;
 mk.innerHTML=`<div class="m-top"><div class="chips" role="group" aria-label="Kinds of makers">${K.map((k,i)=>`<button type="button" class="chip" aria-pressed="${!i}">${esc(k[1])}</button>`).join('')}</div><a class="ul all-of"></a></div><ul class="m-row"></ul><a class="btn line all-btn"></a>`;
 const row=$('.m-row',mk),chips=$$('.chip',mk),go=i=>{at=(i+K.length)%K.length;const[k,n]=K[at],L=items.filter(x=>x.kind===k).slice(0,6);chips.forEach((c,j)=>c.setAttribute('aria-pressed',j===at));for(const a of $$('.all-of,.all-btn',mk)){a.href='list.html?kind='+k;a.textContent='All '+n.toLowerCase()}
  row.innerHTML=L.map(i=>`<li><a href="list.html?q=${encodeURIComponent(i.maker)}">${Kit.img(i.img,i.name)}<b>${esc(i.maker)}</b><span>${esc(i.place)}</span></a></li>`).join('');if(!still){row.classList.remove('in');void row.offsetWidth;row.classList.add('in')}};
 go(0);const stop=auto(mk,6000,()=>{go(at+1);show(chips[at],$('.chips',mk))},'.chip,.m-row li,.all-of,.all-btn');chips.forEach((c,i)=>c.onclick=()=>{stop();go(i)})}

/* rows of products */
const best=$('[data-best]');if(best)best.innerHTML=['clock','polo','paints','tint','halfmoon','toys','lamp','radio','watering','sambal'].map(id=>card(Kit.item(id))).join('');

/* what the shop is known for */
const V=$('[data-values]');if(V){const chips=$$('.chip',V),A=$$('article',V);let at=0;const go=i=>{at=(i+A.length)%A.length;chips.forEach((c,j)=>c.setAttribute('aria-pressed',j===at));A.forEach((a,j)=>{a.classList.toggle('on',j===at);a.inert=j!==at})};go(0);const stop=auto(V,7000,()=>{go(at+1);show(chips[at],$('.chips',V))},'.chip,.on blockquote,.on h3,.on p,.on .btn');chips.forEach((c,i)=>c.onclick=()=>{stop();go(i)})}

/* the changing word and its photos */
const F=$('[data-find-words]');if(F){const W=$$('.word a',F),P=$$('.pics figure',F),word=$('.word',F),b=$('[data-stop]',F);let at=0;const size=()=>{word.style.width=Math.ceil(W[at].getBoundingClientRect().width)+'px'};
 const go=i=>{at=i%W.length;W.forEach((a,j)=>{a.classList.toggle('on',j===at);a.tabIndex=j===at?0:-1;j===at?a.removeAttribute('aria-hidden'):a.setAttribute('aria-hidden','true')});P.forEach(f=>$$('img',f).forEach((m,j)=>m.classList.toggle('on',j===at)));size()};
 const stop=auto(F,3200,()=>go(at+1),'.word a.on,[data-main],[data-stop]:not([data-used])');go(0);document.fonts?.ready.then(size);addEventListener('resize',size);document.addEventListener('kit:paint',()=>setTimeout(size,400));document.addEventListener('kit:layout',()=>setTimeout(size,60));if(still)b.hidden=true;else b.onclick=()=>{const p=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',p);b.toggleAttribute('data-used',!p);b.setAttribute('aria-label',p?'Let the words change again':'Stop the changing words');stop(p)}}

/* list page */
const LP=$('[data-list]');if(LP){let kind=Kit.q.get('kind')||'all',only='',sort='';if(!S.kinds.some(k=>k[0]===kind))kind='all';let val=S.values[Kit.q.get('value')]?Kit.q.get('value'):'',word=(Kit.q.get('q')||'').trim();
 const ON=[['','Everything'],['pick','Our picks'],['order','Made to order'],['small','Packs of 4 or less']];
 const draw=()=>{let L=items.filter(i=>(kind==='all'||i.kind===kind)&&(!val||S.values[val][1].split(' ').includes(i.id))&&(!word||[i.name,i.maker,kindName(i.kind),i.text].join(' ').toLowerCase().includes(word.toLowerCase()))&&(!only||(only==='pick'?i.pick:only==='order'?i.action==='preorder':i.pack<=4)));
  if(sort==='name')L.sort((a,b)=>a.name.localeCompare(b.name));if(sort==='pack')L.sort((a,b)=>a.pack-b.pack);
  $('[data-title]').textContent=word?`“${word}”`:val?S.values[val][0]:kindName(kind);$('[data-intro]').textContent=kind==='try'?'One of each, from different makers. These have a price, so you can order them right away.':'Prices are for shops only. Ask for the price of a product, or open an account to see them all.';
  $('[data-count]').textContent=L.length===1?'1 product':L.length+' products';$('[data-kinds]').innerHTML=[['all','All products'],...S.kinds].map(k=>`<button type="button" data-k="${k[0]}" aria-pressed="${k[0]===kind&&!val&&!word}">${esc(k[1])}</button>`).join('');$('[data-only]').innerHTML=ON.map(o=>`<button type="button" data-o="${o[0]}" aria-pressed="${o[0]===only}">${o[1]}</button>`).join('');
  LP.innerHTML=L.map(card).join('')||`<li class="none"><h3>Nothing here yet</h3><p>Try another word, or tell us what you are looking for.</p><a class="btn dark" href="${Kit.url('trade')}">Tell us what you need</a></li>`};draw();
 $('.range').addEventListener('click',e=>{const k=e.target.closest('[data-k]'),o=e.target.closest('[data-o]');if(k){kind=k.dataset.k;val='';word='';$('#q').value='';history.replaceState(null,'',kind==='all'?'list.html':'list.html?kind='+kind);draw();$(`[data-k="${kind}"]`).focus({preventScroll:true})}if(o){only=o.dataset.o;draw();$(`[data-o="${only}"]`).focus({preventScroll:true})}});$('[data-sort]').onchange=e=>{sort=e.target.value;draw()}}

/* product page */
const IP=$('[data-item]');if(IP){const i=Kit.item(Kit.q.get('id'))||items[0],a=Kit.actOf(i),same=items.filter(x=>x.maker===i.maker&&x!==i),O=i.options||[],pick=O.map(o=>o.values[0]);document.title=i.name+' | Nalar';
 IP.innerHTML=`<p class="crumbs"><a href="list.html">All products</a><span aria-hidden="true">/</span><a href="list.html?kind=${i.kind}">${esc(kindName(i.kind))}</a></p><div class="i-pics"><figure>${Kit.img(i.img,i.name)}${i.soldOut?'<span class="tag">Sold out</span>':i.pick?'<span class="tag">Our pick</span>':''}</figure><figure class="near" aria-hidden="true">${Kit.img(i.img,'')}</figure><figure class="note"><p>${pack}<b>${esc(i.unit[0].toUpperCase()+i.unit.slice(1))}</b><span>${i.kind==='try'?'Single pieces to try in your shop.':'The smallest amount you can order for your shop.'}</span></p></figure></div>
 <div class="i-side"><h1 class="h big">${esc(i.name)}</h1><p class="by">by <a class="ul" href="list.html?q=${encodeURIComponent(i.maker)}">${esc(i.maker)}</a>, ${esc(i.place)}</p>${price(i)}${i.price==null?'<p class="why">This price is for shops only. Ask for it and the maker answers in chat.</p>':'<p class="why">You can order this box right away.</p>'}<p class="txt">${esc(i.text)}</p>${O.map((o,n)=>`<fieldset class="opt"><legend>${esc(o.name)}</legend>${o.values.map((v,j)=>`<label class="chip"><input type="radio" name="o${n}" value="${esc(v)}" ${j?'':'checked'}>${esc(v)}</label>`).join('')}</fieldset>`).join('')}
 <div class="i-acts">${a==='buy'?`<button type="button" class="btn dark" data-add="${i.id}">Add to order</button>`:`<a class="btn dark" href="${Kit.url(a,i.id)}">${esc(Kit.ACTS[a].item)}</a>`}${i.soldOut||a==='buy'?'':`<a class="btn line" href="${Kit.url('sample',i.id)}">Get a sample</a>`}</div>${a==='quote'?`<p class="also">Ready to start? <a class="ul" href="${Kit.url('preorder',i.id)}">Place a first order</a></p>`:a==='notify'?`<p class="also">Want something like it? <a class="ul" href="list.html?kind=${i.kind}">See ${esc(kindName(i.kind).toLowerCase())}</a></p>`:a==='preorder'?`<p class="also">Want the price first? <a class="ul" href="${Kit.url('quote',i.id)}">Ask for the wholesale price</a></p>`:''}
 <dl class="facts"><div><dt>In one pack</dt><dd>${i.pack===1?'One box':i.pack+' pieces'}</dd></div><div><dt>Ready</dt><dd>${esc(i.ready||'The maker tells you in chat')}</dd></div><div><dt>Size and material</dt><dd>The maker writes it here.</dd></div><div><dt>Returns</dt><dd>Agreed in chat before you order.</dd></div></dl></div>
 <div class="i-maker"><h2>${esc(i.maker)}</h2><p>A few lines from the maker go here: who they are, where they work and how they make this.</p>${same.length?`<ul>${same.map(x=>`<li><a href="item.html?id=${x.id}">${Kit.img(x.img,x.name)}<span>${esc(x.name)}</span></a></li>`).join('')}</ul>`:''}</div>`;
 $('[data-more]').innerHTML=[...items.filter(x=>x.kind===i.kind&&x!==i),...items.filter(x=>x.pick&&x.kind!==i.kind)].slice(0,10).map(card).join('')}

/* first order: products from every category, and the one you came from */
const tiles=$('[data-f=item] .k-tiles');
if(tiles&&root.dataset.act==='preorder'){
 const from=Kit.item(Kit.q.get('item')),L=['mug','chair','brownies','sambal','polo','soap','halfmoon','cards','toys','leafy','giftbox','radio'].map(id=>Kit.item(id)).filter(i=>i&&!i.soldOut&&i!==from);
 if(from&&!from.soldOut)L.unshift(from);
 tiles.innerHTML=L.slice(0,12).map(i=>`<label class="k-tile"><input type="radio" name="item" value="${i.id}" ${i===from?'checked':''}>${Kit.img(i.img,i.name)}<span>${esc(i.name)}<small>${esc(Kit.says(i))}</small></span></label>`).join('')}
$$('.k-tile small').forEach(s=>{s.textContent=s.textContent.split(', Ready:')[0]});

/* an empty order points to the boxes you can add right away */
const CP=$('[data-kit=cart]');
if(CP){const empty=()=>{const b=$('.k-empty',CP);if(!b||b.dataset.ours)return;b.dataset.ours='1';$('h1',b).textContent='Your order is empty';$('.k-head p',b).textContent='Try-out boxes can be added right away. For everything else, ask for the shop price first.';const l=$('.btn',b);l.href='list.html?kind=try';l.textContent='See try-out boxes'};
 empty();new MutationObserver(empty).observe(CP,{childList:true})}

/* rows that slide, with arrows */
for(const s of $$('[data-slide]')){const row=$('ul',s),[p,n]=$$('[data-go]',s),upd=()=>{const end=row.scrollWidth-row.clientWidth;p.disabled=row.scrollLeft<8;n.disabled=row.scrollLeft>end-8;s.classList.toggle('fits',end<8)};for(const b of[p,n])b.onclick=()=>row.scrollBy({left:+b.dataset.go*row.clientWidth*.98,behavior:still?'auto':'smooth'});row.addEventListener('scroll',upd,{passive:true});addEventListener('resize',upd);document.addEventListener('kit:layout',()=>setTimeout(upd,60));setTimeout(upd,60);setTimeout(upd,900)}
};
