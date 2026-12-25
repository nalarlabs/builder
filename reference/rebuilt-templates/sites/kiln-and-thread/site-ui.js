// Everything that is only for this look: the wide name with its dot, the ball on the line, words that light up, rolling letters, lists.
window.siteUI=Kit=>{
const $=(q,e=document)=>e.querySelector(q),$$=(q,e=document)=>[...e.querySelectorAll(q)],still=Kit.still,E=Kit.esc,root=document.documentElement,body=document.body,S=Kit.S;
const AR='<svg class="ar" viewBox="0 0 16 16" aria-hidden="true"><path d="M2 8h12M9 3l5 5-5 5"/></svg>';
const things=S.items.filter(x=>!x.isClass),classes=S.items.filter(x=>x.isClass);
/* ---------- lists ---------- */
const card=it=>`<article class="card"><a class="pic" href="item.html?id=${it.id}" tabindex="-1"><img data-dyn src="${E(it.img)}" alt="${E(it.name)}" loading="lazy" draggable="false"></a><div class="card-t"><h3><a href="item.html?id=${it.id}">${E(it.name)}</a></h3><p>/ ${it.options?'from ':''}${Kit.money(it.price)}</p></div>${it.soldOut?'<p class="gone">Sold out for now</p>':''}</article>`;
const big=(it,c='')=>{const b=Kit.button(it,'btn '+c);return b.replace(/>([^<]*)<\/(a|button)>$/,`><span class="roll">$1</span>${AR}</$2>`)};
const goods=$('[data-goods]');if(goods)goods.innerHTML=things.map(card).join('');
const grid=$('[data-grid]');if(grid){const kinds=[...new Set(things.map(x=>x.kind))];let kind='',sort='';const draw=()=>{const L=things.filter(x=>!kind||x.kind===kind);if(sort)L.sort((a,b)=>(a.price-b.price)*(sort==='low'?1:-1));grid.innerHTML=L.map(card).join('');$('[data-count]').textContent=`Showing ${L.length} pieces`;for(const b of $$('[data-kinds] button'))b.setAttribute('aria-pressed',b.dataset.k===kind)};
 $('[data-kinds]').innerHTML=[['','Everything'],...kinds.map(k=>[k,k])].map(([k,t])=>`<button type="button" data-k="${E(k)}"><span>${E(t)}</span> (${k?things.filter(x=>x.kind===k).length:things.length})</button>`).join('');
 $('[data-kinds]').onclick=e=>{const b=e.target.closest('button');if(b){kind=b.dataset.k;draw()}};$('[data-sort]').onchange=e=>{sort=e.target.value;draw()};draw()}
const box=$('[data-item]');if(box){let it=Kit.item(Kit.q.get('id'))||things[0];document.title=it.name+' | '+S.name;const views=it.isClass?[[it.img,'']]:it.photos?[[it.img,''],...it.photos.map(p=>[p,''])]:[[it.img,''],[it.img,'z1'],[it.img,'z2'],['photos/group.webp','']];
 box.innerHTML=`<div class="gal"><div class="pic main"><img data-dyn src="${E(it.img)}" alt="${E(it.name)}"></div>${views.length>1?`<div class="thumbs">${views.map(([s,c],i)=>`<button type="button" class="pic" aria-label="Photo ${i+1}" aria-pressed="${!i}" data-c="${c}"><img data-dyn class="${c}" src="${E(s)}" alt=""></button>`).join('')}</div>`:''}</div>
 <div class="buy"><h1>${E(it.name)}</h1><p class="price" data-price>${E(Kit.says(it))}</p><p>${E(it.text)}</p>${it.isClass?`<p class="small">${E(it.date)}. ${E(it.time)}.</p>`:`<p class="small">${E(it.size)}</p>`}${(it.options||[]).map(o=>`<fieldset class="opts"><legend>${E(o.name)}</legend>${o.values.map((v,j)=>`<label><input type="radio" name="opt" value="${E(v)}" ${j?'':'checked'}><span>${E(v)}</span></label>`).join('')}</fieldset>`).join('')}
 ${Kit.actOf(it)==='buy'?`<button type="button" class="btn full" data-add="${it.id}" data-opt="${E(it.options?it.options[0].values[0]:'')}">Add to cart</button>`:Kit.button(it,'btn full')}
 <p class="small">${it.soldOut?'We make this one again in small runs.':'Pick it up at the workshop or ask for delivery in the cart.'}</p><p class="also"><a class="under" data-act="quote">Another colour or size</a> <a class="under" data-act="visit">See it in the workshop</a></p><p class="small"><b>Kind:</b> ${E(it.kind)}</p></div>`;
 box.addEventListener('change',e=>{if(e.target.name==='opt'){$('[data-price]').textContent=Kit.money(Kit.priceOf(it,e.target.value));$('[data-add]',box).dataset.opt=e.target.value}});
 box.addEventListener('click',e=>{const b=e.target.closest('.thumbs button');if(!b)return;const m=$('.main img',box);m.src=$('img',b).getAttribute('src');m.className=b.dataset.c;$$('.thumbs button',box).forEach(x=>x.setAttribute('aria-pressed',x===b))});
 $('[data-size]').textContent=it.size?it.size+'.':'Everything you need is on the table when you arrive.';$('[data-more]').innerHTML=things.filter(x=>x!==it).slice(3,6).map(card).join('');
 const T=$$('[role=tab]');T.forEach(t=>t.onclick=()=>T.forEach(x=>{const on=x===t;x.setAttribute('aria-selected',on);$('#'+x.getAttribute('aria-controls')).hidden=!on}))}
const cl=$('[data-classes]');if(cl)cl.innerHTML=classes.map(c=>`<li><p class="tags"><span class="tag on">${c.id==='course'?'Course':c.id==='gift'?'Gift':'Class'}</span><span class="tag">${E(Kit.says(c))}</span></p><h2>${E(c.name)}</h2><p>${E(c.text)}</p><p class="meta"><b>When:</b> ${E(c.date)} &nbsp; <b>How long:</b> ${E(c.time)}</p>${big(c)}</li>`).join('');

/* ---------- letters that roll on hover ---------- */
const roll=e=>{const t=e.textContent;if(!t||(e.dataset.r===t&&e.firstElementChild))return;e.dataset.r=t;e.innerHTML=[...t].map((c,i)=>c===' '?' ':`<span class="ch" data-c="${E(c)}" style="--i:${i}">${E(c)}</span>`).join('')};
const rolls=()=>{for(const e of $$('.roll'))roll(e)};
/* ---------- the name: left part, dot, right part ---------- */
const split=e=>{const t=e.textContent.trim(),i=t.indexOf('.'),[a,b]=i<0?[t,'']:[t.slice(0,i),t.slice(i+1)];e.innerHTML=`<span class="l">${E(a)}</span><span class="dot">.</span><span class="r">${E(b)}</span>`};
const fit=()=>{for(const e of $$('.mark')){const w=e.clientWidth;if(!w)continue;const max=parseFloat(getComputedStyle(e).getPropertyValue('--max'))||1;e.style.fontSize='100px';const n=e.lastElementChild.getBoundingClientRect().right-e.firstElementChild.getBoundingClientRect().left;if(n)e.style.fontSize=Math.min(100*w*max/n,innerHeight*3)+'px'}};
/* ---------- words that light up with the scroll ---------- */
const words=e=>{e.innerHTML=e.textContent.trim().split(/\s+/).map(w=>`<span class="w">${E(w)}</span>`).join(' ')};
const LIT=$$('.lit');for(const e of LIT)words(e);for(const e of $$('.mark'))split(e);rolls();
document.addEventListener('kit:text',e=>{const t=e.target;if(t.matches('.lit')){words(t);lit()}if(t.matches('.mark')){split(t);size()}if(t.matches('.roll')){t.dataset.r='';roll(t)}});
const lit=()=>{const H=innerHeight;for(const e of LIT){const r=e.getBoundingClientRect(),W=e.children,n=W.length;if(r.top>H*1.3||r.bottom<-200)continue;const p=(H*.93-r.top)/(H*.36+r.height*.4)*(n+7);for(let i=0;i<n;i++){let k=Math.max(0,Math.min(1,(p-i)/7));k=still||innerWidth<800?1:k*k*(3-2*k);const w=W[i];if(w.k===k)continue;w.k=k;if(k===1){w.style.cssText=''}else w.style.cssText=`opacity:${k};transform:perspective(1000px) translate3d(0,${(1-k)*40}%,0) rotateY(${(1-k)*26}deg) rotateX(${(k-1)*80}deg);filter:blur(${(1-k)*3}px)`}}};
/* ---------- vase, photos that move a little ---------- */
const spin=$('[data-spin]'),hp=$('.hero-pic'),DR=$$('[data-drift]'),ZO=$$('[data-zoom] img');
const move=()=>{if(still)return;const H=innerHeight;if(spin&&$('[data-block=hero]').dataset.layout==='original'){let k=Math.max(0,Math.min(1,scrollY/(innerWidth<800?170:760)));k=k*k*(3-2*k);spin.style.transform=`rotate(${27*(1-k)}deg)`;hp.style.transform=innerWidth<800?'':`translateY(${Math.min(1,scrollY/700)*innerWidth*.0868}px)`}else if(spin)hp.style.transform=spin.style.transform='';
 for(const e of DR){const r=e.parentElement.getBoundingClientRect();if(r.bottom<-50||r.top>H+50)continue;const k=(H-r.top)/(H+r.height);e.style.transform=`translate3d(0,${-(1-k)*16.6}%,0)`}
 for(const e of ZO){const r=e.parentElement.getBoundingClientRect();if(r.bottom<-50||r.top>H+50)continue;const k=Math.max(0,Math.min(1,(H-r.top)/(H*.9)));e.style.transform=`scale(${1.4-.4*k})`}};
/* ---------- the ball: from the dot of one name to the next ---------- */
const mainEl=$('main'),T1=document.createElement('div'),T2=document.createElement('div');for(const t of[T1,T2]){t.className='track';t.setAttribute('aria-hidden','true');t.hidden=true;t.innerHTML='<i></i>';if(body.matches('.home'))mainEl.append(t)}
const lift=e=>{const h=e.closest(".hero-name");if(!h)return 0;return parseFloat(getComputedStyle(h).top)||0};
const put=(t,from,to,endDot)=>{const d=$(".dot",from),r=d.getBoundingClientRect(),m=mainEl.getBoundingClientRect(),top=r.top-m.top-lift(d),s=t===T2&&!T1.hidden?parseFloat(T1.style.getPropertyValue('--s')):r.height;let bottom;if(endDot){const q=$('.dot',endDot).getBoundingClientRect();bottom=q.bottom-m.top}else bottom=to.getBoundingClientRect().bottom-m.top;
 t.hidden=false;t.style.cssText=`top:${top}px;height:${bottom-top}px;left:${r.left-m.left+r.width/2}px;--s:${s}px;--hold:${t===T1?Math.min(top+m.top+scrollY,innerHeight*.52):123}px`;from.classList.add('ball');endDot?.classList.add('ball')};
const track=()=>{for(const e of $$('.mark'))e.classList.remove('ball');T1.hidden=T2.hidden=true;if(!body.matches('.home'))return;const B=$$('main>[data-block]').filter(b=>!b.hidden),id=b=>b.dataset.block,at=n=>B.find(b=>id(b)===n),after=(a,b)=>B.indexOf(b)-B.indexOf(a);
 const h=at('hero'),n=at('name'),p=at('projects'),g=at('goods'),st=at('story');if(h&&n&&h.dataset.layout==='original'&&n.dataset.layout==='original'&&st&&st.dataset.layout!=='stack'&&innerWidth>800&&after(h,st)===1&&after(st,n)===1)put(T1,$('.mark',h),0,$('.mark',n));
 if(p&&p.dataset.layout==='original'&&innerWidth>800)put(T2,$('.mark',p),g&&after(p,g)===1&&g.dataset.layout==='original'?$('.goods-a',g):p)};
const first=()=>{const b=$$('main>[data-block]').find(b=>!b.hidden);body.classList.toggle('nohero',body.matches('.home')&&b?.dataset.block!=='hero')};
const size=()=>{fit();first();track();lit();move();rail()};
/* ---------- slider ---------- */
const bar=$('.rail b'),nx=$('[data-next]'),pv=$('[data-prev]');function rail(){if(!goods)return;const m=goods.scrollWidth-goods.clientWidth,k=m>4?goods.scrollLeft/m:1;bar.style.width=`${Math.max(0,k)*100}%`;pv.disabled=goods.scrollLeft<4;nx.disabled=goods.scrollLeft>m-4}
if(goods){const step=d=>goods.scrollBy({left:d*(goods.children[1].offsetLeft-goods.children[0].offsetLeft),behavior:still?'auto':'smooth'});nx.onclick=()=>step(1);pv.onclick=()=>step(-1);goods.addEventListener('scroll',rail,{passive:true});
 let sx=null,sl,moved;goods.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'&&getComputedStyle(goods).overflowX==='auto'){sx=e.clientX;sl=goods.scrollLeft;moved=0}});addEventListener('pointermove',e=>{if(sx==null)return;moved=Math.max(moved,Math.abs(e.clientX-sx));if(moved>5){goods.classList.add('drag');goods.scrollLeft=sl-(e.clientX-sx)}});addEventListener('pointerup',()=>{if(sx!=null){sx=null;goods.classList.remove('drag')}});goods.addEventListener('click',e=>{if(moved>5){e.preventDefault();moved=0}},true)}
/* ---------- menu, contact panel, header ---------- */
const menu=$('#menu'),panel=$('#panel'),burger=$('header .burger'),pb=$('[data-panel]');let last;
const open=(el,b,on)=>{if(on){last=b;el.hidden=false;el.offsetHeight;el.classList.add('on');b.setAttribute('aria-expanded',true);if(el===menu)body.classList.add('lock');($('[data-shut]',el)).focus({preventScroll:true})}else if(el.classList.contains('on')){el.classList.remove('on');b.setAttribute('aria-expanded',false);body.classList.remove('lock');setTimeout(()=>{if(!el.classList.contains('on'))el.hidden=true},still?0:650);last?.focus({preventScroll:true})}};
burger.onclick=()=>open(menu,burger,true);pb.onclick=()=>open(panel,pb,!panel.classList.contains('on'));$('[data-shut]',menu).onclick=()=>open(menu,burger,false);$('[data-shut]',panel).onclick=()=>open(panel,pb,false);
addEventListener('keydown',e=>{if(e.key==='Escape'){open(menu,burger,false);open(panel,pb,false)}if(e.key==='Tab'&&menu.classList.contains('on')){const f=$$('a,button',menu),i=f.indexOf(document.activeElement);if(e.shiftKey&&i<=0){e.preventDefault();f.at(-1).focus()}else if(!e.shiftKey&&i===f.length-1){e.preventDefault();f[0].focus()}}});
document.addEventListener('click',e=>{if(panel.classList.contains('on')&&!panel.contains(e.target)&&!pb.contains(e.target))open(panel,pb,false)});
const here=location.pathname.split('/').pop()||'index.html';for(const a of $$('header .lk[href]'))if(a.getAttribute('href')===here)a.setAttribute('aria-current','page');
const top=$('header.top');let ly=scrollY;const head=()=>{const y=scrollY;if(Math.abs(y-ly)<4&&y>8)return;root.classList.toggle('down',y>90&&y>ly);root.classList.toggle('off',y>40);if(y>ly+30)open(panel,pb,false);ly=y};
let q=0;const tick=()=>{q=0;lit();move();head()};addEventListener('scroll',()=>{q||=requestAnimationFrame(tick)},{passive:true});
let rz;addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(size,60)});
document.addEventListener('kit:layout',()=>{rolls();size();setTimeout(size,250)});document.fonts.addEventListener?.('loadingdone',size);addEventListener('load',size);new ResizeObserver(()=>{clearTimeout(rz);rz=setTimeout(size,80)}).observe(mainEl);
/* ---------- workshop clock ---------- */
const ck=$('.clock time'),tock=()=>{ck.textContent=new Date().toLocaleTimeString('en-US',{hour:'2-digit',minute:'2-digit',second:'2-digit'}).replace(/:/g,' : ')};tock();setInterval(tock,1000);
/* ---------- opening: the dot drops, the name rises, the vase and photo arrive ---------- */
if(body.matches('.home')&&!still&&scrollY<10&&!body.matches('.nohero')&&!(Kit.state.order.index||Kit.state.hidden.length)){root.classList.add('intro');const go=()=>{size();root.classList.add('go')};Promise.race([document.fonts.ready.then(()=>new Promise(r=>setTimeout(r,150))),new Promise(r=>setTimeout(r,1200))]).then(go);setTimeout(()=>{root.classList.remove("intro","go");size()},4200)}
size()};
