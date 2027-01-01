/* The photo viewer, the photo albums and the yogi list. They open inside the same page, so a talk keeps playing. */
{const {$,d,esc,url}=Mile,calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const look=$('look'),big=look.querySelector('img');let list=[],at=0,n=0;
function pic(i,from){if(!list.length)return;at=(i+list.length)%list.length;const me=++n,p=list[at];big.style.opacity=from?'':.25;big.onload=()=>{if(me!==n)return;big.style.opacity='';if(calm)return;const a=from?.getBoundingClientRect(),z=big.getBoundingClientRect();big.animate(a?[{transform:`translate(${a.x+a.width/2-z.x-z.width/2}px,${a.y+a.height/2-z.y-z.height/2}px) scale(${Math.min(1,a.height/z.height)})`},{transform:'none'}]:[{opacity:.2,transform:'scale(.97)'},{opacity:1,transform:'none'}],{duration:a?480:260,easing:'cubic-bezier(.2,.8,.2,1)'})};big.src=p.src;big.alt=p.alt;look.querySelector('p').textContent=p.cap||p.alt;const k=list[at+1];if(k)new Image().src=k.src}
Mile.look=(l,i,from)=>{list=l;look.showModal();Mile.layer(look,()=>{look.close();big.removeAttribute('src')});pic(i,from)};
$('lp').onclick=()=>pic(at-1);$('ln').onclick=()=>pic(at+1);$('lx').onclick=()=>Mile.back();look.oncancel=e=>{e.preventDefault();Mile.back()};look.onclick=e=>{if(e.target===look)Mile.back()};look.onkeydown=e=>{if(e.key==='ArrowLeft')pic(at-1);if(e.key==='ArrowRight')pic(at+1)};
let sx=null;look.ontouchstart=e=>sx=e.touches.length===1?e.touches[0].clientX:null;look.ontouchend=e=>{if(sx===null)return;const x=e.changedTouches[0].clientX-sx;if(Math.abs(x)>50)pic(at+(x<0?1:-1))};

const src=(a,p,b)=>a[2]==='d'?`https://drive.google.com/thumbnail?id=${p}&sz=w${b?1600:480}`:url('18mileforest/wp-content/uploads/'+(Array.isArray(p)?p[b?1:0]:p)),img=(a,p)=>`<img src="${esc(src(a,p))}" alt="" loading="lazy" referrerpolicy="no-referrer">`;
const head=(h,p,b)=>`<div class="vh"><div class="in"><a href="${b||'#top'}">${b?'ဓာတ်ပုံများ':'မူလစာမျက်နှာ'} သို့ ပြန်ရန်</a><h1>${h}</h1>${p?`<p>${p}</p>`:''}</div></div>`;
const V={photos(k){const a=Mile.albums[k-1];if(!a)return head('ဓာတ်ပုံများ')+`<div class="in"><ul class="albums">${Mile.albums.map((a,i)=>`<li><a href="#/photos/${i+1}"><span class="f">${img(a,a[3][a[3].length>3?2:0])}</span><h2>${esc(a[0])}</h2><p>${d(a[3].length)} ပုံ · ${d(a[1].slice(0,4))}</p></a></li>`).join('')}</ul></div>`;
  return head(esc(a[0]),d(a[3].length)+' ပုံ','#/photos')+`<div class="in"><div class="wall">${a[3].map((p,i)=>`<button data-p="${i}" aria-label="ဓာတ်ပုံ ${d(i+1)}">${img(a,p)}</button>`).join('')}</div></div>`},
yogi:()=>head('ယောဂီစာရင်း')+`<div class="in yg"><form id="yf" novalidate><label>ယောဂီနံပါတ်<input id="yn" autocomplete="off" autocapitalize="characters" placeholder="၀၀၁-B"></label><label>အမည် (သို့) အဖအမည်<input id="yt" autocomplete="off"></label><button>ရှာရန်</button><p>ယောဂီနံပါတ်နှင့် အမည် ကိုက်ညီမှသာ ပြပါမည်။</p></form><div id="yr" role="status"></div></div>`};
let albumNo=0;$('view').onclick=e=>{const b=e.target.closest('[data-p]');if(!b)return;const a=Mile.albums[albumNo-1],ok=a[3].map((p,i)=>({i,p})).filter(x=>!$('view').querySelector(`[data-p="${x.i}"]`).hidden),i=+b.dataset.p;Mile.look(ok.map(x=>({src:src(a,x.p,1),alt:a[0],cap:`${d(x.i+1)} / ${d(a[3].length)}`})),ok.findIndex(x=>x.i===i),b)};
$('view').addEventListener('error',e=>{const b=e.target.closest('.wall button');if(b)b.hidden=true;else e.target.style.visibility='hidden'},true);

/* The yogi list reads the center's own page and shows only the one record that matches. */
const lat=s=>String(s).replace(/[၀-၉]/g,x=>'၀၁၂၃၄၅၆၇၈၉'.indexOf(x)),nm=s=>lat(s).toLowerCase().replace(/[\s_()၊။.–-]/g,'').replace(/^(ဦး|ဒေါ်|u(?=[a-z]{4})|daw)/,'');let reg;
$('view').onsubmit=async e=>{e.preventDefault();const n=$('yn').value.trim(),w=nm($('yt').value),r=$('yr');if(!n||w.length<2){r.innerHTML='<p>ယောဂီနံပါတ်နှင့် အမည်ကို ဖြည့်ပါ။</p>';return}r.innerHTML='<p>ရှာနေသည်</p>';
  try{if(!reg){const t=await(await fetch('https://www.18mileforest.com/wp-json/wp/v2/pages/1668?_fields=content')).text();reg=[...new DOMParser().parseFromString(JSON.parse(t.slice(t.indexOf('{"content"'))).content.rendered,'text/html').querySelectorAll('tbody tr')].map(x=>[...x.cells].map(c=>c.textContent.trim()))}}catch{r.innerHTML='<p>ဖွင့်၍မရပါ။ အင်တာနက်ကို စစ်ဆေးပြီး ထပ်ရှာပါ။</p>';return}
  const key=s=>lat(s||'').toUpperCase().match(/^0*(\d+)\W*([A-Z]?)$/),m=key(n),hit=m&&reg.find(c=>{const y=key(c[0]);return y&&y[1]===m[1]&&(!m[2]||m[2]===y[2])&&[c[1],c[2]].some(v=>nm(v||'')===w)});
  r.innerHTML=hit?`<h2>စာရင်းတွင် ရှိပါသည်</h2><dl>${['ယောဂီနံပါတ်','အမည်','အဖအမည်','နိုင်ငံ'].map((k,i)=>hit[i]?`<dt>${k}</dt><dd>${esc(hit[i])}</dd>`:'').join('')}</dl>`:'<p>ကိုက်ညီသော စာရင်း မတွေ့ပါ။ နံပါတ်နှင့် အမည်ကို ပြန်စစ်ပါ။</p>'};

/* #/photos, #/photos/3 and #/yogi open here; every other address is a place on the home page */
const home=$('top'),view=$('view');let was=null,homeY=0;const ys={};
addEventListener('scroll',()=>{if(was)ys[was]=scrollY;else if(was==='')homeY=scrollY},{passive:true});
async function route(first){const h=location.hash,m=h.match(/^#\/(\w+)(?:\/(\d+))?$/),v=m&&V[m[1]]?h:'';if(v===was)return;const back=was!==null&&route.back;route.back=true;const y=v?ys[v]:homeY;was=null;
  if(v){try{await Mile.ready}catch{return}if(location.hash!==h)return;albumNo=+m[2]||0;view.innerHTML=V[m[1]](m[2]);home.hidden=true;view.hidden=false;view.classList.remove('go');void view.offsetWidth;view.classList.add('go');document.title=view.querySelector('h1').textContent+' | ၁၈ မိုင်တောရ';scrollTo({top:back&&y||0,behavior:'instant'});if(!first)view.focus({preventScroll:true})}
  else{const from=!view.hidden;home.hidden=false;view.hidden=true;view.innerHTML='';document.title='၁၈ မိုင်တောရ | 18 Mile Forest Dhamma Center';if(from){const t=h.length>1&&!route.pop&&document.getElementById(h.slice(1));if(t&&t!==home)t.scrollIntoView({behavior:'instant'});else scrollTo({top:back?homeY:0,behavior:'instant'})}}
  was=v;document.body.classList.remove('down')}
route.back=true;document.addEventListener('click',e=>{if(e.target.closest('a[href^="#"]'))route.back=false},true);addEventListener('hashchange',()=>route());history.scrollRestoration='manual';route(true)}
