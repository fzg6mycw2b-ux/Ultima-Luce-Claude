// Keeps the public game on the phone, so it opens at once and works offline.
// build-play.mjs writes this as sw.js with the release's files and their
// fingerprints. A file is stored under its fingerprint, so a new release only
// downloads what changed and two releases can never be mixed.
const files={'coast.html':'6693c9e2ef0be0fd75ceaa93e190e52909c119a2f5239557dd5713dbaabff7ac','index.html':'b973483589003366cc0e9c5a43009019f7ff1b000dcee9457119d399a264837c','race.html':'99b6802c7861e80fea40fbeb985fc03888838785dea516c3f4243d28728b75a9','race.js':'9a3175ae5b3fa424c45502b8ea2fc3788d4bb830c604ba2bbd82e2c66299230c','gallery.html':'15ae6277f48b8e18618c8ee1336e74953584574ccd89735086faa31a8510e0bd','garage.html':'206437e5fd035e7ec1259560101d89902f55439941e420c367511e8ad1fe27b6','tribute-01.glb':'d6e4cb51909ab665d8c49452ca33865fd24d8110ed1738cdd07f96a32378cd5e','giulia-01.glb':'ce454ff44cf8370c042d1b388749e45c5f9ab62607619b2402eb30d1d177978f','stradale-01.glb':'d3bb7aa6835f780ad4b195a92cfc89caa93d1b5cf0c5a8a605882d54908181ef','huracan-01.glb':'cfb3a720be6d7acf9570115b18dba24cafd64a432e31cacded70952d4fad19c3','car-giulia-cabin.bin':'63e69eb57c88c54a6ad92ff1a2de94c83957bb4f8b70b42823bb3417c9d1cf30','car-giulia-coast.json':'ceca26fcfa37c91174dec5ae48560d9f3f110f385e5bf94fcebc5a4014d946c7','car-giulia-lago.json':'9147e69233b073abb15d18007d83cefa4a6fc4c6e6baccf7a334fcb57940b8b4','car-giulia-roma.json':'61049a895f8f3518fcb49fe2884bc0ed56c16614005585b7bbcf106f428d9718','car-huracan-cabin.bin':'435a1c649c6125b584bbec570967844c49487f2d12910497280a2315e6328beb','car-huracan-coast.json':'27945f4dbed90d9680f047bb6fe1e7c29d2620d3b832b8ab8ebc0ee0d0cd1adb','car-huracan-lago.json':'f7ade4d3fc6f6629631cb7be615ce48580696f2e97b31ab0d48f58490f264cdc','car-huracan-roma.json':'3277b2b19eca2c3d50bff1cbd8530d549bbc03dc38b4fcc38863b9a118be4a21','car-porsche-cabin.bin':'25bc289ec43fa568fc533417305d5cf487282be456ad342f62f248b73dd3b57c','car-porsche-coast.json':'afe8b7a409a17fbf7fbb873eb88fb41734ed804f7bb0900cef0b84502e8b2946','car-porsche-lago.json':'dd447c6acfdee84dc889da2336f04b8356e028ca04bbbeb9bce2885e7e90e221','car-porsche-roma.json':'6fe24b9e3a2240d52c5d5cf90c3bb0df54afe3831856faf329ad6c3fcb9deba2','car-stradale-cabin.bin':'d9c2dcc8cb22ff95bf776bfac98002f3b10d6ea1dae3878adc6ae332f978582f','car-stradale-coast.json':'ae5812c1c741b8a875145d4a24a3884b6b3795da05d04974667e362bf33f61a1','car-stradale-lago.json':'a015afdd234a4f06b8366e03edc412f39dc91fa1bec452397eba7624c1d71ee7','car-stradale-roma.json':'107d216b3ed8ef6bdec6bb043be68ede15e368fe753918baac000fd9c8b16e28','art-asphalt_02_diff.jpg':'2460cf387c28f89888cecc8a168ea7213b42338937d9724bd6d8991c3b447a7f','art-asphalt_02_nor_gl.jpg':'79a87aa320a5b85355d44fc24152d99fc8443cb4421e4801315c09cc2863ea14','art-calce.jpg':'ec94ffbaa0d78498e11ec53fad64fa651a14b6580161f3e00a507e9dbbe52c00','art-cliff-n.webp':'c9c0c2ab8111300ac8826b38543a1e1ea2c85f28254dc77758261fbd51ff58eb','art-cliff.webp':'19a0b298936f4539839ef628754100cc7c36af95a60aa7ee5deb837ec6c539d3','art-coast.bin':'622b27ade2bf7bb24409a3784c8d432b4e9a2311f219cd4a11881c27c7f70fda','art-crowd.bin':'5755d111af1406d2e36d76496f89d6980bebb86f2cb950bcb41d746c53b163b3','art-cut-n.jpg':'11aaf0ea30b26de67bf5e2079b7aae93af3da7b3f9b31f10e59195bd5adaad1d','art-cut.jpg':'da321d0bc0a014d6c6e0df847ea7b42023530bbee8f44a04a6e6d642adea150d','art-falls.bin':'cb1470fd21dd9dc69ce3f120840a15e0f6adbc3a91a0e1a7eb3a861b694fc509','art-finestre.png':'2037c70cd607c041739faace9a62b8a04f85532c73a630dd9782da185a6c396f','art-house.webp':'7204c26b9df8a8b4e3a2156eb14d21edd14dc51562d4993e8818aeea28f8386f','art-leaves.webp':'1ac6c46560a4be921a6d2024904f258c4c209001b428d195346c7eff5a32fc76','art-manarola.jpg':'97f157d762c2c0a82114f02fda92428f31f6c1d1aa9435556cdc65f82dadcd68','art-map-coast.webp':'5678623fa2b6f179ae7f410273332744cc6af8a26a23ecef4ec5f3549b86db93','art-marina.jpg':'f9997ed8f697cfa052c0bbdde913de9cddfe840b41f85f1add5a992397b0a725','art-rain.bin':'058073a73b3498f15e54234da3316740a27ad850d39da62d589b2546b14d46d1','art-riomaggiore.jpg':'4f5297b311f209d7d54d3e1b02908a2fb985d2019173123a7b9a6137e31ba3e9','art-riviera.jpg':'15fdc9a59fc5a509c8dacbd2bbfe8f2bad5d604c7e9ef7f26d0ab097496bf4b8','art-rock_face_03_diff.jpg':'a814e311e482415764857ce88e17557cc2e22a81f63f242b6668a667b91d34d5','art-rocky_terrain_02_diff.jpg':'eec1aeab2705d8ed819e3b78ae636bf91e04274074376cf1666b9f1cff85794c','art-ruts.jpg':'e2ab4a9ba95b6f3bf568ac9b9a35917ea76108a4d6efb8f43e91182168bb2f34','art-shore.webp':'c9091994a5bae27d09ada66bfd560678d5f1fa436ae8df205782937698486bbf','art-squeal.bin':'9be2ca80864341d3f6582c12e800be61223adf924c0a61542d8f685e537e4c92','art-stone_wall_02_diff.jpg':'4548c3035059fad6a723134271c864e7070f2da198ce80d604a9aa26d8d24587','art-stone_wall_02_nor_gl.jpg':'e79aed590d6458fa64f8be633ee717e21a55b9d9fcdcbf979d4b1ccdd2ebc889','art-tires.bin':'9e647645d27c07b39f1a4f5673a23dd051309a00fe4b7ce4f40146d8ecb4f55b','art-wall-n.webp':'55d27cb5727be35e9e48860f7d84f9e7820263b519210953a6fcd209563180c7','art-wall.webp':'898d2a0acc88949355db25a8f5dbad7cb56ba09f2c2144be2cc5ffce3ac93b1a','art-waves.webp':'35a5ef09d2b5b39024b871e4322bea560f963651297b688211fa3ba155733e2e','art-wind.bin':'8f8a4ce748cce17debdde2f6c9f36d883921779a286bcc39b57433765f96c163','lago-clouds.webp':'f7e5e7c116b9bc4d097c26a9a70fce39d794d5bf1b5071328b1d2e92175c397c','lago-fall.jpg':'35e23d9e77dc41e1d2aa2e32640c6d8267faaf43268c7e864297fddf5576099a','lago-far.webp':'6dc5c352b85ba270f898c08d3189d5eb6e22400febaf9232b31b0f0ceedfe5f9','lago-land.bin':'1ff4334369b0d13fd0afc861d0411a1a207100fe890988cd250cc3590136d632','lago-light.webp':'12a0e2fe9f88e5a7f9395193be1d2040a3b779deedf690478109883eff1679c6','lago-map.webp':'7fcaa9dab455a158d5765f7d2c27a0466f033f27c8079d895b6f4e4a9df1e339','lago-near.webp':'de1e390499cda805f1caf3c6e36a18b80f85f41a1034e5b36561aa4d5e23f687','lago-sprays.webp':'940075ee66c0aaca9bf1eb0607ca2832cd9f32dbc220e19ea14843c596d63983','lago-trees-n.webp':'cc991713e2ae7190b470e17a627c0faef6c69c167e6abfda12f1bfbaa34fe221','lago-trees.webp':'b091bc8a899e7366b8ff482f090d77747434365b78e1894792d120558920075d','light-giulia.bin':'a7385dfd1a2341d5feac5bf28b2ed0b082bf9e7f829e1d54ccf3903017f818e1','light-huracan.bin':'cbd5926999efa040a443ff3b6024eec0a3df88dfa7739e41d1056803979ddc31','light-porsche.bin':'08ebaf0ebfdede429123b7e1ed2413e36491197bfb14bd271caf91384ec68223','light-stradale.bin':'fd6f73f07c6a9ce041e37ea1974383a19bb2e82e8c4ef9fc18178152e7446ee3','roma-city-c.webp':'7c537621876421bb8cf72dd3474dee56aea40bce507499fad07df9aa8ef7b20e','roma-city-h.webp':'4066b7d8f77471669dd1008bc2876a0c5845602b1c5335d07cd13757ca893360','roma-city-m.webp':'6f4e035ccda07b5c9b8e116c73ae29395bcefc678657fb909683f15dce9442e8','roma-city-n.webp':'3666267ce1639363b001a87066226d139fb9e9f25b370211eeb36914c8e48317','roma-map.webp':'1745ba592928aa22c53c2fff39de1eeb4e2cb1a2dd29993eab11f6f4adb4c9ec','afterglow.mp3':'3def4f7db6378190846ff70868738dee2f34ea8e68b5ecffbe4daac0e6a65f79','credits.html':'da3e1ef1f14bfea2fe454c00e8d3f16659787baeb9af2731c47f3d6f186706f6','manifest.webmanifest':'d9b5b24e8c31350cbc80c52b1f76f6e6e30a22d48592b913f03f2dbb1e900ab1','favicon-32.png':'2b581fdd8f119366f9c804549bfa4610fb338f7c93e447bae3751fd9b8218364','apple-touch-icon.png':'b56bba13ca99af39c9a7572d03fb15bb2a08404c290410bdacf87cfb133af12a','icon-512.png':'38b0ca02055eecbf3b63c455fc73f91e635390f8e4af101e842b20d8296e82e5'},shelf='ultima-luce'
// Cars are only stored once they are driven. See `stock` in ahead.js.
const later=new Set(['tribute-01.glb','giulia-01.glb','stradale-01.glb','huracan-01.glb','car-giulia-cabin.bin','car-giulia-coast.json','car-giulia-lago.json','car-giulia-roma.json','car-huracan-cabin.bin','car-huracan-coast.json','car-huracan-lago.json','car-huracan-roma.json','car-porsche-cabin.bin','car-porsche-coast.json','car-porsche-lago.json','car-porsche-roma.json','car-stradale-cabin.bin','car-stradale-coast.json','car-stradale-lago.json','car-stradale-roma.json'])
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
 for(const [name,hash] of Object.entries(files))if(!later.has(name))await keep(cache,name,hash)
 await self.skipWaiting()
})()))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 const cache=await caches.open(shelf),wanted=new Set(Object.values(files).map(slot))
 for(const request of await cache.keys())if(!wanted.has(request.url))await cache.delete(request)
 await self.clients.claim()
})()))
async function stored(request,name){
 const cache=await caches.open(shelf),find=()=>cache.match(slot(files[name]))
 let kept=await find()
 if(!kept&&later.has(name)){await keep(cache,name,files[name]).catch(()=>{});kept=await find()}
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
