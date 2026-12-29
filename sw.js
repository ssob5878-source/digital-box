// storefront build: 20261229-r16
const storefrontPages = new Set(['./', './index.html'].map(p => new URL(p, self.registration.scope).pathname));

self.addEventListener('install', event => event.waitUntil(self.skipWaiting()));
self.addEventListener('activate', event => event.waitUntil(self.clients.claim()));

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || request.mode !== 'navigate') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin || !storefrontPages.has(url.pathname)) return;

  // Do not cache assets, checkout, or account responses. Always show current prices online.
  event.respondWith(fetch(request).catch(() => fetch(new URL("./index.html", self.registration.scope), {cache:"no-store"})).catch(() => new Response(
    '<!doctype html><html lang="ar" dir="rtl"><meta charset="utf-8">' +
    '<meta name="viewport" content="width=device-width,initial-scale=1">' +
    '<title>ديجيتال بوكس</title><h1>تعذّر تحميل المتجر</h1>' +
    '<p>حاول مرة أخرى أو افتح رابط الدخول المباشر.</p><a href="./store.html">فتح ديجيتال بوكس</a></html>',
    { status: 503, headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' } }
  )));
});
