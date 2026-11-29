// Cleanup worker. An earlier build (Nov 26-28 2026) registered a caching service worker at this path.
// This version replaces it, clears its caches and unregisters itself, so Aria always loads fresh from the network.
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>{e.waitUntil((async()=>{const ks=await caches.keys();await Promise.all(ks.map(k=>caches.delete(k)));await self.registration.unregister();const cs=await self.clients.matchAll({type:'window'});cs.forEach(c=>c.navigate(c.url).catch(()=>{}))})())});
