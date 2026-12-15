// Service worker : met l'app en cache pour qu'elle fonctionne hors ligne.
// Si vous modifiez des fichiers (images, index.html), augmentez la version ci-dessous.
const CACHE = 'reveil-sportif-v2';
const FILES = [
  "./", "index.html", "manifest.json",
  "icons/icon-180.png", "icons/icon-192.png", "icons/icon-512.png",
  "img/abs-chaise.jpg",
  "img/abs-crunch.jpg",
  "img/abs-dead-bug.jpg",
  "img/abs-fentes-avant.jpg",
  "img/abs-gainage-jambe.jpg",
  "img/abs-planche-dyn.jpg",
  "img/abs-pont.jpg",
  "img/abs-squat-genou.jpg",
  "img/car-fentes.jpg",
  "img/car-jumping.jpg",
  "img/car-mountain.jpg",
  "img/car-pompes.jpg",
  "img/car-pont.jpg",
  "img/car-squats.jpg",
  "img/mob-balancier.jpg",
  "img/mob-bird-dog.jpg",
  "img/mob-chat-vache.jpg",
  "img/mob-dead-bug.jpg",
  "img/mob-etir-dos.jpg",
  "img/mob-etir-hanches.jpg",
  "img/mob-fente-arriere.jpg",
  "img/mob-hanches.jpg",
  "img/mob-inclinaison.jpg",
  "img/mob-marche-dyn.jpg",
  "img/mob-marche.jpg",
  "img/mob-poitrine.jpg",
  "img/mob-pont.jpg",
  "img/mob-rot-4pattes.jpg",
  "img/mob-rot-thor.jpg",
  "img/mob-sauts.jpg",
  "img/mob-squat.jpg",
  "img/mob-step-touch.jpg",
  "img/ren-buste.jpg",
  "img/ren-cardio.jpg",
  "img/ren-dos-epaules.jpg",
  "img/ren-epaules.jpg",
  "img/ren-etir-cuisses.jpg",
  "img/ren-etir-dos.jpg",
  "img/ren-etir-hanches.jpg",
  "img/ren-fentes.jpg",
  "img/ren-hanches.jpg",
  "img/ren-marche.jpg",
  "img/ren-planche.jpg",
  "img/ren-pompes.jpg",
  "img/ren-pont.jpg",
  "img/ren-squats.jpg",
  "img/ski-chaise-mur.jpg",
  "img/ski-equilibre.jpg",
  "img/ski-fentes-laterales.jpg",
  "img/ski-gainage-lateral.jpg",
  "img/ski-pointes.jpg",
  "img/ski-squats.jpg",
  "img/var-bird-dog.jpg",
  "img/var-boxe.jpg",
  "img/var-chaise-mur.jpg",
  "img/var-dead-bug.jpg",
  "img/var-fentes-laterales.jpg",
  "img/var-gainage-lateral.jpg",
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    caches.match(e.request, { ignoreSearch: true }).then(hit => hit || fetch(e.request).then(res => {
      const copy = res.clone();
      caches.open(CACHE).then(c => c.put(e.request, copy));
      return res;
    }).catch(() => caches.match('index.html')))
  );
});
