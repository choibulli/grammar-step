// 오프라인에서도 열리도록 앱 파일을 저장해 두고, 인터넷이 되면 새 버전을 받아요.
const CACHE="grammar-step-v19";
const CORE=["./","./index.html","./manifest.webmanifest","./levelup-192.png","./levelup-512.png","./parent.html","./parent.webmanifest","./report-192.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE)));self.skipWaiting()});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))));self.clients.claim()});
self.addEventListener("fetch",e=>{
  const req=e.request; if(req.method!=="GET")return;
  // 숙제와 결과를 주고받는 요청은 저장본을 쓰면 안 돼요
  const host=new URL(req.url).hostname;
  if(host!==self.location.hostname&&host!=="fonts.googleapis.com"&&host!=="fonts.gstatic.com")return;
  // 페이지는 새 버전 우선, 안 되면 저장본
  if(req.mode==="navigate"){
    e.respondWith(fetch(req).then(r=>{const cp=r.clone();caches.open(CACHE).then(c=>c.put(req,cp));return r}).catch(()=>caches.match(req).then(h=>h||caches.match("./index.html"))));
    return;
  }
  // 그 밖의 파일(아이콘, 글꼴)은 저장본 우선
  e.respondWith(caches.match(req).then(hit=>hit||fetch(req).then(r=>{
    if(r.ok||r.type==="opaque"){const cp=r.clone();caches.open(CACHE).then(c=>c.put(req,cp))}return r})));
});
