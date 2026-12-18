// কৃষিসেবা বাংলা — অফলাইন সার্ভিস ওয়ার্কার
// নতুন সংস্করণ ডিপ্লয়ের পর পুরোনো ক্যাশ মুছতে VERSION বদলান।
const VERSION = 'v1'
const CACHE = `krishisheba-${VERSION}`
const CORE = ['/', '/index.html', '/manifest.json', '/icons/icon-192.png', '/icons/icon-512.png']
const FONT_HOSTS = ['fonts.googleapis.com', 'fonts.gstatic.com']

self.addEventListener('install', (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE)
      await Promise.all(CORE.map((u) => cache.add(u).catch(() => {})))
      // index.html থেকে হ্যাশযুক্ত JS/CSS ফাইল খুঁজে প্রথমবারেই ক্যাশ করা
      try {
        const html = await (await fetch('/index.html', { cache: 'reload' })).text()
        const assets = [...html.matchAll(/(?:src|href)="(\/assets\/[^"]+)"/g)].map((m) => m[1])
        await Promise.all(assets.map((u) => cache.add(u).catch(() => {})))
      } catch (_) {}
      await self.skipWaiting()
    })()
  )
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys()
      await Promise.all(keys.filter((k) => k.startsWith('krishisheba-') && k !== CACHE).map((k) => caches.delete(k)))
      await self.clients.claim()
    })()
  )
})

// ক্যাশ থেকে সাথে সাথে দেখায়, পেছনে নেটওয়ার্ক থেকে হালনাগাদ করে (দুর্বল নেটে দ্রুত)
async function staleWhileRevalidate(request, key) {
  const cache = await caches.open(CACHE)
  const hit = await cache.match(key)
  const network = fetch(request)
    .then((res) => {
      if (res && (res.ok || res.type === 'opaque')) cache.put(key, res.clone())
      return res
    })
    .catch(() => null)
  return hit || (await network) || Response.error()
}

self.addEventListener('fetch', (event) => {
  const { request } = event
  if (request.method !== 'GET') return
  const url = new URL(request.url)

  if (request.mode === 'navigate' && url.origin === self.location.origin) {
    event.respondWith(staleWhileRevalidate(request, '/index.html'))
    return
  }
  if (url.origin === self.location.origin || FONT_HOSTS.includes(url.hostname)) {
    event.respondWith(staleWhileRevalidate(request, request))
  }
  // সরকারি ওয়েবসাইট ও tel:/mailto: লিংক সরাসরি ব্রাউজারে যায়
})
