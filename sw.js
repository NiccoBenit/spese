// Cambia questo numero a ogni modifica di index.html: è ciò che fa arrivare la nuova versione sul telefono.
const V = 'spese-v2';

self.addEventListener('install', e => e.waitUntil((async () => {
  let r = await fetch(new Request('./', { cache: 'reload' }));
  if (!r.ok) throw new Error('Pagina non disponibile');
  // Safari rifiuta le pagine in cache che arrivano da un reindirizzamento: ne salvo una copia pulita.
  if (r.redirected) r = new Response(await r.blob(), { headers: r.headers });
  await (await caches.open(V)).put('./', r);
  await self.skipWaiting();
})()));

self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const n of await caches.keys()) if (n.startsWith('spese-') && n !== V) await caches.delete(n);
  await self.clients.claim();
})()));

self.addEventListener('fetch', e => {
  if (e.request.mode !== 'navigate') return;
  e.respondWith((async () => (await (await caches.open(V)).match('./')) || fetch(e.request))());
});
