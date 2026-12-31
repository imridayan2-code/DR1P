const C = "dr1p-v2",
  A = [
    "./",
    "index.html",
    "manifest.webmanifest",
    "icon-180.png",
    "icon-192.png",
    "icon-512.png",
  ];
self.oninstall = (e) => e.waitUntil(caches.open(C).then((c) => c.addAll(A)));
self.onfetch = (e) => {
  if (
    e.request.method !== "GET" ||
    !e.request.url.startsWith(self.registration.scope)
  )
    return;
  e.respondWith(
    fetch(e.request)
      .then((r) => {
        if (r.ok) {
          const k = r.clone();
          caches.open(C).then((c) => c.put(e.request, k));
        }
        return r;
      })
      .catch(() => caches.match(e.request, { ignoreSearch: true })),
  );
};
