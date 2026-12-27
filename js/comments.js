// giscus 댓글창을 붙이고, Dark/Light를 누르면 댓글창 색도 함께 바꾼다.
(function () {
  var settings = document.currentScript.dataset;

  function theme() {
    return document.documentElement.className === 'dark'
      ? 'transparent_dark'
      : new URL(settings.lightTheme, location.href).href;
  }

  var script = document.createElement('script');
  script.src = 'https://giscus.app/client.js';
  script.async = true;
  script.crossOrigin = 'anonymous';
  Object.assign(script.dataset, {
    repo: settings.repo,
    repoId: settings.repoId,
    category: settings.category,
    categoryId: settings.categoryId,
    mapping: 'specific',
    term: settings.term,
    strict: '1',
    reactionsEnabled: '1',
    emitMetadata: '0',
    inputPosition: 'top',
    theme: theme(),
    lang: 'ko',
    loading: 'lazy'
  });
  document.body.appendChild(script);

  window.updateCommentTheme = function () {
    var frame = document.querySelector('iframe.giscus-frame');
    if (frame) frame.contentWindow.postMessage({ giscus: { setConfig: { theme: theme() } } }, 'https://giscus.app');
  };
})();
