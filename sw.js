/* ============================================================
   BacMaster — Service Worker
   Stratégie : Cache First pour les assets statiques,
               Network First pour les données dynamiques.
   ============================================================ */

const CACHE_NAME   = 'bacmaster-pwa-revisions-dec05';
const CACHE_STATIC = 'bacmaster-static-pwa-revisions-dec05';

// Fichiers à mettre en cache immédiatement à l'installation
const STATIC_ASSETS = [
  './',
  './index.html',
  './style-base.css',
  './style-mobile.css',
  './style-modules.css',
  './style-barres.css',
  './style-evolutions.css',
  './bg-light.jpg',
  './bg-dark.jpg',
  './badge.png',
  './banner-party.png',
  './banner-push.png',
  './banner-worry.png',
  './mascot-party.png',
  './mascot-push.png',
  './mascot-worry.png',
  './app-core.js',
  './app-stats.js',
  './app-pages.js',
  './app-editor.js',
  './app-srs.js',
  './app-exercises.js',
  './app-boot.js',
  './supabase-config.js',
  './supabase-app.js',
  './bm-merge.js',
  './bm-collab.js',
  './bm-icons.js',
  './bm-admin.js',
  './bm-mascot.js',
  './bm-goal.js',
  './bm-export.js',
  './bm-download.js',
  './bm-stats.js',
  './bm-editor.js', './bm-editor-plus.js', './bm-dictee.js', './bm-versions.js', './bm-sanitize.js',
  './bm-agenda.js',
  './bm-bubble.js',
  './bm-contenu.js',
  './bm-sequences.js',
  './icon-192.png',
  './icon-512.png',
  './icon-maskable-512.png',
  './competences.js',
  './erreurs.js',
  './evaluation.js',
  './parcours.js',
  './vocal.js',
  './bm-years.js',
  './navigation.js',
  './manifest.json',
  './data-init.js',
  './francais.js',
  './maths.js',
  './maths-droites.js',
  './histoire-geo.js',
  './anglais.js',
  './espagnol.js',
  './physique-chimie.js',
  './ingenierie-dd.js',
  './innovation-techno.js',
  './informatique.js',
  './informatique-code.js',
  './informatique-parcours.js',
  './cybersecurite.js',
  './cybersecurite-plus.js',
  './cybersecurite-parcours.js',
  './investissement.js',
  './investissement-pratique.js',
  './entrepreneuriat.js',
  './apprentissage.js',
  './juridique.js',
  // Polices Google (si tu veux les cacher — optionnel, elles ont leur propre cache)
  'https://fonts.googleapis.com/css2?family=Sora:wght@400;600;700;800&family=DM+Sans:ital,opsz,wght@0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;1,9..40,400&display=swap',
];

// ── INSTALLATION ─────────────────────────────────────────────
self.addEventListener('install', event => {
  console.log('[SW] Installation…');
  event.waitUntil(
    caches.open(CACHE_STATIC)
      .then(cache => {
        console.log('[SW] Mise en cache des assets statiques');
        // addAll échoue si un seul fichier plante — on attrape les erreurs individuellement
        return Promise.allSettled(
          STATIC_ASSETS.map(url =>
            cache.add(new Request(url, { cache: 'reload' })).catch(err =>
              console.warn('[SW] Impossible de cacher :', url, err)
            )
          )
        );
      })
      .then(() => self.skipWaiting()) // Activer le nouveau SW immédiatement
  );
});

// ── ACTIVATION ───────────────────────────────────────────────
self.addEventListener('activate', event => {
  console.log('[SW] Activation — nettoyage des anciens caches');
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(
        keys
          .filter(key => key !== CACHE_STATIC && key !== CACHE_NAME)
          .map(key => {
            console.log('[SW] Suppression ancien cache :', key);
            return caches.delete(key);
          })
      ))
      .then(() => self.clients.claim()) // Prendre le contrôle de tous les onglets ouverts
  );
});

// ── INTERCEPTION DES REQUÊTES ────────────────────────────────
self.addEventListener('fetch', event => {
  const url = new URL(event.request.url);

  // Ignorer les requêtes non-GET (POST, etc.)
  if (event.request.method !== 'GET') return;

  // Ignorer les requêtes vers des extensions navigateur
  if (url.protocol === 'chrome-extension:') return;

  // ── Stratégie : Cache First (assets statiques locaux) ──
  if (isStaticAsset(url)) {
    event.respondWith(cacheFirst(event.request));
    return;
  }

  // ── Stratégie : Network First (CDN externes : MathJax, polices) ──
  if (isCDNRequest(url)) {
    event.respondWith(cdnFetch(event.request));
    return;
  }

  // ── Fallback : Stale While Revalidate (tout le reste) ──
  event.respondWith(staleWhileRevalidate(event.request));
});

// ── HELPERS : Détection du type de requête ───────────────────
function isStaticAsset(url) {
  const localFiles = ['/index.html', '/style-base.css', '/style-mobile.css', '/style-modules.css', '/style-barres.css', '/style-evolutions.css', '/app-core.js', '/bm-years.js', '/app-stats.js', '/app-pages.js', '/app-editor.js', '/app-srs.js', '/app-exercises.js', '/app-boot.js', '/supabase-app.js', '/bm-merge.js', '/bm-collab.js', '/bm-icons.js', '/bm-download.js', '/bm-admin.js', '/bm-goal.js', '/bm-mascot.js', '/bm-export.js', '/bm-stats.js', '/bm-editor.js', '/bm-editor-plus.js', '/bm-dictee.js', '/bm-versions.js', '/bm-sanitize.js', '/bm-agenda.js', '/bm-bubble.js', '/bm-contenu.js', '/bm-sequences.js', '/supabase-config.js', '/navigation.js', '/manifest.json', '/'];
  return url.origin === self.location.origin &&
    (localFiles.some(f => url.pathname.endsWith(f)) ||
     url.pathname.startsWith('/icons/') ||
     /\/(bg-light|bg-dark|icon-192|icon-512)\.(jpg|png)$/.test(url.pathname) ||
     url.pathname.match(/\/(francais|maths|maths-droites|histoire-geo|anglais|espagnol|physique-chimie|ingenierie-dd|innovation-techno|informatique|informatique-code|informatique-parcours|cybersecurite|cybersecurite-plus|cybersecurite-parcours|investissement|investissement-pratique|entrepreneuriat|apprentissage|juridique|data-init)\.js$/) ||
     url.pathname.match(/\/(badge|banner-party|banner-push|banner-worry|mascot-party|mascot-push|mascot-worry)\.png$/));
}

function isCDNRequest(url) {
  const cdnDomains = ['cdn.jsdelivr.net', 'fonts.googleapis.com', 'fonts.gstatic.com'];
  return cdnDomains.some(d => url.hostname.includes(d));
}

// ── STRATÉGIES DE CACHE ───────────────────────────────────────

// Cache First : sert depuis le cache, réseau en fallback
async function cacheFirst(request) {
  const cached = await caches.match(request);
  if (cached) return cached;
  try {
    const response = await fetch(request, { cache: 'no-cache' });   // revalide auprès du serveur (pas de vieux fichier du cache HTTP)
    if (response.ok) {
      const cache = await caches.open(CACHE_STATIC);
      cache.put(request, response.clone());
    }
    return response;
  } catch {
    return offlineFallback(request);
  }
}

// Network First : réseau en priorité, cache en fallback (hors ligne)
// CDN (Supabase, MathJax, polices) : on sert la copie en cache tout de suite et on met à jour en arrière-plan.
// Sans copie, on attend le réseau 6 s au maximum (avant : sans limite, ce qui bloquait le démarrage).
async function cdnFetch(request) {
  const cache = await caches.open(CACHE_NAME);
  const cached = await cache.match(request);
  const net = fetch(request).then(r => { if (r && (r.ok || r.type === 'opaque')) cache.put(request, r.clone()); return r; });
  if (cached) { net.catch(() => {}); return cached; }
  return Promise.race([net, new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), 6000))])
    .catch(() => offlineFallback(request));
}

async function networkFirst(request) {
  try {
    const response = await fetch(request);
    if (response.ok) {
      const cache = await caches.open(CACHE_NAME);
      cache.put(request, response.clone());
    }
    return response;
  } catch {
    const cached = await caches.match(request);
    return cached || offlineFallback(request);
  }
}

// Stale While Revalidate : sert le cache, met à jour en arrière-plan
async function staleWhileRevalidate(request) {
  const cache  = await caches.open(CACHE_NAME);
  const cached = await caches.match(request);
  const fetchPromise = fetch(request)
    .then(response => {
      if (response.ok) cache.put(request, response.clone());
      return response;
    })
    .catch(() => null);
  return cached || await fetchPromise || offlineFallback(request);
}

// Page de fallback hors ligne
function offlineFallback(request) {
  if (request.destination === 'document') {
    return caches.match('./index.html');
  }
  return new Response('Hors ligne', { status: 503, statusText: 'Service Unavailable' });
}

// ── MESSAGE : forcer la mise à jour du cache ─────────────────
self.addEventListener('message', event => {
  if (event.data === 'SKIP_WAITING') {
    self.skipWaiting();
  }
  if (event.data === 'CLEAR_CACHE') {
    caches.keys().then(keys => keys.forEach(k => caches.delete(k)));
  }
});


// ── NOTIFICATIONS (rappels d'objectif quotidien) ───────────────
// « push » : message envoyé par le serveur même application fermée.
self.addEventListener('push', event => {
  let data = {};
  try { data = event.data ? event.data.json() : {}; } catch (e) { data = { body: event.data ? event.data.text() : '' }; }
  const mood = ['push', 'worry', 'party'].includes(data.mood) ? data.mood : 'push';
  const title = data.title || 'BacMaster 📚', body = data.body || 'Ton objectif du jour t’attend.';
  // Notification « façon Duolingo » : titre + texte, Flocon en grande icône à droite (toujours),
  // bannière colorée de Flocon quand on déplie, petit « B » blanc dans la barre d'état.
  event.waitUntil(self.registration.showNotification(title, {
    body: body,
    icon: './mascot-' + mood + '.png',
    image: './banner-' + mood + '.png',
    badge: './badge.png',                     // petit « B » blanc dans la barre d'état (doit être monochrome)
    tag: data.tag || 'bm-goal',
    renotify: true,
    silent: false,                            // son + vibration : Android s'en sert pour afficher la notification en haut de l'écran
    vibrate: [200, 100, 200, 100, 400],
    timestamp: Date.now(),
    data: { url: data.url || './?revise=1' },
    actions: [{ action: 'revise', title: '📚 Réviser' }, { action: 'later', title: 'Plus tard' }]
  }));
});

// Clic : on ramène l'appli au premier plan (ou on l'ouvre) et on lance la révision.
self.addEventListener('notificationclick', event => {
  event.notification.close();
  if (event.action === 'later') return;
  const target = new URL((event.notification.data && event.notification.data.url) || './?revise=1', self.registration.scope).href;
  event.waitUntil((async () => {
    const all = await clients.matchAll({ type: 'window', includeUncontrolled: true });
    for (const c of all) {
      if (c.url.startsWith(self.registration.scope)) { await c.focus(); c.postMessage({ type: 'bm-revise' }); return; }
    }
    await clients.openWindow(target);
  })());
});
