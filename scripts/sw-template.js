/* Pediatric Path Master service worker (generated at build time). */
const VERSION = '__VERSION__'
const CACHE = `ppm-${VERSION}`
const PRECACHE = __PRECACHE__

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE)
      .then((cache) => cache.addAll(PRECACHE))
      .then(() => self.skipWaiting()),
  )
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys()
      await Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key)))
      await self.clients.claim()
    })(),
  )
})

self.addEventListener('fetch', (event) => {
  const request = event.request
  if (request.method !== 'GET') return
  const url = new URL(request.url)
  if (url.origin !== self.location.origin) return

  // Pages: network first so a new deploy is visible immediately; cached app shell when offline.
  if (request.mode === 'navigate') {
    event.respondWith(
      (async () => {
        try {
          const response = await fetch(request)
          if (response.ok) {
            const cache = await caches.open(CACHE)
            await cache.put('/', response.clone())
          }
          return response
        } catch {
          return (await caches.match('/', { ignoreVary: true })) || Response.error()
        }
      })(),
    )
    return
  }

  // Hashed build assets and icons never change: cache first.
  event.respondWith(
    (async () => {
      // ignoreVary: module scripts are requested with an Origin header that the
      // precache request did not send; servers answering with `Vary: Origin` would otherwise miss.
      const cached = await caches.match(request, { ignoreVary: true })
      if (cached) return cached
      const response = await fetch(request)
      if (response.ok && /^\/(assets|icons)\//.test(url.pathname)) {
        const cache = await caches.open(CACHE)
        await cache.put(request, response.clone())
      }
      return response
    })(),
  )
})
