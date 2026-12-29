// Offline support.
// - App shell: saved in the cache on install, so the app opens with no signal. With a signal, a fresh copy
//   is fetched in the background; a weak signal falls back to the saved copy after a few seconds.
// - Map tiles: every OpenStreetMap tile you look at is kept (up to TILE_MAX), so areas you planned in show
//   offline too. Nothing is downloaded in bulk, which OpenStreetMap's tile policy does not allow.
// Routing, place search, fuel search and short links still need a signal.
const C='ride-planner-v8', T='ride-planner-tiles', TILE_MAX=4000, WAIT=3500;
const SHELL=['./','./index.html','./known-rides.js','./manifest.json','./icon-192.png','./icon-180.png','./icon-512.png','./lib/leaflet.js','./lib/leaflet.css','./lib/Sortable.min.js','./lib/jspdf.umd.min.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C&&k!==T).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});

function save(cache,req,res){if(res&&(res.ok||res.type==='opaque'))caches.open(cache).then(c=>c.put(req,res)).catch(()=>{})}

// network with a time limit, falling back to the saved copy
async function shell(e){
  const req=e.request;
  const saved=caches.match(req,{ignoreSearch:true}).then(r=>r||(req.mode==='navigate'?caches.match('./index.html'):null));
  const net=fetch(req).then(r=>{save(C,req,r.clone());return r});
  e.waitUntil(net.catch(()=>{}));
  const timer=new Promise(ok=>setTimeout(ok,WAIT));
  const first=await Promise.race([net.catch(()=>null),timer.then(()=>null)]);
  if(first) return first;
  return (await saved)||net;
}

let puts=0;
async function trimTiles(){
  const c=await caches.open(T), ks=await c.keys();
  if(ks.length>TILE_MAX) await Promise.all(ks.slice(0,ks.length-TILE_MAX).map(k=>c.delete(k)));
}
// saved tile first, so the map is quick and works offline; tiles change rarely
async function tile(e){
  const c=await caches.open(T), hit=await c.match(e.request.url);
  if(hit) return hit;
  const r=await fetch(e.request);
  if(r.ok){await c.put(e.request.url,r.clone());if(++puts%100===0)e.waitUntil(trimTiles())}
  return r;
}

self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET') return;
  const u=new URL(e.request.url);
  if(u.host==='tile.openstreetmap.org'){e.respondWith(tile(e).catch(()=>new Response('',{status:504})));return}
  if(u.origin===location.origin||/fonts\.(googleapis|gstatic)\.com/.test(u.host)) e.respondWith(shell(e));
});
