/* Keeps the whole game on the device so it works with no internet. The build fills in the list and the version. */
const V='__VERSION__',FILES=__FILES__;
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('tiny-lab-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
 e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(async r=>{if(!r)return fetch(e.request);
  const g=e.request.headers.get('range');if(!g)return r;const b=await r.arrayBuffer(),m=/bytes=(\d+)-(\d*)/.exec(g),s=+m[1],n=m[2]?+m[2]:b.byteLength-1;
  return new Response(b.slice(s,n+1),{status:206,headers:{'Content-Type':r.headers.get('Content-Type')||'audio/mpeg','Content-Range':`bytes ${s}-${n}/${b.byteLength}`,'Content-Length':n-s+1,'Accept-Ranges':'bytes'}})}))});
