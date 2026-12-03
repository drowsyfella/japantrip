// Offline cache. Bump V after editing index.html so phones get the new version.
const V='trip-v2',IMG='trip-img-v1',FILES=['./','index.html','manifest.webmanifest','icon.svg'];
const IMG_HOSTS=['images.unsplash.com','upload.wikimedia.org'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V&&x!==IMG).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const url=new URL(r.url);
// Photos: cache first (they never change), so they show offline after first view.
if(IMG_HOSTS.includes(url.hostname)){e.respondWith(caches.open(IMG).then(c=>c.match(r).then(hit=>hit||fetch(r).then(res=>{c.put(r,res.clone());return res}))));return}
if(url.origin!==location.origin)return;
// Site files: network first (fresh when online), cache fallback (works offline).
e.respondWith(fetch(r).then(res=>{const c=res.clone();caches.open(V).then(x=>x.put(r,c));return res}).catch(()=>caches.match(r,{ignoreSearch:true}).then(x=>x||caches.match('index.html'))))});
