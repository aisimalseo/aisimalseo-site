/* 데모 상품 모음 화면(고치기 전/뒤) — body class 'before' 또는 'after' */
(function () {
  'use strict';
  var AFTER = document.body.classList.contains('after');
  var PAGE = AFTER ? 12 : 100000;
  var STAR = '<svg viewBox="0 0 24 24"><path d="M12 2.6l2.9 5.9 6.5.95-4.7 4.6 1.1 6.5L12 17.5 6.2 20.5l1.1-6.5-4.7-4.6 6.5-.95Z" fill="#FFC93C" stroke="#1a1a1a" stroke-width="0.45" stroke-linejoin="round"/></svg>';
  var D = window.DEMO, $ = function (id) { return document.getElementById(id); };
  $('notice1').textContent = D.notice1; $('notice2').textContent = D.notice2;
  var filter = 'all', shown = PAGE;
  function chips() {
    var all = [{ key: 'all', label: '전체' }].concat(D.cats);
    $('chips').innerHTML = all.map(function (c) {
      return '<button type="button" class="chip' + (c.key === filter ? ' active' : '') + '" data-k="' + c.key + '">' + c.label + '</button>';
    }).join('');
  }
  function render() {
    var list = D.items.filter(function (x) { return filter === 'all' || x.cat === filter; });
    $('count').textContent = '제품 ' + list.length + '개';
    $('grid').innerHTML = list.slice(0, shown).map(function (x) {
      var p = x.pick ? '<div class="pick">' + new Array(x.pick + 1).join(STAR) + '</div>' : '';
      return '<div class="card"><div class="thumb"><img alt="" src="' + x.thumb + '" onerror="this.onerror=null;this.src=\'' + x.thumb0 + '\'">' + p + (x.isNew ? '<span class="new">NEW</span>' : '') +
        '</div><div class="info"><div class="name">' + x.name + '</div></div></div>';
    }).join('');
    var left = list.length - shown;
    $('more').hidden = left <= 0;
    if (left > 0) $('more').textContent = '더 보기 (' + left + '개 남음)';
  }
  $('chips').addEventListener('click', function (e) {
    var b = e.target.closest('.chip'); if (!b) return;
    filter = b.getAttribute('data-k'); shown = PAGE; chips(); render();
    if (AFTER) { var bar = $('bar'); if (bar.getBoundingClientRect().top <= 0) window.scrollTo(0, bar.offsetTop); }
  });
  $('more').addEventListener('click', function () { shown += PAGE; render(); });
  chips(); render();
})();
