// Keeps the app shell available with a weak signal. Map tiles and routing still need data.
const C='ride-planner-v6';
const SHELL=['./','./index.html','./manifest.json','./icon-192.png','./icon-180.png','./lib/leaflet.js','./lib/leaflet.css','./lib/Sortable.min.js','./lib/jspdf.umd.min.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET') return;
  const shell=u.origin===location.origin||/unpkg\.com|cdnjs\.cloudflare\.com|fonts\.(googleapis|gstatic)\.com/.test(u.host);
  if(!shell) return;
  // network first so updates arrive, cache as fallback
  e.respondWith(fetch(e.request).then(r=>{const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp));return r}).catch(()=>caches.match(e.request)));
});
