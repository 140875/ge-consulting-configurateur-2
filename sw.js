const CACHE='ge-consulting-v1';
const ASSETS=['./','./index.html','./admin.html','./manifest.webmanifest','./assets/logo-ge-consulting.webp','./assets/haussmannien.png','./assets/salon.png','./assets/interieur.png','./assets/app-icon-192.png','./assets/app-icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS))));
self.addEventListener('fetch',e=>{if(e.request.method==='GET')e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)));});