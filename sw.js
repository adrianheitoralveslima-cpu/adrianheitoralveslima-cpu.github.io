// Offline + notificações
try{importScripts('https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.sw.js')}catch(e){}
const V='vitrack-v1';
const ARQ=['./','index.html','style.css','app.js','dados.js','config.js','manifest.json','icons/192.png','icons/512.png',...Array.from({length:44},(_,i)=>`img/${i}.jpg`)];
addEventListener('install',e=>{skipWaiting();e.waitUntil(caches.open(V).then(c=>c.addAll(ARQ)))});
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('vitrack')&&x!==V).map(x=>caches.delete(x)))).then(()=>clients.claim())));
// rede primeiro (pega atualizações), cache quando offline
addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||!r.url.startsWith(location.origin))return;
  e.respondWith(fetch(r).then(res=>{if(res.ok){const c=res.clone();caches.open(V).then(x=>x.put(r,c))}return res}).catch(()=>caches.match(r,{ignoreSearch:true})))});
