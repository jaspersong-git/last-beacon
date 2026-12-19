// 루트(/last-beacon/) 정리 워커: 디펜스 버전이 루트에 있던 때 설치된 옛 서비스 워커를 대체해 스스로 해제한다.
// 브라우저가 옛 워커의 업데이트를 확인하면 이 파일을 받아 설치 → 옛 캐시(last-beacon-*) 삭제 → 등록 해제 → 열린 창 새로고침.
// 클래식 캐시(lb-classic-*)와 클래식 워커(scope /last-beacon/classic/)는 건드리지 않는다.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((k) => k.startsWith('last-beacon-')).map((k) => caches.delete(k)));
    await self.registration.unregister();
    const wins = await self.clients.matchAll({ type: 'window' });
    for (const c of wins) { try { c.navigate(c.url); } catch { /* 무시 */ } }
  })());
});
