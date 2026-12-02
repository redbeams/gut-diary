const VERSION='42de11a2c5136c79';
const ROOT=self.registration.scope;
const PREFIX='gut-diary-web-'+encodeURIComponent(new URL(ROOT).pathname)+'-';
const CACHE=PREFIX+VERSION;
const FILES=["NotoSans-LICENSE.txt","apple-touch-icon.png","assets/NotoSans-Regular-Dpf_lrdO.ttf","assets/definitions-DlpntO5o.js","assets/dist-Df2lF_67.js","assets/html2canvas-m4xE4pCi.js","assets/index-D1XcHaKh.js","assets/index.es-BLk4B4bZ.js","assets/purify.es-BQJV6A36.js","assets/rolldown-runtime-Dl_DZoUm.js","assets/typeof-B5XbjTb1.js","assets/ui-BBhoSiOe.js","assets/web-CgNearSb.js","assets/web-DsQW-2xS.js","icon.ico","index.html","manifest.webmanifest","pwa-192.png","pwa-512.png","style.css"].map(path=>new URL(path,ROOT).href);
self.addEventListener('install',event=>event.waitUntil((async()=>{const cache=await caches.open(CACHE);await cache.addAll(FILES.map(url=>new Request(url,{cache:'reload'})));})()));
// Never force reload a form with unsaved input. A new version waits for all old windows to close.
self.addEventListener('activate',event=>event.waitUntil((async()=>{for(const key of await caches.keys())if(key.startsWith(PREFIX)&&key!==CACHE)await caches.delete(key);await self.clients.claim();})()));
self.addEventListener('fetch',event=>{
  if(event.request.method!=='GET')return;
  const url=new URL(event.request.url);
  if(url.origin!==new URL(ROOT).origin||!url.href.startsWith(ROOT))return;
  const key=event.request.mode==='navigate'?new URL('index.html',ROOT).href:url.href;
  if(!FILES.includes(key))return;
  event.respondWith((async()=>{const cache=await caches.open(CACHE);return await cache.match(key)||fetch(event.request);})());
});
