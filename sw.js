// Saved copy turant, naya version peeche se update. Server ki POST requests cache nahi hoti.
const CACHE='isf-v2';
const FILES=['./','index.html','manifest.json','icon-192.png','icon-512.png'];
const CDN=['https://cdnjs.cloudflare.com','https://cdn.jsdelivr.net'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==CACHE).map(n=>caches.delete(n)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{
  const r=e.request,o=new URL(r.url).origin;
  if(r.method!=='GET'||(o!==location.origin&&CDN.indexOf(o)<0))return;
  const net=fetch(r).then(res=>{
    if(res.ok||res.type==='opaque'){const copy=res.clone();return caches.open(CACHE).then(c=>c.put(r,copy)).then(()=>res)}
    return res;
  });
  e.waitUntil(net.catch(()=>{}));
  e.respondWith(caches.match(r).then(m=>m||net));
});
