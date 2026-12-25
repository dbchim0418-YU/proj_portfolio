// 포스터 미리보기를 누르면 새 탭으로 나가지 않고 같은 화면 위에 크게 보여 줌
// 닫기: 오른쪽 위 '닫기' 버튼, Esc 키, 이미지 바깥 어두운 부분 클릭
// 닫으면 원래 누른 미리보기로 키보드 포커스를 돌려줌
(function () {
  var dialog = document.getElementById('lightbox');
  var img = document.getElementById('lightbox-img');
  var closeBtn = document.getElementById('lightbox-close');
  if (!dialog || !img || typeof dialog.showModal !== 'function') return; // 지원하지 않는 브라우저는 원래 링크대로 이동

  var opener = null;

  function open(link) {
    var thumb = link.querySelector('img');
    opener = link;
    img.src = link.getAttribute('href');
    img.alt = thumb ? thumb.alt : '';
    dialog.showModal();
    document.body.style.overflow = 'hidden';
    closeBtn.focus();
  }

  function close() {
    if (dialog.open) dialog.close();
  }

  document.querySelectorAll('a[data-lightbox]').forEach(function (link) {
    link.addEventListener('click', function (e) {
      e.preventDefault();
      open(link);
    });
  });

  closeBtn.addEventListener('click', close);

  // 이미지가 아닌 바깥(어두운 배경)을 누르면 닫기
  dialog.addEventListener('click', function (e) {
    if (e.target === dialog) close();
  });

  // Esc로 닫거나 close()로 닫힌 뒤 정리
  dialog.addEventListener('close', function () {
    document.body.style.overflow = '';
    img.removeAttribute('src');
    if (opener) opener.focus();
  });
})();
