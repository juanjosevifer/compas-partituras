const CACHE = 'compas-shell-v13';
const FILES = ['./','./index.html','./styles.css?v=11','./contribute.css','./language.css','./supabase-ui.css','./reader-copy.js?v=11','./score-reader.js?v=11','./app.js?v=11','./supabase-client.js?v=13','./supabase/config.js','./manifest.webmanifest','./icon.svg','./icon-192.png','./icon-512.png'];
self.addEventListener('install',event=>event.waitUntil(
  caches.open(CACHE).then(cache=>cache.addAll(FILES.map(url=>new Request(url,{cache:'reload'})))).then(()=>self.skipWaiting())
));
self.addEventListener('activate',event=>event.waitUntil(
  caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('compas-shell-') && k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())
));
self.addEventListener('fetch',event=>{
  const req=event.request;
  if(req.method!=='GET'|| new URL(req.url).origin!==self.location.origin)return;
  event.respondWith((async()=>{
    const cache=await caches.open(CACHE);
    if(req.mode==='navigate'){
      try{const response=await fetch(req);if(response.ok)await cache.put('./index.html',response.clone());return response;}
      catch{return await cache.match('./index.html')||Response.error();}
    }
    const cached=await cache.match(req);
    return cached||fetch(req);
  })());
});
