// Movement and lists of this page. Own code, written for this study.
window.WonderUI=K=>{const d=document,$=(q,e=d)=>e.querySelector(q),$$=(q,e=d)=>[...e.querySelectorAll(q)],{esc,items,money}=K,still=K.still,root=d.documentElement;
const arrow=n=>({r:'<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M4 12h16m-6-6 6 6-6 6"/></svg>',p:'<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>'})[n];
const BADGE={new:'New',sale:'Sale',few:'Last pieces',size:'Made to size',out:'Sold out'},first=i=>i.options?i.options[0].values[0]:'',shop=items.filter(i=>i.dept!=='service');
const badges=i=>(i.badges||[]).map(b=>`<span class="bd ${b}">${BADGE[b]}</span>`).join('');
const price=i=>i.was?`<s>${money(i.was)}</s> <span class="now">${money(i.price)}</span>`:`<span>${money(i.price)}</span>`;
const swatches=(i,on=0)=>i.colors?`<div class="sw">${i.colors.map((c,n)=>`<button type="button" aria-label="${esc(c.name)}" aria-pressed="${n===on}" data-img="${esc(c.img)}" data-opt="${esc(i.options&&i.colors.length>1?c.name:first(i))}"><i style="background:${c.hex}"></i></button>`).join('')}</div>`:'';
const act=i=>{const a=K.actOf(i);return a==='buy'?`<button class="plus" type="button" data-add="${i.id}" data-opt="${esc(first(i))}" aria-label="Add ${esc(i.name)} to cart">${arrow('p')}</button>`:`<a class="plus txt" href="${K.url(a,i.id)}">${esc(K.ACTS[a].item)}</a>`};
const card=i=>`<li class="card${i.photo?' photo':''}"><div class="ph"><a href="item.html?id=${i.id}" tabindex="-1" aria-hidden="true" aria-label="${esc(i.name)}">${K.img(i.img,'')}</a><div class="bds">${badges(i)}</div>${act(i)}</div><p class="ln">${esc(i.line)}</p><h3><a href="item.html?id=${i.id}">${esc(i.name)}</a></h3><p class="pr-">${price(i)}</p>${i.minutes?`<p class="ln">About ${i.minutes} minutes</p>`:''}${swatches(i)}</li>`;
const by=ids=>ids.split(',').map(K.item).filter(Boolean);
d.addEventListener('click',e=>{const b=e.target.closest('.sw button');if(!b)return;const c=b.closest('.card,.it');for(const x of $$('.sw button',b.parentElement))x.setAttribute('aria-pressed',x===b);const m=$('.ph img',c);if(m)m.src=b.dataset.img;for(const a of $$('[data-add]',c))a.dataset.opt=b.dataset.opt;const n=$('.cn',c);if(n)n.textContent=b.dataset.opt;for(const x of $$('.zoom img',c))x.src=b.dataset.img});

/* top of the page: menu, search, small header after scrolling */
const head=$('.head'),burger=$('.burger'),veil=$('.veil');
const open=on=>{head.classList.toggle('open',on);burger.setAttribute('aria-expanded',on);root.classList.toggle('drawer',on&&innerWidth<1000)};
burger.onclick=()=>open(!head.classList.contains('open'));
veil.onclick=()=>open(false);
for(const b of $$('.sub-t'))b.onclick=()=>{const li=b.parentElement,on=!li.classList.contains('on');li.classList.toggle('on',on);b.setAttribute('aria-expanded',on)};
$('.find').onclick=()=>{head.classList.toggle('finding');if(head.classList.contains('finding'))$('.search input').focus()};
for(const li of $$('.nav .has')){li.onmouseenter=()=>innerWidth>=1000&&veil.classList.add('on');li.onmouseleave=()=>veil.classList.remove('on')}
d.addEventListener('keydown',e=>{if(e.key==='Escape'){open(false);head.classList.remove('finding');if($('.nav').contains(d.activeElement))d.activeElement.blur()}});
const top=$('.totop');top.onclick=()=>scrollTo({top:0,behavior:still?'auto':'smooth'});
for(const f of $$('.fcol')){const q=matchMedia('(max-width:760px)'),s=()=>f.open=!q.matches;s();q.addEventListener('change',s)}
const nf=$('.news form');nf.onsubmit=e=>{e.preventDefault();const v=nf.elements[0].value;$('.msg',nf).textContent=/^\S+@\S+\.\S+$/.test(v)?'Thank you. This is a sample page, so nothing was sent.':'Add an email address, like name@example.com.'};

/* sale clock: runs to the end of this month. Change it here for a real sale. */
const end=()=>{const n=new Date();return new Date(n.getFullYear(),n.getMonth()+1,1)},two=n=>String(n).padStart(2,'0');
const tick=()=>{let s=Math.max(0,Math.floor((end()-Date.now())/1e3));const D=Math.floor(s/86400),h=Math.floor(s/3600)%24,m=Math.floor(s/60)%60;s%=60;for(const e of $$('[data-timer]'))e.dataset.timer==='line'?e.textContent=`${D}D ${two(h)}:${two(m)}:${two(s)}`:e.innerHTML=[[D,'days'],[h,'hours'],[m,'min'],[s,'sec']].map(([n,t])=>`<span><b>${two(n)}</b><small>${t}</small></span>`).join('<i>:</i>')};tick();setInterval(tick,1000);

/* slideshow */
const dotOn=(box,i)=>$$('.dots button',box).forEach((b,n)=>{b.classList.toggle('on',n===i);n===i?b.setAttribute('aria-current','true'):b.removeAttribute('aria-current')});
const hero=$('.s-hero');if(hero){const t=$('.track',hero),sl=$$('.slide',t);let i=0,hold=false;const go=n=>{i=(n+sl.length)%sl.length;t.style.transform=`translateX(${-100*i}%)`;sl.forEach((s,k)=>s.inert=k!==i);dotOn(hero,i)};go(0);
 $$('.dots button',hero).forEach((b,n)=>b.onclick=()=>go(n));hero.onmouseenter=()=>hold=true;hero.onmouseleave=()=>hold=false;hero.addEventListener('focusin',()=>hold=true);hero.addEventListener('focusout',()=>hold=false);
 let x0;t.addEventListener('pointerdown',e=>x0=e.clientX);t.addEventListener('pointerup',e=>{if(x0!=null&&Math.abs(e.clientX-x0)>50)go(i+(e.clientX<x0?1:-1));x0=null});t.addEventListener('dragstart',e=>e.preventDefault());
 if(!still)setInterval(()=>{if(!hold&&!d.hidden&&!root.classList.contains('k-edit'))go(i+1)},6000)}

/* product rows with tabs, arrows and the progress line */
const deps=$('.deps');if(deps)deps.innerHTML=K.S.departments.map(([k,n,p])=>`<li><a href="list.html?dept=${k}">${K.img('photos/'+p+'.webp','')}<span>${esc(n)}</span></a></li>`).join('');
const me=K.item(K.q.get('id'))||items[0];
const line=s=>{const u=$('.cards',s),L=$('.line i',s),f=()=>{const w=Math.min(1,u.clientWidth/u.scrollWidth),x=u.scrollLeft/u.scrollWidth;L.style.width=w*100+'%';L.style.left=x*100+'%';$('.prev',s).hidden=u.scrollLeft<8;$('.next',s).hidden=u.scrollLeft+u.clientWidth>u.scrollWidth-8;$('.line',s).classList.toggle('full',w>.995)};u.addEventListener('scroll',f,{passive:true});addEventListener('resize',f);d.addEventListener('kit:layout',f);$('.prev',s).onclick=()=>u.scrollBy({left:-u.clientWidth*.5,behavior:still?'auto':'smooth'});$('.next',s).onclick=()=>u.scrollBy({left:u.clientWidth*.5,behavior:still?'auto':'smooth'});return f};
for(const s of $$('.slider')){const sec=s.closest('section'),tabs=$$('.tabs button',sec),f=line(s),show=b=>{tabs.forEach(x=>{x.setAttribute('aria-selected',x===b);x.tabIndex=x===b?0:-1});const ids=b.dataset.ids,L=ids==='AUTO'?[...shop.filter(i=>i.dept===me.dept),...shop.filter(i=>i.dept!==me.dept)].filter(i=>i!==me).slice(0,8):by(ids),u=$('.cards',s);u.innerHTML=L.map(card).join('');u.scrollLeft=0;if(!still)u.animate([{opacity:0},{opacity:1}],{duration:450,easing:'ease'});f()};
 tabs.forEach((b,n)=>{b.onclick=()=>show(b);b.onkeydown=e=>{const k={ArrowRight:1,ArrowLeft:-1}[e.key];if(k){const t=tabs[(n+k+tabs.length)%tabs.length];t.focus();show(t)}}});show(tabs[0]);addEventListener('load',f)}
for(const u of $$('[data-items]'))u.innerHTML=by(u.dataset.items).map(card).join('');

/* tall pictures: the middle one is larger and shows its product */
const reel=$('.reel');if(reel){const R=[['tex-tan','slipper-chair'],['reel-olive','curve-sofa'],['reel-hero','oat-armchair'],['reel-room','roll-armchair'],['mood-warm','rattan-lamp'],['mood-calm','teras-chair']];let i=1;
 reel.innerHTML=`<div class="rl">${R.map(([p,id],n)=>{const x=K.item(id);return`<div class="re" data-n="${n}"><button type="button" aria-label="Show picture ${n+1}">${K.img('photos/'+p+'.webp','')}</button><a class="rc" href="item.html?id=${id}"><span>${K.img(x.img,'')}</span><span><small>${esc(x.line)}</small>${esc(x.name)}<b>${money(x.price)}</b></span></a></div>`}).join('')}</div><div class="dots">${R.map((_,n)=>`<button type="button" aria-label="Picture ${n+1}"></button>`).join('')}</div>`;
 const go=n=>{i=(n+R.length)%R.length;$$('.re',reel).forEach((e,k)=>{let o=k-i;if(o>R.length/2)o-=R.length;if(o<-R.length/2)o+=R.length;e.style.setProperty('--o',o);e.classList.toggle('cur',o===0);e.classList.toggle('far',Math.abs(o)>2);e.inert=Math.abs(o)>1;$('.rc',e).inert=o!==0});dotOn(reel,i)};go(0);
 $$('.re>button',reel).forEach((b,n)=>b.onclick=()=>go(n));$$('.dots button',reel).forEach((b,n)=>b.onclick=()=>go(n));let x0;reel.addEventListener('pointerdown',e=>x0=e.clientX);reel.addEventListener('pointerup',e=>{if(x0!=null&&Math.abs(e.clientX-x0)>50)go(i+(e.clientX<x0?1:-1));x0=null});reel.addEventListener('dragstart',e=>e.preventDefault())}

/* materials strip, moving words */
const mk=$('.mk ul');if(mk)mk.innerHTML+=mk.innerHTML.replace(/<li/g,'<li aria-hidden="true"');
const tk=$('.tick');if(tk){const draw=()=>{if(tk.isContentEditable&&d.activeElement===tk)return;const w=tk.textContent.split('•').map(s=>s.trim()).filter(Boolean),one=w.map(x=>`<span>${esc(x)}</span><i>•</i>`).join('');tk.innerHTML=`<div>${one}</div><div aria-hidden="true">${one}</div>`};const words=tk.textContent;draw();tk.addEventListener('kit:text',draw);d.addEventListener('kit:layout',()=>{if(!$('div',tk))draw()});tk.addEventListener('focus',()=>{tk.textContent=K.state.text['index:ticker:t0']||words})}

/* shop the room */
const pins=$('.pins');if(pins){const P=[['amber-table',26,63],['curve-sofa',54,52],['roll-armchair',90,67],['mushroom-lamp',16,32]];pins.innerHTML=P.map(([id,x,y],n)=>{const i=K.item(id);return`<div class="pin${x>55?' l':''}" style="left:${x}%;top:${y}%"><button type="button" aria-expanded="false" aria-label="${esc(i.name)}"><i></i></button><a href="item.html?id=${id}">${K.img(i.img,'')}<span>${esc(i.name)}<b>${money(i.price)}</b></span></a></div>`}).join('');
 $('.rm-list').innerHTML=P.map(([id])=>{const i=K.item(id);return`<li><a href="item.html?id=${id}">${K.img(i.img,'')}<span>${esc(i.name)}<b>${money(i.price)}</b></span></a></li>`}).join('');
 const set=(p,on)=>{$$('.pin',pins).forEach(x=>{const o=on&&x===p;x.classList.toggle('on',o);$('button',x).setAttribute('aria-expanded',o)});$$('.rm-list li').forEach((l,n)=>l.classList.toggle('hit',on&&$$('.pin',pins)[n]===p))};$$('.pin',pins).forEach(p=>{$('button',p).onclick=()=>set(p,matchMedia('(hover:hover)').matches||!p.classList.contains('on'));p.onmouseenter=()=>matchMedia('(hover:hover)').matches&&set(p,true);p.onmouseleave=()=>matchMedia('(hover:hover)').matches&&set(p,false)})}

/* customer words */
const qt=$('.s-quote');if(qt){const b=$$('blockquote',qt),go=n=>{b.forEach((x,k)=>x.classList.toggle('on',k===n));dotOn(qt,n)};$$('.dots button',qt).forEach((x,n)=>x.onclick=()=>go(n));go(0)}
const nt=$('.nt');if(nt){const s=nt.closest('section');$$('.dots button',s).forEach((x,n)=>x.onclick=()=>nt.scrollTo({left:n*nt.scrollWidth,behavior:still?'auto':'smooth'}));nt.addEventListener('scroll',()=>dotOn(s,nt.scrollLeft>(nt.scrollWidth-nt.clientWidth)/2&&nt.scrollWidth>nt.clientWidth+4?1:0),{passive:true})}

/* phone: dots under the mood and detail rows */
for(const l of $$('.s-moods .md,.s-details .dt')){const s=l.closest('section'),w=()=>l.children[1].offsetLeft-l.children[0].offsetLeft||1;$$('.dots button',s).forEach((x,n)=>x.onclick=()=>l.scrollTo({left:n*w(),behavior:still?'auto':'smooth'}));l.addEventListener('scroll',()=>dotOn(s,l.scrollLeft>l.scrollWidth-l.clientWidth-8?l.children.length-1:Math.round(l.scrollLeft/w())),{passive:true});dotOn(s,0)}

/* what moves with the scroll */
const fl=$$('.in-l li');const onScroll=()=>{const y=scrollY,vh=innerHeight;head.classList.toggle('stuck',y>140);if(y<=140&&innerWidth>=1000)open(false);top.classList.toggle('on',y>600);if(!still)fl.forEach((e,n)=>{const r=e.getBoundingClientRect(),t=Math.min(1,Math.max(0,(vh-r.top)/vh));e.firstElementChild.style.transform=`rotate(${(n%2?12:-12)*t}deg)`})};addEventListener('scroll',onScroll,{passive:true});addEventListener('resize',onScroll);onScroll();
if(!still&&'IntersectionObserver'in window){const io=new IntersectionObserver(a=>a.forEach(e=>{if(e.isIntersecting){e.target.classList.remove('wait');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});$$('main>section:not(.s-hero):not(.s-inspire):not(.s-star)').forEach((s,n)=>{if(s.getBoundingClientRect().top>innerHeight*.9){s.classList.add('wait');io.observe(s)}})}

/* all products */
const lg=$('.lg');if(lg){const D={sofa:'Sofas',chair:'Chairs',table:'Tables',bed:'Beds',storage:'Storage',lighting:'Lighting',service:'Design service',new:'New pieces',sale:'Sale',few:'Last pieces',small:'Small rooms'};const has=(i,k)=>k==='small'?i.w&&i.w<=80:['new','sale','few'].includes(k)?(i.badges||[]).includes(k):i.dept===k;
 const st={dept:new Set(D[K.q.get('dept')]?[K.q.get('dept')]:[]),line:new Set,q:(K.q.get('q')||'').trim(),sort:''};if(st.q)$('.search input').value=st.q;
 $('.round').innerHTML=K.S.departments.map(([k,n,p])=>`<li><a href="list.html?dept=${k}">${K.img('photos/'+p+'.webp','')}<span>${esc(D[k]||n)}</span></a></li>`).join('');
 const lines=[...new Set(items.map(i=>i.line))],box=(g,v,t,n)=>`<label><input type="checkbox" data-g="${g}" value="${esc(v)}" ${st[g].has(v)?'checked':''}><i></i><span>${esc(t)} (${n})</span></label>`;
 $('.filt').innerHTML=`<details open><summary>Department</summary>${Object.keys(D).map(k=>box('dept',k,D[k],items.filter(i=>has(i,k)).length)).join('')}</details><details open><summary>Workshop</summary>${lines.map(l=>box('line',l,l,items.filter(i=>i.line===l).length)).join('')}</details>`;if(innerWidth<900)$$('.filt details').forEach(x=>x.open=false);
 const draw=()=>{let L=items.filter(i=>(!st.dept.size||[...st.dept].some(k=>has(i,k)))&&(!st.line.size||st.line.has(i.line))&&(!st.q||[i.name,i.text,i.dept,D[i.dept],i.line].join(' ').toLowerCase().includes(st.q.toLowerCase())));const p=i=>i.price??1e9;if(st.sort)L=[...L].sort({az:(a,b)=>a.name.localeCompare(b.name),lo:(a,b)=>p(a)-p(b),hi:(a,b)=>(b.price??0)-(a.price??0)}[st.sort]);
  $('.s-list h1').textContent=st.q?`“${st.q}”`:st.dept.size===1?D[[...st.dept][0]]:'All furniture';$('.lbar .n').textContent=L.length===1?'1 product':L.length+' products';const c=L.map(card);if(!st.dept.size&&!st.q&&!st.line.size)c.splice(2,0,`<li class="promo"><img src="photos/mood-dark.webp" alt=""><h3>Sit before you buy</h3><a class="pill" href="act.html?do=visit">Visit the showroom</a></li>`);$('.lg .cards').innerHTML=c.join('')||`<li class="none"><p>Nothing here yet. Try another word, or ask us in chat.</p><a class="btn" href="list.html">See everything</a></li>`};draw();
 $('.filt').onchange=e=>{const t=e.target;st[t.dataset.g][t.checked?'add':'delete'](t.value);draw()};$('.lbar select').onchange=e=>{st.sort=e.target.value;draw()}}

/* one product */
const it=$('.it');if(it){const i=me,a=K.actOf(i),service=i.dept==='service',colour=i.colors&&i.options&&i.colors.length>1;d.title=i.name+' | Nalar';
 const main=a==='buy'?`<div class="buyrow"><div class="k-step"><button type="button" data-step="-1" aria-label="Less">−</button><input class="qty" inputmode="numeric" value="1" aria-label="How many"><button type="button" data-step="1" aria-label="More">+</button></div><button class="btn buy" type="button" data-add="${i.id}" data-opt="${esc(first(i))}">Add to cart</button></div>`:`<a class="btn buy wide" href="${K.url(a,i.id)}">${esc(K.ACTS[a].item)}</a>`;
 const acc=service?[['What happens',i.text],['What to bring','A floor plan if you have one, or the length of each wall. Photos from the door and from the window help too.']]:[['Description',i.text],['Dimensions',`About ${i.w} cm wide. Write the full measurements here: width, depth, height and seat height.`],['Materials','Write what it is made of and how to clean it.'],['Delivery and returns','Write how you deliver, what it costs and how a return works.']];
 it.innerHTML=`<p class="crumb"><a href="index.html">Home</a> / <a href="list.html">Products</a> / <span>${esc(i.name)}</span></p><div class="itg"><div class="ig${i.photo?' photo':''}"><div class="ph big">${K.img(i.img,i.name)}<div class="bds">${badges(i)}</div></div><div class="zoom z1">${K.img(i.img,'')}</div><div class="zoom z2">${K.img(i.img,'')}</div><div class="zoom z3">${K.img(i.img,'')}</div></div>
 <div class="ii"><p class="ln">${esc(i.line)}</p><h1>${esc(i.name)}</h1><p class="ip">${price(i)}${i.minutes?` <small>About ${i.minutes} minutes</small>`:''}</p>
 ${colour?`<p class="ol">${esc(i.options[0].name)}: <b class="cn">${esc(first(i))}</b></p>${swatches(i)}`:i.options?`<p class="ol">${esc(i.options[0].name)}</p><div class="opts" role="group" aria-label="${esc(i.options[0].name)}">${i.options[0].values.map((v,n)=>`<button type="button" aria-pressed="${!n}">${esc(v)}</button>`).join('')}</div>`:''}
 ${main}<div class="also">${service?`<a class="lk" href="${K.url('visit')}">Visit the showroom first</a>`:`<a class="lk" href="${K.url('visit',i.id)}">See it in the showroom</a>${a!=='quote'?`<a class="lk" href="${K.url('quote',i.id)}">Ask for another size</a>`:''}<a class="lk" href="${K.url('book')}">Book a designer</a>`}</div>
 <div class="acc">${acc.map(([t,x],n)=>`<details ${n?'':'open'}><summary>${t}</summary><p>${esc(x)}</p></details>`).join('')}</div></div></div>`;
 const add=$('.buy[data-add]',it),q=$('.qty',it),sync=()=>{if(add)add.dataset.n=Math.max(1,Math.min(99,parseInt(q.value)||1))};if(q){q.addEventListener('input',sync);it.addEventListener('click',()=>setTimeout(sync))}
 for(const b of $$('.opts button',it))b.onclick=()=>{$$('.opts button',it).forEach(x=>x.setAttribute('aria-pressed',x===b));if(add)add.dataset.opt=b.textContent}}
};
