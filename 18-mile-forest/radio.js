/* Shared helpers and the Dhamma radio. Talks stream from the center's own server; places are kept on this device only. */
window.Mile=(()=>{
const $=i=>document.getElementById(i),MD='၀၁၂၃၄၅၆၇၈၉',d=n=>String(n).replace(/\d/g,x=>MD[x]),esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const CDN='https://18milecdn.myanmarseo.com/file/18mile-cdn/',url=p=>p.startsWith('http')?p:CDN+encodeURI(p).replace(/#/g,'%23').replace(/\?/g,'%3F').replace(/%252B/g,'%2B');
const store={get(k,z){try{return JSON.parse(localStorage.getItem('mile-'+k))??z}catch{return z}},set(k,v){try{localStorage.setItem('mile-'+k,JSON.stringify(v))}catch{}}};
const ev={},on=(k,f)=>(ev[k]??=[]).push(f),say=k=>(ev[k]||[]).forEach(f=>f());
/* the phone's Back button closes whatever is open, newest first */
const layers=[],layer=(el,close)=>{layers.push(close);history.pushState({mile:layers.length},'')},back=()=>layers.length?history.back():0;
addEventListener('popstate',()=>layers.pop()?.());
const Me={$,d,esc,url,store,on,say,layer,back,D:null,books:[]};
Me.wipe=()=>{['talks','kept','lastTalk','read','marks'].forEach(k=>localStorage.removeItem('mile-'+k));Me.radio.forget();Me.reader.forget();say('saved');say('radio')};

const R=$('radio'),au=new Audio();au.preload='none';const all=new Map();let cur=null,tab='list',openS=null,sleep=0,sleepAt=0,lastSave=0,seeking=false,turn=0,blob='';
let pos=store.get('talks',{}),kept=store.get('kept',[]),rate=store.get('rate',1);
Me.ready=fetch('data.json?v=3').then(r=>r.ok?r.json():Promise.reject()).then(x=>{Me.books=x.books;Me.albums=x.albums;Me.D=x.audio.map(([id,name,pre,ts])=>{const s={id,name};s.talks=ts.map(([i,t,p],n)=>{const o={id:i,t,n,s,u:url(/^(http|audios\/|18mileforest\/)/.test(p)?p:pre+p)};all.set(i,o);return o});return s});cur=all.get(store.get('lastTalk'))||null;paint();lib()});
const clock=s=>{s=Math.max(0,Math.floor(s||0));const h=Math.floor(s/3600),m=Math.floor(s/60)%60,z=String(s%60).padStart(2,'0');return d(h?`${h}:${String(m).padStart(2,'0')}:${z}`:`${m}:${z}`)};
const at=()=>au.src&&au.readyState?au.currentTime:pos[cur?.id]?.[0]||0,len=()=>(au.src&&au.duration)||pos[cur?.id]?.[1]||0;
function save(force){if(!cur||!au.src||!au.duration||au.currentTime<3)return;if(!force&&Date.now()-lastSave<5000)return;lastSave=Date.now();const end=au.currentTime>au.duration-15;pos[cur.id]=[end?0:Math.round(au.currentTime),Math.round(au.duration),Date.now(),end?1:0];const k=Object.entries(pos).sort((a,b)=>b[1][2]-a[1][2]).slice(0,60);pos=Object.fromEntries(k);store.set('talks',pos);store.set('lastTalk',cur.id);if(force)say('saved')}
function load(x,play=true){if(!x)return;if(cur!==x||!au.src){save(true);cur=x;const p=pos[x.id]?.[0]||0,n=++turn,from=u=>{if(n!==turn)return;if(blob)URL.revokeObjectURL(blob);blob=u.startsWith('blob:')?u:'';au.src=u;au.playbackRate=au.defaultPlaybackRate=rate;if(p>8)au.addEventListener('loadedmetadata',()=>{if(cur===x)au.currentTime=p-4},{once:true});if(play)au.play().catch(()=>{})};
  /* a talk saved on this device plays from there */
  if(Me.save?.has('t'+x.id)){au.pause();au.removeAttribute('src');Me.save.talk(x.id).then(u=>from(u||x.u))}else from(x.u);
  if('mediaSession'in navigator)navigator.mediaSession.metadata=new MediaMetadata({title:x.t,artist:'၁၈ မိုင်တောရ',album:x.s.name,artwork:[{src:new URL(art(x.s),location.href).href,sizes:'800x450',type:'image/webp'}]})}
  err='';if(play&&au.src&&au.paused)au.play().catch(()=>{});store.set('lastTalk',x.id);paint();lib()}
const step=n=>{const x=cur?.s.talks[cur.n+n];if(x)load(x)},skip=n=>{if(au.src&&au.duration)au.currentTime=Math.max(0,Math.min(au.duration-1,au.currentTime+n))};
const toggle=id=>{const x=id?all.get(id):cur||Me.D?.[1].talks[0];if(x===cur&&au.src){au.paused?au.play().catch(()=>{}):au.pause()}else load(x)};
let err='',shown='';
/* every series has its own cover, one of the center's photos */
const ART=['mist','line','river','rows','hall','trees','platform','road','read','house'],art=s=>`img/${s?ART[Me.D.indexOf(s)%ART.length]:'mist'}.webp`;
function covers(){const a=art(cur?.s);if(a===shown)return;shown=a;document.querySelectorAll('.ca').forEach(i=>{i.src=a;i.animate([{opacity:.2},{opacity:1}],{duration:500})})}
function paint(){covers();const p=!au.paused;R.classList.toggle('play',p);R.classList.toggle('has',!!cur);$('mh').textContent=cur?cur.t:'တရားတော် နာယူရန်';$('ms').textContent=err||(cur?p?'နာယူနေသည်':at()?'ဆက်နာရန် · '+clock(at()):cur.s.name:'၁၈ မိုင်တောရ');
  $('rs').textContent=cur?cur.s.name:'၁၈ မိုင်တောရ ဆရာတော်';$('rt').textContent=err||(cur?cur.t:'နာယူလိုသော တရားကို ရွေးပါ');$('pp').setAttribute('aria-label',p?'ရပ်ရန်':'နာယူရန်');const k=cur&&kept.includes(cur.id);$('sv').setAttribute('aria-pressed',!!k);$('sv').textContent=k?'သိမ်းထားပြီး':'သိမ်းထားရန်';$('sp').textContent='အမြန်နှုန်း '+d(rate);$('kp').disabled=!cur||!cur.n;$('kn').disabled=!cur||cur.n>=cur.s.talks.length-1;time();say('radio')}
function time(){if(!seeking)$('sk').value=len()?at()/len()*1000:0;R.style.setProperty('--at',$('sk').value/10+'%');$('sk').setAttribute('aria-valuetext',clock(at()));$('t1').textContent=clock(at());$('t2').textContent=len()?'−'+clock(len()-at()):'';$('sl').textContent=sleepAt?d(Math.ceil((sleepAt-Date.now())/6e4))+' မိနစ်အကြာ ရပ်မည်':'အလိုအလျောက် ရပ်ရန်'}
const mark=x=>{const p=pos[x.id];return p?p[3]?'<em>နာပြီး</em>':`<em>${clock(p[0])}</em><i style="--p:${p[0]/p[1]}"></i>`:''};
const li=(x,s)=>`<button class="tk${x===cur?' on':''}" data-t="${x.id}"><span>${s?`<small>${esc(x.s.name)}</small>`:''}${esc(x.t)}</span>${mark(x)}</button>`;
const norm=s=>s.toLowerCase().replace(/[\s\u200b()၊။\-–_,.]/g,'');
function lib(){if(!Me.D)return;document.querySelectorAll('[data-tab]').forEach(b=>b.setAttribute('aria-selected',b.dataset.tab===tab));const q=norm($('q').value),o=$('rows');
  if(q){const r=[...all.values()].filter(x=>norm(x.t+x.s.name).includes(q));o.innerHTML=r.length?r.slice(0,60).map(x=>li(x,1)).join(''):'<p>ရှာမတွေ့ပါ။</p>';return}
  if(tab==='list')o.innerHTML=Me.D.map(s=>`<div class="sr${s.id===openS?' open':''}"><button data-sr="${s.id}" aria-expanded="${s.id===openS}"><img src="${art(s)}" alt="" loading="lazy"><span>${esc(s.name)}</span><span>${d(s.talks.length)}</span></button><div class="fold"><div>${s.id===openS?s.talks.map(x=>li(x)).join(''):''}</div></div></div>`).join('');
  else if(tab==='down')o.innerHTML=Me.save.list(x=>li(x,1),all);
  else{const l=tab==='back'?Object.entries(pos).sort((a,b)=>b[1][2]-a[1][2]).map(x=>all.get(+x[0])):kept.map(i=>all.get(i));o.innerHTML=l.filter(Boolean).map(x=>li(x,1)).join('')||`<p>${tab==='back'?'နာယူခဲ့သော တရားများ ဤနေရာတွင် ပေါ်ပါမည်။':'“သိမ်းထားရန်” ကို နှိပ်ထားသော တရားများ ဤနေရာတွင် ပေါ်ပါမည်။'}</p>`}}
$('rows').onclick=e=>{if(e.target.closest('[data-del],[data-go]'))return;const t=e.target.closest('[data-t]'),s=e.target.closest('[data-sr]');if(t)toggle(+t.dataset.t);else if(s){const b=s.parentNode,id=+s.dataset.sr,was=openS===id;document.querySelectorAll('.sr.open').forEach(x=>{x.classList.remove('open');x.firstChild.setAttribute('aria-expanded',false)});openS=was?null:id;if(!was){b.querySelector('.fold>div').innerHTML=Me.D.find(x=>x.id===id).talks.map(x=>li(x)).join('');requestAnimationFrame(()=>{b.classList.add('open');s.setAttribute('aria-expanded',true)})}}};
document.querySelector('.tabs').onclick=e=>{const b=e.target.closest('[data-tab]');if(b){tab=b.dataset.tab;$('q').value='';lib();$('rows').scrollTop=0}};
/* the cover makes room once someone looks through the list */
const browse=v=>$('set').classList.toggle('browse',v);$('rows').addEventListener('scroll',()=>{if($('rows').scrollTop>24)browse(true)},{passive:true});$('q').onfocus=()=>browse(true);document.querySelector('.art').onclick=e=>{if(!e.target.closest('button')){browse(false);$('rows').scrollTop=0}};
let qt;$('q').oninput=()=>{clearTimeout(qt);qt=setTimeout(lib,160)};

/* open and close. On a phone the set is a sheet, so Back closes it; on a computer the page stays usable beside it. */
const small=()=>innerWidth<761;let isOpen=false,pushed=false;
const shut=()=>{isOpen=false;pushed=false;R.classList.remove('open');$('set').inert=true;$('mini').inert=false;$('mini').setAttribute('aria-expanded',false);document.documentElement.classList.remove('lock');$('mini').focus({preventScroll:true})};
const open=w=>{if(w==='down'){tab='down';$('q').value='';lib()}else if(w==='list'||!cur){tab='list';if(openS===null&&!cur)openS=142;lib()}else if(cur&&openS===null){openS=cur.s.id;lib()}if(w==='down')requestAnimationFrame(()=>browse(true));if(isOpen)return;isOpen=true;R.classList.add('open');$('set').inert=false;$('mini').inert=true;$('mini').setAttribute('aria-expanded',true);$('pp').focus({preventScroll:true});if(small()){pushed=true;document.documentElement.classList.add('lock');layer(R,shut)}const o=document.querySelector('.sr.open');browse(false);if(o)$('rows').prepend(o);$('rows').scrollTop=0};
const close=()=>pushed?back():shut();
$('mini').onclick=()=>open();$('shut').onclick=close;R.onkeydown=e=>{if(e.key==='Escape'&&isOpen)close()};
$('pp').onclick=()=>toggle();$('kp').onclick=()=>step(-1);$('kn').onclick=()=>step(1);$('kb').onclick=()=>skip(-15);$('kf').onclick=()=>skip(15);
$('sk').oninput=e=>{seeking=true;if(len())$('t1').textContent=clock(e.target.value/1000*len());R.style.setProperty('--at',e.target.value/10+'%')};$('sk').onchange=e=>{seeking=false;if(au.src&&au.duration)au.currentTime=e.target.value/1000*au.duration;else if(cur&&pos[cur.id])pos[cur.id][0]=Math.round(e.target.value/1000*len());time()};
$('sv').onclick=()=>{if(!cur)return;kept=kept.includes(cur.id)?kept.filter(i=>i!==cur.id):[cur.id,...kept];store.set('kept',kept);paint();if(tab==='kept')lib()};
$('sp').onclick=()=>{rate=({1:1.25,1.25:1.5,1.5:.75,.75:1})[rate]||1;au.playbackRate=au.defaultPlaybackRate=rate;store.set('rate',rate);paint()};
$('sl').onclick=()=>{sleep=({0:15,15:30,30:60,60:0})[sleep];sleepAt=sleep?Date.now()+sleep*6e4:0;time()};
setInterval(()=>{if(sleepAt){const l=sleepAt-Date.now();au.volume=Math.max(.05,Math.min(1,l/15000));if(l<=0){au.pause();sleep=sleepAt=0;au.volume=1}time()}else if(au.volume<1)au.volume=1},1000);
au.onplay=()=>{err='';paint();lib()};au.onpause=()=>{save(true);paint()};au.ontimeupdate=()=>{time();save()};au.onloadedmetadata=time;au.onended=()=>{save(true);cur.n<cur.s.talks.length-1?step(1):paint()};au.onerror=()=>{if(au.src&&cur){err='ဤတရားကို ဖွင့်၍မရပါ။ အင်တာနက်ကို စစ်ဆေးပါ။';paint()}};
addEventListener('pagehide',()=>save(true));document.addEventListener('visibilitychange',()=>{if(document.hidden)save(true)});
if('mediaSession'in navigator)for(const[k,f]of[['play',()=>toggle()],['pause',()=>au.pause()],['previoustrack',()=>step(-1)],['nexttrack',()=>step(1)],['seekbackward',()=>skip(-15)],['seekforward',()=>skip(15)]])try{navigator.mediaSession.setActionHandler(k,f)}catch{}
Me.radio={open,toggle,lib:()=>lib(),paint:()=>paint(),find:i=>all.get(i),CDN,pause:()=>au.pause(),playing:()=>!au.paused,now:()=>cur,left:id=>{const p=pos[id];return p?p[3]?'နာပြီး':clock(p[0]):''},resume(){const l=Me.radio.last();if(l){const x=all.get(l.id);if(!(x===cur&&!au.paused))toggle(l.id);open()}},forget(){au.pause();pos={};kept=[];cur=null;au.removeAttribute('src');paint();lib()},
last(){const e=Object.entries(pos).sort((a,b)=>b[1][2]-a[1][2]).find(x=>!x[1][3]&&all.has(+x[0]));if(!e)return null;const x=all.get(+e[0]);return{id:x.id,t:x.t,s:x.s.name,art:art(x.s),at:`${clock(e[1][0])} / ${clock(e[1][1])}`,p:e[1][0]/e[1][1]}}};
return Me})();
