// Guarda la app en el móvil para abrirla sin cobertura. preparar.py cambia d9160cfdee solo.
const C='sandroneta-d9160cfdee', F=['./','index.html','manifest.json','icon-180.png','icon-512.png','cabecera.webp','papel.webp','titulos.woff2',...Array.from({length:24},(_,i)=>'b'+i+'.webp')];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method==='GET'&&!e.request.url.includes('.bin'))e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)))});
