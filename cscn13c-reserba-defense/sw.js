/* Offline support: every app file is cached on the first visit. Bump CACHE when files change. */
const CACHE="reserba-defense-reviewer-v2";
const FILES=["./","index.html","style.css","app.js","data_notes.js","data_tables.js","data_figs.js","data_qs.js","data_cards.js","data_defense.js","data_extra.js","app_more.js","manifest.webmanifest","icon.svg","img/fig1.webp","img/fig2.webp","img/fig3.webp","img/fig4.webp","img/fig5.webp","img/fig6.webp","img/fig7.webp","img/fig8.webp","img/fig9.webp","img/fig10.webp","img/fig11.webp","img/fig12.webp","img/fig13.webp","img/fig14.webp","img/fig15.webp","img/fig16.webp","img/fig17.webp","img/fig18.webp","img/fig19.webp","img/fig20.webp","img/fig21.webp"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
  const req=e.request;if(req.method!=="GET")return;
  if(new URL(req.url).origin!==location.origin)return;
  // network first (updates arrive when online), cache when offline
  e.respondWith(fetch(req).then(r=>{if(r.ok){const cp=r.clone();caches.open(CACHE).then(c=>c.put(req,cp))}return r})
    .catch(()=>caches.match(req,{ignoreSearch:true}).then(r=>r||caches.match("index.html"))));
});
