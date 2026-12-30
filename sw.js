// Guarda la app en el móvil para abrirla sin cobertura. preparar.py cambia edff0b3bcd solo.
const C='sandroneta-edff0b3bcd', F=['./','index.html','manifest.json','icon-180.png','icon-512.png','cabecera.webp','papel.webp','estrellas.webp','mano.woff2','firma.woff2','lazo.woff2','titulos.woff2',...Array.from({length:24},(_,i)=>'b'+i+'.webp')];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method==='GET'&&!e.request.url.includes('.bin'))e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)))});
