// 다크 모드 전환 버튼 동작
// - 선택한 테마를 브라우저에 저장해 다음 방문에도 유지 (저장이 막힌 환경에서도 전환은 동작)
// - 저장된 선택이 없으면 기기 설정(밝게/어둡게)을 따르고, 기기 설정이 바뀌면 함께 바뀜
// - 첫 화면이 깜빡이지 않도록 처음 적용은 head.html의 짧은 스크립트가 먼저 함
(function () {
  var KEY = 'theme';
  var root = document.documentElement;
  var button = document.getElementById('theme-toggle');
  var media = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;

  function saved() {
    try { return localStorage.getItem(KEY); } catch (e) { return null; }
  }

  function apply(theme) {
    root.setAttribute('data-theme', theme);
    if (!button) return;
    var dark = theme === 'dark';
    button.setAttribute('aria-pressed', dark ? 'true' : 'false');
    button.setAttribute('aria-label', dark
      ? (button.getAttribute('data-label-light') || '밝은 화면으로 전환')
      : (button.getAttribute('data-label-dark') || '어두운 화면으로 전환'));
  }

  apply(root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light');

  if (button) {
    button.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      apply(next);
      try { localStorage.setItem(KEY, next); } catch (e) { /* 저장하지 못해도 이번 방문에서는 유지 */ }
    });
  }

  if (media && media.addEventListener) {
    media.addEventListener('change', function (e) {
      if (!saved()) apply(e.matches ? 'dark' : 'light');
    });
  }
})();
