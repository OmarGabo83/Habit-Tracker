const CACHE = 'thabat-v4';
const ASSETS = ['./', 'index.html', 'styles.css', 'app.js', 'manifest.webmanifest', 'icon.svg', 'icon-192.png', 'icon-512.png', 'icon-maskable-512.png', 'firebase-config.js'];
// Code/markup: network-first so updates appear immediately, cache is the offline fallback.
// Icons/manifest: cache-first (they rarely change).
const NETWORK_FIRST = /(?:^|\/)(?:index\.html|app\.js|styles\.css|firebase-config\.js)$/;
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  if (url.origin !== self.location.origin) return; // never cache Firebase/Google traffic
  const networkFirst = e.request.mode === 'navigate' || NETWORK_FIRST.test(url.pathname);
  if (networkFirst) {
    e.respondWith(
      fetch(e.request).then((res) => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(e.request, copy));
        }
        return res;
      }).catch(() => caches.match(e.request, { ignoreSearch: true })
        .then((hit) => hit || caches.match('index.html')))
    );
    return;
  }
  e.respondWith(
    caches.match(e.request, { ignoreSearch: true }).then((hit) => hit || fetch(e.request).then((res) => {
      const copy = res.clone();
      caches.open(CACHE).then((c) => c.put(e.request, copy));
      return res;
    }).catch(() => caches.match('index.html')))
  );
});

// Notification actions: Done / Snooze deep-link back into the app.
// Honest limit: notifications are shown by the page while open/recently used;
// there is no server push on the free plan.
self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  const habitId = e.notification.data && e.notification.data.habitId;
  const action = e.action === 'done' ? 'done' : e.action === 'snooze' ? 'snooze' : null;
  const path = './?view=today' + (action && habitId ? '&action=' + action + '&habit=' + encodeURIComponent(habitId) : '');
  e.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clients) => {
      for (const client of clients) {
        if ('focus' in client) {
          client.navigate(new URL(path, self.registration.scope).href).catch(() => {});
          return client.focus();
        }
      }
      return self.clients.openWindow(new URL(path, self.registration.scope).href);
    })
  );
});
