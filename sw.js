// Offline cache. Bump V after editing index.html so phones get the new version.
const V='trip-v35',IMG='trip-img-v2',FILES=['./','index.html','manifest.webmanifest','icon.svg','konbini.json','maps.json'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V&&x!==IMG).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const url=new URL(r.url);
if(url.origin!==location.origin)return;
// Photos and PDFs (img/, docs/): cache first, so they show offline after the first view.
if(/^\/(img|docs)\//.test(url.pathname)){e.respondWith(caches.open(IMG).then(c=>c.match(r).then(hit=>hit||fetch(r).then(res=>{if(res.ok)c.put(r,res.clone());return res}))));return}
// Site files: network first (fresh when online), cache fallback (works offline).
e.respondWith(fetch(r).then(res=>{const c=res.clone();caches.open(V).then(x=>x.put(r,c));return res}).catch(()=>caches.match(r,{ignoreSearch:true}).then(x=>x||caches.match('index.html'))))});
