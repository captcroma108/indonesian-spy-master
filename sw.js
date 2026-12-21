const CACHE_NAME = 'indo-vault-v5';
const CORE_ASSETS = [
  './',
  'index.html',
  'curriculum_data.js',
  'pimsleur_suite_data.js',
  'gaul_data.js',
  'manifest.json',
  'audio_manifest.json'
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then(async (cache) => {
      console.log('Pre-caching core assets');
      for (const a of CORE_ASSETS) {
        try {
          const resp = await fetch(a);
          if (resp && resp.ok) await cache.put(a, resp);
        } catch(err) {}
      }
    }).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.map((k) => {
          if (k !== CACHE_NAME) return caches.delete(k);
        })
      );
    }).then(() => self.clients.claim())
  );
});

// Network-First for HTML/JS/JSON (so updates appear immediately), Cache-First for audio
self.addEventListener('fetch', (e) => {
  const url = e.request.url;
  const isAudio = e.request.destination === 'audio' || url.includes('.mp3') ||
                  url.includes('native_audio/') || url.includes('dli_audio/') || url.includes('pimsleur_audio/');

  if (!isAudio) {
    e.respondWith(
      fetch(e.request).then((networkResponse) => {
        if (networkResponse && networkResponse.status === 200) {
          const responseToCache = networkResponse.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(e.request, responseToCache));
        }
        return networkResponse;
      }).catch(() => caches.match(e.request).then((r) => r || caches.match('./')))
    );
    return;
  }

  e.respondWith(
    caches.match(e.request).then((cachedResponse) => {
      if (cachedResponse) {
        return cachedResponse;
      }
      return fetch(e.request).then((networkResponse) => {
        if (!networkResponse || networkResponse.status !== 200) {
          return networkResponse;
        }
        const responseToCache = networkResponse.clone();
        caches.open(CACHE_NAME).then((cache) => {
          cache.put(e.request, responseToCache);
        });
        return networkResponse;
      }).catch(() => new Response('', { status: 404, statusText: 'Not Found' }));
    })
  );
});
