const CACHE_NAME = 'sikhya-sathi-cache-v25';

// Core files cached for offline use
const urlsToCache = [
  './',
  './index.html',
  './odisha-lesson-plan.html',
  './odisha-mcq-practice.html',
  './otet-teacher-exam.html',
  './testplan.html',
  './printtest.html',
  './odisha-school-holidays.html',
  './odisha-teacher-leave-rules.html',
  './odia-kidsapp-icon.png?v=20270102',
  './odisha-allbooks-icon.png?v=20270102',
  './manifest.json',
  './icon-192.png',
  './icon.png',
  './lesson_plans_v2/index.json'
];

// Install Event: Cache essential files initially
self.addEventListener('install', event => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(urlsToCache))
  );
});

// Fetch Event: NETWORK FIRST for same-origin GET requests; skip cross-origin (AdSense, Analytics, etc.)
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;

  try {
    if (new URL(event.request.url).origin !== self.location.origin) return;
  } catch (e) {
    return;
  }

  event.respondWith(
    fetch(event.request)
      .then(networkResponse => {
        if (networkResponse && networkResponse.status === 200 && networkResponse.type === 'basic') {
          const responseToCache = networkResponse.clone();
          caches.open(CACHE_NAME).then(cache => {
            cache.put(event.request, responseToCache);
          });
        }
        return networkResponse;
      })
      .catch(() => caches.match(event.request))
  );
});

// Activate Event: Clear old caches when updating
self.addEventListener('activate', event => {
  event.waitUntil(self.clients.claim());

  const cacheWhitelist = [CACHE_NAME];
  event.waitUntil(
    caches.keys().then(cacheNames => Promise.all(
      cacheNames.map(cacheName => {
        if (cacheWhitelist.indexOf(cacheName) === -1) {
          return caches.delete(cacheName);
        }
      })
    ))
  );
});
