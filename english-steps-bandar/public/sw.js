var C="es-v10",F=["./","index.html","start.html","manifest.json","icons/icon-192.png","icons/icon-512.png","icons/apple-touch-icon.png","bandar.jpg"];
self.addEventListener("install",function(e){e.waitUntil(caches.open(C).then(function(c){return c.addAll(F)}).then(function(){return self.skipWaiting()}))});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x!==C}).map(function(x){return caches.delete(x)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener("fetch",function(e){
 var u=new URL(e.request.url);
 if(e.request.method!=="GET"||u.origin!==location.origin)return;
 /* لا نخزّن أبدًا واجهات API ولا لوحة الأستاذ: بيانات الطلاب شخصية */
 if(u.pathname.indexOf("/api/")===0||u.pathname==="/teacher.html"||u.pathname==="/teacher")return;
 e.respondWith(fetch(e.request).then(function(r){
  if(r&&r.ok&&r.type==="basic"){var c=r.clone();caches.open(C).then(function(x){x.put(e.request,c)})}
  return r;
 }).catch(function(){return caches.match(e.request).then(function(m){return m||(e.request.mode==="navigate"?caches.match("index.html"):Response.error())})}))});
