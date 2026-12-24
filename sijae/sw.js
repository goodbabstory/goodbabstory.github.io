// 앱 껍데기만 보관해요. 데이터는 항상 Firebase에서 받아와요.
// 같은 주소(goodbabstory.github.io)의 다른 앱 보관함은 건드리지 않도록 sijae- 로 시작하는 것만 지워요.
const C='sijae-v2.4';const SHELL=['./','./index.html','./firebase-config.js','./xl-theme.js','./manifest.json','./icon-192.png','./icon-512.png','./botanical-l.svg','./botanical-r.svg'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('sijae-')&&k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET')return;
  const lib=u.hostname==='www.gstatic.com'||u.hostname==='cdn.jsdelivr.net';
  if(u.origin!==location.origin&&!lib)return;
  if(lib){e.respondWith(caches.open(C).then(c=>c.match(e.request).then(r=>r||fetch(e.request).then(n=>{c.put(e.request,n.clone());return n;}))));return;}
  // 새 버전이 올라오면 바로 반영되도록 네트워크 먼저
  e.respondWith(fetch(e.request).then(n=>{if(n.ok){const cp=n.clone();caches.open(C).then(c=>c.put(e.request,cp));}return n;}).catch(()=>caches.match(e.request,{ignoreSearch:true})));});
