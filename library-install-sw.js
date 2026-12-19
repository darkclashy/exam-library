"use strict";
// Network only. Do not cache the shell, API calls, sessions, progress, or study data.
self.addEventListener("activate",event=>event.waitUntil(self.clients.claim()));
self.addEventListener("fetch",event=>{
 const req=event.request, scope=new URL(self.registration.scope), path=new URL(req.url);
 if(req.method!=="GET"||req.mode!=="navigate"||path.origin!==scope.origin||path.pathname!==scope.pathname)return;
 event.respondWith(fetch(req).catch(()=>new Response(
  '<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Exam Library is offline</title><main><h1>Exam Library is offline</h1><p>Reconnect to the internet, then reopen the app.</p></main></html>',
  {status:503,headers:{"Content-Type":"text/html; charset=utf-8","Cache-Control":"no-store"}}
 )));
});

