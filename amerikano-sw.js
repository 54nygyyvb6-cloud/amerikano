/* Amerikano: internet varken hep yeni sayfa, yokken kayıtlı sayfa açılır. */
const C="amerikano-ana-1",S=self.registration.scope;
const bizim=u=>{const y=new URL(u);return y.origin===location.origin&&(y.pathname===new URL(S).pathname||y.pathname===new URL(S).pathname+"index.html")};
self.addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.add(new Request(S,{cache:"reload"}))).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith("amerikano-ana-")&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{if(e.request.method!=="GET"||e.request.mode!=="navigate"||!bizim(e.request.url))return;
  e.respondWith(caches.open(C).then(async c=>{const n=fetch(e.request,{cache:"no-store"}).then(r=>{if(r.ok)c.put(S,r.clone());return r});e.waitUntil(n.catch(()=>{}));
    const o=await c.match(S);if(!o)return n;return Promise.race([n.catch(()=>o),new Promise(r=>setTimeout(()=>r(o),4000))])}))});
