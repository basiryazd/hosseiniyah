const CACHE='hosseiniyah-v38-ledger'
const ASSETS=['./','./index.html','./styles.css','./app.js?v=38','./manifest.webmanifest','./icon-192.png','./icon-512.png']
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const c=await caches.open(CACHE)
 await c.addAll(ASSETS.map(url=>new Request(url,{cache:'reload'})))
 await self.skipWaiting()
})()))
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()))
self.addEventListener('fetch',e=>{
 const req=e.request
 if(req.method!=='GET'||!req.url.startsWith(self.registration.scope))return
 e.respondWith((async()=>{
  const cache=await caches.open(CACHE)
  try{
   const res=await fetch(req,{cache:'no-cache'})
   if(res.ok)return res
   return await cache.match(req,{ignoreSearch:true})||res
  }catch{
   return await cache.match(req,{ignoreSearch:true})||(req.mode==='navigate'?await cache.match('./index.html'):Response.error())
  }
 })())
})