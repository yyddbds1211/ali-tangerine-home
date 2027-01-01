'use strict';
const assets=["unfold.js", "brotli_dec_wasm.js", "brotli_dec_wasm_bg.wasm", "index.144x144.png", "index.180x180.png", "index.512x512.png", "index.apple-touch-icon.png", "index.audio.position.worklet.js", "index.audio.worklet.js", "index.html", "index.icon.png", "ali-a764212aa1b676.js", "index.manifest.json"], prefix='threadlight-'+self.registration.scope+'-', bucket=prefix+'ali-cn-699d9ee884';
const root=self.registration.scope;
self.addEventListener('install',e=>e.waitUntil(self.skipWaiting()));
self.addEventListener('install',e=>e.waitUntil(caches.open(bucket).then(c=>c.addAll(assets.map(s=>new Request(new URL(s,root),{cache:s==='index.html'||s.endsWith('manifest.json')?'reload':'default'}))))));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const name of await caches.keys())if(name.startsWith(prefix)&&name!==bucket){
  try{
   const previous=await caches.open(name),parts=await caches.open('threadlight-parts-'+root);
   for(const req of await previous.keys()){
    if(!req.url.startsWith(root+'blocks/')||await parts.match(req))continue;
    const res=await previous.match(req);
    if(res)await parts.put(req,res);
   }
  }catch{}
  await caches.delete(name);
 }
 await self.clients.claim();
})()));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||!e.request.url.startsWith(root))return;
 let path=e.request.url.slice(root.length).split('?')[0]||'index.html';
 if(path==='play.html')path='index.html';
 if(!assets.includes(path))return;
 let settle;
 e.waitUntil(new Promise(r=>settle=r));
 e.respondWith((async()=>{
  try{
   const c=await caches.open(bucket), prev=await c.match(path);
   if(prev){settle();return prev}
   const response=await fetch(e.request);
   if(response.ok)c.put(path,response.clone()).then(settle,settle);else settle();
   return response
  }catch(err){settle();throw err}
 })());
});
