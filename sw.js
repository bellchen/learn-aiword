const CACHE_NAME = 'aiword-v1';
const urlsToCache = [
  '/',
  '/index.html',
  '/learn.html',
  '/flashcard.html',
  '/roots.html',
  '/root-detail.html',
  '/progress.html',
  '/css/minimal.css',
  '/js/wordData.js',
  '/js/wordData_part1.js',
  '/js/wordData_part2.js',
  '/js/wordData_part3.js',
  '/js/wordData_part4.js',
  '/js/storage.js',
  '/js/siteConfig.js'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(urlsToCache))
  );
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request).then(response => response || fetch(event.request))
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(names => Promise.all(
      names.filter(name => name !== CACHE_NAME).map(name => caches.delete(name))
    ))
  );
});
