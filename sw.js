// Ancienne adresse de Brumeria : ce service worker remplace l'ancien, vide les anciennes copies du jeu et se retire,
// pour que la page de passage s'affiche toujours. (Les sauvegardes des joueurs ne sont PAS dans ces copies : rien n'est perdu.)
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(
  caches.keys().then(k => Promise.all(k.map(x => caches.delete(x))))
    .then(() => self.registration.unregister())
    .then(() => self.clients.matchAll({ type: "window" })).then(cs => cs.forEach(c => c.navigate(c.url)))));
