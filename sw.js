const CACHE = "zhunba-v27o";

const SHELL = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./favicon-32.png",
  "./icon-192.png",
  "./icon-512.png",
  "./apple-touch-icon.png",
  "./_next/static/media/MochiyPopOne-countdown.1q7vb_uig0ldi.woff2",
  "./fonts/OFL-MochiyPopOne-1.1.txt",
  ...Array.from({ length: 12 }, (_, index) => `./baby/form${String(index + 1).padStart(2, "0")}.png`),
  ...Array.from({ length: 12 }, (_, index) => `./baby/form${String(index + 1).padStart(2, "0")}.webp`),
  ...Array.from({ length: 12 }, (_, index) => `./baby/sil${String(index + 1).padStart(2, "0")}.png`),
];

self.addEventListener("install", (event) => {
  self.skipWaiting();
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE);
      await Promise.all(
        SHELL.map(async (path) => {
          try {
            const res = await fetch(path);
            if (res.ok) await cache.put(path, res);
          } catch {
            /* a missing optional image should not block the shell */
          }
        }),
      );
    })(),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key)));
      await self.clients.claim();
    })(),
  );
});

async function fromCache(req) {
  const cached = await caches.match(req, { ignoreSearch: true });
  if (cached) return cached;
  if (req.mode === "navigate") {
    const home =
      (await caches.match("./index.html")) ||
      (await caches.match("./")) ||
      (await caches.match("index.html")) ||
      (await caches.match("/")) ||
      (await caches.match("/index.html"));
    if (home) return home;
  }
  return new Response("離線時打不開這個頁面", { status: 503, headers: { "Content-Type": "text/plain; charset=utf-8" } });
}

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  event.respondWith(
    fetch(req)
      .then((res) => {
        if (res.ok) {
          const copy = res.clone();
          caches.open(CACHE).then((cache) => cache.put(req, copy)).catch(() => {});
        }
        return res;
      })
      .catch(() => fromCache(req)),
  );
});
