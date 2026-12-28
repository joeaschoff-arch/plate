/* The planner moved to /meals/. This removes the old offline copy. */
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(caches.delete('planner-v1').then(()=>self.registration.unregister()).then(()=>self.clients.matchAll({type:'window'})).then(c=>c.forEach(x=>x.navigate(x.url)))));
