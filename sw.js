// Apre subito la pagina salvata sul telefono e intanto scarica l'eventuale versione nuova. I dati passano sempre da Google.
const N='famiglia-4',FILE=['./','icona-180.png','icona-192.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(N).then(c=>c.addAll(FILE)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==N).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url),font=/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
 if(e.request.method!=='GET'||(u.origin!==location.origin&&!font))return;
 e.respondWith(caches.open(N).then(async c=>{const old=await c.match(e.request,{ignoreSearch:!font});
  const html=e.request.mode==='navigate'||u.searchParams.has('controlla');
  const net=fetch(html?new Request('./',{cache:'no-cache'}):e.request).then(async r=>{if(r.ok||r.type==='opaque')await c.put(html?'./':e.request,r.clone());return r});
  if(u.searchParams.has('controlla'))return net;
  if(old){e.waitUntil(net.catch(()=>{}));return old}return net}))});
