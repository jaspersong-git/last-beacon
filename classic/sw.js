// 라스트 비컨 서비스 워커: 오프라인 지원.
// - 설치 시 index.html + 기본 셸만 캐시
// - 같은 출처 GET 요청: stale-while-revalidate (캐시 먼저 응답, 백그라운드로 최신화)
// - 네비게이션(HTML 문서) 요청: network-first, 실패 시 캐시된 index.html로 폴백
// - 새 버전 배포 시 다음 실행에 반영되도록 skipWaiting + clients.claim, activate 때 옛 캐시 삭제
//
// CACHE_VERSION을 바꾸면 새 캐시로 전환되고 이전 캐시는 activate 단계에서 삭제된다.
const CACHE_VERSION = 'mxzhhgf0'; // 빌드 때 vite.config.ts가 빌드 시각으로 바꾼다
// 접두사 lb-classic-: 루트(/last-beacon/)의 다른 버전 워커와 같은 출처에서 캐시를 나눠 쓴다 — 서로의 캐시를 지우지 않게
// (옛 루트 워커의 캐시 last-beacon-* 는 루트 정리 워커 site/root/sw.js가 지운다)
const CACHE_PREFIX = 'lb-classic-';
const CACHE_NAME = `${CACHE_PREFIX}${CACHE_VERSION}`;
const SCOPE_URL = new URL(self.registration ? self.registration.scope : './', self.location.href);
const BASE = SCOPE_URL.pathname; // 예: /last-beacon/classic/

const SHELL_URLS = [
  BASE,
  `${BASE}index.html`,
  `${BASE}manifest.webmanifest`,
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE_NAME);
      // 셸 파일 중 하나라도 실패해도 설치 자체는 막지 않는다(각자 best-effort로 캐시).
      await Promise.all(
        SHELL_URLS.map((url) =>
          url.endsWith('index.html') ? Promise.resolve() : cache.add(url).catch(() => {})
        )
      );
      // 빌드 결과 전체(JS·CSS·아트, 약 2MB)를 미리 받아 둔다 → 다음 실행부터 오프라인으로 모든 화면이 뜬다.
      // 필수 파일(index.html·JS·CSS·글꼴)을 못 받으면 설치를 실패시켜 이전 워커와 이전 캐시를 그대로 둔다
      // (새 워커가 반쯤 설치된 채 옛 캐시를 지우면 오프라인 실행이 깨진다).
      const res = await fetch(`${BASE}precache.json`, { cache: 'no-store' });
      const { files } = await res.json();
      const essential = [`${BASE}index.html`, ...files.filter((f) => /^assets\/.*\.(js|css|woff2)$/.test(f)).map((f) => `${BASE}${f}`)];
      await cache.addAll(essential);
      await Promise.all(files.map((f) => cache.add(`${BASE}${f}`).catch(() => {})));
      await self.skipWaiting();
    })()
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(
        keys
          .filter((key) => key.startsWith(CACHE_PREFIX) && key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      );
      await self.clients.claim();
    })()
  );
});

/** 캐시 먼저 응답하고, 백그라운드로 네트워크 요청해 캐시를 갱신한다. */
async function staleWhileRevalidate(request) {
  const cache = await caches.open(CACHE_NAME);
  const cached = await cache.match(request, { ignoreVary: true, ignoreSearch: false });
  const networkPromise = fetch(request)
    .then((response) => {
      if (response && response.ok) {
        cache.put(request, response.clone());
      }
      return response;
    })
    .catch(() => undefined);
  if (cached) {
    // 백그라운드 갱신은 기다리지 않는다(실패해도 무시).
    networkPromise.catch(() => {});
    return cached;
  }
  const networkResponse = await networkPromise;
  if (networkResponse) return networkResponse;
  throw new Error('network and cache both failed');
}

/** 네비게이션 요청: network-first, 실패하면 캐시된 index.html로 폴백. */
async function networkFirstNavigation(request) {
  try {
    const response = await fetch(request);
    if (response && response.ok) {
      const cache = await caches.open(CACHE_NAME);
      cache.put(request, response.clone());
      return response;
    }
    throw new Error(`HTTP ${response.status}`); // 404·503도 캐시로 폴백
  } catch {
    const cache = await caches.open(CACHE_NAME);
    const fallback = (await cache.match(request, { ignoreVary: true })) ?? (await cache.match(`${BASE}index.html`, { ignoreVary: true }));
    if (fallback) return fallback;
    throw new Error('offline and no cached index.html');
  }
}

// 첫 방문 때는 페이지가 서비스 워커보다 먼저 JS·아트를 받아 버려 캐시에 없다.
// 페이지가 이미 받은 리소스 목록을 보내오면 그대로 캐시해 둔다(다음 실행부터 오프라인 가능).
self.addEventListener('message', (event) => {
  const data = event.data;
  if (!data || data.type !== 'precache' || !Array.isArray(data.urls)) return;
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await Promise.all(data.urls.map(async (u) => {
      try {
        const url = new URL(u, self.location.href);
        if (url.origin !== self.location.origin || !url.pathname.startsWith(BASE)) return;
        if (await cache.match(url.href, { ignoreVary: true })) return;
        await cache.add(url.href);
      } catch { /* 하나 실패해도 계속 */ }
    }));
  })());
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return; // 같은 출처만 처리

  if (request.mode === 'navigate') {
    event.respondWith(networkFirstNavigation(request));
    return;
  }

  event.respondWith(staleWhileRevalidate(request));
});
