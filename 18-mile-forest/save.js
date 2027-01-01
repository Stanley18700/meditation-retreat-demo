/* Talks and books a visitor chose to keep on the device, and putting the site on a phone or computer like an app. */
Mile.save=(()=>{
const {$,d,esc,store,radio,reader}=Mile,MB={0:3.1,1:33.9,2:30.8,3:2.9,4:4.7,6:16.7,7:5.4,8:28.8,9:.8,10:3.8,11:11.5,12:19.2,13:29.1,14:2.9,15:1.1,16:3.2,17:8.7},PIECE=4194304;
const can='caches'in window&&isSecureContext,mb=n=>d(n<1e7?Math.max(.1,n/1e6).toFixed(1):Math.round(n/1e6))+' MB';
/* k is t<talk> or b<book>; each entry: s size, n pieces saved, all pieces in all, y type, ok when complete */
let S=store.get('down',{}),jobs=[],run=null,asked={},bad={};
const put=()=>{store.set('down',S);tell()},tell=()=>{radio.paint();btn();if(!$('rows').querySelector(':focus')||1)radio.lib()};
const box=k=>caches.open(k[0]==='t'?'mile-talks':'mile-books'),part=(k,i)=>k[0]==='t'?`saved/${k}/${i}`:new URL(`books/${k.slice(1)}/${i}.webp`,location.href).href;
const talkOf=k=>radio.find(+k.slice(1)),fits=x=>x&&x.u.startsWith(radio.CDN);
async function piece(k,at,n,ac){const q=new URLSearchParams({p:talkOf(k).u.slice(radio.CDN.length),at,n});let r;for(let i=0;;i++){try{r=await fetch(`${DB}/functions/v1/talk?${q}`,{headers:{apikey:KEY_PUBLIC},signal:ac?.signal});if(r.status===429)throw Object.assign(Error(),{why:'full'});if(!r.ok)throw Error(r.status);const b=await r.blob();if(b.size!==Math.min(n,+r.headers.get('x-size')-at))throw Error('short');return{b,size:+r.headers.get('x-size')}}catch(e){if(ac?.signal.aborted||e.why||i>2)throw e;await new Promise(z=>setTimeout(z,1500*(i+1)))}}}
/* the size is shown first, because many people pay for mobile data */
async function ask(k){if(!can||S[k]?.ok)return;if(S[k])return start(k);delete bad[k];if(k[0]==='b')return start(k);asked[k]=-1;tell();try{asked[k]=(await piece(k,0,1)).size}catch(e){delete asked[k];bad[k]=e.why||'net'}tell()}
function start(k){delete asked[k];delete bad[k];if(run?.k===k||jobs.includes(k))return;jobs.push(k);tell();next()}
async function next(){if(run||!jobs.length)return;const k=jobs.shift(),ac=new AbortController();run={k,ac};navigator.storage?.persist?.().catch(()=>{});
  try{const c=await box(k);let e=S[k];
    if(!e){const s=k[0]==='t'?(await piece(k,0,1,ac)).size:MB[k.slice(1)]*1e6,q=await navigator.storage?.estimate?.().catch(()=>null);if(q?.quota&&q.quota-q.usage<s*1.05)throw Object.assign(Error(),{why:'room'});e=S[k]={s,n:0,all:k[0]==='t'?Math.ceil(s/PIECE):reader.pages(+k.slice(1)),ok:0};put()}
    while(e.n<e.all){const g=k[0]==='t'?1:6,set=Array.from({length:Math.min(g,e.all-e.n)},(_,i)=>e.n+i);
      await Promise.all(set.map(async i=>{if(k[0]==='t'){const{b}=await piece(k,i*PIECE,PIECE,ac);e.y=b.type;await c.put(part(k,i),new Response(b))}else{const r=await fetch(part(k,i),{signal:ac.signal});if(!r.ok)throw Error(r.status);await c.put(part(k,i),r)}}));
      if(ac.signal.aborted)throw Error();e.n+=set.length;put()}
    e.ok=1;put()}
  catch(x){if(!ac.signal.aborted)bad[k]=x.why||(x.name==='QuotaExceededError'?'room':'net')}
  run=null;tell();next()}
const stop=k=>{jobs=jobs.filter(x=>x!==k);if(run?.k===k)run.ac.abort();tell()};
async function drop(k){stop(k);const e=S[k];delete S[k];delete bad[k];put();const c=await box(k);for(let i=0;i<(e?.all||0);i++)await c.delete(part(k,i))}
/* a phone can clear saved files by itself when it is full, so check what is really there */
async function check(){for(const[k,e]of Object.entries(S)){const c=await box(k);let n=0;while(n<e.n&&await c.match(part(k,n)))n++;if(n<e.n){e.n=n;e.ok=0;if(!n)delete S[k];put()}}}
const WHY={net:'မရပါ။ ထပ်ကြိုးစားရန်',full:'ယခုလ ဒေါင်းလုဒ် ပြည့်သွားပါပြီ',room:'ဖုန်းတွင် နေရာ မလုံလောက်ပါ'};
const word=k=>{const e=S[k];return run?.k===k?`${d(e?Math.floor(e.n/e.all*100):0)}% · ရပ်ရန်`:jobs.includes(k)?'စောင့်နေသည် · ရပ်ရန်':bad[k]?WHY[bad[k]]:e?.ok?'ဒေါင်းလုဒ်လုပ်ပြီး':e?'ဒေါင်းလုဒ် ဆက်လုပ်ရန်':asked[k]===-1?'ခဏစောင့်ပါ':asked[k]?`${mb(asked[k])} ဒေါင်းလုဒ်လုပ်မည်`:k[0]==='b'?`ဒေါင်းလုဒ် ${mb(MB[k.slice(1)]*1e6)}`:'ဒေါင်းလုဒ်လုပ်ရန်'};
const press=k=>{if(run?.k===k||jobs.includes(k))stop(k);else if(asked[k]===-1);else if(asked[k])start(k);else if(S[k]?.ok)radio.open('down');else ask(k)};
function btn(){const c=radio.now(),b=$('dl');b.hidden=!can||!fits(c);if(c){b.textContent=word('t'+c.id);b.setAttribute('aria-pressed',!!(S['t'+c.id]?.ok||asked['t'+c.id]>0))}const r=reader.now(),q=$('db');q.hidden=!can||!r||r==='life';if(!q.hidden)q.textContent=word(r)}
$('dl').onclick=()=>{const c=radio.now();if(c)press('t'+c.id)};$('db').onclick=()=>{const k=reader.now();if(k&&!S[k]?.ok)press(k)};
function list(li,all){if(!can)return'<p>ဤဘရောက်ဇာတွင် ဒေါင်းလုဒ်လုပ်၍ မရပါ။</p>';const ks=[...new Set([...Object.keys(S),...jobs,...(run?[run.k]:[])])].filter(k=>k[0]==='b'||all.has(+k.slice(1)));if(!ks.length)return'<p>ဒေါင်းလုဒ်လုပ်ထားသော တရားတော်နှင့် စာအုပ်များ ဤနေရာတွင် ပေါ်ပါမည်။ တရားဖွင့်ပြီး “ဒေါင်းလုဒ်လုပ်ရန်” ကို နှိပ်ပါ။ စာအုပ်ကိုမူ ဖွင့်ပြီး အပေါ်ဘက်ရှိ “ဒေါင်းလုဒ်” ကို နှိပ်ပါ။</p>';
  const sum=Object.values(S).reduce((a,e)=>a+e.s*e.n/e.all,0);return`<p class="ds">စုစုပေါင်း ${mb(sum)}</p>`+ks.map(k=>`<div class="dr">${k[0]==='t'?li(all.get(+k.slice(1))):`<button class="tk" data-read="${k}"><span><small>စာအုပ်</small>${esc(reader.title(k))}</span></button>`}<div>${S[k]?.ok?`<span>${mb(S[k].s)}</span>`:`<button class="lk" data-go="${k}">${word(k)}</button>`}<button class="lk" data-del="${k}">${sure===k?'သေချာပါသည်၊ ဖျက်ပါ':'ဖျက်ရန်'}</button></div></div>`).join('')}
let sure='';$('rows').addEventListener('click',e=>{const g=e.target.closest('[data-go]'),x=e.target.closest('[data-del]');if(g)return press(g.dataset.go);if(!x)return;const k=x.dataset.del;if(sure===k){sure='';drop(k)}else{sure=k;radio.lib()}});
Mile.ready.then(()=>{btn();if(can)check()}).catch(()=>{});Mile.on('radio',btn);

/* put the site on the device */
const app=matchMedia('(display-mode:standalone)').matches||navigator.standalone,ua=navigator.userAgent,ios=/iPhone|iPad|iPod/.test(ua)||(/Mac/.test(ua)&&navigator.maxTouchPoints>1);let prompt=window.mileAsk||null,fresh=false;
/* the card near the top of the home page: one tap where the browser can install, the steps on iPhone; gone once installed or refused */
const card=()=>{const show=fresh||(!app&&!store.get('nocard',0)&&(prompt||(ios&&!/FBAN|FBAV|Viber|Line\/|Telegram/i.test(ua))));$('card').hidden=!show;if(!show)return;$('ct').textContent=fresh?'ထည့်သွင်းပြီးပါပြီ':`၁၈ မိုင်တောရကို ${ios||/Android/.test(ua)?'ဖုန်း':'ကွန်ပျူတာ'}တွင် ထည့်သွင်းထားရန်`;$('cp').textContent=fresh?'နောက်တစ်ကြိမ်တွင် ၁၈ မိုင်တောရ ပုံလေးကို နှိပ်၍ ဖွင့်နိုင်ပါသည်။':prompt?'လင့်ခ်ကို ပြန်ရှာစရာမလိုဘဲ ပုံလေးကို နှိပ်၍ ဖွင့်နိုင်ပါသည်။':'Safari တွင် Share ကို နှိပ်ပြီး Add to Home Screen ကို ရွေးပါ။';$('ci').hidden=fresh||!prompt;$('cx2').textContent=fresh?'ပိတ်ရန်':'မလိုပါ'};
$('cx2').onclick=()=>{if(!fresh)store.set('nocard',1);fresh=false;card()};$('ci').onclick=()=>$('inst').click();
const how=()=>{card();$('inst').hidden=!prompt;$('ihow').textContent=app||prompt?'':/FBAN|FBAV|Viber|Line\/|Telegram/i.test(ua)?`ထည့်သွင်းရန် ဤစာမျက်နှာကို ${ios?'Safari':'Chrome'} ဖြင့် ဖွင့်ပါ။`:ios?'ထည့်သွင်းရန် Safari တွင် Share ကို နှိပ်ပြီး Add to Home Screen ကို ရွေးပါ။':/Android/.test(ua)?'ထည့်သွင်းရန် Chrome မီနူး (⋮) ကို နှိပ်ပြီး Add to Home screen ကို ရွေးပါ။':'ထည့်သွင်းရန် Chrome သို့မဟုတ် Edge ၏ မီနူးတွင် Install ကို ရွေးပါ။'};how();
/* the installed copy keeps the site's own pictures too, so it looks right without internet */
const pics=()=>{if(app||pics.now)document.querySelectorAll('img[src^="img/"]').forEach(i=>{fetch(i.getAttribute('src')).catch(()=>{})})};
addEventListener('mile-ask',()=>{prompt=window.mileAsk;how()});$('inst').onclick=async()=>{const p=prompt;prompt=null;await p.prompt();await p.userChoice;how()};
addEventListener('appinstalled',()=>{prompt=null;fresh=true;pics.now=1;pics();how();$('ihow').textContent='ထည့်သွင်းပြီးပါပြီ။'});
const net=()=>{$('off').hidden=navigator.onLine};addEventListener('online',net);addEventListener('offline',net);net();
if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js').then(()=>navigator.serviceWorker.ready).then(()=>{if(app&&navigator.onLine)Mile.ready.then(()=>setTimeout(pics,3000))}).catch(()=>{});
return{has:k=>!!S[k]?.ok,list,book:btn,async talk(id){try{const k='t'+id,e=S[k],c=await caches.open('mile-talks'),b=[];for(let i=0;i<e.all;i++)b.push(await(await c.match(part(k,i))).blob());return URL.createObjectURL(new Blob(b,{type:e.y}))}catch{check();return null}}}})();
