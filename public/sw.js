const CACHE_NAME = 'archit-portfolio-v1'
const SCOPE_URL = new URL(self.registration.scope)
const BASE_PATH = SCOPE_URL.pathname.endsWith('/') ? SCOPE_URL.pathname : `${SCOPE_URL.pathname}/`
const INDEX_URL = new URL('index.html', SCOPE_URL).href
const APP_SHELL = [
  BASE_PATH,
  INDEX_URL,
  `${BASE_PATH}manifest.webmanifest`,
  `${BASE_PATH}icon.svg`,
  `${BASE_PATH}Archit_Negi_Updated_Resume_Final.pdf`,
]

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME)
    const page = await fetch(INDEX_URL, { cache: 'reload' })
    const markup = await page.clone().text()
    const assetPaths = [...markup.matchAll(/(?:src|href)=["']([^"']+\.(?:js|css)(?:\?[^"']*)?)["']/g)]
      .map((match) => match[1])
      .filter((path) => path.startsWith('/'))

    await cache.put(INDEX_URL, page)
    await cache.addAll([...APP_SHELL.filter((path) => path !== INDEX_URL), ...assetPaths])
    await self.skipWaiting()
  })())
})

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const cacheNames = await caches.keys()
    await Promise.all(cacheNames.filter((name) => name.startsWith('archit-portfolio-') && name !== CACHE_NAME).map((name) => caches.delete(name)))
    await self.clients.claim()
  })())
})

self.addEventListener('fetch', (event) => {
  const { request } = event
  const url = new URL(request.url)
  if (request.method !== 'GET' || url.origin !== SCOPE_URL.origin || !url.pathname.startsWith(BASE_PATH)) return

  if (request.mode === 'navigate') {
    event.respondWith((async () => {
      try {
        const response = await fetch(request)
        if (response.ok) {
          const cache = await caches.open(CACHE_NAME)
          await cache.put(INDEX_URL, response.clone())
        }
        return response
      } catch {
        return (await caches.match(INDEX_URL)) || Response.error()
      }
    })())
    return
  }

  event.respondWith((async () => {
    const cached = await caches.match(request)
    if (cached) return cached

    try {
      const response = await fetch(request)
      if (response.ok) {
        const cache = await caches.open(CACHE_NAME)
        await cache.put(request, response.clone())
      }
      return response
    } catch {
      return Response.error()
    }
  })())
})
