// 예전에 켜 두었던 오프라인 저장(서비스 워커)을 끄는 파일. 2026-12-19
// 홈 화면 앱으로 연 기기에 남은 옛 화면을 지우고, 스스로 등록을 해제한 뒤 새 화면으로 다시 연다.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) await caches.delete(key);
    await self.registration.unregister();
    for (const client of await self.clients.matchAll({type: 'window'})) client.navigate(client.url);
  })());
});
