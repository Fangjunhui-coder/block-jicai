// Cache only this release, under this game's own path.
const root=self.registration.scope,loc=f=>new URL(f,root).href
const config={"game":"campus-651df5db95.js","stamp":"c218429e1861","optional":["audio-b147dd3cd7.json","scenery-da40104013.json","view-plaza-397038a071.jpg","view-dorm-12066a617a.jpg","view-room-7bba6484ef.jpg","view-hall1-55937413f6.jpg","view-hall2-b9a54a4ef2.jpg","view-west-492772299d.jpg","view-second-20727ce462.jpg","view-market-7144413ed8.jpg","view-new-e91959b760.jpg"],"gameHash":"651df5db9525cb8eae28ae4fefe9c983669915d1a012592213686cc93452cd70","shellHash":"c5b6ea475cdc48587a75a73e153c6fa3895a0d862f98e907c3e4a0cfcb7e8f74"}
const main=loc('play.html'),game=loc(config.game)
const entries=[root,loc('index.html'),main]
const prefix='jicai-offline/'+new URL(root).pathname+'|',key=prefix+config.stamp
const optional=new Set(config.optional.map(loc))
async function obtain(url,expected){
 for(const cache of ['force-cache','reload']){
  const response=await fetch(url,{cache,redirect:'error'})
  if(!response.ok)continue
  const data=await response.clone().arrayBuffer()
  const sum=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',data)),b=>b.toString(16).padStart(2,'0')).join('')
  if(sum===expected)return response
 }
 throw Error('Release incomplete')
}
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const [page,js]=await Promise.all([obtain(main,config.shellHash),obtain(game,config.gameHash)])
 const store=await caches.open(key)
 await Promise.all([store.put(main,page),store.put(game,js)])
 await self.skipWaiting()
})()))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const n of await caches.keys())if(n!==key&&n.startsWith(prefix))await caches.delete(n)
 await self.clients.claim()
})()))
self.addEventListener('message',e=>{
 if(e.data==='which-build'&&e.ports[0])e.ports[0].postMessage('saved:'+config.stamp)
})
self.addEventListener('fetch',event=>{
 const r=event.request
 if(r.method!=='GET'||r.headers.has('range'))return
 const url=new URL(r.url);url.search=url.hash=''
 const u=url.href,page=entries.includes(u),res=optional.has(u),combined=u===loc('fast.html')
 if(!page&&!res&&u!==game&&!combined)return
 event.respondWith((async()=>{
  const ref=page||combined?main:u
  let cached
  try{cached=await caches.match(ref,{cacheName:key,ignoreVary:true})}catch{}
  if(cached&&!combined&&r.cache!=='reload')return cached
  try{
   const fresh=await fetch(r)
   if(fresh.ok){
    if(res&&fresh.status===200){
     const saved=fresh.clone()
     try{await (await caches.open(key)).put(ref,saved)}catch{}
    }
    return fresh
   }
   if(!cached)return fresh
  }catch(err){if(!cached)throw err}
  return cached
 })())
})
