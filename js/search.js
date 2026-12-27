// 검색 화면: 글 목록(search.json)을 한 번 받아 제목과 본문에서 찾는다.
(function () {
  var indexUrl = document.currentScript.dataset.index;
  var input = document.getElementById('q');
  var status = document.getElementById('search-status');
  var list = document.getElementById('search-results');
  var guide = status.textContent;
  var posts = null, failed = false, timer;

  function decode(html) {
    var area = document.createElement('textarea');
    area.innerHTML = html;
    return area.value;
  }

  // 네 글자가 넘는 한글 낱말은 띄어쓰기가 달라도 찾는다. (공급예비력 = 공급 예비력)
  function pattern(word) {
    var chars = Array.from(word).map(function (c) { return c.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); });
    return chars.join(/^[가-힣]{4,}$/.test(word) ? '\\s*' : '');
  }

  function append(parent, text, marker) {
    text.split(marker).forEach(function (part, i) {
      if (!part) return;
      var node = i % 2 ? document.createElement('mark') : document.createTextNode(part);
      if (i % 2) node.textContent = part;
      parent.appendChild(node);
    });
  }

  function render() {
    var query = input.value.normalize('NFC').trim();
    history.replaceState(null, '', query ? '?q=' + encodeURIComponent(query) : location.pathname);
    document.title = document.title.replace(/^.*? \| /, (query ? query + ' 검색' : '검색') + ' | ');
    list.textContent = '';
    if (!query) { status.textContent = guide; return; }
    if (failed) { status.textContent = '글 목록을 불러오지 못했습니다. 새로고침해 주세요.'; return; }
    if (!posts) { status.textContent = '불러오는 중입니다.'; return; }

    var patterns = query.split(/\s+/).map(pattern);
    var tests = patterns.map(function (p) { return new RegExp(p, 'i'); });
    var marker = new RegExp('(' + patterns.join('|') + ')', 'gi');
    var found = posts.filter(function (post) {
      return tests.every(function (t) { return t.test(post.title) || t.test(post.text) || t.test(post.category); });
    });
    function inTitle(post) { return tests.every(function (t) { return t.test(post.title); }) ? 0 : 1; }
    found.sort(function (a, b) { return inTitle(a) - inTitle(b) || a.order - b.order; });

    status.textContent = found.length ? found.length + '편을 찾았습니다.' : '찾는 글이 없습니다. 다른 말로 찾아 보세요.';
    found.forEach(function (post) {
      var item = document.createElement('li');
      var link = document.createElement('a');
      link.href = post.url;
      append(link, post.title, marker);
      var time = document.createElement('time');
      time.textContent = post.category + ' · ' + post.date;
      var at = post.text.search(marker);
      var start = Math.max(0, at - 40);
      var text = document.createElement('div');
      text.className = 'snippet';
      append(text, (start ? '…' : '') + post.text.slice(start, start + 140) + (start + 140 < post.text.length ? '…' : ''), marker);
      item.append(link, ' ', time, text);
      list.appendChild(item);
    });
  }

  input.value = new URLSearchParams(location.search).get('q') || '';
  input.addEventListener('input', function () { clearTimeout(timer); timer = setTimeout(render, 150); });
  input.form.addEventListener('submit', function (event) { event.preventDefault(); clearTimeout(timer); render(); input.blur(); });
  if (!input.value) input.focus();
  render();

  fetch(indexUrl).then(function (response) {
    if (!response.ok) throw new Error(response.status);
    return response.json();
  }).then(function (data) {
    posts = data.map(function (post, i) {
      post.order = i;
      post.title = post.title.normalize('NFC');
      post.text = decode(post.text).normalize('NFC');
      return post;
    });
  }).catch(function () { failed = true; }).then(render);
})();
