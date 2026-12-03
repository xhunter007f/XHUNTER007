const VERSION = "xhunter007-pwa-v1";
const SHELL = VERSION + "-shell";
const IMAGES = VERSION + "-images";
const CORE = [
  "./",
  "./index.html",
  "./game.html",
  "./style.css",
  "./app.js",
  "./game-page.js",
  "./pwa.js",
  "./manifest.webmanifest",
  "./offline.html",
  "./icons/xhunter007.svg"
];

self.addEventListener("install", event => {
  event.waitUntil(caches.open(SHELL).then(cache => cache.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith("xhunter007-pwa-") && key !== SHELL && key !== IMAGES).map(key => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

async function trimImageCache(cache, limit = 400) {
  const keys = await cache.keys();
  if (keys.length > limit) {
    await Promise.all(keys.slice(0, keys.length - limit).map(key => cache.delete(key)));
  }
}

self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET") return;

  if (request.mode === "navigate") {
    event.respondWith((async () => {
      try {
        const response = await fetch(request);
        if (response && response.ok) {
          const cache = await caches.open(SHELL);
          await cache.put(request, response.clone());
        }
        return response;
      } catch {
        const cache = await caches.open(SHELL);
        const exact = await cache.match(request, { ignoreSearch: true });
        if (exact) return exact;
        const gamePage = await cache.match("./game.html");
        if (new URL(request.url).pathname.endsWith("/game.html") && gamePage) return gamePage;
        return (await cache.match("./index.html")) || (await cache.match("./offline.html"));
      }
    })());
    return;
  }

  if (request.destination === "image") {
    event.respondWith((async () => {
      const cache = await caches.open(IMAGES);
      const cached = await cache.match(request);
      if (cached) return cached;
      try {
        const response = await fetch(request);
        if (response && (response.ok || response.type === "opaque")) {
          await cache.put(request, response.clone());
          await trimImageCache(cache);
        }
        return response;
      } catch {
        return cached || Response.error();
      }
    })());
    return;
  }

  const url = new URL(request.url);
  if (url.origin === self.location.origin) {
    event.respondWith((async () => {
      const cache = await caches.open(SHELL);
      const cached = await cache.match(request);
      if (cached) return cached;
      try {
        const response = await fetch(request);
        if (response && response.ok) await cache.put(request, response.clone());
        return response;
      } catch {
        return cached || Response.error();
      }
    })());
  }
});

self.addEventListener("message", event => {
  if (event.data === "SKIP_WAITING") self.skipWaiting();
  if (event.data && event.data.type === "CACHE_IMAGES" && Array.isArray(event.data.urls)) {
    event.waitUntil((async () => {
      const cache = await caches.open(IMAGES);
      const urls = [...new Set(event.data.urls.filter(url => typeof url === "string" && /^https?:\\/\\//i.test(url)))];
      let saved = 0;
      for (const url of urls) {
        try {
          if (!await cache.match(url)) {
            const response = await fetch(url, { mode: "no-cors" });
            if (response && (response.ok || response.type === "opaque")) {
              await cache.put(url, response);
              saved++;
            }
          } else {
            saved++;
          }
        } catch {}
        if (saved % 5 === 0) event.source && event.source.postMessage({ type: "CACHE_IMAGES_PROGRESS", saved, total: urls.length });
      }
      await trimImageCache(cache, 400);
      event.source && event.source.postMessage({ type: "CACHE_IMAGES_DONE", saved, total: urls.length });
    })());
  }
});