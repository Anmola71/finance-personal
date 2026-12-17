const CACHE='finance-personal-mobile-v1-2';
const RETIRED=['finance-personal-mobile-v1','finance-personal-mobile-v1-logo'];
const ASSETS=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./apple-touch-icon.png'];
self.addEventListener('install',event=>{
 event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(ASSETS.map(url=>new Request(url,{cache:'reload'})))).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',event=>{
 event.waitUntil(Promise.all(RETIRED.map(key=>caches.delete(key))).then(()=>self.clients.claim()));
});
self.addEventListener('fetch',event=>{
 if(event.request.method!=='GET'||new URL(event.request.url).origin!==self.location.origin)return;
 event.respondWith(caches.open(CACHE).then(async cache=>
  await cache.match(event.request)||(event.request.mode==='navigate'?await cache.match('./index.html'):null)||fetch(event.request)
 ));
});
