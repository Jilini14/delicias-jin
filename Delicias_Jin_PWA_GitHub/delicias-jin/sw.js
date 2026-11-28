/* Delicias Jin PWA: caché de archivos públicos, sin datos privados ni peticiones POST. */
const CACHE_PREFIX = 'delicias-jin-' + encodeURIComponent(self.registration.scope) + '-';
const CACHE = CACHE_PREFIX + 'v1';
const ARCHIVOS = [
  "./",
  "index.html",
  "offline.html",
  "manifest.json",
  "404.html",
  "carrito.html",
  "catalogo.html",
  "contacto.html",
  "producto.html",
  "css/base.css",
  "css/components.css",
  "css/pages.css",
  "css/pwa.css",
  "css/variables.css",
  "js/carrito.js",
  "js/catalogo.js",
  "js/contacto.js",
  "js/inicio.js",
  "js/main.js",
  "js/producto.js",
  "js/productos-data.js",
  "js/pwa-config.js",
  "js/pwa.js",
  "img/favicon-128.png",
  "img/favicon-48.png",
  "img/favicon.jpeg",
  "img/optimized/logo-delicias-jin.webp",
  "img/optimized/p1.webp",
  "img/optimized/p10.webp",
  "img/optimized/p11.webp",
  "img/optimized/p12.webp",
  "img/optimized/p2.webp",
  "img/optimized/p3.webp",
  "img/optimized/p4.webp",
  "img/optimized/p5.webp",
  "img/optimized/p6.webp",
  "img/optimized/p7.webp",
  "img/optimized/p8.webp",
  "img/optimized/p9.webp",
  "img/optimized/thumbs/p1.webp",
  "img/optimized/thumbs/p10.webp",
  "img/optimized/thumbs/p11.webp",
  "img/optimized/thumbs/p12.webp",
  "img/optimized/thumbs/p2.webp",
  "img/optimized/thumbs/p3.webp",
  "img/optimized/thumbs/p4.webp",
  "img/optimized/thumbs/p5.webp",
  "img/optimized/thumbs/p6.webp",
  "img/optimized/thumbs/p7.webp",
  "img/optimized/thumbs/p8.webp",
  "img/optimized/thumbs/p9.webp",
  "img/p1.jpeg",
  "img/p10.jpg",
  "img/p11.jpg",
  "img/p12.webp",
  "img/p2.avif",
  "img/p3.jpg",
  "img/p4.jpg",
  "img/p5.jpg",
  "img/p6.jpg",
  "img/p7.jpg",
  "img/p8.avif",
  "img/p9.jpg",
  "data/productos.json",
  "icons/icon-192.png",
  "icons/icon-512.png"
];
const scope = new URL(self.registration.scope);
const url = path => new URL(path, scope).href;
const assets = new Set(ARCHIVOS.map(url));
self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await cache.addAll([...assets].map(path => new Request(path, {cache:'reload'})));
    await self.skipWaiting();
  })());
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith(CACHE_PREFIX) && key !== CACHE).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', event => {
  const req = event.request, target = new URL(req.url);
  if (req.method !== 'GET' || target.origin !== scope.origin || !target.pathname.startsWith(scope.pathname)) return;
  if (target.pathname.startsWith(scope.pathname + 'api/')) return;
  const plain = new URL(target.href); plain.search = ''; plain.hash = '';
  // Las páginas con filtros o ?id=p1 comparten el HTML local, no sus parámetros.
  if (req.mode === 'navigate') {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE);
      const stored = assets.has(plain.href) ? await cache.match(plain.href) : undefined;
      if (stored) return stored;
      try { return await fetch(req); } catch { return await cache.match(url('offline.html')); }
    })());
  } else if (assets.has(plain.href)) {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE);
      return await cache.match(plain.href) || fetch(req);
    })());
  }
});
