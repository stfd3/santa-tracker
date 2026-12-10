// Network-only navigation: never serve stale GPS, schedules, or staff pages.
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
self.addEventListener('fetch',event=>{
 if(event.request.mode!=='navigate')return;
 event.respondWith(fetch(event.request).catch(()=>new Response('<!doctype html><meta name="viewport" content="width=device-width"><title>Santa Tracker Offline</title><body style="background:#163d32;color:white;font:18px system-ui;padding:2rem"><h1>Santa Tracker is offline</h1><p>Reconnect to the internet to see the latest live location, schedule and photos.</p><button onclick="location.reload()">Try again</button></body>',{headers:{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store'}})));
});
