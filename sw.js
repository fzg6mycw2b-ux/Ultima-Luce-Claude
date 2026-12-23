// Keeps the public game on the phone, so it opens at once and works offline.
// build-play.mjs writes this as sw.js with the release's files and their
// fingerprints. A file is stored under its fingerprint, so a new release only
// downloads what changed and two releases can never be mixed.
const files={'coast.html':'de863a29ff292a25738398ea2df38c1f6c2d1735141db3c78bbb3b1692c0f4be','index.html':'e0ddb18d35030671628dd5a4a550f0ac2b12204c7cb256a62c2239ddbd3219fc','race.html':'1f039e8306c91eee61546605cd0b2c497ceabae8855a3909856534c4026a5f2d','gallery.html':'7b146fc212ae12a14368096ecb7b79cb6a20bce36cf092ddb30f946fedb4b251','tribute-01.glb':'b415c30be7c266e3fb603342630a5361f924f03c43f9c1cbd0d6d26799d35e82','afterglow.mp3':'3def4f7db6378190846ff70868738dee2f34ea8e68b5ecffbe4daac0e6a65f79','credits.html':'00909908b6f49e7f493a8220effe25ec748a62ac51aab0261e3d989fe1598a33','manifest.webmanifest':'d9b5b24e8c31350cbc80c52b1f76f6e6e30a22d48592b913f03f2dbb1e900ab1','favicon-32.png':'2b581fdd8f119366f9c804549bfa4610fb338f7c93e447bae3751fd9b8218364','apple-touch-icon.png':'b56bba13ca99af39c9a7572d03fb15bb2a08404c290410bdacf87cfb133af12a','icon-512.png':'38b0ca02055eecbf3b63c455fc73f91e635390f8e4af101e842b20d8296e82e5'},shelf='ultima-luce'
const home=self.registration.scope
const slot=hash=>home+'stored/'+hash
const hex=async body=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',body))].map(b=>b.toString(16).padStart(2,'0')).join('')
async function keep(cache,name,hash){
 if(await cache.match(slot(hash)))return
 // The phone may still hold the last release's copy, so check what arrives.
 for(const mode of ['default','reload']){
  const reply=await fetch(home+name,{cache:mode})
  if(!reply.ok)continue
  const body=await reply.arrayBuffer()
  if(await hex(body)!==hash)continue
  await cache.put(slot(hash),new Response(body,{headers:{'Content-Type':reply.headers.get('Content-Type')??'','Content-Length':String(body.byteLength)}}))
  return
 }
 throw Error('Not ready yet: '+name)
}
// If anything is missing the whole update waits, and the last release stays.
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(shelf)
 for(const [name,hash] of Object.entries(files))await keep(cache,name,hash)
 await self.skipWaiting()
})()))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 const cache=await caches.open(shelf),wanted=new Set(Object.values(files).map(slot))
 for(const request of await cache.keys())if(!wanted.has(request.url))await cache.delete(request)
 await self.clients.claim()
})()))
async function stored(request,name){
 const kept=await (await caches.open(shelf)).match(slot(files[name]))
 if(!kept)return fetch(request)
 // Music players ask for a piece at a time and refuse a whole file.
 const range=/^bytes=(\d+)-(\d*)$/.exec(request.headers.get('range')??'')
 if(!range)return kept
 const body=await kept.arrayBuffer(),from=+range[1],to=Math.min(body.byteLength-1,range[2]?+range[2]:Infinity)
 if(from>to)return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+body.byteLength}})
 return new Response(body.slice(from,to+1),{status:206,headers:{'Content-Type':kept.headers.get('Content-Type'),
  'Content-Range':`bytes ${from}-${to}/${body.byteLength}`,'Content-Length':String(to-from+1),'Accept-Ranges':'bytes'}})
}
self.addEventListener('fetch',event=>{
 const {request}=event,url=new URL(request.url)
 if(request.method!=='GET'||!request.url.startsWith(home))return
 const name=url.pathname.slice(new URL(home).pathname.length)||'index.html'
 // Online, leave the music to the browser, which streams it.
 if(!Object.hasOwn(files,name)||name.endsWith('.mp3')&&navigator.onLine)return
 event.respondWith(stored(request,name))
})
