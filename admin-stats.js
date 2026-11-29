/* 관리자 맨 위 '방문자·검색 한눈에' — stats.json을 읽어서 보여 줘요 */
(function () {
  var STATS_URL = "https://aisimalseo.github.io/aisimalseo-site/stats.json";
  // 네이버 서치어드바이저 주소 (사이트 리포트 주소를 알게 되면 여기만 바꾸면 돼요)
  var NAVER_URL = "https://searchadvisor.naver.com/";
  var box = document.getElementById('statsBox');
  var desc = document.getElementById('statsDesc');
  var btn = document.getElementById('statsReload');
  if (!box || !desc) return;

  var css =
    '.stats-top{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-bottom:14px}' +
    '.stats-top .desc{margin:0}' +
    '.stats-acts{display:flex;gap:8px;flex-wrap:wrap}' +
    '.stats-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(270px,1fr));gap:24px}' +
    '.stats-card h3{font-size:17px;font-weight:900;margin-bottom:12px}' +
    '.stat-row{display:flex;gap:22px;flex-wrap:wrap}' +
    '.stat b{display:block;font-size:34px;font-weight:900;letter-spacing:-.03em;line-height:1.1}' +
    '.stat span{font-size:13px;font-weight:700;color:#555}' +
    '.stats-card .desc{margin-top:12px;font-size:13.5px}' +
    '.q-wrap{margin-top:16px;border-top:2px dashed #ccc;padding-top:12px;overflow-x:auto}' +
    '.q-wrap h4{font-size:15px;font-weight:900;margin-bottom:6px}' +
    '.q-table{width:100%;border-collapse:collapse;font-size:14px}' +
    '.q-table th{font-size:12.5px;font-weight:800;color:#555;text-align:right;padding:4px 6px;border-bottom:2px solid var(--ink)}' +
    '.q-table th:first-child,.q-table td:first-child{text-align:left}' +
    '.q-table td{padding:6px;border-bottom:1px dashed #ccc;text-align:right;font-weight:700;white-space:nowrap}' +
    '.q-table td:first-child{white-space:normal;word-break:break-all;font-weight:800}';
  var style = document.createElement('style');
  style.textContent = css;
  document.head.appendChild(style);

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }

  // 네이버 서치어드바이저 버튼 (새 창으로 열림) — 숨김 버튼과 나란히 놓기
  var acts = el('div', 'stats-acts');
  var naver = el('a', 'btn btn-white btn-sm', 'N 네이버 서치어드바이저 리포트 ↗');
  naver.href = NAVER_URL;
  naver.target = '_blank';
  naver.rel = 'noopener noreferrer';
  if (btn && btn.parentNode) {
    btn.parentNode.insertBefore(acts, btn);
    acts.appendChild(naver);
    acts.appendChild(btn);
  } else {
    desc.parentNode.appendChild(naver);
  }

  function num(n) { return (Number(n) || 0).toLocaleString('ko-KR'); }
  function pad(n) { return String(n).padStart(2, '0'); }
  function md(s) {
    var m = /^(\d{4})-(\d{2})-(\d{2})/.exec(s || '');
    return m ? Number(m[2]) + '월 ' + Number(m[3]) + '일' : '';
  }
  function when(s) {
    var d = new Date(s);
    if (isNaN(d)) return '';
    return (d.getMonth() + 1) + '월 ' + d.getDate() + '일 ' + pad(d.getHours()) + ':' + pad(d.getMinutes());
  }
  function stat(value, label) {
    var s = el('div', 'stat');
    s.appendChild(el('b', null, value));
    s.appendChild(el('span', null, label));
    return s;
  }

  function render(d) {
    box.innerHTML = '';
    var v = (d && d.visitors) || {};
    var s = (d && d.search) || {};
    var vt = v.total || {};
    var st = s.total || {};

    // 방문자 카드
    var c1 = el('div', 'card stats-card');
    c1.appendChild(el('h3', null, '👥 방문자'));
    var r1 = el('div', 'stat-row');
    r1.appendChild(stat(num(vt.visits), '방문 수'));
    r1.appendChild(stat(num(vt.pageviews), '본 페이지 수'));
    c1.appendChild(r1);
    var dates = (Array.isArray(v.days) ? v.days : []).map(function (x) { return x.date; }).filter(Boolean).sort();
    var vText = '아직 방문 기록이 없어요.';
    if (dates.length) {
      var a = dates[0], b = dates[dates.length - 1];
      vText = a === b ? md(a) + ' 하루 기록이에요.' : md(a) + ' ~ ' + md(b) + ' 기록이에요.';
    }
    c1.appendChild(el('p', 'desc', vText));
    box.appendChild(c1);

    // 검색 카드
    var clicks = Number(st.clicks) || 0;
    var imp = Number(st.impressions) || 0;
    var ctr = imp > 0 ? (clicks / imp * 100).toFixed(1).replace(/\.0$/, '') + '%' : '0%';
    var c2 = el('div', 'card stats-card');
    c2.appendChild(el('h3', null, '🔎 구글 검색'));
    var r2 = el('div', 'stat-row');
    r2.appendChild(stat(num(clicks), '검색 클릭'));
    r2.appendChild(stat(num(imp), '검색 노출'));
    r2.appendChild(stat(ctr, '클릭률'));
    c2.appendChild(r2);
    var sText = '노출은 검색 결과에 보인 횟수, 클릭은 눌러서 들어온 횟수예요.';
    if (s.range && s.range.start && s.range.end) sText = md(s.range.start) + ' ~ ' + md(s.range.end) + ' 기록이에요. ' + sText;
    c2.appendChild(el('p', 'desc', sText));
    if (!imp) c2.appendChild(el('p', 'desc', '아직 구글 검색에 보인 기록이 없어요.'));

    // 많이 찾은 검색어 5개 (보인 수 · 누른 수)
    var qs = (Array.isArray(s.topQueries) ? s.topQueries : []).filter(function (q) {
      return q && (q.query || q.q || (q.keys && q.keys[0]));
    }).slice(0, 5);
    if (qs.length) {
      var wrap = el('div', 'q-wrap');
      wrap.appendChild(el('h4', null, '많이 찾은 검색어 ' + qs.length + '개'));
      var tb = el('table', 'q-table');
      var head = el('tr');
      head.appendChild(el('th', null, '검색어'));
      head.appendChild(el('th', null, '보인 수'));
      head.appendChild(el('th', null, '누른 수'));
      var thead = el('thead'); thead.appendChild(head); tb.appendChild(thead);
      var tbody = el('tbody');
      qs.forEach(function (q) {
        var tr = el('tr');
        tr.appendChild(el('td', null, q.query || q.q || q.keys[0]));
        tr.appendChild(el('td', null, num(q.impressions)));
        tr.appendChild(el('td', null, num(q.clicks)));
        tbody.appendChild(tr);
      });
      tb.appendChild(tbody);
      wrap.appendChild(tb);
      c2.appendChild(wrap);
    } else if (imp) {
      c2.appendChild(el('p', 'desc', '검색어 기록이 아직 없어요.'));
    }
    box.appendChild(c2);

    var w = when(d && d.updatedAt);
    desc.textContent = (w ? '마지막 갱신 ' + w + ' · ' : '') + 'stats.json에서 읽은 숫자예요.';
  }

  function load() {
    desc.textContent = '숫자 불러오는 중…';
    if (btn) btn.disabled = true;
    fetch(STATS_URL + '?v=' + Date.now(), { cache: 'no-store' })
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(render)
      .catch(function () {
        box.innerHTML = '';
        desc.textContent = '숫자를 불러오지 못했어요. 잠시 뒤 "숫자 새로고침"을 눌러 주세요.';
      })
      .then(function () { if (btn) btn.disabled = false; });
  }

  if (btn) btn.addEventListener('click', load);
  load();
})();
