// Limited to this game's two entry points. No external requests are cached.
const start=self.registration.scope
const index=new URL('index.html',start).href
const prefix='jicai-offline/'+new URL(start).pathname+'|'
const digest='29a58d1a1a4662e1336222abc2e6b9c01120be83f129a3b84505af0ebf44532b'
const version=prefix+digest
async function keep(){
 let response=await fetch(start,{cache:'force-cache',credentials:'omit',redirect:'error'})
 for(let pass=0;pass<2;pass++){
  if(response.ok&&response.headers.get('Content-Type')?.includes('text/html')){
   const data=await response.clone().arrayBuffer()
   const sum=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',data)),b=>b.toString(16).padStart(2,'0')).join('')
   if(sum===digest){
    const store=await caches.open(version)
    await store.put(start,response)
    await self.skipWaiting()
    return
   }
  }
  if(!pass)response=await fetch(start,{cache:'reload',credentials:'omit',redirect:'error'})
 }
 // Leave a working copy alone if the new publication is not complete.
 throw new Error('The game has not finished updating')
}
self.addEventListener('install',event=>event.waitUntil(keep()))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const v of await caches.keys())if(v.startsWith(prefix)&&v!==version)await caches.delete(v)
 await self.clients.claim()
})()))
self.addEventListener('fetch',event=>{
 const r=event.request
 if(r.method!=='GET'||r.headers.has('range'))return
 const u=new URL(r.url)
 u.search=u.hash=''
 if(u.href!==start&&u.href!==index)return
 event.respondWith((async()=>{
  let hit
  try{hit=await caches.match(start,{cacheName:version,ignoreVary:true})}catch{}
  if(hit&&r.cache!=='reload')return hit
  try{
   const fresh=await fetch(r)
   if(fresh.ok||!hit)return fresh
  }catch(err){if(!hit)throw err}
  return hit
 })())
})
