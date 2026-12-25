// Drawing of products, the top bar, the drawers, the opening film. Everything is worked out from site.js.
(()=>{
const S=window.SITE,$=(q,e=document)=>e.querySelector(q),$$=(q,e=document)=>[...e.querySelectorAll(q)];
const HEART='<svg viewBox="0 0 18 16" aria-hidden="true"><path d="M9 14.8C4.2 11.3 1 8.600 1 5.300 1 2.900 2.800 1.200 5 1.200c1.600 0 3.100.9 4 2.500.9-1.600 2.400-2.500 4-2.500 2.200 0 4 1.700 4 4.100 0 3.300-3.200 6-8 9.500Z"/></svg>';
const SK='nalar-ref-quiet-navy-saved',saved=()=>{try{return JSON.parse(localStorage.getItem(SK))||[]}catch{return[]}};
S.ready=K=>{const E=K.esc,still=K.still;
const free=i=>i.options?i.options[0].values.filter(v=>!i.out.includes(v)):[];
const heart=i=>`<button class="save" type="button" data-save="${i.id}" aria-pressed="${saved().includes(i.id)}" aria-label="Save ${E(i.name)}">${HEART}</button>`;
// "tee@1.8,.5,.3" = photo tee, 1.8 times bigger, looking at the point 50% across and 30% down
const shot=(s,alt)=>{const[f,z]=s.split('@'),[k,x,y]=(z||'1,.5,.5').split(',').map(Number),c=(p)=>Math.max(0,Math.min(1-1/k,p-.5/k))*100;return`<span class="tile shot"><img data-dyn src="photos/${f}.webp" alt="${E(alt)}" style="transform:scale(${k}) translate(-${c(x)}%,-${c(y)}%)"></span>`};
const quick=i=>{const a=K.actOf(i),n=free(i).length;if(a!=='buy')return`<a href="${K.url(a,i.id)}">${E(K.ACTS[a].item)}</a>`;return i.options?`<button type="button" data-quick="${i.id}" aria-label="Quick shop ${E(i.name)}">Quickshop</button><span>${n} ${n===1?'size':'sizes'} available</span>`:`<button type="button" data-add="${i.id}">Add to cart</button>`};
const card=i=>`<article class="card"><a class="tile" href="item.html?id=${i.id}" tabindex="-1" aria-label="${E(i.name)}"><img data-dyn src="${i.img}" alt="" loading="lazy"></a>${i.soldOut?'<span class="flag">Sold out</span>':i.action==='preorder'?'<span class="flag">Next drop</span>':''}${heart(i)}<a class="line" href="item.html?id=${i.id}"><h3>${E(i.name)}</h3><span>${K.money(i.price)}</span></a><div class="quick">${quick(i)}</div></article>`;
const draw=(q,l)=>{const e=$(q);if(e)e.innerHTML=l.map(card).join('')};
draw('[data-grid=shoes]',S.items.filter(i=>i.type==='shoes').slice(0,8));

/* menu */
const nav=$('#menu nav');nav.innerHTML=[`<a href="index.html">Home</a>`,`<a href="list.html">Everything we have</a>`,...S.types.map(t=>`<details><summary>${E(t.name)}<i class="plus"></i></summary><div><a href="list.html?type=${t.id}">See all</a>${S.items.filter(i=>i.type===t.id).slice(0,4).map(i=>`<a href="item.html?id=${i.id}">${E(i.name)}</a>`).join('')}</div></details>`),`<a data-act="preorder">Next drop</a>`,`<a href="about.html">About</a>`,`<a data-act="visit">Plan a visit</a>`].join('');[...nav.children].forEach((e,i)=>e.style.setProperty('--i',i));
let back;const shade=$('.shade'),close=()=>{for(const d of $$('.drawer.on')){d.classList.remove('on');d.inert=true}shade.hidden=true;document.body.style.overflow='';back?.focus({preventScroll:true});back=null};
const open=id=>{const from=back||document.activeElement;for(const d of $$('.drawer.on')){d.classList.remove('on');d.inert=true}const d=$('#'+id);d.inert=false;d.classList.add('on');shade.hidden=false;document.body.style.overflow='hidden';back=from;setTimeout(()=>$(id==='find'?'input':'button',d).focus({preventScroll:true}),60)};
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('.drawer.on'))close()});

/* top bar: clear over the opening photo, away on the way down, floating on the way up */
const top=$('.top');let last=scrollY,up=false;const bar=()=>{const y=Math.max(0,scrollY),hero=$('.hero'),first=$('main>[data-block]:not([hidden])'),over=hero&&first===hero&&hero.dataset.layout!=='frame'&&y<40;
 if(Math.abs(y-last)>6){up=y<last;last=y}top.classList.toggle('away',y>120&&!up&&!top.contains(document.activeElement));top.classList.toggle('float',y>=40);top.classList.toggle('clear',!!over);
 top.style.setProperty('--film-ink',hero?.dataset.layout==='split'&&innerWidth>749?'var(--on-deep)':'#fff');if(hero)top.parentElement.classList.toggle('home',first===hero)};
addEventListener('scroll',bar,{passive:true});addEventListener('resize',bar);document.addEventListener('kit:layout',bar);

/* opening film: three slow close-ups, hard cuts */
const film=$$('.film img');
// a photo the owner chose replaces the phone version too
{const i=$('.film picture img');const was=i?.getAttribute('src'),src=i?.previousElementSibling;if(i)new MutationObserver(()=>{if(i.getAttribute('src')===was)i.before(src);else src.remove()}).observe(i,{attributes:true,attributeFilter:['src']})}
if(film.length){let n=0;film[0].classList.add('on');if(!still)setInterval(()=>{if(document.hidden||document.documentElement.classList.contains('k-edit'))return;film[n].classList.remove('on');n=(n+1)%film.length;film[n].classList.add('on')},4200)}

/* list */
const L=$('[data-grid=list]');if(L){const q=K.q,type=S.types.find(t=>t.id===q.get('type')),find=(q.get('q')||'').trim(),own=q.get('saved'),N=12;let l=S.items;if(type)l=l.filter(i=>i.type===type.id);if(own)l=l.filter(i=>saved().includes(i.id));if(find)l=l.filter(i=>(i.name+' '+i.text).toLowerCase().includes(find.toLowerCase()));
 $('.lh h1').textContent=own?'Saved':find?`Results for “${find}”`:type?type.name:'Everything we have';$('.lh p').textContent=own?(l.length?'The pieces you marked with a heart. They are kept in this browser only.':'Nothing saved yet. Tap the heart on a piece and it shows up here.'):find?(l.length?`${l.length} ${l.length===1?'piece':'pieces'} found.`:'Nothing found. Try a shorter word, or look through the groups below.'):type?type.text:'Clothes and shoes that are plain, well made and easy to wear together. If a size is crossed out, leave your number and the shop writes to you when it is back.';
 document.title=$('.lh h1').textContent+' | Nalar';const pn=Math.ceil(l.length/N),p=Math.min(pn,Math.max(1,+q.get('page')||1))||1;draw('[data-grid=list]',l.slice((p-1)*N,p*N));
 if(pn>1)$('.pages').innerHTML=Array.from({length:pn},(_,i)=>{const u=new URLSearchParams(q);u.set('page',i+1);return`<a href="list.html?${u}" aria-label="Page ${i+1}" ${i+1===p?'aria-current="page"':''}><span>${i+1}</span></a>`}).join('')}
for(const u of $$('[data-types]'))u.innerHTML=S.types.map(t=>`<li><a href="list.html?type=${t.id}"><img data-dyn src="${t.img}" alt="" loading="lazy"><b>${E(t.name)}</b></a></li>`).join('');

/* product */
const P=$('.product');if(P){const i=K.item(K.q.get('id'))||S.items[0],a=K.actOf(i),o=i.options&&i.options[0],f=free(i);let size=a==='notify'?'':f[0]||'';document.title=i.name+' | Nalar';
 P.innerHTML=`<div class="thumbs">${i.shots.map((s,n)=>`<button type="button" data-see="${n}" aria-current="${!n}" aria-label="Photo ${n+1}">${shot(s,'')}</button>`).join('')}</div><div class="look" tabindex="0" aria-label="Photos">${i.shots.map((s,n)=>shot(s,n?i.name+', close up':i.name)).join('')}</div>
 <div class="info"><h1>${E(i.name)}</h1><p class="pr"><b>${K.money(i.price)}</b><a data-act="visit:${i.id}">Try it on in the shop</a></p>
 ${o?`<h2>Size:<span data-size>${E(size||'sold out')}</span></h2><div class="sizes">${o.values.map(v=>i.out.includes(v)?`<a href="${K.url('notify',i.id)}&size=${encodeURIComponent(v)}"><span><s>${E(v)}</s><small>Tell me when it's back</small></span></a>`:`<button type="button" data-pick="${E(v)}" aria-pressed="${v===size}">${E(v)}</button>`).join('')}</div>`:''}
 <div class="do">${heart(i)}${a==='buy'?`<button class="btn" type="button" data-add="${i.id}" data-opt="${E(size)}">Add to cart</button>`:`<a class="btn" href="${K.url(a,i.id)}">${E(K.ACTS[a].item)}</a>`}</div>
 <div class="try"></div><details open><summary>Description<i class="plus"></i></summary><p>${E(i.text)}</p></details><details><summary>Trying it on<i class="plus"></i></summary><p>Not sure about the size? Plan a visit and the shop puts it aside for you. Ask the shop how to swap a size.</p></details></div>`;
 const look=$('.look',P),see=n=>{for(const b of $$('[data-see]',P))b.setAttribute('aria-current',+b.dataset.see===n)};look.addEventListener('scroll',()=>see(Math.round(look.scrollLeft/look.clientWidth)),{passive:true});
 P.addEventListener('click',e=>{const s=e.target.closest('[data-see]'),p=e.target.closest('[data-pick]');if(s)look.scrollTo({left:+s.dataset.see*look.clientWidth,behavior:still?'auto':'smooth'});
  if(p){for(const b of $$('[data-pick]',P))b.setAttribute('aria-pressed',b===p);$('[data-size]',P).textContent=p.dataset.pick;const b=$('.do [data-add]',P);if(b)b.dataset.opt=p.dataset.pick;else if(a==='preorder')$('.do .btn',P).href=K.url(a,i.id)+'&size='+encodeURIComponent(p.dataset.pick)}});
 draw('[data-grid=also]',[...S.items.filter(x=>x.type===i.type&&x!==i),...S.items.filter(x=>x.type!==i.type)].slice(0,4))}
// a size chosen on the product page stays chosen in the request form
const want=K.q.get('size');if(want)for(const r of $$('.k-form [name=opt0]'))if(r.value===want)r.checked=true;

/* small things */
const mark=()=>{for(const e of $$('[data-saved]'))e.textContent=saved().length;for(const b of $$('[data-save]'))b.setAttribute('aria-pressed',saved().includes(b.dataset.save))};mark();
document.addEventListener('click',e=>{const t=e.target,o=t.closest('[data-open]');if(o)return open(o.dataset.open);if(t.closest('[data-close]')||t.closest('.drawer a'))return close();
 const h=t.closest('[data-save]');if(h){const l=saved(),id=h.dataset.save;try{localStorage.setItem(SK,JSON.stringify(l.includes(id)?l.filter(x=>x!==id):[...l,id]))}catch{}return mark()}
 const q=t.closest('[data-quick]');if(q){const i=K.item(q.dataset.quick),box=q.parentElement;box.classList.add('open');box.innerHTML=`<span class="sz">${i.options[0].values.map(v=>`<button type="button" ${i.out.includes(v)?'disabled':`data-add="${i.id}" data-opt="${E(v)}"`} aria-label="Add size ${E(v)}">${E(v)}</button>`).join('')}</span>`;$('button:not([disabled])',box)?.focus();return}
 const s=t.closest('[data-slide]');if(s){const r=$('.grid,.three',s.closest('section'));r.scrollBy({left:+s.dataset.slide*(r.firstElementChild.offsetWidth+12),behavior:still?'auto':'smooth'})}});
$('[data-news]')?.addEventListener('submit',e=>{e.preventDefault();K.toast('This is a sample page, so nothing is sent.')});
if(!still&&'IntersectionObserver'in window){document.documentElement.classList.add('js-in');const io=new IntersectionObserver(l=>l.forEach(x=>{if(x.isIntersecting){x.target.classList.add('seen');io.unobserve(x.target)}}),{rootMargin:'0px 0px -40px'});$$('.row').forEach(r=>io.observe(r))}
bar()};
})();
