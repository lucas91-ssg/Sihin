const CACHE="zihin-v1";
const SHELL=["./","./index.html","./styles.css","./i18n.js","./store.js","./screening.js","./crisis.js","./clinic.js","./patient.js","./app.js","./manifest.webmanifest","./icon.svg"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>Promise.all(SHELL.map(u=>c.add(u).catch(()=>{})))).then(()=>self.skipWaiting()));});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim()));});
self.addEventListener("fetch",e=>{
 const req=e.request;if(req.method!=="GET")return;
 const url=new URL(req.url);if(url.origin!==self.location.origin)return;
 if(req.mode==="navigate"){e.respondWith(fetch(req).then(r=>{const c=caches.open(CACHE);c.then(cc=>cc.put("./index.html",r.clone()));return r;}).catch(()=>caches.match("./index.html")));return;}
 e.respondWith(caches.match(req).then(hit=>hit||fetch(req).then(r=>{const c=caches.open(CACHE);c.then(cc=>cc.put(req,r.clone()));return r;})));});
