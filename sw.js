// Keeps the public game on the phone, so it opens at once and works offline.
// build-play.mjs writes this as sw.js with the release's files and their
// fingerprints. A file is stored under its fingerprint, so a new release only
// downloads what changed and two releases can never be mixed.
const files={'coast.html':'698f8c705db11b1eb3a6e7274165006649219469d8cbd606f903de8261143c1f','index.html':'d493bc280a2e5baf29632f26188004eb553490063340f14c3eba5202d16a1e31','race.html':'d65e040011687bd1363cf8bd12929784ec031aa98faa35f4a960153ab85d09e4','gallery.html':'a2c8bd2a00e6582bd473098fa0dec9e4c4cd5d35022b63c0a779d5998e91048a','tribute-01.glb':'b415c30be7c266e3fb603342630a5361f924f03c43f9c1cbd0d6d26799d35e82','lago-clouds.webp':'f7e5e7c116b9bc4d097c26a9a70fce39d794d5bf1b5071328b1d2e92175c397c','lago-far.webp':'6dc5c352b85ba270f898c08d3189d5eb6e22400febaf9232b31b0f0ceedfe5f9','lago-land.bin':'1ff4334369b0d13fd0afc861d0411a1a207100fe890988cd250cc3590136d632','lago-light.webp':'12a0e2fe9f88e5a7f9395193be1d2040a3b779deedf690478109883eff1679c6','lago-near.webp':'de1e390499cda805f1caf3c6e36a18b80f85f41a1034e5b36561aa4d5e23f687','lago-sprays.webp':'940075ee66c0aaca9bf1eb0607ca2832cd9f32dbc220e19ea14843c596d63983','lago-trees-n.webp':'cc991713e2ae7190b470e17a627c0faef6c69c167e6abfda12f1bfbaa34fe221','lago-trees.webp':'b091bc8a899e7366b8ff482f090d77747434365b78e1894792d120558920075d','afterglow.mp3':'3def4f7db6378190846ff70868738dee2f34ea8e68b5ecffbe4daac0e6a65f79','credits.html':'b85a6af9c66e0f80909e97ba4e84722c6bbb00e9aba7621d0394a5aff4422a29','manifest.webmanifest':'d9b5b24e8c31350cbc80c52b1f76f6e6e30a22d48592b913f03f2dbb1e900ab1','favicon-32.png':'2b581fdd8f119366f9c804549bfa4610fb338f7c93e447bae3751fd9b8218364','apple-touch-icon.png':'b56bba13ca99af39c9a7572d03fb15bb2a08404c290410bdacf87cfb133af12a','icon-512.png':'38b0ca02055eecbf3b63c455fc73f91e635390f8e4af101e842b20d8296e82e5'},shelf='ultima-luce'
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
