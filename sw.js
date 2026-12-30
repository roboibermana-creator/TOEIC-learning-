const V='toeic-v20',PRE=['./','./manifest.webmanifest','./icon-192.png','./icon-512.png','./fonts/jersey15.woff2','./fonts/atkinson.woff2','./fonts/baloo2.woff2','./fonts/garamond.woff2'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(PRE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('toeic-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
 const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin||u.pathname.includes('/audio/'))return;
 e.respondWith(caches.open(V).then(c=>r.mode==='navigate'
  ?fetch(r).then(res=>{if(res.ok)c.put('./',res.clone());return res}).catch(()=>c.match('./'))
  :c.match(r).then(hit=>hit||fetch(r).then(res=>{if(res.ok)c.put(r,res.clone());return res}))));
});
