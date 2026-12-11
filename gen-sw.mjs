import fs from 'fs';
const files=['/','/app.js','/katalog.js','/manifest.webmanifest','/icon-180.png','/icon-192.png',...fs.readdirSync('cov').map(f=>'/cov/'+f)];
const v=Date.now();
fs.writeFileSync('sw.js',`const C='wb-${v}',F=${JSON.stringify(files)};
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin||u.pathname.startsWith('/api/'))return;
e.respondWith(fetch(r).then(x=>{if(x.ok&&!u.pathname.startsWith('/musik/')){const y=x.clone();caches.open(C).then(c=>c.put(r,y))}return x}).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||(r.mode==='navigate'?caches.match('/'):Response.error()))))});
`);
