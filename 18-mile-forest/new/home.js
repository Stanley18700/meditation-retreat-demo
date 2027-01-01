{
const $=i=>document.getElementById(i),MD='၀၁၂၃၄၅၆၇၈၉',d=n=>String(n).replace(/\d/g,x=>MD[x]),esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const CDN='https://18milecdn.myanmarseo.com/file/18mile-cdn/',url=p=>p.startsWith('http')?p:CDN+encodeURI(p).replace(/#/g,'%23').replace(/\?/g,'%3F').replace(/%252B/g,'%2B');
document.querySelectorAll('.road').forEach(r=>r.innerHTML='<i></i>'.repeat(18));
$('menu').onclick=()=>$('menu').setAttribute('aria-expanded',$('nav').classList.toggle('open'));$('nav').onclick=()=>{$('nav').classList.remove('open');$('menu').setAttribute('aria-expanded',false)};

/* retreats: same calendar and opening rule as the sign-up page, whose trial date is 12 January 2027 */
const M=['ဇန်နဝါရီ','ဖေဖော်ဝါရီ','မတ်','ဧပြီ','မေ','ဇွန်','ဇူလိုင်','ဩဂုတ်','စက်တင်ဘာ','အောက်တိုဘာ','နိုဝင်ဘာ','ဒီဇင်ဘာ'],K={n:'ယောဂီသစ်',o:'ယောဂီဟောင်း',b:'ယောဂီသစ်၊ ယောဂီဟောင်း'};
const day=(x,n)=>{const e=new Date(x+'T00:00Z');e.setUTCDate(e.getUTCDate()+n);return e.toISOString().slice(0,10)};
const R='0108n 0122n 0212o 0226n 0312n 0326o 0412b 0507n 0521n 0604o 0618n 0709n 0723o 0806n 0820n 0903o 0917n 1008n 1022o 1105n 1119n 1203o 1217n'.split(' ').map((s,i)=>{const a=`2027-${s.slice(0,2)}-${s.slice(2,4)}`;return{no:82+i,a,b:day(a,s[4]==='b'?5:2),k:s[4]}});
R.forEach((r,i)=>{let x=i?day(R[i-1].b,1):'2026-12-22';while(new Date(x).getUTCDay()!==2)x=day(x,1);r.open=x});
const now=new Date(Date.now()+6.5*36e5).toISOString().slice(0,10),T=now>'2027-01-12'?now:'2027-01-12',dd=x=>d(+x.slice(8)),mo=x=>M[x.slice(5,7)-1],ok=r=>r.a>T&&r.open<=T,su=r=>`../sign-up/?preview&r=${r.no}`;
const nx=R.find(ok)||R.find(r=>r.a>T);
$('next').innerHTML=nx?`<b>(${d(nx.no)}) ကြိမ်မြောက် တရားစခန်း</b><span>၂၀၂၇ ${mo(nx.a)} ${dd(nx.a)} မှ ${dd(nx.b)}</span><span>${K[nx.k]}</span>${ok(nx)?`<a href="${su(nx)}">စာရင်းပေးရန်</a>`:`<span>${mo(nx.open)} ${dd(nx.open)}၊ မနက် ၉ နာရီတွင် စာရင်းဖွင့်မည်</span>`}`:'';
$('year').innerHTML=M.map((m,i)=>`<div><h3>${m}</h3>${R.filter(r=>+r.a.slice(5,7)===i+1).map(r=>{const t=`<i class="${r.k}"></i>${dd(r.a)} – ${dd(r.b)}`;return ok(r)?`<a href="${su(r)}" aria-label="${m} ${dd(r.a)} စာရင်းပေးရန်">${t}</a>`:`<p class="${r.a<=T?'past':''}" title="${K[r.k]}">${t}</p>`}).join('')}</div>`).join('');

/* life story: chapter titles as on the official page */
$('toc').innerHTML=['တရားအစ မသာက','မွေးရပ်ဌာနီ','ပြုခဲ့သမျှ ပြန်ရကြသည်','တောင်းတခွင့်မရှိသောကံ','မိမိ၏မိသားစုကို သတ်ဖြတ်နေကြခြင်းသာ','အကြောင်းပြခွင့်မရှိသော အပါယ်ဘုံ'].map((t,i)=>`<li><a href="../?preview#life/${i+1}"><span>${d(i+1)}</span>${t}</a></li>`).join('')+'<li><a href="../?preview#life">အခန်း ၁၇၂ ခန်း</a></li>';

/* talks and books */
const au=new Audio();au.preload='none';let D,cur,sel=142;
const clock=s=>{s=Math.floor(s||0);return d(Math.floor(s/60)+':'+String(s%60).padStart(2,'0'))};
const talk=(s,x)=>({id:x[0],t:x[1],u:url(/^(http|audios\/|18mileforest\/)/.test(x[2])?x[2]:s[2]+x[2])});
function talks(){const s=D.audio.find(s=>s[0]===sel);$('series').innerHTML=D.audio.filter(s=>s[3].length>2).slice(0,11).map(s=>`<li><button data-s="${s[0]}" aria-pressed="${s[0]===sel}"><span>${esc(s[1])}</span><span>${d(s[3].length)}</span></button></li>`).join('');$('sname').textContent=s[1];$('talks').innerHTML=s[3].map(x=>`<li><button data-t="${x[0]}" aria-pressed="${cur?.id===x[0]}"><span>${esc(x[1])}</span><span>${cur?.id===x[0]&&!au.paused?'ရပ်ရန်':'နာယူရန်'}</span></button></li>`).join('')}
fetch('../data.json?v=2').then(r=>r.json()).then(x=>{D=x;talks();$('blist').innerHTML=D.books.map((b,i)=>`<li><a href="${esc(url(b[1]))}" target="_blank" rel="noopener"><img src="img/b${i}.webp" alt="" loading="lazy" width="177" height="250">${esc(b[0])}</a></li>`).join('')}).catch(()=>{$('series').innerHTML='<li>အင်တာနက်ကို စစ်ဆေးပါ။</li>'});
const play=()=>au.play().catch(()=>{}),paint=()=>{$('bar').hidden=!cur;if(cur){$('bt').textContent=cur.t;$('pp').textContent=au.paused?'နာယူရန်':'ရပ်ရန်'}if(D){const y=$('talks').scrollTop;talks();$('talks').scrollTop=y}};
$('series').onclick=e=>{const b=e.target.closest('[data-s]');if(b){sel=+b.dataset.s;talks();$('talks').scrollTop=0}};
$('talks').onclick=e=>{const b=e.target.closest('[data-t]');if(!b)return;const s=D.audio.find(s=>s[0]===sel),x=talk(s,s[3].find(x=>x[0]===+b.dataset.t));if(cur?.id===x.id)return au.paused?play():au.pause();cur=x;au.src=x.u;play();paint()};
$('pp').onclick=()=>au.paused?play():au.pause();$('bx').onclick=()=>{au.pause();cur=null;paint()};$('sk').oninput=e=>{if(au.duration)au.currentTime=e.target.value/1000*au.duration};
au.onplay=au.onpause=paint;au.ontimeupdate=()=>{$('tm').textContent=clock(au.currentTime);if(au.duration)$('sk').value=au.currentTime/au.duration*1000};au.onerror=()=>{if(cur)$('bt').textContent='အင်တာနက်ကို စစ်ဆေးပါ။'};

/* 18 minutes: a bell, the Sayadaw's 16.6-minute anapana talk, silence, and a bell at the 18th milestone */
const VOICE=url('audios/usa-oct-21/102_အာနာပါန+ကမ္မဌာန်း.mp3'),SCENE=['mist','line','river','rows','platform','road'],room=$('room'),ph=room.querySelectorAll('.ph'),posts=$('prog').children;
let ac,t0,tick,vo,shown,lock,said,start;
function bell(at=0){ac??=new(window.AudioContext||window.webkitAudioContext)();ac.resume();const t=ac.currentTime+at;[[1,.34,9],[2.01,.2,7],[2.76,.14,5],[4.1,.09,3],[5.43,.05,1.8]].forEach(([f,g,s])=>{const o=ac.createOscillator(),a=ac.createGain();o.frequency.value=196*f;a.gain.setValueAtTime(0,t);a.gain.linearRampToValueAtTime(g,t+.012);a.gain.exponentialRampToValueAtTime(.0001,t+s);o.connect(a).connect(ac.destination);o.start(t);o.stop(t+s)})}
const voice=on=>{$('voice').setAttribute('aria-pressed',on);$('voice').textContent=on?'တိတ်ဆိတ်စွာ ထိုင်ရန်':'တရားတော်ဖြင့် ထိုင်ရန်';if(vo)vo.muted=!on};
function scene(n){if(n===shown)return;shown=n;const a=ph[n%2],b=ph[1-n%2];a.style.backgroundImage=`url(img/${SCENE[n]}.webp)`;a.style.setProperty('--lit',.4+n*.11);a.classList.add('on');b.classList.remove('on');if(SCENE[n+1])new Image().src=`img/${SCENE[n+1]}.webp`}
function beat(){const s=(Date.now()-t0)/1000,m=Math.min(18,Math.floor(s/60));[...posts].forEach((p,i)=>p.classList.toggle('done',i<m));$('prog').setAttribute('aria-valuenow',m);scene(Math.min(5,Math.floor(m/3)));if(s>12&&said===0){said=1;$('mid').textContent=''}
  if(m===18&&said<2){said=2;[0,5,10].forEach(bell);$('mid').textContent=document.querySelector('h1').textContent;$('voice').hidden=true;clearInterval(tick);lock?.release?.().catch(()=>{});lock=null}}
$('sit').onclick=()=>{au.pause();room.showModal();shown=-1;said=0;t0=Date.now();$('voice').hidden=false;$('mid').textContent='အာနာပါန ကမ္မဌာန်း';ph.forEach(p=>p.classList.remove('on'));bell();vo=new Audio(VOICE);vo.volume=0;vo.play().catch(()=>{});vo.pause();vo.volume=1;const v=vo;start=setTimeout(()=>{if(room.open)v.play().catch(()=>{})},7000);voice(true);beat();tick=setInterval(beat,500);navigator.wakeLock?.request('screen').then(x=>room.open?lock=x:x.release()).catch(()=>{})};
$('voice').onclick=()=>voice($('voice').getAttribute('aria-pressed')!=='true');$('leave').onclick=()=>room.close();
room.onclose=()=>{clearInterval(tick);clearTimeout(start);vo?.pause();vo=null;ac?.close();ac=null;lock?.release?.().catch(()=>{});lock=null;$('sit').focus({preventScroll:true})};
}
