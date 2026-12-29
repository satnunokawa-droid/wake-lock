// 朝に通信が無くても開けるように、最後に読めたページを手元に残す。
const KEEP = "wake-lock-1", FILES = ["./", "index.html", "guide.html", "pets.js", "facts.js", "icon.png", "app.webmanifest"];
self.addEventListener("install", e => e.waitUntil(caches.open(KEEP).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
// 2秒待っても届かなければ、手元の物を出す。
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || !e.request.url.startsWith(self.registration.scope) || new URL(e.request.url).pathname.endsWith(".shortcut")) return;
  e.respondWith((async () => {
    const c = await caches.open(KEEP), old = await c.match(e.request, { ignoreSearch: true });
    const net = fetch(e.request, { cache: "no-cache" }).then(r => { if (r.ok) c.put(e.request, r.clone()); return r; });
    if (!old) return net;
    return Promise.race([net.catch(() => old), new Promise(r => setTimeout(r, 2000, old))]);
  })());
});
