const CACHE = "study-lab-v1";
const rootURL = new URL("./", self.location.href);
const pageURL = new URL("index.html", rootURL);
const scriptURL = new URL("app.js", rootURL);
self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll([pageURL.href, scriptURL.href])));
});
self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;
  const isPage = event.request.mode === "navigate" &&
    [rootURL.pathname, pageURL.pathname].includes(url.pathname);
  const isScript = url.href === scriptURL.href;
  if (!isPage && !isScript) return;
  const cacheKey = isPage ? pageURL.href : scriptURL.href;
  event.respondWith(caches.open(CACHE)
    .then((cache) => cache.match(cacheKey))
    .then((cached) => cached || fetch(event.request)));
});
