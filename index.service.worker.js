'use strict';
const assets=["home.jpg", "index.144x144.png", "index.180x180.png", "index.512x512.png", "index.apple-touch-icon.png", "index.audio.position.worklet.js", "index.audio.worklet.js", "index.html", "index.icon.png", "index.js", "index.manifest.json", "blocks/a54161bdeb8c17ea7488.bin", "blocks/f07cf40a9c1d060332c9.bin", "blocks/5977ddb18083084b50de.bin", "blocks/1c8470c98043446d30e3.bin", "blocks/33d0335ee8cd04b1aa7e.bin", "blocks/56b7557918de0d7b8c21.bin", "blocks/1a1708a07bab863d606e.bin", "blocks/d6da149d4e2c3fcf340c.bin", "blocks/2b6b03aa7a3a59cb60f0.bin", "blocks/db31ec86b260ad843174.bin", "blocks/36942fec2a928cb3e5cb.bin", "blocks/a1afbaa62321b8931a0a.bin", "blocks/8df99166c1828fd59f1e.bin", "blocks/fbbe43eb19f7dc4da5dc.bin", "blocks/b4604d1cfdff126e095d.bin", "blocks/44e907cca29baa95efed.bin", "blocks/120c6b88c7afd1c9f15c.bin", "blocks/64b3a8a2db7b96888ee7.bin", "blocks/cdc92d7d442ac6701d4c.bin", "blocks/07e94e0252e326cd1efd.bin", "blocks/68a011bbcf63f6476396.bin", "blocks/2ebb3701f2fbd975fa79.bin", "blocks/24bd53f65b3178e8563f.bin", "blocks/ef94e4748b74291462c1.bin", "blocks/0b1556e937ee3b54d35c.bin", "blocks/cb17679bd91b429a7b90.bin", "blocks/0470838f00906d4002b4.bin", "blocks/ccddb639995edbf318f4.bin", "blocks/b5d46c1987c18bbe92e4.bin", "blocks/4677e687a76af529e93b.bin", "blocks/031d2ac0a795773a72a1.bin", "blocks/3b2622076a3dc3229c13.bin", "blocks/4a57ab349defc4ea2e9d.bin", "blocks/1881af4a3cb991d1cc82.bin", "blocks/4d931a6f1339abb454f9.bin", "blocks/f8ac1edac4c95067865d.bin", "blocks/2fa72fc1ab5e9ada3e8b.bin", "blocks/6cdb7c5810a9d2db3c28.bin", "blocks/2c3e3911a29617b78cf1.bin", "blocks/33510658ddca32962305.bin", "blocks/97b435ecd31c9c7967fd.bin", "blocks/dfbd95acacca65617cbc.bin", "blocks/6e0ef84bd53fdf3281c5.bin", "blocks/fbe15897fdafc987c3c5.bin", "blocks/11927e2ddf7a16bbf18d.bin", "blocks/d441c64b3d77c16ee528.bin", "blocks/0dbadcb198a7d9d77210.bin", "blocks/db5fdbd9eb260bf89e07.bin", "blocks/dc944ffa3608ea8cf266.bin", "blocks/9ee5b9571b0f0292223a.bin", "blocks/2760ce1d0ee8cf216a4e.bin", "blocks/af9c4ff45d410620e78f.bin", "blocks/9740710f141324a65a0d.bin", "blocks/e534a1907c5cb33db55e.bin", "blocks/a88e710780e79af14398.bin"], prefix='threadlight-'+self.registration.scope+'-', bucket=prefix+'ali-cn-7dd5e5c51';
const root=self.registration.scope;
const sizes={"blocks/a54161bdeb8c17ea7488.bin": 1048576, "blocks/f07cf40a9c1d060332c9.bin": 1048576, "blocks/5977ddb18083084b50de.bin": 1048576, "blocks/1c8470c98043446d30e3.bin": 1048576, "blocks/33d0335ee8cd04b1aa7e.bin": 1048576, "blocks/56b7557918de0d7b8c21.bin": 1048576, "blocks/1a1708a07bab863d606e.bin": 1048576, "blocks/d6da149d4e2c3fcf340c.bin": 1048576, "blocks/2b6b03aa7a3a59cb60f0.bin": 1048576, "blocks/db31ec86b260ad843174.bin": 1048576, "blocks/36942fec2a928cb3e5cb.bin": 1048576, "blocks/a1afbaa62321b8931a0a.bin": 1048576, "blocks/8df99166c1828fd59f1e.bin": 1048576, "blocks/fbbe43eb19f7dc4da5dc.bin": 1048576, "blocks/b4604d1cfdff126e095d.bin": 1048576, "blocks/44e907cca29baa95efed.bin": 1048576, "blocks/120c6b88c7afd1c9f15c.bin": 1048576, "blocks/64b3a8a2db7b96888ee7.bin": 1048576, "blocks/cdc92d7d442ac6701d4c.bin": 1048576, "blocks/07e94e0252e326cd1efd.bin": 1048576, "blocks/68a011bbcf63f6476396.bin": 1048576, "blocks/2ebb3701f2fbd975fa79.bin": 1048576, "blocks/24bd53f65b3178e8563f.bin": 1048576, "blocks/ef94e4748b74291462c1.bin": 1048576, "blocks/0b1556e937ee3b54d35c.bin": 1048576, "blocks/cb17679bd91b429a7b90.bin": 1048576, "blocks/0470838f00906d4002b4.bin": 1048576, "blocks/ccddb639995edbf318f4.bin": 1048576, "blocks/b5d46c1987c18bbe92e4.bin": 1048576, "blocks/4677e687a76af529e93b.bin": 1048576, "blocks/031d2ac0a795773a72a1.bin": 1048576, "blocks/3b2622076a3dc3229c13.bin": 1048576, "blocks/4a57ab349defc4ea2e9d.bin": 1048576, "blocks/1881af4a3cb991d1cc82.bin": 1048576, "blocks/4d931a6f1339abb454f9.bin": 1048576, "blocks/f8ac1edac4c95067865d.bin": 1048576, "blocks/2fa72fc1ab5e9ada3e8b.bin": 1048576, "blocks/6cdb7c5810a9d2db3c28.bin": 1048576, "blocks/2c3e3911a29617b78cf1.bin": 1048576, "blocks/33510658ddca32962305.bin": 1048576, "blocks/97b435ecd31c9c7967fd.bin": 1048576, "blocks/dfbd95acacca65617cbc.bin": 1048576, "blocks/6e0ef84bd53fdf3281c5.bin": 1048576, "blocks/fbe15897fdafc987c3c5.bin": 1048576, "blocks/11927e2ddf7a16bbf18d.bin": 1048576, "blocks/d441c64b3d77c16ee528.bin": 464199, "blocks/0dbadcb198a7d9d77210.bin": 1048576, "blocks/db5fdbd9eb260bf89e07.bin": 1048576, "blocks/dc944ffa3608ea8cf266.bin": 1048576, "blocks/9ee5b9571b0f0292223a.bin": 1048576, "blocks/2760ce1d0ee8cf216a4e.bin": 1048576, "blocks/af9c4ff45d410620e78f.bin": 1048576, "blocks/9740710f141324a65a0d.bin": 1048576, "blocks/e534a1907c5cb33db55e.bin": 1048576, "blocks/a88e710780e79af14398.bin": 1044306};
self.addEventListener('install',e=>e.waitUntil(caches.open(bucket).then(c=>c.addAll(assets.filter(s=>!s.match(/\.(wasm|pck|bin)$/))))));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const name of await caches.keys())if(name.startsWith(prefix)&&name!==bucket)await caches.delete(name);
 await self.clients.claim();
})()));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||!e.request.url.startsWith(root))return;
 const path=e.request.url.slice(root.length).split('?')[0]||'index.html';
 if(!assets.includes(path))return;
 let settle;
 e.waitUntil(new Promise(r=>settle=r));
 e.respondWith((async()=>{
  try{
   const c=await caches.open(bucket), prev=await c.match(path);
   if(prev){settle();return prev}
   const response=await fetch(e.request);
   if(response.ok){
   const copy=response.clone();
   (async()=>{try{
     if(path.endsWith('.bin')){
      const data=await copy.arrayBuffer();
      if(data.byteLength!==sizes[path])return;
      await c.put(path,new Response(data,{headers:{'Content-Type':'application/octet-stream'}}));
     }else await c.put(path,copy)
    }catch{}finally{settle()}})()
   }else settle();
   return response
  }catch(err){settle();throw err}
 })());
});
