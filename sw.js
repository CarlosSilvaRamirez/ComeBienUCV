// ============================================
// Come Bien UCV — Service Worker
// Static cache for offline use (app shell).
// ============================================

const CACHE = 'comebien-ucv-v4';

const ASSETS = [
  'index.html',
  'css/variables.css',
  'css/base.css',
  'css/layout.css',
  'css/components.css',
  'css/animations.css',
  'css/responsive.css',
  'css/pages/landing.css',
  'css/pages/auth.css',
  'css/pages/home.css',
  'css/pages/restaurants.css',
  'css/pages/menu.css',
  'css/pages/schedule.css',
  'css/pages/tips.css',
  'css/pages/favorites.css',
  'css/pages/profile.css',
  'css/pages/search.css',
  'js/data/restaurants.js',
  'js/data/dishes.js',
  'js/data/tips.js',
  'js/utils/helpers.js',
  'js/utils/motion.js',
  'js/services/auth.service.js',
  'js/services/preferences.service.js',
  'js/services/favorites.service.js',
  'js/services/ratings.service.js',
  'js/services/notifications.service.js',
  'js/components/toast.component.js',
  'js/components/modal.component.js',
  'js/components/navbar.component.js',
  'js/components/notifications.component.js',
  'js/pages/landing.page.js',
  'js/pages/login.page.js',
  'js/pages/register.page.js',
  'js/pages/home.page.js',
  'js/pages/restaurants.page.js',
  'js/pages/restaurant-detail.page.js',
  'js/pages/dish-detail.page.js',
  'js/pages/schedule.page.js',
  'js/pages/tips.page.js',
  'js/pages/favorites.page.js',
  'js/pages/profile.page.js',
  'js/pages/search.page.js',
  'js/router.js',
  'js/app.js',
  'assets/images/logo.png',
  'assets/images/logo-main.svg'
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE)
      .then(c => Promise.allSettled(ASSETS.map(a => c.add(a))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const { request } = e;
  if (request.method !== 'GET') return;

  // Cache-first for same-origin app shell, network fallback.
  if (new URL(request.url).origin === self.location.origin) {
    e.respondWith(
      caches.match(request).then(cached =>
        cached || fetch(request).then(res => {
          const copy = res.clone();
          caches.open(CACHE).then(c => c.put(request, copy)).catch(() => {});
          return res;
        }).catch(() => cached)
      )
    );
  }
});
