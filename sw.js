const CACHE_NAME = 'qaisar-room-3d-v6';
const SONGS_CACHE = 'qaisar-songs-offline-v1';

const CORE_ASSETS = [
  './',
  './index.html',
  './styles.css',
  './app.js',
  './manifest.json',
  './fonts/fonts.css',
  './fonts/amiri-400-italic-arabic.woff2',
  './fonts/amiri-400-italic-latin.woff2',
  './fonts/amiri-400-normal-arabic.woff2',
  './fonts/amiri-400-normal-latin.woff2',
  './fonts/amiri-700-normal-arabic.woff2',
  './fonts/amiri-700-normal-latin.woff2',
  './fonts/aref-ruqaa-400-normal-arabic.woff2',
  './fonts/aref-ruqaa-400-normal-latin.woff2',
  './fonts/aref-ruqaa-700-normal-arabic.woff2',
  './fonts/aref-ruqaa-700-normal-latin.woff2',
  './fonts/ibm-plex-sans-arabic-400-normal-arabic.woff2',
  './fonts/ibm-plex-sans-arabic-400-normal-latin.woff2',
  './fonts/ibm-plex-sans-arabic-500-normal-arabic.woff2',
  './fonts/ibm-plex-sans-arabic-500-normal-latin.woff2',
  './fonts/ibm-plex-sans-arabic-600-normal-arabic.woff2',
  './fonts/ibm-plex-sans-arabic-600-normal-latin.woff2',
  './fonts/ibm-plex-sans-arabic-700-normal-arabic.woff2',
  './fonts/ibm-plex-sans-arabic-700-normal-latin.woff2',
  './vendor/three.module.js',
  './vendor/OrbitControls.js',
  './vendor/RoomEnvironment.js',
  './icons/icon-180.png',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/maskable-512.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(CORE_ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys.filter((k) => k !== CACHE_NAME && k !== SONGS_CACHE).map((k) => caches.delete(k))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // Navigation requests (offline PWA launch from iPhone Home Screen)
  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res && res.status === 200) {
            const clone = res.clone();
            caches.open(CACHE_NAME).then((c) => c.put('./index.html', clone));
          }
          return res;
        })
        .catch(() => caches.match('./index.html', { ignoreSearch: true }))
    );
    return;
  }

  // Bundled full songs in ./songs/ -> dedicated permanent offline songs cache!
  if (url.pathname.includes('/songs/')) {
    event.respondWith(
      caches.open(SONGS_CACHE).then((cache) =>
        cache.match(req, { ignoreSearch: true }).then((cached) => {
          if (cached) return cached;
          return fetch(req).then((res) => {
            if (res && res.status === 200) {
              cache.put(req, res.clone());
            }
            return res;
          });
        })
      )
    );
    return;
  }

  // Fonts, Three.js vendor, and icons -> Cache-First for instant offline rendering
  const isStaticHeavy =
    url.pathname.includes('/fonts/') ||
    url.pathname.includes('/vendor/') ||
    url.pathname.includes('/icons/');

  if (isStaticHeavy) {
    event.respondWith(
      caches.match(req, { ignoreSearch: true }).then((cached) => {
        if (cached) return cached;
        return fetch(req).then((res) => {
          if (res && res.status === 200) {
            const clone = res.clone();
            caches.open(CACHE_NAME).then((c) => c.put(req, clone));
          }
          return res;
        });
      })
    );
    return;
  }

  // App shell (CSS/JS/manifest): Network-First with ignoreSearch cache fallback
  event.respondWith(
    fetch(req)
      .then((res) => {
        if (res && res.status === 200) {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((c) => c.put(req, clone));
        }
        return res;
      })
      .catch(() => caches.match(req, { ignoreSearch: true }))
  );
});
