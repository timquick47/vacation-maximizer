// Keeps a copy of the app so it opens without internet. It never touches anyone's plan.
const C='vacation-maximizer-140c172f69',FILES=["./", "index.html", "manifest.webmanifest", "icon-180.png", "icon-512.png", "rubik-400.woff2", "rubik-500.woff2", "rubik-700.woff2"];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('vacation-maximizer-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 e.respondWith(e.request.mode==='navigate'
  ?Promise.race([fetch(e.request).then(r=>r.ok?r:Promise.reject()),new Promise((_,n)=>setTimeout(n,3000))]).catch(()=>caches.open(C).then(c=>c.match('index.html')))
  :caches.open(C).then(c=>c.match(e.request)).then(r=>r||fetch(e.request)))});
