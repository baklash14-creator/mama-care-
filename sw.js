// Fresh files when online, saved copies when there is no internet.
const CACHE="salone-life-v17",FILES=["./","index.html","style.css","three.min.js","humans.js","cars.js","game.js","phone.js","extra.js","world.js","city.js","ride.js","weather.js","politics.js","real.js","crime.js","realism.js","people.js","streets.js","ads.js","presidency.js","events.js","neighbours.js","animals.js","crowd.js","services.js","convoy.js","gfx.js","sound.js","slpay.js","fleet.js","towns.js","life.js","login.html","login.js","manifest.json","icons/icon-192.png","icons/icon-512.png"];
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)))});
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==CACHE).map(n=>caches.delete(n)))).then(()=>clients.claim())));
self.addEventListener("fetch",e=>{if(e.request.method!=="GET"||new URL(e.request.url).origin!==location.origin)return;
 e.respondWith(fetch(e.request).then(r=>{if(r.ok){const copy=r.clone();caches.open(CACHE).then(c=>c.put(e.request,copy))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match("index.html"))))});
