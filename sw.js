// Keeps a copy of the game so it also works offline. Online, the newest version is always used.
const KEEP='picnic-1',FILES=['./','manifest.webmanifest','icon-192.png','icon-512.png'];
addEventListener('install',e=>e.waitUntil(caches.open(KEEP).then(c=>c.addAll(FILES)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('picnic-')&&n!==KEEP).map(n=>caches.delete(n)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||!e.request.url.startsWith(registration.scope))return;
  e.respondWith(fetch(e.request).then(r=>{if(r.ok){const copy=r.clone();e.waitUntil(caches.open(KEEP).then(c=>c.put(e.request,copy)))}return r})
    .catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||(e.request.mode==='navigate'?caches.match('./'):Response.error()))));
});
