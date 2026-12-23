/* =====================================================================
 * HBM Service Worker — Offline-First App Shell & Safe Cache Versioning
 * ===================================================================== */

const CACHE_VERSION = 'hbm-app-v1.0.0';
const APP_SHELL_ASSETS = [
  '/',
  '/index.html',
  '/manifest.webmanifest',
  '/icon-192.png',
  '/icon-512.png',
  '/icon-maskable-512.png',
  '/apple-touch-icon.png',
  '/favicon.png'
];

// Install: pre-cache the entire application shell for instant offline access
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_VERSION)
      .then((cache) => cache.addAll(APP_SHELL_ASSETS))
      .then(() => self.skipWaiting())
  );
});

// Activate: safely remove outdated cache versions and claim open clients
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys
          .filter((key) => key !== CACHE_VERSION)
          .map((oldKey) => caches.delete(oldKey))
      ))
      .then(() => self.clients.claim())
  );
});

// Allow the page to trigger immediate activation of an updated worker
self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

// Fetch: reliable offline-capable strategy for all same-origin GET requests
self.addEventListener('fetch', (event) => {
  const { request } = event;

  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  // Never intercept sw.js updates from browser cache logic
  if (url.pathname === '/sw.js') return;

  // Navigation requests: network-first with reliable offline fallback to /index.html
  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((networkResponse) => {
          if (networkResponse && networkResponse.ok) {
            const copy = networkResponse.clone();
            caches.open(CACHE_VERSION).then((cache) => cache.put('/index.html', copy));
          }
          return networkResponse;
        })
        .catch(() =>
          caches.match('/index.html')
            .then((cached) => cached || caches.match('/'))
            .then((fallback) => fallback || new Response(
              '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>HBM</title><style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#06040e;color:#faf8ff;font-family:system-ui,sans-serif;text-align:center;padding:24px}h1{color:#f5d27a;letter-spacing:.2em}</style></head><body><main><h1>HBM</h1><p>You are offline. Reconnect briefly once to finish caching the celebration.</p></main></body></html>',
              { status: 503, headers: { 'Content-Type': 'text/html; charset=utf-8' } }
            ))
        )
    );
    return;
  }

  // Static app-shell assets: cache-first with background revalidation
  event.respondWith(
    caches.match(request).then((cachedResponse) => {
      const fetchPromise = fetch(request)
        .then((networkResponse) => {
          if (networkResponse && networkResponse.ok && networkResponse.type === 'basic') {
            const copy = networkResponse.clone();
            caches.open(CACHE_VERSION).then((cache) => cache.put(request, copy));
          }
          return networkResponse;
        })
        .catch(() => null);

      if (cachedResponse) {
        return cachedResponse;
      }

      return fetchPromise.then((response) => {
        if (response) return response;
        if (request.destination === 'image') {
          return caches.match('/icon-192.png');
        }
        return new Response('', { status: 504, statusText: 'Offline' });
      });
    })
  );
});
