// 칩 버튼으로 상품 목록 걸러 보기 (자바스크립트가 없으면 전체 목록이 그대로 보임)
(function () {
  document.querySelectorAll('[data-filter-group]').forEach(function (group) {
    var attr = group.dataset.filterGroup;            // "zones" 또는 "cat"
    var list = document.getElementById(group.dataset.target);
    if (!list) return;
    var chips = group.querySelectorAll('[data-filter]');
    var status = document.getElementById(group.dataset.target + '-status');
    function apply(v, push) {
      chips.forEach(function (c) { c.setAttribute('aria-pressed', c.dataset.filter === v ? 'true' : 'false'); });
      var n = 0;
      list.querySelectorAll('[data-' + attr + ']').forEach(function (li) {
        var keys = (li.getAttribute('data-' + attr) || '').split(' ');
        li.hidden = v !== 'all' && keys.indexOf(v) < 0;
        if (!li.hidden) n++;
      });
      if (status) status.textContent = n + '개 상품 표시 중';
      if (push && group.dataset.url === 'yes') history.replaceState(null, '', v === 'all' ? location.pathname : '?' + attr + '=' + v);
    }
    chips.forEach(function (c) { c.addEventListener('click', function () { apply(c.dataset.filter, true); }); });
    if (group.dataset.url === 'yes') { var q = new URLSearchParams(location.search).get(attr); if (q) apply(q, false); }
  });
})();
