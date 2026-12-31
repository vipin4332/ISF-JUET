// Network pehle, internet na ho to saved copy. Server ki POST requests cache nahi hoti.
const CACHE='isf-v1';
const FILES=['./','index.html','manifest.json','icon-192.png','icon-512.png'];
const CDN=['https://cdnjs.cloudflare.com','https://cdn.jsdelivr.net'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{
  const r=e.request,o=new URL(r.url).origin;
  if(r.method!=='GET'||(o!==location.origin&&CDN.indexOf(o)<0))return;
  e.respondWith(fetch(r).then(res=>{
    if(res.ok||res.type==='opaque'){const copy=res.clone();caches.open(CACHE).then(c=>c.put(r,copy))}
    return res;
  }).catch(()=>caches.match(r).then(m=>m||Response.error())));
});
