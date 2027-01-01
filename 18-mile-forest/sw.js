/* Lets the main site open without internet. Sign-up always goes to the network; without it, offline.html says nothing was sent. */
const SHELL='mile-shell',FONTS='mile-fonts',BOOKS='mile-books',HOME=new URL('./',self.location).href,OFF=HOME+'offline.html';
const FONT='https://fonts.googleapis.com/css2?family=Padauk:wght@400;700&display=swap';
const parts=h=>[...new Set([...h.matchAll(/(?:src|href)="((?:[\w-]+\.(?:js|css|json|webmanifest)|img\/logo\.webp)(?:\?[^"]*)?)"/g)].map(x=>HOME+x[1]))];
async function keep(res){const c=await caches.open(SHELL),h=await res.clone().text(),want=parts(h);
  await Promise.all(want.map(async u=>{if(!await c.match(u)){const r=await fetch(u);if(!r.ok)throw Error(u);await c.put(u,r)}}));
  await c.put(HOME,res);for(const k of await c.keys())if(/\/18-mile-forest\/[\w-]+\.(js|css|json)\?/.test(k.url)&&!want.includes(k.url))await c.delete(k)}
async function fonts(){const c=await caches.open(FONTS);if(await c.match(FONT,{ignoreVary:true}))return;const r=await fetch(FONT),t=await r.clone().text();await Promise.all([...t.matchAll(/url\((https:[^)]+)\)/g)].map(async m=>c.put(m[1],await fetch(m[1]))));await c.put(FONT,r)}
self.addEventListener('install',e=>e.waitUntil((async()=>{const r=await fetch(HOME,{cache:'no-cache'});if(!r.ok)throw Error('home');await keep(r);await(await caches.open(SHELL)).put(OFF,await fetch(OFF,{cache:'no-cache'}));await fonts().catch(()=>{});await self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
async function home(e){const old=()=>caches.match(HOME,{ignoreSearch:true}),net=fetch(HOME,{cache:'no-cache'}).then(r=>{if(!r.ok)throw 0;const k=r.clone();e.waitUntil(keep(k).catch(()=>{}));return r});net.catch(()=>{});
  try{return await Promise.race([net,new Promise((_,n)=>setTimeout(n,4000))])}catch{return await old()||net}}
const first=async(name,q)=>{const c=await caches.open(name),m=await c.match(q,{ignoreVary:true});if(m)return m;const r=await fetch(q);if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r};
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)){if(u.hostname==='fonts.gstatic.com'||q.url===FONT)e.respondWith(first(FONTS,q));return}
  if(!q.url.startsWith(HOME))return;const p=q.url.slice(HOME.length).split(/[?#]/)[0];
  if(q.mode==='navigate'){if(p===''||p==='index.html')return e.respondWith(home(e));return e.respondWith(fetch(q).catch(()=>caches.match(OFF)))}
  if(p.startsWith('sign-up/'))return;
  if(p.startsWith('books/'))return e.respondWith(caches.open(BOOKS).then(c=>c.match(q.url)).then(m=>m||fetch(q)));
  if(/^(img\/[^/]+|[\w-]+\.(js|css|json|webmanifest))$/.test(p))e.respondWith(first(SHELL,q))});
