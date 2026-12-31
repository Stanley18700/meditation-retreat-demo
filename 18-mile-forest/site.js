/* 18 Mile Forest site. Talks, books, photos and the life story stay on the center's own servers;
   data.json only holds titles and addresses. The life story and yogi register are read live. */
{
const CDN='https://18milecdn.myanmarseo.com/file/18mile-cdn/',UP=CDN+'18mileforest/wp-content/uploads/',API='https://www.18mileforest.com/wp-json/wp/v2/pages/';
const LOGO=UP+'2019/03/18-mile-forest-logo.png',PORTRAIT=UP+'2022/11/'+encodeURIComponent('ဘဝသစ္စာ-1447x2048-1-724x1024.jpg');
const PREVIEW=new URLSearchParams(location.search).has('preview'),PAGES=['home','retreats','life','audio','books','yogi','photos','contact'];
const T={name:['18 Mile Forest Dhamma Center','၁၈ မိုင်တောရ'],sub:['Hlegu, Myanmar','လှည်းကူး၊ မြန်မာနိုင်ငံ'],menu:['Menu','မီနူး'],
home:['Home','မူလစာမျက်နှာ'],retreats:['Retreats','တရားစခန်းများ'],life:['Life story','ဘဝသစ္စာ'],audio:['Audio talks','အသံဖိုင်များ'],books:['Dhamma books','တရားစာအုပ်များ'],yogi:['Yogi register','ယောဂီစာရင်း'],photos:['Photos','ဓာတ်ပုံများ'],contact:['Contact','ဆက်သွယ်ရန်'],
h:['Three quiet days in the forest','တောရိပ်အေးအေး တရားသုံးရက်'],hp:['New to meditation or coming back, you are welcome.','ယောဂီသစ် ဖြစ်စေ၊ ယောဂီဟောင်း ဖြစ်စေ ကြိုဆိုပါသည်။'],go:['Sign up','စာရင်းပေးရန်'],openNow:['Sign-up is open now.','ယခု စာရင်းပေးနိုင်ပါပြီ။'],
dh:['Retreat dates','တရားစခန်း ရက်များ'],dp:['Three days, Friday to Sunday. Thingyan is six days. You cannot join two retreats in a row.','သောကြာမှ တနင်္ဂနွေအထိ ၃ ရက်။ သင်္ကြန်တရားစခန်းသည် ၆ ရက်။ ၂ ကြိမ်ဆက်တိုက် ဝင်ခွင့်မရှိပါ။'],allD:['See all dates','ရက်များ အားလုံး ကြည့်ရန်'],
k_all:['All','အားလုံး'],k_new:['New yogis','ယောဂီသစ်'],k_old:['Old yogis','ယောဂီဟောင်း'],k_both:['Thingyan, new and old yogis','သင်္ကြန်၊ ယောဂီသစ် ယောဂီဟောင်း'],kn:['A new yogi has joined once or never. An old yogi has joined twice or more.','ယောဂီသစ်သည် တရားစခန်း မဝင်ဖူးသေးသူ သို့မဟုတ် ၁ ကြိမ် ဝင်ဖူးသူ ဖြစ်ပါသည်။ ယောဂီဟောင်းသည် ၂ ကြိမ်နှင့်အထက် ဝင်ဖူးသူ ဖြစ်ပါသည်။'],
cont:['Continue listening','ဆက်လက် နာယူရန်'],newest:['Latest talks','နောက်ဆုံး တရားတော်များ'],allA:['See all talks','တရားတော်များ အားလုံး ကြည့်ရန်'],allB:['See all books','စာအုပ်များ အားလုံး ကြည့်ရန်'],
ap:['{n} talks from the retreats. Press a talk to listen.','တရားစခန်းများမှ တရားတော် {n} ပုဒ် ရှိပါသည်။ နာယူလိုသော တရားတော်ကို နှိပ်ပါ။'],find:['Search by title, place or year','အမည်၊ နေရာ သို့မဟုတ် ခုနှစ်ဖြင့် ရှာရန်'],none:['No match. Try a shorter word.','မတွေ့ပါ။ စကားလုံး တိုတိုဖြင့် ထပ်ရှာကြည့်ပါ။'],fS:['Series','တရားတော် အစုများ'],fT:['Talks','တရားတော်များ'],more:['{n} more. Type more words to narrow the search.','နောက်ထပ် {n} ပုဒ် ရှိပါသေးသည်။ စကားလုံး ထပ်ဖြည့်၍ ရှာပါ။'],
nt:['{n} talks','{n} ပုဒ်'],np:['{n} photos','{n} ပုံ'],play:['Play','ဖွင့်ရန်'],pause:['Pause','ခဏရပ်ရန်'],playAll:['Play from the first talk','ပထမတရားတော်မှ စဖွင့်ရန်'],opens:['Opens in Google Drive','Google Drive တွင် ဖွင့်ပါမည်'],heard:['Stopped at {n}','{n} တွင် ရပ်ထားသည်'],
prev:['Previous','ရှေ့တစ်ပုဒ်'],next:['Next','နောက်တစ်ပုဒ်'],b15:['−15 seconds','−၁၅ စက္ကန့်'],dl:['Download','ဒေါင်းလုဒ်'],close:['Close','ပိတ်ရန်'],seek:['Position in the talk','တရားတော် အချိန်'],aerr:['This talk did not load. Check your internet and press play again.','ဤတရားတော်ကို ဖွင့်မရပါ။ အင်တာနက်ကို စစ်ဆေးပြီး ထပ်ဖွင့်ကြည့်ပါ။'],
bp:['Press a book to read it. You can also save it to your phone.','ဖတ်လိုသော စာအုပ်ကို နှိပ်ပါ။ ဖုန်းထဲတွင်လည်း သိမ်းထားနိုင်ပါသည်။'],
lp:['The life story of the 18 Mile Forest Sayadaw','၁၈ မိုင်တောရ ဆရာတော်၏ ဘဝဖြစ်စဉ်'],l1:['The Sayadaw was born in 1985 in Taung Shay, a village near the airfield at Kyaukphyu. Seeing a funeral at six or seven made him ask why people strive so hard when everyone must die.','ဆရာတော်ကို ၁၉၈၅ ခုနှစ်တွင် ကျောက်ဖြူမြို့ လေယာဉ်ကွင်းအနီးရှိ တောင်ရှည်ရွာ၌ ဖွားမြင်ခဲ့ပါသည်။ အသက် ၆ နှစ်၊ ၇ နှစ်ခန့်တွင် အသုဘကို ပထမဆုံး မြင်တွေ့ခဲ့ပြီး လူတိုင်း သေရမည်ဖြစ်လျက် အဘယ်ကြောင့် ကြိုးစားနေကြသနည်းဟု စဉ်းစားမိခဲ့ပါသည်။'],lread:['Read the life story','ဘဝသစ္စာ ဖတ်ရန်'],lcont:['Continue from chapter {n}','အခန်း {n} မှ ဆက်ဖတ်ရန်'],lstart:['Start reading','စတင် ဖတ်ရန်'],chs:['{n} chapters','အခန်း {n} ခန်း'],ch:['Chapter {n}','အခန်း {n}'],toc:['All chapters','အခန်းများ အားလုံး'],cprev:['Previous chapter','ရှေ့အခန်း'],cnext:['Next chapter','နောက်အခန်း'],size:['Text size','စာလုံးအရွယ်'],bigger:['Larger text','စာလုံးကြီးရန်'],smaller:['Smaller text','စာလုံးသေးရန်'],
load:['Loading…','ဖွင့်နေပါသည်…'],err:['This did not load. Check your internet and try again.','ဖွင့်မရပါ။ အင်တာနက်ကို စစ်ဆေးပြီး ထပ်ကြိုးစားပါ။'],retry:['Try again','ထပ်ကြိုးစားရန်'],
yp:['Find your own record. Enter your yogi number with your name or your father’s name.','မိမိ၏မှတ်တမ်းကို ရှာရန် ယောဂီနံပါတ်နှင့် အမည် သို့မဟုတ် အဘအမည်ကို ရေးပါ။'],yp2:['Only the matching record is shown. The full list of names is not shown to visitors.','ကိုက်ညီသော မှတ်တမ်းကိုသာ ပြပါမည်။ အမည်စာရင်း အားလုံးကို မပြပါ။'],y1:['Yogi number, for example 001-B','ယောဂီနံပါတ် (ဥပမာ 001-B)'],y2:['Your name or father’s name','အမည် သို့မဟုတ် အဘအမည်'],y3:['Find my record','မိမိ၏မှတ်တမ်း ရှာရန်'],yno:['No record matches that number and name. Check the spelling, or call the office.','ဤနံပါတ်နှင့် အမည် ကိုက်ညီသော မှတ်တမ်း မတွေ့ပါ။ စာလုံးပေါင်းကို စစ်ဆေးပါ၊ သို့မဟုတ် ရုံးခန်းသို့ ဖုန်းဆက်ပါ။'],yneed:['Please fill in both boxes.','နှစ်ကွက်လုံး ဖြည့်ပေးပါ။'],yok:['Record found','မှတ်တမ်း တွေ့ပါသည်'],yn:['Yogi number','ယောဂီနံပါတ်'],ya:['Name','အမည်'],yf:['Father’s name','အဘအမည်'],yc:['Country','နိုင်ငံ'],
pp:['Press an album to see its photos.','ကြည့်လိုသော အယ်လ်ဘမ်ကို နှိပ်ပါ။'],back:['Back','နောက်သို့'],pv:['Previous photo','ရှေ့ပုံ'],nx:['Next photo','နောက်ပုံ'],
call:['Call the office','ရုံးခန်းသို့ ဖုန်းဆက်ရန်'],onl:['Online','အွန်လိုင်း'],app:['Phone app','ဖုန်းအက်ပ်'],appP:['Listen to the talks and read the books in the center’s own app.','စင်တာ၏ အက်ပ်ဖြင့် တရားတော်များ နာယူနိုင်ပြီး စာအုပ်များ ဖတ်နိုင်ပါသည်။'],prep:['Before you come','တရားစခန်း မလာမီ'],
note:['This is a proposal preview, not the center’s official website. The official website is 18mileforest.com. Sign-up here is a trial and is not sent to the center.','ဤသည်မှာ အဆိုပြု နမူနာ ဝက်ဘ်ဆိုက် ဖြစ်ပြီး စင်တာ၏ တရားဝင် ဝက်ဘ်ဆိုက် မဟုတ်သေးပါ။ တရားဝင် ဝက်ဘ်ဆိုက်မှာ 18mileforest.com ဖြစ်ပါသည်။ ဤနေရာမှ စာရင်းပေးခြင်းသည် စမ်းသပ်ခြင်းသာ ဖြစ်၍ စင်တာသို့ မရောက်ပါ။'],
gateH:['This website is not open yet','ဤဝက်ဘ်ဆိုက်ကို မဖွင့်သေးပါ'],gateP:['Please use the center’s official website for now.','ယခုအချိန်တွင် စင်တာ၏ တရားဝင် ဝက်ဘ်ဆိုက်ကို အသုံးပြုပါ။'],gateB:['Go to 18mileforest.com','18mileforest.com သို့ သွားရန်']};
const PREP=[[['Arrive','ရောက်ရှိရန်'],['Between 4:00 and 6:00 pm the evening before the first day.','ပထမနေ့၏ ရှေ့တစ်ရက် ညနေ ၄ နာရီမှ ၆ နာရီအတွင်း။']],[['Bring','ယူဆောင်လာရန်'],['Your ID card and a copy, a bedding roll, a mosquito net and an umbrella.','မှတ်ပုံတင် မူရင်းနှင့် မိတ္တူ၊ အိပ်ယာလိပ်၊ ခြင်ထောင်၊ ထီးနှင့် တကိုယ်စာ သုံးပစ္စည်းများ။']],[['Wear','ဝတ်ဆင်ရန်'],['Men: a white shirt and a plain brownish longyi. Women: a white and brown yogi set.','အမျိုးသားများ အင်္ကျီအဖြူနှင့် အညိုရောင်ဆန်သည့် ပုဆိုး။ အမျိုးသမီးများ ယောဂီဝတ်စုံ (အဖြူနှင့် အညို)။']],[['If you can’t come','မလာနိုင်ပါက'],['Tell the office early, so someone else can have the place.','အခြားတစ်ဦး ဝင်ရောက်နိုင်ရန် ရုံးခန်းသို့ ကြိုတင် အကြောင်းကြားပါ။']]];
const TEL=[['+95 9 300 695 15',['Myanmar','မြန်မာ']],['+95 9 448 056 620',['Myanmar','မြန်မာ']],['+65 9800 6403',['Singapore','စင်္ကာပူ']],['+1 562 233 5534',['USA','အမေရိကန်']]];
const WEB=[['info@18mileforest.com','mailto:info@18mileforest.com'],['Facebook','https://www.facebook.com/18milesforest/'],['Telegram','https://t.me/+e2faIYD2ATlmMzA1']];
const APPS=[['iPhone','https://apps.apple.com/app/18-mile-forest/id1583711010'],['Android','https://play.google.com/store/apps/details?id=com.eighteenmileforest.eighteenmile'],['Huawei','https://appgallery.huawei.com/app/C106853739']];
const MON=[['January','ဇန်နဝါရီ'],['February','ဖေဖော်ဝါရီ'],['March','မတ်'],['April','ဧပြီ'],['May','မေ'],['June','ဇွန်'],['July','ဇူလိုင်'],['August','ဩဂုတ်'],['September','စက်တင်ဘာ'],['October','အောက်တိုဘာ'],['November','နိုဝင်ဘာ'],['December','ဒီဇင်ဘာ']];

/* ---------- small helpers ---------- */
const $=i=>document.getElementById(i),esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const mem={get(k){try{return JSON.parse(localStorage.getItem('mile-'+k))}catch{return null}},set(k,v){try{localStorage.setItem('mile-'+k,JSON.stringify(v))}catch{}}};
let l=mem.get('lang')??1;
const MD='၀၁၂၃၄၅၆၇၈၉',d=n=>l?String(n).replace(/\d/g,x=>MD[x]):String(n),lat=s=>String(s).replace(/[၀-၉]/g,x=>MD.indexOf(x));
const t=(k,n)=>T[k][l].replace('{n}',n===undefined?'':d(n)),my=s=>`<span lang="my">${esc(s)}</span>`;
const url=p=>p.startsWith('http')?p:CDN+encodeURI(p).replace(/#/g,'%23').replace(/\?/g,'%3F').replace(/%252B/g,'%2B');
const clock=s=>{s=Math.max(0,Math.floor(s||0));const h=Math.floor(s/3600),m=Math.floor(s/60)%60,x=String(s%60).padStart(2,'0');return d(h?h+':'+String(m).padStart(2,'0')+':'+x:m+':'+x)};
const head=(h,p='',b='')=>`<div class="ph"><div class="in">${b?`<a class="back" href="#${b}">${t('back')}</a>`:''}<h1>${h}</h1>${p?`<p>${p}</p>`:''}</div></div>`;
const wait=()=>`<section><div class="in" role="status">${t('load')}</div></section>`,fail=()=>`<section><div class="in"><p>${t('err')}</p><button class="go s" data-a="retry">${t('retry')}</button></div></section>`;

/* ---------- content ---------- */
let D,talks=new Map;
const data=fetch('data.json?v=2').then(r=>r.ok?r.json():Promise.reject()).then(x=>{D=x;x.audio.forEach(([id,name,pre,ts])=>ts.forEach(([i,title,p],k)=>talks.set(i,{i,title,s:id,name,k,ext:p.startsWith('http'),src:url(p.startsWith('http')?p:p.startsWith('audios/')||p.startsWith('18mileforest/')?p:pre+p)})));x.n=talks.size});
const page={};
const wp=id=>page[id]??=fetch(API+id+'?_fields=content').then(r=>r.ok?r.json():Promise.reject()).then(j=>new DOMParser().parseFromString(j.content.rendered,'text/html')).catch(e=>{delete page[id];throw e});
/* The story is one long page on their site. Short bold lines are its headings, so each one starts a chapter. Only plain text is kept. */
let story;const getStory=async()=>story??=(doc=>{const out=[];let last=false;doc.body.querySelectorAll('p,li').forEach(e=>{const s=e.textContent.replace(/\s+/g,' ').trim(),z=x=>x.replace(/\s/g,'').length;if(!s)return;
  const h=s.length<90&&z([...e.querySelectorAll('strong')].map(x=>x.textContent).join(''))>=z(s)*.9;
  if(h&&!last)out.push({h:s,sub:[],p:[]});else if(h&&out.at(-1).sub.length<1)out.at(-1).sub.push(s);else{if(!out.length)out.push({h:s.slice(0,40),sub:[],p:[]});out.at(-1).p.push(s)}last=h});return out})(await wp(401));

/* ---------- retreats ---------- */
const CAL=[['01-08','new'],['01-22','new'],['02-12','old'],['02-26','new'],['03-12','new'],['03-26','old'],['04-12','both',6],['05-07','new'],['05-21','new'],['06-04','old'],['06-18','new'],['07-09','new'],['07-23','old'],['08-06','new'],['08-20','new'],['09-03','old'],['09-17','new'],['10-08','new'],['10-22','old'],['11-05','new'],['11-19','new'],['12-03','old'],['12-17','new']];
const shift=(x,n)=>{const e=new Date(x+'T00:00Z');e.setUTCDate(e.getUTCDate()+n);return e.toISOString().slice(0,10)};
const R=CAL.map(([m,kind,n=3],i)=>({no:82+i,kind,a:'2027-'+m,b:shift('2027-'+m,n-1)}));
R.forEach((r,i)=>{if(!i)return r.open='2026-12-22';let x=shift(R[i-1].b,1);while(new Date(x+'T00:00Z').getUTCDay()!==2)x=shift(x,1);r.open=x});
/* the trial sign-up is set to 12 January 2027, the day the 83rd opens, so the site uses the same day until then */
const now=new Date(Date.now()+6.5*36e5).toISOString().slice(0,10),TODAY=now>'2027-01-12'?now:'2027-01-12';
const coming=()=>R.filter(r=>r.a>TODAY),isOpen=r=>r.open<=TODAY;
const day=x=>+x.slice(8),mon=x=>MON[+x.slice(5,7)-1][l],ord=n=>l?`(${d(n)}) ကြိမ်မြောက်`:n+(['th','st','nd','rd'][n%100>10&&n%100<14?0:n%10]||'th')+' retreat';
const span=r=>l?`၂၀၂၇ ${mon(r.a)} ${d(day(r.a))} မှ ${d(day(r.b))} ရက်`:`${day(r.a)} to ${day(r.b)} ${mon(r.a)} 2027`;
const opens=r=>l?`${mon(r.open)} ${d(day(r.open))} ရက်၊ အင်္ဂါနေ့ မနက် ၉ နာရီတွင် စာရင်းစဖွင့်ပါမည်။`:`Sign-up opens Tuesday ${day(r.open)} ${mon(r.open)}, 9:00 am.`;
const su=r=>`sign-up/?preview${r?'&r='+r.no:''}`;
const card=r=>`<li class="${isOpen(r)?'open':''}"><p class="num"><b>${d(day(r.a))}</b>${l?mon(r.a):mon(r.a).slice(0,3)}</p><div><h3>${ord(r.no)}</h3><p>${t('k_'+r.kind)}</p><p class="soft">${l?`${d(day(r.a))} မှ ${d(day(r.b))} ရက်`:`${day(r.a)} to ${day(r.b)} ${mon(r.a)}`}</p>${isOpen(r)?`<a class="go s" href="${su(r)}">${t('go')}</a>`:`<p class="soft">${opens(r)}</p>`}</div></li>`;
const prep=()=>`<section class="come"><div class="in"><h2>${t('prep')}</h2><dl>${PREP.map(([a,b])=>`<div><dt>${a[l]}</dt><dd>${b[l]}</dd></div>`).join('')}</dl></div></section>`;

/* ---------- lists ---------- */
const row=x=>{const at=mem.get('at')?.[x.i],on=cur?.i===x.i;return x.ext?`<li><a href="${esc(x.src)}" target="_blank" rel="noopener"><span>${my(x.title)}</span><span>${t('opens')}</span></a></li>`:`<li data-t="${x.i}" class="${on?'on':''}"><button data-a="play" data-v="${x.i}"><span>${my(x.title)}<small ${at>20?'':'hidden'}>${at>20?T.heard[l].replace('{n}',clock(at)):''}</small></span><span class="act">${t(on&&!au.paused?'pause':'play')}</span></button></li>`};
const sRow=s=>`<li><a href="#audio/${s[0]}">${my(s[1])}<span>${t('nt',s[3].length)}</span></a></li>`;
const inSeries=s=>s[3].map(x=>talks.get(x[0]));
const book=b=>`<li><a href="${esc(url(b[1]))}" target="_blank" rel="noopener"><img src="${esc(url(b[2]))}" alt="" loading="lazy"><b lang="my">${esc(b[0])}</b></a></li>`;
const pic=(a,p,big)=>a[2]==='d'?`https://drive.google.com/thumbnail?id=${p}&sz=w${big?1600:480}`:url('18mileforest/wp-content/uploads/'+(Array.isArray(p)?p[big?1:0]:p));

/* ---------- pages ---------- */
let kind='all',q='';
const V={
home(){const r=coming(),x=r.find(isOpen)||r[0],c=mem.get('last'),lt=c&&talks.get(c),s=D.audio.find(s=>s[3].length>10);
  return `<div class="hero"><div class="in"><div><h1>${t('h')}</h1><p style="margin-top:12px">${t('hp')}</p>${x?`<div class="next"><p class="soft">${ord(x.no)}</p><p class="num when">${span(x)}</p><p>${t('k_'+x.kind)}${l?'၊':'.'} ${isOpen(x)?t('openNow'):opens(x)}</p><a class="go" href="${isOpen(x)?su(x):'#retreats'}">${t(isOpen(x)?'go':'allD')}</a></div>`:''}</div><img src="img/path.webp" alt="" fetchpriority="high"></div></div>
  ${lt&&!cur?`<section style="padding-bottom:0"><div class="in"><h2 style="margin-bottom:14px">${t('cont')}</h2><ul class="rows">${row(lt)}</ul></div></section>`:''}
  <section><div class="in"><div class="top"><h2>${t('dh')}</h2><a href="#retreats">${t('allD')}</a></div><ul class="dates">${r.slice(0,3).map(card).join('')}</ul></div></section>
  <img class="wide" src="img/hall.webp" alt="" loading="lazy">
  <section><div class="in"><div class="top"><div><h2>${t('newest')}</h2><p class="soft">${my(s[1])}</p></div><a href="#audio">${t('allA')}</a></div><ul class="rows">${inSeries(s).slice(0,6).map(row).join('')}</ul></div></section>
  <section class="come"><div class="in two mid"><div><h2>${t('life')}</h2><p style="margin-top:12px">${t('l1')}</p><a class="go" href="#life">${t('lread')}</a></div><img class="half" src="img/road.webp" alt="" loading="lazy"></div></section>
  <section><div class="in"><div class="top"><h2>${t('books')}</h2><a href="#books">${t('allB')}</a></div><ul class="books">${D.books.slice(0,6).map(book).join('')}</ul></div></section>`},
retreats(){const xs=coming().filter(r=>kind==='all'||r.kind===kind||r.kind==='both');return head(t('retreats'),t('dp'))+`<section><div class="in"><div class="pick">${['all','new','old'].map(k=>`<button data-a="kind" data-v="${k}" aria-pressed="${kind===k}">${t('k_'+k)}</button>`).join('')}</div><p class="soft" style="margin-bottom:22px;max-width:46em">${t('kn')}</p><ul class="dates">${xs.map(card).join('')}</ul></div></section>`+prep()},
async life(n){const at=mem.get('ch'),c=await getStory();n=+n;
  if(!n||!c[n-1])return head(t('life'),t('lp'))+`<section><div class="in two mid"><div><p>${t('l1')}</p><p class="soft" style="margin-top:12px">${t('chs',c.length)}</p><a class="go" href="#life/${at&&c[at-1]?at:1}">${at>1&&c[at-1]?t('lcont',at):t('lstart')}</a></div><img class="port" src="${PORTRAIT}" alt="${t('lp')}" loading="lazy"></div></section><section class="tight"><div class="in"><h2 style="margin-bottom:14px">${t('toc')}</h2><ol class="toc" lang="my">${c.map((x,i)=>`<li><a href="#life/${i+1}"><span>${d(i+1)}</span>${esc(x.h)}</a></li>`).join('')}</ol></div></section>`;
  mem.set('ch',n);const x=c[n-1];
  return head(`<span lang="my">${esc(x.h)}</span>`,x.sub.map(my).join(''),'life').replace('<h1>',`<p class="soft" style="margin:0">${t('ch',n)}</p><h1>`)+`<section><div class="in read"><div class="sizes"><span>${t('size')}</span><button data-a="size" data-v="-1" aria-label="${t('smaller')}">က</button><button data-a="size" data-v="1" aria-label="${t('bigger')}">က</button></div><div class="t" lang="my" style="font-size:${sz()}px">${x.p.map(p=>`<p>${esc(p)}</p>`).join('')}</div><div class="turn">${n>1?`<a href="#life/${n-1}">${t('cprev')}</a>`:'<span></span>'}${c[n]?`<a class="go" style="margin:0;width:auto" href="#life/${n+1}">${t('cnext')}</a>`:''}</div></div></section>`},
audio(id){const s=id&&D.audio.find(s=>s[0]==id);
  if(s)return head(my(s[1]),t('nt',s[3].length),'audio')+`<section><div class="in"><button class="go" style="margin:0 0 24px" data-a="play" data-v="${inSeries(s).find(x=>!x.ext).i}">${t('playAll')}</button><ul class="rows">${inSeries(s).map(row).join('')}</ul></div></section>`;
  return head(t('audio'),t('ap',D.n))+`<section><div class="in"><label class="f" for="q">${t('find')}<input id="q" type="search" autocomplete="off" value="${esc(q)}"></label><div id="hits">${hits()}</div></div></section>`},
books:()=>head(t('books'),t('bp'))+`<section><div class="in"><ul class="books all">${D.books.map(book).join('')}</ul></div></section>`,
yogi:()=>head(t('yogi'),t('yp'))+`<section><div class="in two"><form id="yf" novalidate><label class="f" for="yn">${t('y1')}<input id="yn" autocomplete="off" autocapitalize="characters"></label><label class="f" for="yt">${t('y2')}<input id="yt" autocomplete="off"></label><button class="go" style="margin:0">${t('y3')}</button><p class="soft" style="margin-top:18px">${t('yp2')}</p></form><div id="yr" role="status"></div></div></section>`,
photos(n){const a=n&&D.albums[n-1];
  if(a)return head(my(a[0]),t('np',a[3].length),'photos')+`<section><div class="in"><div class="pics">${a[3].map((p,i)=>`<button data-a="pic" data-v="${i}" aria-label="${d(i+1)}"><img src="${esc(pic(a,p))}" alt="" loading="lazy" referrerpolicy="no-referrer"></button>`).join('')}</div></div></section>`;
  return head(t('photos'),t('pp'))+`<section><div class="in"><ul class="albums">${D.albums.map((a,i)=>`<li><a href="#photos/${i+1}"><img src="${esc(pic(a,a[3][a[3].length>3?2:0]))}" alt="" loading="lazy" referrerpolicy="no-referrer"><h3>${my(a[0])}</h3><p class="soft">${t('np',a[3].length)}${l?'၊':','} ${d(a[1].slice(0,4))}</p></a></li>`).join('')}</ul></div></section>`},
contact:()=>head(t('contact'),t('sub'))+`<section><div class="in two"><div><h2 style="margin-bottom:14px">${t('call')}</h2><ul class="rows">${tel()}</ul></div><div><h2 style="margin-bottom:14px">${t('onl')}</h2><ul class="rows">${WEB.map(([a,b])=>`<li><a href="${b}">${a}</a></li>`).join('')}</ul><h2 style="margin-top:36px">${t('app')}</h2><p>${t('appP')}</p><p class="apps">${APPS.map(([a,b])=>`<a href="${b}">${a}</a>`).join('')}</p></div></div></section>`};
const tel=()=>TEL.map(([n,w])=>`<li><a href="tel:${n.replace(/ /g,'')}"><span>${n}</span><span>${w[l]}</span></a></li>`).join('');
const sz=()=>mem.get('size')||18;
const flat=s=>lat(s).toLowerCase().replace(/[\s_()၊။.–-]/g,'');
function hits(){const k=flat(q);if(!k)return `<ul class="rows">${D.audio.map(sRow).join('')}</ul>`;
  const s=D.audio.filter(x=>flat(x[1]).includes(k)),w=[...talks.values()].filter(x=>flat(x.title).includes(k));
  return (s.length?`<h2>${t('fS')}</h2><ul class="rows" style="margin:12px 0 34px">${s.map(sRow).join('')}</ul>`:'')+(w.length?`<h2>${t('fT')}</h2><ul class="rows" style="margin-top:12px">${w.slice(0,60).map(row).join('')}</ul>${w.length>60?`<p class="soft" style="margin-top:14px">${t('more',w.length-60)}</p>`:''}`:'')||`<p>${t('none')}</p>`}

/* ---------- frame ---------- */
function frame(){document.documentElement.lang=l?'my':'en';const brand=`<a class="name" href="#home"><img src="${LOGO}" alt="" width="84" height="84"><span>${t('name')}<small>${t('sub')}</small></span></a>`;
  $('top').innerHTML=`<div class="in bar">${brand}${PREVIEW?`<button class="lang" id="menu" data-a="menu" aria-expanded="false" aria-controls="nav">${t('menu')}</button>`:''}<button class="lang" data-a="lang" lang="${l?'en':'my'}">${l?'English':'မြန်မာ'}</button></div>${PREVIEW?`<nav id="nav"><div class="in">${PAGES.map(p=>`<a href="#${p}">${t(p)}</a>`).join('')}</div></nav>`:''}`;
  $('foot').innerHTML=PREVIEW?`<div class="in"><div>${brand}</div><ul>${PAGES.slice(1,7).map(p=>`<li><a href="#${p}">${t(p)}</a></li>`).join('')}</ul><div><p>${t('call')}</p>${TEL.slice(0,2).map(([n])=>`<a href="tel:${n.replace(/ /g,'')}">${n}</a><br>`).join('')}<a href="mailto:info@18mileforest.com">info@18mileforest.com</a><br><a href="https://www.facebook.com/18milesforest/">Facebook</a></div><p class="note">${t('note')}</p></div>`:''}
let turn=0;
async function show(top){const me=++turn;
  if(!PREVIEW){$('main').innerHTML=`<section><div class="in read"><h1>${t('gateH')}</h1><p style="margin-top:14px">${t('gateP')}</p><a class="go" href="https://www.18mileforest.com/">${t('gateB')}</a></div></section>`;return}
  let [p,a]=location.hash.slice(1).split('/');if(p==='biography')p='life';if(!V[p])p='home';
  document.querySelectorAll('#nav a').forEach(e=>e.hash==='#'+p?e.setAttribute('aria-current','page'):e.removeAttribute('aria-current'));$('nav').classList.remove('open');$('menu').setAttribute('aria-expanded',false);
  if(top)scrollTo(0,0);document.title=(p==='home'?'':t(p)+' | ')+t('name');
  const slow=setTimeout(()=>{if(me===turn)$('main').innerHTML=(p==='home'?'':head(t(p)))+wait()},150);
  let h;try{await data;h=await V[p](a)}catch{h=(p==='home'?'':head(t(p)))+fail()}clearTimeout(slow);if(me!==turn)return;
  $('main').innerHTML=h;if(top&&a!==undefined&&p!=='home')document.title=$('main').querySelector('h1').textContent+' | '+t('name')}

/* ---------- player ---------- */
const au=$('au');let cur=null,bad=false,drag=false;
const sib=n=>{if(!cur)return;const s=D.audio.find(s=>s[0]===cur.s),x=inSeries(s)[cur.k+n];return x&&!x.ext?x:null};
const keep=()=>{if(!cur||!au.currentTime)return;const m=mem.get('at')||{};if(au.duration&&au.currentTime>au.duration-20)delete m[cur.i];else m[cur.i]=Math.floor(au.currentTime);mem.set('at',m)};
function start(x){keep();cur=x;bad=false;mem.set('last',x.i);const at=mem.get('at')?.[x.i]||0;au.src=x.src;au.onloadedmetadata=()=>{if(at>5)au.currentTime=at;au.playbackRate=mem.get('rate')||1;tick()};au.play().catch(()=>{});bar();
  if('mediaSession'in navigator){navigator.mediaSession.metadata=new MediaMetadata({title:x.title,artist:T.name[l],album:x.name,artwork:[{src:LOGO,sizes:'300x300',type:'image/png'}]});const h={play:()=>au.play(),pause:()=>au.pause(),previoustrack:sib(-1)?()=>start(sib(-1)):null,nexttrack:sib(1)?()=>start(sib(1)):null,seekbackward:()=>au.currentTime-=15,seekforward:()=>au.currentTime+=15};for(const k in h)try{navigator.mediaSession.setActionHandler(k,h[k])}catch{}}}
function bar(){const p=$('player');p.hidden=!cur;if(cur){const on=!au.paused;p.setAttribute('aria-label',t('audio'));p.innerHTML=`<div class="in"><div><div class="ti">${my(cur.title)}</div><small>${my(cur.name)}</small></div><div class="ct"><button data-a="prev" ${sib(-1)?'':'disabled style="opacity:.4"'}>${t('prev')}</button><button class="pp ${on?'is':''}" data-a="toggle" aria-label="${t(on?'pause':'play')}"><i></i></button><button data-a="nextT" ${sib(1)?'':'disabled style="opacity:.4"'}>${t('next')}</button></div><div class="r"><div class="sk"><span id="tc"></span><input type="range" id="sk" min="0" max="1000" value="0" aria-label="${t('seek')}"><span id="tt"></span></div><div class="ex"><button data-a="b15">${t('b15')}</button><button data-a="rate">${d(mem.get('rate')||1)}×</button><a class="dl" href="${esc(cur.src)}" target="_blank" rel="noopener">${t('dl')}</a><button data-a="stop">${t('close')}</button></div></div>${bad?`<p class="er" role="alert">${t('aerr')}</p>`:''}</div>`;tick()}
  document.querySelectorAll('[data-t]').forEach(e=>{const on=cur&&e.dataset.t==cur.i;e.classList.toggle('on',!!on);e.querySelector('.act').textContent=t(on&&!au.paused?'pause':'play')})}
const tick=()=>{if(!$('sk'))return;$('tc').textContent=clock(au.currentTime);$('tt').textContent=au.duration?clock(au.duration):'';if(!drag)$('sk').value=au.duration?au.currentTime/au.duration*1000:0};
au.ontimeupdate=()=>{tick();if(Math.floor(au.currentTime)%5===0)keep()};au.onplay=au.onpause=()=>{keep();bar()};au.onerror=()=>{if(!cur)return;bad=true;bar()};au.onplaying=()=>{if(bad){bad=false;bar()}};au.onended=()=>{keep();const x=sib(1);x?start(x):bar()};addEventListener('pagehide',keep);
const toggle=()=>{if(bad)start(cur);else au.paused?au.play().catch(()=>{}):au.pause()};

/* ---------- photo viewer ---------- */
let al,pi;const vw=$('view');
function photo(i){const a=al,n=a[3].length;pi=i;vw.innerHTML=`<div class="bar"><span>${d(i+1)} / ${d(n)}</span><button data-a="vx">${t('close')}</button></div><img src="${esc(pic(a,a[3][i],1))}" alt="" referrerpolicy="no-referrer"><div class="bar"><button data-a="vp" ${i?'':'disabled'}>${t('pv')}</button><button data-a="vn" ${i<n-1?'':'disabled'}>${t('nx')}</button></div>`;if(!vw.open)vw.showModal();if(i<n-1)new Image().src=pic(a,a[3][i+1],1)}
const step=n=>{const i=pi+n;if(al[3][i])photo(i)};let tx;
vw.ontouchstart=e=>tx=e.touches.length===1?e.touches[0].clientX:null;vw.ontouchend=e=>{if(tx==null)return;const x=e.changedTouches[0].clientX-tx;if(Math.abs(x)>50)step(x<0?1:-1)};vw.onkeydown=e=>{if(e.key==='ArrowLeft')step(-1);if(e.key==='ArrowRight')step(1)};

/* ---------- yogi lookup: reads the center's register and shows one matching record ---------- */
const nm=s=>flat(s).replace(/^(ဦး|ဒေါ်|u(?=[a-z]{4})|daw)/,'');
async function find(){const n=$('yn').value.trim(),w=nm($('yt').value),r=$('yr');if(!n||w.length<2){r.innerHTML=`<div class="rec"><p>${t('yneed')}</p></div>`;return}
  r.innerHTML=`<p>${t('load')}</p>`;let doc;try{doc=await wp(1668)}catch{r.innerHTML=`<div class="rec"><p>${t('err')}</p></div>`;return}
  const m=lat(n).toUpperCase().match(/^0*(\d+)\W*([A-Z]?)$/),hit=m&&[...doc.querySelectorAll('tbody tr')].map(x=>[...x.cells].map(c=>c.textContent.trim())).find(c=>{const y=(c[0]||'').toUpperCase().match(/^0*(\d+)\W*([A-Z]?)$/);return y&&y[1]===m[1]&&(!m[2]||m[2]===y[2])&&[c[1],c[2]].some(v=>nm(v||'')===w)});
  r.innerHTML=`<div class="rec">${hit?`<h2>${t('yok')}</h2><dl>${['yn','ya','yf','yc'].map((k,i)=>hit[i]?`<dt>${t(k)}</dt><dd>${esc(hit[i])}</dd>`:'').join('')}</dl><a class="go" href="#retreats">${t('dh')}</a>`:`<p>${t('yno')}</p>`}</div>`}

/* ---------- events ---------- */
const A={menu:()=>$('menu').setAttribute('aria-expanded',$('nav').classList.toggle('open')),lang(){l=1-l;mem.set('lang',l);const v=['yn','yt'].map(i=>$(i)?.value);frame();show().then(()=>['yn','yt'].forEach((i,k)=>{if($(i))$(i).value=v[k]||''}));bar()},
play(v){const x=talks.get(+v);cur?.i===x.i?toggle():start(x)},toggle,prev:()=>start(sib(-1)),nextT:()=>start(sib(1)),b15:()=>au.currentTime=Math.max(0,au.currentTime-15),rate(){const r=[1,1.25,1.5,.75],n=r[(r.indexOf(mem.get('rate')||1)+1)%4];mem.set('rate',n);au.playbackRate=n;bar()},stop(){keep();au.pause();cur=null;au.removeAttribute('src');au.load();bar()},
kind(v){kind=v;show()},retry:()=>location.reload(),size(v){const n=Math.min(28,Math.max(15,sz()+2*v));mem.set('size',n);document.querySelector('.t').style.fontSize=n+'px'},
pic(v){al=D.albums[location.hash.split('/')[1]-1];photo(+v)},vx:()=>vw.close(),vp:()=>step(-1),vn:()=>step(1)};
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b)A[b.dataset.a](b.dataset.v)});
document.addEventListener('input',e=>{if(e.target.id==='q'){q=e.target.value;$('hits').innerHTML=hits()}if(e.target.id==='sk'){drag=true;$('tc').textContent=clock(e.target.value/1000*(au.duration||0))}});
document.addEventListener('change',e=>{if(e.target.id==='sk'){drag=false;if(au.duration)au.currentTime=e.target.value/1000*au.duration}});
document.addEventListener('submit',e=>{e.preventDefault();if(e.target.id==='yf')find()});
document.addEventListener('error',e=>{const i=e.target;if(i.tagName==='IMG'){const b=i.closest('.pics button');if(b)b.hidden=true;else i.style.visibility='hidden'}},true);
let was=location.hash;const pos={};addEventListener('scroll',()=>{pos[was]=scrollY},{passive:true});let pop=false;document.addEventListener('click',e=>{if(e.target.closest('a[href^="#"]'))pop='link'},true);
try{history.scrollRestoration='manual'}catch{}
addEventListener('hashchange',()=>{const back=pop!=='link',y=pos[location.hash];pop=false;const h=location.hash;if(vw.open)vw.close();was='';show(true).then(()=>{was=h;if(back&&y)scrollTo(0,y)})});
frame();show();
}
