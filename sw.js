const prefix='kitchen:'+self.registration.scope+':'
const name=prefix+'b39698171eb0a9fe'
const files=["./assets/index-ydOOjogi.js","./assets/phone-DMUliDZT.js","./assets/index-C-h0rhh_.css","./index.html"].map(file=>new URL(file,self.registration.scope).href)
self.addEventListener('install',e=>e.waitUntil(
  caches.open(name).then(cache=>cache.addAll(files.map(url=>new Request(url,{cache:'reload'}))))
    .then(()=>self.skipWaiting())
))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
  const old=(await caches.keys()).filter(key=>key.startsWith(prefix)&&key!==name)
  for(const key of old)await caches.delete(key)
  await self.clients.claim()
  // A previously cached login page may not yet understand QR invitations.
  if(!old.length)return
  for(const tab of await self.clients.matchAll({type:'window'})){
    if(new URL(tab.url).hash.startsWith('#scan='))await tab.navigate(tab.url)
  }
})()))
self.addEventListener('fetch',e=>{
  const url=new URL(e.request.url)
  if(e.request.method!=='GET'||!url.href.startsWith(self.registration.scope))return
  const target=e.request.mode==='navigate'?new URL('index.html',self.registration.scope).href:url.href
  if(files.includes(target))e.respondWith(caches.open(name).then(async cache=>(await cache.match(target))||fetch(e.request)))
})
