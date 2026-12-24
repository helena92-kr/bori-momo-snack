// 인터넷이 되면 새 파일을 쓰고, 안 되면 마지막에 받아 둔 파일로 열어요
const CACHE = 'bori-momo-snack'
self.addEventListener('install', () => self.skipWaiting())
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()))
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return
  e.respondWith((async () => {
    const cache = await caches.open(CACHE)
    try {
      const res = await fetch(e.request)
      if (res.ok) e.waitUntil(cache.put(e.request, res.clone()))
      return res
    } catch {
      return (await cache.match(e.request)) ?? Response.error()
    }
  })())
})
