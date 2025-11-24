// liste des ressources présentes dans le cache
const CACHE_NAME = 'punkapp-v1';
const ressourcesCache = [
    './',
    './index.php',
    './styles.css',
    './script.js',
    './ajout.php',
    './manifest.json',
    './servwork.js'
];

self.addEventListener('install', event => {
    event.waitUntil(
        caches.open(CACHE_NAME).then(cache => {
            return cache.addAll(ressourcesCache);
        })
    );
});

self.addEventListener('fetch', event => {
    // Ne traiter que les requêtes GET
    if (event.request.method !== 'GET') {
        return; // laisse passer les POST/PUT/etc.
    }

    event.respondWith(
        caches.match(event.request).then(cachedResponse => {
            if (cachedResponse) {
                return cachedResponse; // ressource trouvée dans le cache
            }

            return fetch(event.request).then(networkResponse => {
                // Si la réponse réseau n'est pas valable
                if (!networkResponse || networkResponse.status !== 200 || networkResponse.type !== 'basic') {
                    return networkResponse;
                }

                // Mettre en cache une copie 
                const responseToCache = networkResponse.clone();
                caches.open(CACHE_NAME).then(cache => {
                    cache.put(event.request, responseToCache);
                });

                return networkResponse;
            }).catch(() => {
                // En cas d'erreur réseau, renvoyer une réponse simple ou une ressource de secours si disponible
                return new Response('Service indisponible (hors-ligne)', {
                    status: 503,
                    statusText: 'Service Unavailable',
                    headers: { 'Content-Type': 'text/plain; charset=utf-8' }
                });
            });
        })
    );
});
                