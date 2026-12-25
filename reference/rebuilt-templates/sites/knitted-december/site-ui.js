// Everything that moves or is drawn from the list: knitted trees, falling stitches, the box that opens, the shelf. Uses Kit (../../kit/kit.js).
(()=>{const $=(q,e=document)=>e.querySelector(q),$$=(q,e=document)=>[...e.querySelectorAll(q)],root=document.documentElement,css=(e,n)=>getComputedStyle(e).getPropertyValue(n).trim(),dpr=()=>Math.min(2,devicePixelRatio||1);
const plain=e=>e.textContent.trim().replace(/\s+/g,' ');
const ST=new Path2D('M.6.7Q3 1 4 3.300 5 1 7.400.7V3.600Q7.100 6.400 4 7.400.9 6.400.6 3.600Z');
const stitch=(g,c,r,s=8)=>{g.save();g.translate(c*s,r*s);g.scale(s/8,s/8);g.fill(ST);g.restore()};const size8=e=>parseFloat(css(e,'--st'))||8;
const seen=(e,f,o={})=>new IntersectionObserver(([x])=>f(x.isIntersecting),o).observe(e);
const redraw=(f,...ev)=>{for(const v of ev)document.addEventListener(v,()=>requestAnimationFrame(f))};

/* ---- a tree, knitted row by row and pulled out again ---- */
const W=[1,3,1,3,5,7,5,7,9,11,13,9,11,13,15,17,13,15,17,19,21,3,3,7],holes=(r,c)=>r>3&&r<21&&(r%5===4?Math.abs(c-12)%4===2:r%5===1?Math.abs(c-12)%6===3:false);
const TREE=[];W.forEach((w,r)=>{for(let c=12-(w-1)/2;c<=12+(w-1)/2;c++)if(!holes(r,c))TREE.push([c,r])});
function tree(cv,on){const g=cv.getContext('2d'),night=cv.closest('.night'),R=W.length;cv.width=cv.height=400;let col,run,t0=0;
 const draw=(a,b)=>{g.setTransform(2,0,0,2,0,0);g.clearRect(0,0,200,200);g.fillStyle=col;for(const [c,r] of TREE)if(r>=a&&r<b)stitch(g,c,r)};
 // grows from the foot up, rests, and is pulled out from the foot up
 const step=t=>{const s=((t-t0)/1000)%6.4;if(s<1.8)draw(Math.ceil(R-s/1.8*R),R);else if(s<4.4)draw(0,R);else if(s<6)draw(0,Math.floor(R-(s-4.4)/1.6*R));else draw(0,0);run=on()?requestAnimationFrame(step):0};
 const paint=()=>{col=css(cv,night?'--night-tree':'--tree');if(!run)draw(0,R)};redraw(paint,'kit:paint');paint();if(!Kit.still)seen(cv,v=>{if(v&&!run){t0=performance.now()-1000;run=requestAnimationFrame(step)}else if(!v){cancelAnimationFrame(run);run=0;draw(0,R)}})}

/* ---- single pale stitches that fall one row at a time ---- */
function snow(sec){const cv=document.createElement('canvas');cv.className='snow';cv.setAttribute('aria-hidden','true');cv.dataset.noedit='';sec.prepend(cv);const g=cv.getContext('2d');let w,h,s=8,off=0,flakes=[],col,tm,vis=false,ox=0;
 const make=y=>({c:Math.floor(Math.random()*(w/s+2)),r:y??Math.floor(Math.random()*h/s),a:.25+Math.random()*.7,v:1+Math.floor(Math.random()*3)});
 const size=()=>{s=size8(sec);w=sec.offsetWidth;h=Math.min(sec.offsetHeight,Math.ceil(innerHeight/8)*8+8);if(!w||!h)return;const k=dpr();cv.width=w*k;cv.height=h*k;cv.style.width=w+'px';cv.style.height=h+'px';g.setTransform(k,0,0,k,0,0);ox=((w/2-s/2)%s+s)%s-s;col=css(sec,sec.classList.contains('night')?'--night-snow':'--snow');const n=Math.round(w*h/26000*8/s);flakes=Array.from({length:n},()=>make());draw()};
 const draw=()=>{g.clearRect(0,0,w,h);g.fillStyle=col;g.save();g.translate(ox,0);for(const f of flakes){g.globalAlpha=f.a*.8;stitch(g,f.c,f.r,s)}g.restore()};
 const place=()=>{const top=-sec.getBoundingClientRect().top,m=Math.max(0,Math.min(sec.offsetHeight-h,Math.floor(top/8)*8));if(m!==off){const d=(m-off)/s;off=m;cv.style.transform=`translateY(${m}px)`;const R=h/s;for(const f of flakes)f.r=(((f.r-d)%R)+R)%R;draw()}};
 let n=0;const tick=()=>{n++;for(const f of flakes)if(n%f.v===0){f.r++;if(f.r*s>h)Object.assign(f,make(0))}draw()};
 const go=()=>{clearInterval(tm);if(vis&&!Kit.still)tm=setInterval(tick,150)};
 seen(sec,v=>{vis=v;if(v)place();go()});new ResizeObserver(size).observe(sec);redraw(size,'kit:paint');addEventListener('scroll',()=>vis&&place(),{passive:true});size()}

/* ---- the name at the foot of the page, knitted ---- */
function wordmark(box){const p=$('p',box),cv=$('canvas',box),g=cv.getContext('2d');let cells=[],rows=0,st=8,run,shown=Kit.still?1:0;
 const measure=()=>{const w=box.offsetWidth,h=box.offsetHeight;if(!w||!h)return;st=size8(box);const C=Math.floor((Math.min(w,1386)-2*Math.min(32,w*.041))/st);rows=Math.floor((h-14)/st);if(C<1||rows<1||!plain(p).trim())return;const o=document.createElement('canvas'),q=4;o.width=C*q;o.height=rows*q;const c=o.getContext('2d',{willReadFrequently:true}),t=plain(p).toUpperCase();
  c.font=`200px ${css(box,'--word')}`;let n=[...t],gap=16,ws=n.map(x=>{const m=c.measureText(x);return[m.actualBoundingBoxLeft,m.actualBoundingBoxLeft+m.actualBoundingBoxRight]}),up=Math.max(...n.map(x=>c.measureText(x).actualBoundingBoxAscent)),dn=Math.max(0,...n.map(x=>c.measureText(x).actualBoundingBoxDescent)),sum=ws.reduce((a,x)=>a+x[1],0)+gap*(n.length-1);
  const sx=C*q/sum,sy=rows*q/(up+dn),k=Math.min(sx,sy*1.6),left=(C*q-sum*k)/2;c.translate(left,up*sy);c.scale(k,sy);c.lineWidth=3;let x=0;n.forEach((ch,i)=>{c.fillText(ch,x+ws[i][0],0);c.strokeText(ch,x+ws[i][0],0);x+=ws[i][1]+gap});
  const d=c.getImageData(0,0,o.width,o.height).data;cells=[];for(let r=0;r<rows;r++)for(let m=0;m<C;m++){let s=0;for(let y=0;y<q;y++)for(let z=0;z<q;z++)s+=d[((r*q+y)*o.width+m*q+z)*4+3];if(s/255/q/q>.42)cells.push([m,r])}
  const K=dpr();cv.width=w*K;cv.height=h*K;g.setTransform(K,0,0,K,0,0);const mid=((w/2-st/2)%st+st)%st;cells.dx=Math.floor((w-C*st)/2/st)*st+mid;draw()};
 const draw=()=>{const top=box.offsetTop,dy=(st-top%st)%st;g.clearRect(0,0,box.offsetWidth,box.offsetHeight);g.fillStyle=css(box,'--tree');g.globalAlpha=parseFloat(css(box,'--dim-word'))||1;g.save();g.translate(cells.dx||0,dy);const from=rows*(1-shown);for(const [c,r] of cells)if(r>=from)stitch(g,c,r,st);g.restore()};
 const grow=t=>{shown=Math.min(1,shown+.022);draw();if(shown<1)run=requestAnimationFrame(grow)};if(!Kit.still)seen(box,v=>{if(v&&shown<1&&!run)run=requestAnimationFrame(grow)},{threshold:.2});
 p.addEventListener('kit:text',measure);redraw(measure,'kit:paint','kit:layout');document.fonts?.addEventListener?.('loadingdone',measure);new ResizeObserver(measure).observe(box);measure()}

/* ---- the box: lids turn with the scroll, then one door lights up ---- */
function box(b){const lids=$$('.lid',b),btns=$$('.grid button',b),beam=$('.beam',b),cv=$('.dust',b),g=cv.getContext('2d');let ready=false,run,now=-1,tm;
 const front=document.createElement('div');front.className='front';front.setAttribute('aria-hidden','true');front.innerHTML='<b></b>';beam.after(front);
 const light=n=>{const d=btns.find(x=>+x.dataset.door===n)||btns.at(-1);btns.forEach(x=>{x.classList.toggle('on',x===d);x.setAttribute('aria-pressed',x===d)});const s=d.style;front.style.cssText=`left:${s.left};top:${s.top};width:${s.width};height:${s.height}`;$('b',front).textContent=d.textContent;const l=parseFloat(s.left),w=parseFloat(s.width),t=Math.max(26,parseFloat(s.top));beam.style.setProperty('--x0',l+'%');beam.style.setProperty('--x1',l+w+'%');beam.style.setProperty('--y',t+'%');b.classList.add('lit')};
 btns.forEach(x=>x.addEventListener('click',()=>light(+x.dataset.door)));
 /* the lids turn 125 degrees, or less when the screen is narrow, so the whole open box stays about 6 px inside it */
 let end=125;const fit=()=>{const r=b.getBoundingClientRect(),h=r.width/2,P=parseFloat(getComputedStyle(b).perspective)||1337,m=r.left+h,room=Math.min(m,document.documentElement.clientWidth-m)-6;if(!h)return;end=125;const reach=d=>{const t=d*Math.PI/180;return h*(1-Math.cos(t))*P/(P-h*Math.sin(t))};while(end>90&&reach(end)>room)end-=.5;now=-1};
 const turn=p=>{if(p===now)return;now=p;const e=p<.5?2*p*p:1-(2-2*p)**2/2,a=e*end;b.style.setProperty('--turn',-a+'deg');b.style.setProperty('--dark',Math.sin(Math.min(90,a)*Math.PI/180)*.42);b.style.setProperty('--dark2',.12+Math.max(0,1-(a-90)/35)*(.14+.31*(end-90)/35));clearTimeout(tm);if(p>=1&&!ready)tm=setTimeout(()=>{ready=true;light(20)},1000)};
 const roll=()=>{const r=b.getBoundingClientRect();if(!r.width)return;const v=innerHeight,slim=innerWidth<=800,a=v*(slim?.78:.69),z=v*(slim?.5:.36);turn(Math.round(Math.max(0,Math.min(1,(a-r.top)/(a-z)))*500)/500)};
 if(Kit.still){const all=()=>{fit();turn(1);clearTimeout(tm)};new ResizeObserver(all).observe(b);redraw(all,'kit:layout');all();ready=true;light(20)}else{const again=()=>{fit();roll()};addEventListener('scroll',roll,{passive:true});addEventListener('resize',again);redraw(again,'kit:layout');again();
  const S=Array.from({length:26},()=>({x:Math.random(),y:Math.random(),v:.0006+Math.random()*.0012,r:.6+Math.random()*1.100}));const dust=()=>{const w=cv.clientWidth,k=dpr();if(cv.width!==w*k){cv.width=cv.height=w*k}g.setTransform(k,0,0,k,0,0);g.clearRect(0,0,w,w);if(b.classList.contains('lit')){g.fillStyle=css(b,'--btn');for(const s of S){s.y-=s.v;if(s.y<.1){s.y=.84;s.x=.34+Math.random()*.32}g.globalAlpha=Math.min(1,(s.y-.1)*2);g.beginPath();g.arc((s.x+Math.sin(s.y*9+s.r)*.04)*w,s.y*w,s.r,0,7);g.fill()}}run=requestAnimationFrame(dust)};seen(b,v=>{cancelAnimationFrame(run);if(v)run=requestAnimationFrame(dust)})}}

/* ---- running line ---- */
function ticker(t){const run=$('.run',t),ul=$('ul',run);const draw=()=>{$$('[data-copy]',t).forEach(e=>e.remove());const one=ul.innerHTML.replace(/ data-text(="")?| contenteditable="[^"]*"/g,''),n=Math.ceil(innerWidth/Math.max(200,ul.offsetWidth))+1;for(let i=1;i<n*2;i++){const c=document.createElement('ul');c.dataset.copy='';c.setAttribute('aria-hidden','true');c.dataset.noedit='';c.innerHTML=one;run.append(c)}};t.addEventListener('kit:text',draw);draw();document.fonts?.addEventListener?.('loadingdone',draw)}

/* ---- pictures and ticket lean towards the pointer ---- */
const lean=(e,t,deg)=>{e.addEventListener('pointermove',v=>{if(v.pointerType!=='mouse'||Kit.still)return;const r=e.getBoundingClientRect(),x=(v.clientX-r.left)/r.width,y=(v.clientY-r.top)/r.height,s=t.style;s.setProperty('--ry',(x-.5)*deg+'deg');s.setProperty('--rx',(.5-y)*deg+'deg');s.setProperty('--mx',(.5-x)*2.500+'%');s.setProperty('--my',(.5-y)*2.500+'%');s.setProperty('--gx',x*100+'%');s.setProperty('--gy',y*100+'%');s.setProperty('--sx',(x-.5)*70+'%')});e.addEventListener('pointerleave',()=>['--rx','--ry','--mx','--my','--sx'].forEach(p=>t.style.removeProperty(p)))};

/* ---- shelf ---- */
const url=it=>'item.html?id='+it.id,cost=it=>it.price==null?'Price on request':Kit.money(it.price);
const good=it=>`<li${it.soldOut?' class="out"':''}><div class="pic">${Kit.img(it.img,'')}${it.soldOut?'<span class="flag">Doors closed</span>':it.action==='preorder'?`<span class="flag">Ready ${Kit.esc(it.ready)}</span>`:''}</div><h3><a href="${url(it)}">${Kit.esc(it.name)}</a></h3><p>${Kit.esc(it.note)}</p><p class="cost">${cost(it)}</p>${Kit.button(it,'btn')}</li>`;

window.DoorsReady=Kit=>{const q=Kit.q;
 for(const l of $$('[data-list]')){if(l.dataset.list==='more'){const me=Kit.item(q.get('id'))||Kit.items[0];l.innerHTML=[...Kit.items.filter(i=>i!==me&&i.kind===me.kind),...Kit.items.filter(i=>i.kind!==me.kind)].slice(0,4).map(good).join('')}
  else{let k=Kit.S.kinds.some(x=>x.id===q.get('kind'))?q.get('kind'):'';const chips=$('[data-kinds]'),draw=()=>{chips.innerHTML=Kit.S.kinds.map(x=>`<button class="btn" type="button" data-k="${x.id}" aria-pressed="${x.id===k}">${x.name}</button>`).join('');l.innerHTML=Kit.items.filter(i=>!k||i.kind===k).map(good).join('');leanAll(l)};chips.addEventListener('click',e=>{const b=e.target.closest('[data-k]');if(b){k=b.dataset.k;draw();$(`[data-k="${k}"]`,chips).focus()}});draw()}}
 const one=$('[data-item]');if(one){const it=Kit.item(q.get('id'))||Kit.items[0],a=Kit.actOf(it);document.title=it.name+' | Nalar';
  const pick=(it.options||[]).map((o,i)=>`<fieldset class="pick"><legend>${Kit.esc(o.name)}</legend><div>${o.values.map((v,j)=>`<label><input type="radio" name="o${i}" value="${Kit.esc(v)}"${j?'':' checked'}><span>${Kit.esc(v)}</span></label>`).join('')}</div></fieldset>`).join('');
  one.innerHTML=`<div class="duo"><div class="pic">${Kit.img(it.img,it.name)}${it.soldOut?'<span class="flag">Doors closed</span>':''}</div><div class="tells"><h1 class="hl"><span class="script">${it.kind==='pack'?'Just the':'Open up'}</span><span class="big">${Kit.esc(it.name)}</span></h1><p class="cost">${cost(it)}</p><p>${Kit.esc(it.text)}</p>${a==='buy'?pick+`<div class="buy"><div class="k-step"><button type="button" data-step="-1" aria-label="Less">−</button><input inputmode="numeric" value="1" aria-label="How many"><button type="button" data-step="1" aria-label="More">+</button></div><button class="btn" type="button" data-add="${it.id}">Add to cart</button></div>`:`<div class="buy">${Kit.button(it,'btn')}</div>`}
  <dl class="facts"><div><dt>What it is</dt><dd>${Kit.esc(it.note)}</dd></div><div><dt>How it comes</dt><dd>${it.id==='printed'?'A real box, by courier or picked up. Write the size and weight here.':'As a link in chat, once the shop confirms the order.'}</dd></div>${it.ready?`<div><dt>Ready</dt><dd>${Kit.esc(it.ready)}</dd></div>`:''}<div><dt>Licence</dt><dd>Write here what the buyer may do with the files.</dd></div></dl><p class="go"><a href="item.html?id=present">Give a box</a> <a data-act="trade">Order for a team</a></p></div></div>`;
  const add=$('[data-add]',one),n=$('.buy .k-step input',one),sync=()=>{if(add){add.dataset.opt=$$('.pick :checked',one).map(e=>e.value).join(', ');add.dataset.n=Math.max(1,Math.min(99,parseInt(n.value)||1))}};one.addEventListener('change',sync);one.addEventListener('input',sync);one.addEventListener('click',()=>setTimeout(sync));sync()}
 function leanAll(b){$$('.pic',b).forEach(e=>lean(e,e,9))}leanAll(document);$$('.tilt').forEach(e=>lean(e,$('.gold-card',e),14));
 /* the short form on the home page puts one box in the cart and carries the name along */
 const f=$('.almost');f?.addEventListener('submit',e=>{e.preventDefault();const n=f.elements.name.value.trim(),p=f.elements.phone.value.trim(),bad=!n?['name','Add your name.']:p.replace(/\D/g,'').length<8?['phone','Add a number we can write to.']:null;$('.err',f).textContent=bad?bad[1]:'';if(bad)return f.elements[bad[0]].focus();try{sessionStorage.setItem('knitteddecember-buyer',JSON.stringify({name:n,phone:p}))}catch{}if(!Kit.Cart.get().some(l=>l.id==='box'))Kit.Cart.add('box');location.href='cart.html'});
 const cart=$('[data-kit=cart]'),fill=$('[data-kit=cart] form');if(fill)try{const b=JSON.parse(sessionStorage.getItem('knitteddecember-buyer'));for(const k in b||{})if(fill.elements[k]&&!fill.elements[k].value)fill.elements[k].value=b[k]}catch{}
 /* a box that is only a link needs no address, no pick-up and no cash at the door. The kit draws the cart again after every change, so this runs again too */
 if(cart){const byLink=()=>{const f=$('form',cart);if(!f||Kit.Cart.get().some(l=>Kit.item(l.id).post))return;const how=$$('[name=how]',f);how.forEach((e,i)=>e.checked=!i);how[0].value='As a link in chat';$('[data-f=how]',f).hidden=$('[data-f=address]',f).hidden=true;
   $('[data-f=phone] label',f).textContent='Chat number, so we can send the link';const cash=$$('[name=pay]',f).find(e=>/cash/i.test(e.value));if(cash){const was=cash.checked,t=cash.closest('.k-tile');t.replaceWith();if(was)$('[name=pay]',f).checked=true}
   const p=document.createElement('p');p.className='by-link';p.textContent='Your order comes as a link in chat, so we need no address.';f.prepend(p)};byLink();new MutationObserver(byLink).observe(cart,{childList:true})}
 /* from last year's box: that answer is already picked */
 if(root.dataset.act==='notify'&&q.get('item')==='last'){const l=$$('[name=about]').at(-1);if(l)l.checked=true}
 /* on other pages, or when the order card is hidden, the main button goes to the shelf */
 const goal=()=>{const c=$('#checkout'),ok=!$('main .hero')||c&&!c.hidden;for(const e of $$('[data-main]'))if(/#checkout$/.test(e.getAttribute('href')||'')&&!ok)e.setAttribute('href','list.html')};
 const first=()=>{const s=$('main').matches('.torn')?$('main'):$$('main>[data-block]').find(e=>!e.hidden);root.classList.toggle('tearfirst',!!s?.matches('.torn'));goal()};document.addEventListener('kit:layout',first);
 $$('.ticker').forEach(ticker);$$('[data-tree]').forEach(c=>{let v=false;seen(c,x=>v=x);tree(c,()=>v)});$$('[data-snow]').forEach(snow);$$('.wordmark').forEach(wordmark);$$('.boxx').forEach(box);
 /* a link to one question opens it */
 const ask=()=>{const d=location.hash.length>1&&document.getElementById(location.hash.slice(1));if(d?.matches?.('details'))d.open=true};addEventListener('hashchange',ask);document.addEventListener('click',e=>e.target.closest?.('a[href*="#"]')&&setTimeout(ask));ask();
 /* short bar once the big menu is gone */
 const bar=$('.bar'),up=()=>{const v=scrollY>320;bar.classList.toggle('on',v);bar.inert=!v};addEventListener('scroll',up,{passive:true});up();
 const sh=$('.sheet'),rest=$$('body>:not(.sheet):not(script)');let from;const menu=v=>{sh.hidden=!v;$$('.menu').forEach(m=>m.setAttribute('aria-expanded',v));rest.forEach(e=>e.inert=v);document.body.style.overflow=v?'hidden':'';if(v)$('.shut').focus();else{up();from?.focus()}};$$('.menu').forEach(m=>m.addEventListener('click',()=>{from=m;menu(true)}));$('.shut').addEventListener('click',()=>menu(false));sh.addEventListener('click',e=>e.target.closest('a')&&menu(false));sh.addEventListener('keydown',e=>e.key==='Escape'&&menu(false));matchMedia('(min-width:801px)').addEventListener('change',e=>e.matches&&!sh.hidden&&menu(false));
 /* the still pictures inside the big picture: they play once and the first picture comes back */
 const fig=$('.film figure');if(fig){const reel=$('.reel',fig),b=$('.play',fig),M=Kit.S.morning;let tm,on=false;
  const stop=()=>{clearTimeout(tm);on=false;fig.classList.remove('playing');$$('.shot',reel).forEach(s=>s.classList.remove('on','off'))};
  const show=i=>{const s=$$('.shot',reel);if(i>=s.length)return stop();s.forEach((e,j)=>{e.classList.toggle('off',j===i-1);e.classList.toggle('on',j===i)});tm=setTimeout(()=>show(i+1),3700)};
  b.addEventListener('click',async()=>{if(on)return stop();on=true;if(!reel.children.length)reel.innerHTML=M.map(m=>`<div class="shot${m.near?' near':''}"${m.near?` style="--near:${m.near}"`:''}><img src="${m.img}" alt=""><span class="chip">${Kit.esc(m.words)}</span></div>`).join('');
   await Promise.all($$('img',reel).map(i=>i.decode().catch(()=>{})));if(!on)return;fig.classList.add('playing');show(0)});
  seen(fig,v=>{if(!v&&on)stop()});fig.addEventListener('keydown',e=>e.key==='Escape'&&on&&stop())}
 /* oval pictures */
 const ov=$('.oval');if(ov){const im=$$('img',ov),b=$('.pause',ov);let i=0,play=!Kit.still,vis=false;const set=v=>{play=v;b.classList.toggle('off',!v);b.setAttribute('aria-label',v?'Pause the pictures':'Play the pictures');im.forEach(x=>x.style.animationPlayState=v?'':'paused')};set(play);b.addEventListener('click',()=>{set(!play);if(play)go()});const go=()=>{im[i].classList.remove('on');i=(i+1)%im.length;im[i].classList.add('on')};seen(ov,v=>vis=v);setInterval(()=>play&&vis&&!root.classList.contains('k-edit')&&go(),4200)}
 if(!Kit.still&&'IntersectionObserver'in window){root.classList.add('moves');$$('.tilt,.sheet-card,.postcard .card,.makers,.qs').forEach(e=>e.classList.add('up'));const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});$$('.hl,.up').forEach(e=>io.observe(e))}
}})();
