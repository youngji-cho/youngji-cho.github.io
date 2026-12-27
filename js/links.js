// 다른 사이트로 가는 링크만 새 탭에서 연다 (검색 결과처럼 나중에 생기는 링크도 포함).
// 블로그 안에서 이동하는 링크는 기존 탭에서 연다.
document.addEventListener('click', function (e) {
  var a = e.target.closest && e.target.closest('a[href]');
  if (!a || !/^https?:$/.test(a.protocol)) return;
  if (a.host === location.host) return;
  a.target = '_blank';
  a.rel = 'noopener';
}, true);
