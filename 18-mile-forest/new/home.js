{
const {$,d,esc,url}=Mile;
[$('prog')].forEach(r=>r.innerHTML='<i></i>'.repeat(18));
$('menu').onclick=()=>$('menu').setAttribute('aria-expanded',$('nav').classList.toggle('open'));$('nav').onclick=()=>{$('nav').classList.remove('open');$('menu').setAttribute('aria-expanded',false)};

/* retreats: same calendar and opening rule as the sign-up page, whose trial date is 12 January 2027 */
const M=['ဇန်နဝါရီ','ဖေဖော်ဝါရီ','မတ်','ဧပြီ','မေ','ဇွန်','ဇူလိုင်','ဩဂုတ်','စက်တင်ဘာ','အောက်တိုဘာ','နိုဝင်ဘာ','ဒီဇင်ဘာ'],K={n:'ယောဂီသစ်',o:'ယောဂီဟောင်း',b:'ယောဂီသစ်၊ ယောဂီဟောင်း'};
const day=(x,n)=>{const e=new Date(x+'T00:00Z');e.setUTCDate(e.getUTCDate()+n);return e.toISOString().slice(0,10)};
const R='0108n 0122n 0212o 0226n 0312n 0326o 0412b 0507n 0521n 0604o 0618n 0709n 0723o 0806n 0820n 0903o 0917n 1008n 1022o 1105n 1119n 1203o 1217n'.split(' ').map((s,i)=>{const a=`2027-${s.slice(0,2)}-${s.slice(2,4)}`;return{no:82+i,a,b:day(a,s[4]==='b'?5:2),k:s[4]}});
R.forEach((r,i)=>{let x=i?day(R[i-1].b,1):'2026-12-22';while(new Date(x).getUTCDay()!==2)x=day(x,1);r.open=x});
const now=new Date(Date.now()+6.5*36e5).toISOString().slice(0,10),T=now>'2027-01-12'?now:'2027-01-12',dd=x=>d(+x.slice(8)),mo=x=>M[x.slice(5,7)-1],ok=r=>r.a>T&&r.open<=T,su=r=>`../sign-up/?preview&r=${r.no}`;
const nx=R.find(ok)||R.find(r=>r.a>T);
$('next').innerHTML=nx?`<b>(${d(nx.no)}) ကြိမ်မြောက် တရားစခန်း</b><span>၂၀၂၇ ${mo(nx.a)} ${dd(nx.a)} မှ ${dd(nx.b)}</span><span>${K[nx.k]}</span>${ok(nx)?`<a href="${su(nx)}">စာရင်းပေးရန်</a>`:`<span>${mo(nx.open)} ${dd(nx.open)}၊ မနက် ၉ နာရီတွင် စာရင်းဖွင့်မည်</span>`}`:'';
$('year').innerHTML=M.map((m,i)=>`<div><h3>${m}</h3>${R.filter(r=>+r.a.slice(5,7)===i+1).map(r=>`<button data-r="${r.no}" class="${r.a<=T?'past':ok(r)?'now':''}" aria-label="${m} ${dd(r.a)} မှ ${dd(r.b)}"><i class="${r.k}"></i>${dd(r.a)} – ${dd(r.b)}</button>`).join('')}</div>`).join('');
/* a small card appears after a short pause over a date, or at once on a tap */
const tip=$('tip');let wait,hold;
function showTip(b){const r=R.find(r=>r.no===+b.dataset.r),q=b.getBoundingClientRect();tip.innerHTML=`<b>(${d(r.no)}) ကြိမ်မြောက် တရားစခန်း</b><span>၂၀၂၇ ${mo(r.a)} ${dd(r.a)} မှ ${dd(r.b)}</span><span>${K[r.k]}</span>${r.a<=T?'':ok(r)?`<a href="${su(r)}">စာရင်းပေးရန်</a>`:`<span>${mo(r.open)} ${dd(r.open)}၊ မနက် ၉ နာရီတွင် စာရင်းဖွင့်မည်</span>`}`;tip.style.left=Math.max(10,Math.min(innerWidth-tip.offsetWidth-10,q.left-14))+'px';const up=q.top>tip.offsetHeight+16;tip.style.top=(up?q.top-tip.offsetHeight-8:q.bottom+8)+'px';tip.classList.add('on')}
const hideTip=()=>{clearTimeout(wait);hold=setTimeout(()=>tip.classList.remove('on'),220)},keep=()=>clearTimeout(hold);
$('year').addEventListener('pointerover',e=>{const b=e.target.closest('[data-r]');if(!b||e.pointerType==='touch')return;keep();clearTimeout(wait);wait=setTimeout(()=>showTip(b),tip.classList.contains('on')?60:240)});$('year').addEventListener('pointerleave',hideTip);
$('year').onclick=e=>{const b=e.target.closest('[data-r]');if(b){keep();clearTimeout(wait);showTip(b)}};tip.onpointerenter=keep;tip.onpointerleave=hideTip;addEventListener('scroll',()=>tip.classList.remove('on'),{passive:true});document.addEventListener('click',e=>{if(!e.target.closest('#tip,[data-r]'))tip.classList.remove('on')});

/* life story chapter titles as on the official page; every one opens the book */
$('toc').innerHTML=['တရားအစ မသာက','မွေးရပ်ဌာနီ','ပြုခဲ့သမျှ ပြန်ရကြသည်','တောင်းတခွင့်မရှိသောကံ','မိမိ၏မိသားစုကို သတ်ဖြတ်နေကြခြင်းသာ','အကြောင်းပြခွင့်မရှိသော အပါယ်ဘုံ'].map((t,i)=>`<li><button data-read="life" data-ch="${i}"><span>${d(i+1)}</span>${t}</button></li>`).join('')+'<li><button data-read="life">အခန်း ၁၇၂ ခန်း ဖတ်ရန်</button></li>';

/* talks on the page: pressing one starts the radio */
let sel=142;const row=(x,on)=>`<li><button data-t="${x.id}" aria-pressed="${on}"><span>${esc(x.t)}</span><span>${on&&Mile.radio.playing()?'နာယူနေသည်':Mile.radio.left(x.id)||'နာယူရန်'}</span></button></li>`;
function talks(){const D=Mile.D;if(!D)return;const y=$('talks').scrollTop;$('series').innerHTML=D.filter(s=>s.talks.length>2).slice(0,11).map(s=>`<li><button data-s="${s.id}" aria-pressed="${s.id===sel}"><span>${esc(s.name)}</span><span>${d(s.talks.length)}</span></button></li>`).join('');const s=D.find(s=>s.id===sel);$('sname').textContent=s.name;$('talks').innerHTML=s.talks.map(x=>row(x,Mile.radio.now()?.id===x.id)).join('');$('talks').scrollTop=y}
$('series').onclick=e=>{const b=e.target.closest('[data-s]');if(b){sel=+b.dataset.s;$('talks').scrollTop=0;talks();$('talks').classList.remove('in2');void $('talks').offsetWidth;$('talks').classList.add('in2')}};
$('talks').onclick=e=>{const b=e.target.closest('[data-t]');if(b)Mile.radio.toggle(+b.dataset.t)};
Mile.on('radio',talks);
Mile.ready.then(()=>{talks();mine();$('blist').innerHTML=Mile.books.map((b,i)=>{const k=i===5?'life':Mile.reader.has(i)?'b'+i:'',im=`<span class="cv"><img src="img/b${i}.webp" alt="" loading="lazy" width="177" height="250"></span>${esc(b[0])}`;return`<li>${k?`<button data-read="${k}">${im}<small>စာအုပ်ဖွင့်ရန်</small></button>`:`<a href="${esc(url(b[1]))}" target="_blank" rel="noopener">${im}<small>PDF</small></a>`}</li>`}).join('');reveal()}).catch(()=>{$('series').innerHTML='<li>အင်တာနက်ကို စစ်ဆေးပါ။</li>'});

/* what this visitor was listening to and reading, kept only on this device */
function mine(){const a=Mile.radio.last(),b=Mile.reader.last(),box=$('mine');box.hidden=!a&&!b;if(!a&&!b)return;
box.innerHTML=`<div class="hd"><h2>ဆက်လက် နာယူ၊ ဖတ်ရှုရန်</h2><button class="lk" id="wipe">မှတ်တမ်း ဖျက်ရန်</button></div><div class="cont">${a?`<button data-res><img src="${a.art}" alt=""><span><small>${esc(a.s)}</small><b>${esc(a.t)}</b><em>${a.at}</em><i style="--p:${a.p}"></i></span></button>`:''}${b?`<button data-read="${b.book}"><img src="${b.cover}" alt=""><span><small>${esc(b.title)}</small><b>${esc(b.label)}</b><em>${b.at}</em><i style="--p:${b.p}"></i></span></button>`:''}</div>`}
Mile.on('saved',mine);
$('mine').onclick=e=>{if(e.target.closest('[data-res]'))Mile.radio.resume();const w=e.target.closest('#wipe');if(w){if(w.dataset.sure){Mile.wipe()}else{w.dataset.sure=1;w.textContent='သေချာပါသည်၊ ဖျက်ပါ'}}};
document.addEventListener('click',e=>{const r=e.target.closest('[data-read]');if(r)return Mile.reader.open(r.dataset.read,r.dataset.ch);const q=e.target.closest('[data-radio]');if(q)Mile.radio.open(q.dataset.radio)});

/* gentle arrival of each part as it scrolls in, and a header that steps aside while reading down */
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const io='IntersectionObserver'in window&&!calm?new IntersectionObserver(l=>l.forEach(x=>{if(x.isIntersecting){x.target.classList.add('seen');io.unobserve(x.target)}}),{rootMargin:'0px 0px -7% 0px'}):null;
function reveal(){if(io)document.querySelectorAll('.work>div,.year>div,.life>img,.life .in,.talks>*,.books li,.pics img,.place>*').forEach(x=>{if(x.classList.contains('rise'))return;x.classList.add('rise');x.style.setProperty('--i',[...x.parentNode.children].indexOf(x)%9);io.observe(x)})}
reveal();let py=0;addEventListener('scroll',()=>{const y=scrollY;if(Math.abs(y-py)<6)return;document.body.classList.toggle('down',y>py&&y>200&&!$('nav').classList.contains('open'));py=y},{passive:true});

/* photos open from where they stand */
const look=$('look'),pics=[...document.querySelectorAll('.pics img')],big=look.querySelector('img');let pi=0;
function pic(i,from){pi=(i+pics.length)%pics.length;big.src=pics[pi].src;big.alt=pics[pi].alt;look.querySelector('p').textContent=pics[pi].alt;const go=()=>{if(calm)return;const a=from?.getBoundingClientRect(),z=big.getBoundingClientRect();big.animate(a?[{transform:`translate(${a.x+a.width/2-z.x-z.width/2}px,${a.y+a.height/2-z.y-z.height/2}px) scale(${a.height/z.height})`},{transform:'none'}]:[{opacity:0,transform:'scale(.97)'},{opacity:1,transform:'none'}],{duration:a?480:260,easing:'cubic-bezier(.2,.8,.2,1)'})};big.complete?go():big.onload=()=>{big.onload=null;go()}}
pics.forEach((p,i)=>{p.tabIndex=0;p.setAttribute('role','button');p.onclick=()=>{look.showModal();Mile.layer(look,()=>look.close());pic(i,p)};p.onkeydown=e=>{if(e.key==='Enter')p.click()}});
$('lp').onclick=()=>pic(pi-1);$('ln').onclick=()=>pic(pi+1);$('lx').onclick=()=>Mile.back();look.oncancel=e=>{e.preventDefault();Mile.back()};look.onclick=e=>{if(e.target===look)Mile.back()};look.onkeydown=e=>{if(e.key==='ArrowLeft')pic(pi-1);if(e.key==='ArrowRight')pic(pi+1)};

/* 18 minutes: a bell, the Sayadaw's 16.6-minute anapana talk, silence, and a bell at the 18th milestone */
const VOICE=url('audios/usa-oct-21/102_အာနာပါန+ကမ္မဌာန်း.mp3'),SCENE=['mist','line','river','rows','platform','road'],room=$('room'),ph=room.querySelectorAll('.ph'),posts=$('prog').children;
let ac,t0,tick,vo,shown,lock,said,start;
function bell(at=0){ac??=new(window.AudioContext||window.webkitAudioContext)();ac.resume();const t=ac.currentTime+at;[[1,.34,9],[2.01,.2,7],[2.76,.14,5],[4.1,.09,3],[5.43,.05,1.8]].forEach(([f,g,s])=>{const o=ac.createOscillator(),a=ac.createGain();o.frequency.value=196*f;a.gain.setValueAtTime(0,t);a.gain.linearRampToValueAtTime(g,t+.012);a.gain.exponentialRampToValueAtTime(.0001,t+s);o.connect(a).connect(ac.destination);o.start(t);o.stop(t+s)})}
const voice=on=>{$('voice').setAttribute('aria-pressed',on);$('voice').textContent=on?'တိတ်ဆိတ်စွာ ထိုင်ရန်':'တရားတော်ဖြင့် ထိုင်ရန်';if(vo)vo.muted=!on};
function scene(n){if(n===shown)return;shown=n;const a=ph[n%2],b=ph[1-n%2];a.style.backgroundImage=`url(img/${SCENE[n]}.webp)`;a.style.setProperty('--lit',.4+n*.11);a.classList.add('on');b.classList.remove('on');if(SCENE[n+1])new Image().src=`img/${SCENE[n+1]}.webp`}
function beat(){const s=(Date.now()-t0)/1000,m=Math.min(18,Math.floor(s/60));[...posts].forEach((p,i)=>p.classList.toggle('done',i<m));$('prog').setAttribute('aria-valuenow',m);scene(Math.min(5,Math.floor(m/3)));if(s>12&&said===0){said=1;$('mid').textContent=''}
  if(m===18&&said<2){said=2;[0,5,10].forEach(bell);$('mid').textContent=document.querySelector('h1').textContent;$('voice').hidden=true;clearInterval(tick);lock?.release?.().catch(()=>{});lock=null}}
$('sit').onclick=()=>{Mile.radio.pause();room.showModal();Mile.layer(room,()=>room.close());shown=-1;said=0;t0=Date.now();$('voice').hidden=false;$('mid').textContent='အာနာပါန ကမ္မဌာန်း';ph.forEach(p=>p.classList.remove('on'));bell();vo=new Audio(VOICE);vo.volume=0;vo.play().catch(()=>{});vo.pause();vo.volume=1;const v=vo;start=setTimeout(()=>{if(room.open)v.play().catch(()=>{})},7000);voice(true);beat();tick=setInterval(beat,500);navigator.wakeLock?.request('screen').then(x=>room.open?lock=x:x.release()).catch(()=>{})};
$('voice').onclick=()=>voice($('voice').getAttribute('aria-pressed')!=='true');$('leave').onclick=()=>Mile.back();room.oncancel=e=>{e.preventDefault();Mile.back()};
room.onclose=()=>{clearInterval(tick);clearTimeout(start);vo?.pause();vo=null;ac?.close();ac=null;lock?.release?.().catch(()=>{});lock=null;$('sit').focus({preventScroll:true})};
}
