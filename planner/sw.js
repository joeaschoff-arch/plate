/* Opens the planner even with no signal: tries the internet briefly, then uses the copy on the phone. */
const C='planner-v1',HOME=new URL('./',self.location).href;
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','./manifest.json','./icon.svg','./icon-192.png','./icon-512.png'])).catch(()=>{}))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('planner-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url),font=/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
 if(r.method!=='GET'||(!font&&!r.url.startsWith(HOME))||u.pathname.endsWith('version.txt'))return;
 const key=r.mode==='navigate'?HOME:r.url;
 e.respondWith((async()=>{const c=await caches.open(C),old=await c.match(key);if(font&&old)return old;
  const net=fetch(r.mode==='navigate'?HOME:r,font?{}:{cache:'no-store'}).then(x=>{if(x.ok||x.type==='opaque')c.put(key,x.clone());return x});
  if(!old)return net;e.waitUntil(net.catch(()=>{}));
  return Promise.race([net,new Promise((_,no)=>setTimeout(no,3000))]).catch(()=>old)})())});
