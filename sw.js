/* My Memories — service worker.
   Network-first, same-origin only: it never touches sign-in or OneDrive
   requests (those go to login.microsoftonline.com / graph.microsoft.com,
   a different origin, and are left to pass straight through). For this
   app's own files it always tries the network first, so you get the
   latest version whenever you're online, and only falls back to the
   last cached copy when you're offline. */

var CACHE_NAME = "my-memories-cache-v1";
var PRECACHE_URLS = [
  "./",
  "./index.html",
  "./config.js",
  "./msal-browser.min.js",
  "./manifest.webmanifest",
  "./icons/icon-180.png",
  "./icons/icon-192.png",
  "./icons/icon-512.png"
];

self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(function (cache) { return cache.addAll(PRECACHE_URLS); })
      .catch(function () { /* fine if a first install can't reach everything yet */ })
  );
  self.skipWaiting();
});

self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys().then(function (names) {
      return Promise.all(
        names.filter(function (n) { return n !== CACHE_NAME; })
             .map(function (n) { return caches.delete(n); })
      );
    })
  );
  self.clients.claim();
});

self.addEventListener("fetch", function (event) {
  var req = event.request;
  var url = new URL(req.url);

  // Same-origin only — let every cross-origin request (Microsoft sign-in,
  // Microsoft Graph, anything else) go straight to the network, untouched.
  if (url.origin !== self.location.origin) return;
  if (req.method !== "GET") return;

  event.respondWith(
    fetch(req).then(function (res) {
      var copy = res.clone();
      caches.open(CACHE_NAME).then(function (cache) { cache.put(req, copy); }).catch(function () {});
      return res;
    }).catch(function () {
      return caches.match(req).then(function (cached) {
        return cached || caches.match("./index.html");
      });
    })
  );
});
