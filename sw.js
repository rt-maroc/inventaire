/* Garde l'app et le lecteur d'etiquettes dans le telephone. */
var C='inventaire-v11';
self.addEventListener('install',function(e){self.skipWaiting();e.waitUntil(caches.open(C).then(function(c){return c.addAll(['./','manifest.webmanifest','icone.png']);}));});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x!==C&&x!=='lecteur';}).map(function(x){return caches.delete(x);}));}).then(function(){return self.clients.claim();}));});
self.addEventListener('fetch',function(e){var u=new URL(e.request.url);if(e.request.method!=='GET')return;
 if(u.host==='cdn.jsdelivr.net'){e.respondWith(caches.open('lecteur').then(function(c){return c.match(e.request.url).then(function(r){return r||fetch(e.request.url,{mode:'cors'}).then(function(n){if(n.ok)c.put(e.request.url,n.clone());return n;});});}));return;}
 if(u.origin===location.origin)e.respondWith(caches.open(C).then(function(c){var cle=e.request.mode==='navigate'?'./':e.request;var net=fetch(e.request,{cache:'no-cache'}).then(function(n){if(n.ok)c.put(cle,n.clone());return n;});
  return Promise.race([net,new Promise(function(_,ko){setTimeout(ko,4000);})]).catch(function(){return c.match(cle).then(function(r){return r||net;});});}));});
