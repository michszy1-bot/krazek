// Tryb offline: wszystkie pliki aplikacji są w pamięci telefonu.
// Przy każdej zmianie plików podnieś VERSION, żeby telefon pobrał nową wersję.

const VERSION = 'krazek-v55';

// Animacje mają osobną pamięć, która przetrwa aktualizacje aplikacji. Nazwa jak w js/media.js.
const MEDIA_CACHE = 'forma-media';
const MEDIA_HOSTS = new Set(['previews.movekit.com', 'static.exercisedb.dev']);
// Animacje nie zajmują ostatnich 300 MB, bo to samo miejsce dzielą treningi. Tak samo w js/media.js.
const RESERVED_BYTES = 300 * 1024 * 1024;

const FILES = [
  './',
  './index.html',
  './manifest.webmanifest',
  './css/app.css',
  './js/achievement-views.js',
  './js/achievements.js',
  './js/animations.js',
  './js/app.js',
  './js/backup.js',
  './js/badges.js',
  './js/barbell.js',
  './js/body.js',
  './js/chart.js',
  './js/csv.js',
  './js/db.js',
  './js/demo.js',
  './js/exercises.js',
  './js/exercises-en.js',
  './js/fit.js',
  './js/fit-exercises.js',
  './js/format.js',
  './js/i18n.js',
  './js/level.js',
  './js/level-views.js',
  './js/media.js',
  './js/movekit.js',
  './js/muscle-map.js',
  './js/native.js',
  './js/muscle-shapes.js',
  './js/picker.js',
  './js/profile.js',
  './js/quest-views.js',
  './js/quests.js',
  './js/rank-badges.js',
  './js/effects.js',
  './js/routine-views.js',
  './js/routines.js',
  './js/seasons.js',
  './js/share.js',
  './js/shop.js',
  './js/shop-views.js',
  './js/sound.js',
  './js/stats.js',
  './js/store.js',
  './js/strength-norms.js',
  './js/ui.js',
  './js/views.js',
  './js/widget.js',
  './js/workout.js',
  './icons/icon.svg',
  './icons/icon-180.png',
  './icons/icon-192.png',
  './icons/icon-512.png',
];

self.addEventListener('install', (event) => {
  // cache: 'reload' pomija pamięć przeglądarki, żeby pod nowym numerem nie zapisać starych plików.
  const requests = FILES.map((file) => new Request(file, { cache: 'reload' }));
  event.waitUntil(caches.open(VERSION).then((cache) => cache.addAll(requests)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((key) => key !== VERSION && key !== MEDIA_CACHE).map((key) => caches.delete(key))))
      .then(() => self.clients.claim()),
  );
});

/** Animacja z pamięci, a gdy jej nie ma, z sieci, z zapisem na następny raz. */
async function mediaResponse(event) {
  const cache = await caches.open(MEDIA_CACHE);
  const cached = await cache.match(event.request.url);
  if (cached) return cached;
  const response = await fetch(event.request);
  if (response.type === 'opaque' || response.status === 200) {
    event.waitUntil(saveMedia(cache, event.request.url, response.clone()));
  }
  return response;
}

async function saveMedia(cache, url, response) {
  try {
    const { quota, usage } = await self.navigator.storage.estimate();
    if (quota - usage > RESERVED_BYTES) await cache.put(url, response);
  } catch {
    // Brak zapisu nie może przeszkodzić w pokazaniu animacji.
  }
}

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (MEDIA_HOSTS.has(url.hostname)) {
    // iOS Safari (WebKit) przerywa odtwarzanie <video>, gdy Service Worker przechwytuje żądania Range (206).
    // Pliki MP4 idą prosto przez natywny odtwarzacz przeglądarki; SW keszuje obrazy (poster WebP i GIF).
    if (request.headers.has('range') || request.destination === 'video' || url.pathname.endsWith('.mp4')) return;
    event.respondWith(mediaResponse(event));
    return;
  }
  if (url.origin !== self.location.origin) return;
  event.respondWith(
    caches.match(request, { ignoreSearch: true }).then((cached) => {
      if (cached) return cached;
      return fetch(request).catch(() => (request.mode === 'navigate' ? caches.match('./index.html') : Response.error()));
    }),
  );
});
