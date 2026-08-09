// Minimal service worker — required by browsers to allow "Add to Home Screen" install.
// Not doing offline caching yet (app needs network for Firebase + Gemini API anyway).
self.addEventListener('install', (e) => {
  self.skipWaiting();
});
self.addEventListener('activate', (e) => {
  self.clients.claim();
});
self.addEventListener('fetch', (e) => {
  // pass-through — no caching for now, browser handles the request normally
});
