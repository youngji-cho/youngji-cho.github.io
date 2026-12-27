// 링크는 모두 새 탭에서 연다 (검색 결과처럼 나중에 생기는 링크도 포함).
// 같은 페이지 안에서 이동하는 # 링크는 그대로 둔다.
document.addEventListener('click', function (e) {
  var a = e.target.closest && e.target.closest('a[href]');
  if (!a || !/^https?:$/.test(a.protocol)) return;
  if (a.hash && a.href.split('#')[0] === location.href.split('#')[0]) return;
  a.target = '_blank';
  a.rel = 'noopener';
}, true);
