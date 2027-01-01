/* The same sign-up app as ../../app.js, dressed like the main site. */
window.IMG={road:'../img/road.webp',hall:'../img/hall.webp'};
Object.assign(PH.mile,{h:['Vipassanā retreats at 18 Mile Forest','၁၈ မိုင်တောရ ဝိပဿနာတရားစခန်း'],a:['road','A monk walking on the forest road','တောလမ်းပေါ်တွင် လျှောက်လာသော ရဟန်းတော်'],b:['road','The forest road','တောလမ်း'],c:['hall','Yogis in the hall','ဓမ္မာရုံတွင် တရားနာနေသော ယောဂီများ'],d:['road','The forest road','တောလမ်း']});
{const n=new Date(Date.now()+6.5*36e5).toISOString().slice(0,10);if(n>TODAYS.mile)TODAYS.mile=n}
const LOGO='../img/logo.webp';
topbar=()=>{const off=U.view==='office',nl=(v,k)=>`<button class="nl" data-a="jump" data-v="${v}">${t(k)}</button>`;
  return `<header class="nav"><div class="in"><a class="brand" href="../?preview"><img src="${LOGO}" alt="" width="58" height="58"><span>${CN.mile.n[L()]}<small>${L()?'ပင်မ ဝက်ဘ်ဆိုက်သို့ ပြန်ရန်':'Back to the main website'}</small></span></a>${off?`<button data-a="role" data-v="home">${t('toYogi')}</button>`:nl('list','n1')+nl('how','n2')+`<button class="nl" data-a="status">${t('n3')}</button>`}<button class="lang" data-a="lang" lang="${L()?'en':'my'}">${L()?'English':'မြန်မာ'}</button></div></header>`};
try{const x=JSON.parse(localStorage.getItem('mile-lang'));if(x===0)U.lang='en';if(x===1)U.lang='my'}catch{}
addEventListener('click',e=>{if(e.target.closest('[data-a=lang]'))setTimeout(()=>{try{localStorage.setItem('mile-lang',L()?1:0)}catch{}})});
/* a retreat picked on the main site opens straight at its first step */
{const r=new URLSearchParams(location.search).get('r'),x=r&&C().retreats.find(x=>x.id===r);
if(x&&isOpen(x)&&!history.state?.seen&&U.view==='home'){history.replaceState({...history.state,seen:1},'','?preview');go('check',{r})}else render()}
