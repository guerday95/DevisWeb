/* =========================================
   DEVISWEB - SERVICE WORKER
   ========================================= */


/* =========================================
   1. VERSION DU CACHE
========================================= */

const CACHE_NAME = "devisweb-v2";

const CACHE_PREFIX = "devisweb-";

const BASE_URL = self.registration.scope;


/* =========================================
   2. FICHIERS A METTRE EN CACHE
========================================= */

const FILES_TO_CACHE = [

  "./index.html",

  "./manifest.json",

  /* LOGO ET ICONES */

  "./assets/logo/logo.svg",
  "./assets/icons/favicon.svg",
  "./assets/icons/icon-192.png",
  "./assets/icons/icon-512.png",

  /* PAGES PRINCIPALES */

  "./pages/services.html",
  "./pages/modeles.html",
  "./pages/tarifs.html",
  "./pages/contact.html",

  /* MODELES METIERS */

  "./pages/vtc.html",
  "./pages/barber.html",
  "./pages/nettoyage.html",
  "./pages/artisans.html",

  /* FEUILLES DE STYLE */

  "./css/style.css",
  "./css/responsive.css",
  "./css/vtc.css",
  "./css/barber.css",
  "./css/nettoyage.css",
  "./css/artisans.css",

  /* SCRIPTS JAVASCRIPT */

  "./js/main.js",
  "./js/navigation.js",
  "./js/contact.js",
  "./js/vtc.js",
  "./js/barber.js",
  "./js/nettoyage.js",
  "./js/artisans.js"

];


const CACHE_URLS = FILES_TO_CACHE.map(function (file) {

  return new URL(file, BASE_URL).href;

});

const ALLOWED_URLS = new Set(CACHE_URLS);


/* =========================================
   3. INSTALLATION
========================================= */

self.addEventListener("install", function (event) {

  event.waitUntil(

    caches.open(CACHE_NAME)

      .then(function (cache) {

        return cache.addAll(CACHE_URLS);

      })

      .then(function () {

        console.log(
          "[DevisWeb] Cache installé."
        );

      })

  );

});


/* =========================================
   4. ACTIVATION ET NETTOYAGE
========================================= */

self.addEventListener("activate", function (event) {

  event.waitUntil(

    caches.keys()

      .then(function (cacheNames) {

        return Promise.all(

          cacheNames

            .filter(function (name) {

              return name.startsWith(CACHE_PREFIX) &&
                name !== CACHE_NAME;

            })

            .map(function (name) {

              return caches.delete(name);

            })

        );

      })

      .then(function () {

        return self.clients.claim();

      })

  );

});


/* =========================================
   5. GESTION DES REQUETES
========================================= */

self.addEventListener("fetch", function (event) {

  const request = event.request;

  const url = new URL(request.url);


  /* IGNORER LES ENVOIS DE FORMULAIRES */

  if (request.method !== "GET") return;


  /* IGNORER LES SERVICES EXTERNES */

  if (url.origin !== self.location.origin) return;


  /* IGNORER LES REQUETES AVEC PARAMETRES
     POUR EVITER LE CACHE DE DONNEES PERSONNELLES */

  if (url.search) return;


  /* LIMITER LE CACHE AUX FICHIERS AUTORISES */

  const cacheUrl = url.href === BASE_URL
    ? new URL("./index.html", BASE_URL).href
    : url.href;

  if (!ALLOWED_URLS.has(cacheUrl)) return;


  /* =======================================
     6. INTERNET EN PRIORITE
  ======================================= */

  event.respondWith(

    fetch(request)

      .then(async function (response) {

        if (
          response.ok &&
          response.type === "basic" &&
          !response.redirected
        ) {

          try {

            const cache =
              await caches.open(CACHE_NAME);

            await cache.put(
              cacheUrl,
              response.clone()
            );

          } catch (error) {

            console.warn(
              "[DevisWeb] Cache non actualisé.",
              error
            );

          }

        }

        return response;

      })


      /* ===================================
         7. MODE HORS CONNEXION
      =================================== */

      .catch(async function () {

        const cache =
          await caches.open(CACHE_NAME);

        const cachedResponse =
          await cache.match(cacheUrl);

        if (cachedResponse) {

          return cachedResponse;

        }

        if (request.mode === "navigate") {

          return new Response(

            `<!DOCTYPE html>
            <html lang="fr">
            <head>
              <meta charset="UTF-8">
              <meta name="viewport"
                    content="width=device-width, initial-scale=1">
              <title>DevisWeb - Hors connexion</title>
            </head>
            <body style="font-family:Arial,sans-serif;
                         padding:40px;
                         text-align:center;
                         background:#101d35;
                         color:white;">

              <h1>DevisWeb</h1>

              <h2>Vous êtes hors connexion</h2>

              <p>
                Cette page nécessite une connexion Internet.
              </p>

              <p>
                Veuillez vérifier votre connexion
                et réessayer.
              </p>

              <button onclick="location.reload()">
                Réessayer
              </button>

            </body>
            </html>`,

            {
              status: 503,
              headers: {
                "Content-Type": "text/html; charset=UTF-8"
              }
            }

          );

        }

        return new Response(
          "Ressource indisponible hors connexion.",
          { status: 503 }
        );

      })

  );

});