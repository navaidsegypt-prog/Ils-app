const C='ils-v31',F=['./','index.html','manifest.json','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET'||new URL(q.url).origin!==location.origin)return;
 e.respondWith(new Promise(res=>{const t=setTimeout(()=>caches.match(q).then(r=>r&&res(r)),4000);
  fetch(q).then(r=>{clearTimeout(t);if(r.ok){const c=r.clone();caches.open(C).then(k=>k.put(q,c))}res(r)}).catch(()=>{clearTimeout(t);caches.match(q).then(r=>res(r||Response.error()))})}))});
