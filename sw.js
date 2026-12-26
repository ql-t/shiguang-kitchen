const prefix='kitchen:'+self.registration.scope+':'
const name=prefix+'b6d2e0e7ad601de4'
const files=["./assets/index-CKAZqsnG.js","./assets/phone-B5sumtef.js","./assets/index-BgI1WuYv.css","./index.html"].map(file=>new URL(file,self.registration.scope).href)
self.addEventListener('install',e=>e.waitUntil(
  caches.open(name).then(cache=>cache.addAll(files.map(url=>new Request(url,{cache:'reload'}))))
))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
  for(const key of await caches.keys()) if(key.startsWith(prefix)&&key!==name) await caches.delete(key)
  await self.clients.claim()
})()))
self.addEventListener('fetch',e=>{
  const url=new URL(e.request.url)
  if(e.request.method!=='GET'||!url.href.startsWith(self.registration.scope))return
  const target=e.request.mode==='navigate'?new URL('index.html',self.registration.scope).href:url.href
  if(files.includes(target))e.respondWith(caches.open(name).then(async cache=>(await cache.match(target))||fetch(e.request)))
})
