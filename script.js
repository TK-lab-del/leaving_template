window.addEventListener('load', function() {
  var targetPopup = document.getElementById('popup_back01');
  var inner = targetPopup.querySelector('.inner');

  // ポップアップの高さ自動設定
  var popupBackH = inner.offsetHeight;
  inner.style.height = popupBackH + 'px';
  inner.style.position = 'absolute';
  targetPopup.style.display = 'none';
  targetPopup.style.opacity = '1'; // 待機

  // 閉じる押下で非表示化
  var closeBtn = inner.querySelector('.close');
  closeBtn.addEventListener('click', function() {
    fadeOut(targetPopup);
  });
});

// ブラウザバック押下時ポップアップ表示
history.pushState(null, null, null); // 履歴を追加
window.addEventListener('popstate', function(e) { // ブラウザの進む/戻るイベント発生時
  var linkHref = location.hash;
  if (linkHref.indexOf('#')) { // アンカーリンクは対象外
    var popup = document.getElementById('popup_back01');
    popup.style.display = 'block';
    popup.style.zIndex = '1000'; // 表示
  }
});

// fadeOut の簡易実装（jQueryのfadeOutの代替）
function fadeOut(el, duration) {
  duration = duration || 400;
  el.style.transition = 'opacity ' + duration + 'ms';
  el.style.opacity = '1';
  requestAnimationFrame(function() {
    el.style.opacity = '0';
  });
  setTimeout(function() {
    el.style.display = 'none';
    el.style.transition = '';
  }, duration);
}
