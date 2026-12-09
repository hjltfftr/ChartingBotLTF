// Naikkan versi (idx-v2, idx-v3, ...) kalau mau paksa semua perangkat ambil file baru.
const C='idx-v1', F=['./','./index.html','./lib/lightweight-charts.js'];
self.addEventListener('install',e=>{ self.skipWaiting(); e.waitUntil(caches.open(C).then(c=>c.addAll(F))); });
self.addEventListener('activate',e=>e.waitUntil(
  caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim())
));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin) return;   // data Yahoo/Stockbit/dll tidak disentuh
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(hit=>{
    const net=fetch(e.request).then(r=>{ if(r&&r.ok) caches.open(C).then(c=>c.put(e.request,r.clone())); return r; }).catch(()=>hit);
    return hit||net;
  }));
});
