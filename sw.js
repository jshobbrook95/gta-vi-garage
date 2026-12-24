// Keeps the app opening without a signal. Tries the website first, so a new version shows up next time it is opened
const C='garage-1',F=['./','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('garage-')&&x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET'||new URL(q.url).origin!==location.origin)return;
  e.respondWith((async()=>{const c=await caches.open(C),key=q.mode==='navigate'?'./':q;
    try{const t=new AbortController,w=setTimeout(()=>t.abort(),4000),r=await fetch(q.url,{signal:t.signal,cache:'no-cache'});clearTimeout(w);if(r.ok)await c.put(key,r.clone());return r}
    catch{return await c.match(key)||Response.error()}})())});
