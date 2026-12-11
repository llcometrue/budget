const C="gagyebu-2";
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(["./","manifest.json","icon-180.png","icon-192.png","icon-512.png"])));});
self.addEventListener("fetch",e=>{
  const r=e.request;
  if(r.method!=="GET"||new URL(r.url).origin!==location.origin) return;
  // 인터넷이 되면 새 파일, 안 되면 저장해 둔 파일
  e.respondWith(fetch(r).then(res=>{if(res.ok){const copy=res.clone();caches.open(C).then(c=>c.put(r,copy));}return res;}).catch(()=>caches.match(r)));
});
