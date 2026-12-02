/* AI 시말서 홈페이지 공통 코드 (261203 전면 개편)
   - 메뉴·공지·바닥글은 여기서 모든 페이지에 똑같이 그립니다.
   - 바뀌는 내용(공지·링크·시리즈·편 목록)은 전부 data.json에 있습니다. 관리자 화면에서 고치면 바로 반영돼요.
   - 편 목록은 data.json에 오래된 편부터 적고, 화면에는 최신 편부터 보여 줍니다. */
(function(){
const FALLBACK_CHANNEL = "https://www.youtube.com/@aisimalseo";
const COLORS = { sky:'var(--sky)', yellow:'var(--yellow)', orange:'var(--orange)', lime:'var(--lime)', pink:'var(--pink)' };
const PAGE = document.body.dataset.page || 'home';
const NEW_DAYS = 7;   // 공개 뒤 며칠 동안 NEW 표시
const SHOW_N = 3;     // 홈 시리즈 카드에 처음 보여 줄 편 수

const MENU = [
  { key:'home',    href:'./',            label:'홈' },
  { key:'silleon', href:'silleon.html',  label:'실전편',      c:'yellow' },
  { key:'sajang',  href:'sajang.html',   label:'사장편',      c:'orange' },
  { key:'info',    href:'info.html',     label:'AI 1분 정보', c:'lime' },
  { key:'simal',   href:'simal.html',    label:'시말서',      c:'sky' }
];

const NENEP = '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><symbol id="nenep" viewBox="0 0 200 230"><line x1="100" y1="46" x2="100" y2="18" stroke="#1B1E1C" stroke-width="5" stroke-linecap="round"/><circle cx="100" cy="14" r="9" fill="#E5484D" stroke="#1B1E1C" stroke-width="4"/><circle cx="22" cy="142" r="16" fill="#8ED4F5" stroke="#1B1E1C" stroke-width="5"/><circle cx="178" cy="142" r="16" fill="#8ED4F5" stroke="#1B1E1C" stroke-width="5"/><circle cx="100" cy="126" r="80" fill="#8ED4F5" stroke="#1B1E1C" stroke-width="5"/><path d="M44 100 A62 62 0 0 1 84 56" stroke="#fff" stroke-width="8" stroke-linecap="round" fill="none" opacity=".55"/><rect x="48" y="80" width="104" height="66" rx="30" fill="#EAF8FF" stroke="#1B1E1C" stroke-width="5"/><ellipse cx="80" cy="110" rx="8" ry="11" fill="#1B1E1C"/><ellipse cx="120" cy="110" rx="8" ry="11" fill="#1B1E1C"/><circle cx="83" cy="106" r="3" fill="#fff"/><circle cx="123" cy="106" r="3" fill="#fff"/><ellipse cx="63" cy="128" rx="8" ry="5" fill="#FFAFB8"/><ellipse cx="137" cy="128" rx="8" ry="5" fill="#FFAFB8"/><path d="M90 132 Q100 124 110 132" stroke="#1B1E1C" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M162 70 q9 12 0 19 q-9 -7 0 -19z" fill="#fff" stroke="#1B1E1C" stroke-width="3"/><path d="M80 168 L100 179 L120 168 L116 160 L100 167 L84 160Z" fill="#fff" stroke="#1B1E1C" stroke-width="4" stroke-linejoin="round"/><path d="M93 174 L107 174 L104 184 L96 184Z" fill="#E5484D" stroke="#1B1E1C" stroke-width="4" stroke-linejoin="round"/><path d="M96 184 L104 184 L112 214 L100 226 L88 214Z" fill="#E5484D" stroke="#1B1E1C" stroke-width="4" stroke-linejoin="round"/></symbol></svg>';

const $ = (s, el) => (el || document).querySelector(s);
const $$ = (s, el) => [...(el || document).querySelectorAll(s)];
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* ---------- 메뉴·공지·바닥글 ---------- */
function buildChrome(){
  const nav = MENU.map(m =>
    '<a href="' + m.href + '"' + (m.key === PAGE ? ' class="active" aria-current="page"' : '') + '>' +
    '<i style="--dot:' + (m.c ? COLORS[m.c] : '#fff') + '"></i>' + m.label + '</a>').join('');
  const chips = MENU.map(m => '<a href="' + m.href + '"' + (m.key === PAGE ? ' class="active"' : '') + '>' + m.label + '</a>').join('');
  document.body.insertAdjacentHTML('afterbegin',
    NENEP +
    '<div class="notice" id="notice" hidden><a class="notice-body" id="noticeBody"><span class="tag">공지</span><span id="noticeText"></span></a><button class="notice-close" id="noticeClose" aria-label="공지 닫기">×</button></div>' +
    '<aside class="side"><div class="side-card"><a href="./" class="brand"><svg><use href="#nenep"/></svg>AI 시말서</a>' +
    '<nav>' + nav + '<hr><a class="sm" href="./#res">📋 가져갈 자료</a><a class="sm" href="./#report">🚨 사고 제보</a></nav></div>' +
    '<a class="btn btn-yellow" href="admin-demo.html">👀 관리자 화면 구경하기</a>' +
    '<a class="btn btn-red" data-link="subscribe"><span class="yt-dot"></span>구독하러 가기</a></aside>' +
    '<header class="topbar"><div class="topbar-row"><a href="./" class="brand" style="padding:0"><svg><use href="#nenep"/></svg>AI 시말서</a>' +
    '<a class="btn btn-red" data-link="subscribe">구독하러 가기</a></div><nav class="chips">' + chips + '</nav></header>');
  document.body.insertAdjacentHTML('beforeend',
    '<footer class="footer"><svg viewBox="0 0 200 230" aria-hidden="true"><use href="#nenep"/></svg>' +
    '<h2>네넵이는 오늘도<br>사고 칠 예정입니다.</h2>' +
    '<p class="lead">구독해서 감시해 주세요. 사장님 혼자서는 감당이 안 됩니다.</p>' +
    '<a class="btn btn-red" data-link="subscribe"><span class="yt-dot"></span>구독하러 가기</a>' +
    '<nav class="footer-nav">' + MENU.map(m => '<a href="' + m.href + '">' + m.label + '</a>').join('') + '<a href="admin-demo.html">관리자 화면 구경</a></nav>' +
    '<small>© AI 시말서 · 이 페이지도 AI가 만들었습니다</small></footer>' +
    '<div class="toast" id="toast" role="status" aria-live="polite"></div>');
}

/* ---------- 작은 도구 ---------- */
let toastTimer;
function toast(msg){
  const el = $('#toast'); if (!el) return;
  el.textContent = msg; el.classList.add('show');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.remove('show'), 2200);
}
function linkTo(a, url){
  if (url) { a.href = url; a.target = '_blank'; a.rel = 'noopener'; }
  else {
    a.href = '#';
    a.addEventListener('click', e => { e.preventDefault(); toast('주소 준비 중이에요. 곧 결재 올리겠습니다!'); });
  }
}
function http(u){ u = (u || '').trim(); return /^https?:\/\//.test(u) ? u : ''; }
function ytId(u){
  const m = (u || '').match(/(?:youtu\.be\/|shorts\/|[?&]v=|embed\/)([A-Za-z0-9_-]{11})/);
  return m ? m[1] : '';
}
function thumb(u){ const id = ytId(u); return id ? 'https://i.ytimg.com/vi/' + id + '/hqdefault.jpg' : ''; }
function fmtDate(d){
  const m = (d || '').match(/^(\d{4})-(\d{2})-(\d{2})/);
  return m ? m[1] + '. ' + (+m[2]) + '. ' + (+m[3]) + '.' : '';
}
function isNew(d){
  const t = Date.parse(d || ''); if (!t) return false;
  return (Date.now() - t) / 86400000 < NEW_DAYS;
}
function newestFirst(eps){
  const list = (Array.isArray(eps) ? eps : []).map((e, i) => Object.assign({ _i:i }, e || {}));
  return list.sort((a, b) => (b.date || '').localeCompare(a.date || '') || b._i - a._i);
}
function color(s){ return COLORS[s && s.color] || COLORS.sky; }

/* ---------- 공지·링크 ---------- */
function renderNotice(n){
  const text = ((n || {}).text || '').trim();
  if (!text) return;
  $('#noticeText').textContent = text;
  const body = $('#noticeBody');
  const link = (n.link || '').trim();
  if (http(link)) { body.href = link; body.target = '_blank'; body.rel = 'noopener'; body.append(' →'); }
  else if (/^#|\.html/.test(link)) { body.href = link; body.append(' →'); }
  $('#notice').hidden = false;
  $('#noticeClose').addEventListener('click', () => { $('#notice').hidden = true; });
}
function bindLinks(L){
  $$('[data-link]').forEach(a => {
    const key = a.dataset.link;
    let url = '';
    if (key === 'subscribe') url = L.channel ? L.channel + '?sub_confirmation=1' : '';
    else if (key === 'videos') url = L.report || (L.channel ? L.channel + '/videos' : '');
    else url = L[key] || L.channel;
    linkTo(a, url);
  });
}

/* ---------- 영상 카드 ---------- */
function videoCard(ep, s, withTag){
  const url = http(ep.video);
  const el = document.createElement(url ? 'a' : 'div');
  el.className = 'vcard' + (s.short ? ' short' : '');
  el.style.setProperty('--c', color(s));
  const img = thumb(url);
  el.innerHTML =
    '<div class="vthumb">' + (img ? '<img loading="lazy" alt="" src="' + img + '">' : '') +
    (withTag ? '<span class="vtag">' + esc(s.name) + '</span>' : '') +
    (isNew(ep.date) ? '<span class="vnew">NEW</span>' : '') + '</div>' +
    '<div class="vbody"><span class="vtitle">' + esc(ep.title) + '</span>' +
    '<span class="vdate">' + (url ? fmtDate(ep.date) : esc((ep.status || '').trim() || '공개 예정')) + '</span></div>';
  if (url) linkTo(el, url);
  return el;
}

/* ---------- 홈: 새로 올라온 영상 ---------- */
function renderLatest(series){
  const box = $('#latest'); if (!box) return;
  const all = [];
  series.forEach(s => newestFirst(s.episodes).forEach(ep => { if (http(ep.video)) all.push({ ep, s }); }));
  all.sort((a, b) => (b.ep.date || '').localeCompare(a.ep.date || ''));
  all.slice(0, 4).forEach(x => box.appendChild(videoCard(x.ep, x.s, true)));
}

/* ---------- 홈: 요일 시간표 ---------- */
function renderWeek(series){
  const box = $('#week'); if (!box) return;
  const order = { '월':1,'화':2,'수':3,'목':4,'금':5,'토':6,'일':7 };
  const rows = series.filter(s => s.day).map(s => {
    const d = (s.day.match(/([월화수목금토일])요일/) || [])[1] || '';
    return { s, d, when: s.day.replace(/^매주\s*[월화수목금토일]요일\s*/, '') };
  }).sort((a, b) => (order[a.d] || 9) - (order[b.d] || 9));
  rows.forEach(r => {
    const a = document.createElement('a');
    a.className = 'day'; a.href = r.s.page || './';
    a.style.setProperty('--c', color(r.s));
    a.innerHTML = '<b>' + esc(r.d) + '</b><div><span>' + esc(r.s.name) + '</span><small>' + esc(r.when) + ' 공개</small></div>';
    box.appendChild(a);
  });
}

/* ---------- 홈: 시리즈 카드 (최신 3편 + 더보기) ---------- */
function epItem(ep){
  const url = http(ep.video);
  const li = document.createElement('li');
  const el = document.createElement(url ? 'a' : 'div');
  el.className = url ? 'ep' : 'ep soon';
  const t = document.createElement('span'); t.textContent = ep.title || '';
  const st = document.createElement('span');
  st.className = 'ep-state' + (url && isNew(ep.date) ? ' ep-new' : '');
  st.textContent = url ? (isNew(ep.date) ? 'NEW →' : '보기 →') : ((ep.status || '').trim() || '공개 예정');
  el.append(t, st);
  if (url) linkTo(el, url);
  li.appendChild(el);
  return li;
}
function renderSeriesCards(series, failed, channel){
  const grid = $('#seriesGrid'); if (!grid) return;
  if (failed) { grid.innerHTML = '<p class="load-fail">시리즈를 불러오지 못했어요. 잠시 뒤 새로고침해 주세요.</p>'; return; }
  series.forEach(s => {
    const art = document.createElement('article');
    art.className = 'folder';
    art.style.setProperty('--c', color(s));
    art.innerHTML =
      '<span class="tab">📁 ' + esc(s.tab) + '</span>' +
      '<div class="folder-top"><h3>' + esc(s.name) + '</h3>' + (s.sub ? '<span class="sub">' + esc(s.sub) + '</span>' : '') + '</div>' +
      (s.day ? '<div class="when">🗓 ' + esc(s.day) + ' 공개</div>' : '') +
      '<p class="desc">' + esc(s.desc) + '</p>';
    const eps = newestFirst(s.episodes);
    if (eps.length) {
      const ul = document.createElement('ul'); ul.className = 'eps';
      eps.forEach((ep, i) => { const li = epItem(ep); if (i >= SHOW_N) li.hidden = true; ul.appendChild(li); });
      art.appendChild(ul);
      if (eps.length > SHOW_N) {
        const more = document.createElement('button');
        more.className = 'ep-more'; more.type = 'button';
        const label = () => '더보기 (' + (eps.length - SHOW_N) + '편 더) ▾';
        more.textContent = label();
        more.addEventListener('click', () => {
          const open = more.dataset.open === '1';
          $$('li', ul).forEach((li, i) => { if (i >= SHOW_N) li.hidden = open; });
          more.dataset.open = open ? '' : '1';
          more.textContent = open ? label() : '접기 ▴';
        });
        art.appendChild(more);
      }
    }
    const foot = document.createElement('div');
    foot.className = 'folder-foot';
    foot.innerHTML = '<a class="go" href="' + esc(s.page || './') + '">' + esc(s.name) + ' 전체 보기 →</a>';
    art.appendChild(foot);
    grid.appendChild(art);
  });
}

/* ---------- 시리즈 페이지 ---------- */
function renderSeriesPage(series, failed, channel){
  const s = series.find(x => x.key === PAGE);
  const grid = $('#epGrid');
  if (!s) { if (grid) grid.innerHTML = '<p class="load-fail">편 목록을 불러오지 못했어요. 잠시 뒤 새로고침해 주세요.</p>'; return; }
  document.documentElement.style.setProperty('--c', color(s));
  const set = (id, v) => { const el = $('#' + id); if (el && v) el.textContent = v; };
  set('sTab', '📁 ' + (s.tab || '') + ' · ' + (s.sub || ''));
  set('sDesc', s.desc);
  set('sDay', '🗓 ' + (s.day || '') + ' 공개');
  const eps = newestFirst(s.episodes);
  set('sCount', '지금까지 ' + eps.filter(e => http(e.video)).length + '편');
  const latest = eps.find(e => http(e.video));
  const lb = $('#sLatest'); if (lb) linkTo(lb, latest ? latest.video : (s.video || channel));
  if (grid) eps.forEach(ep => grid.appendChild(videoCard(ep, s, false)));
  const next = $('#nextGrid');
  if (next) series.filter(x => x.key !== s.key).forEach(x => {
    const a = document.createElement('a');
    a.className = 'next'; a.href = x.page || './';
    a.style.setProperty('--c', color(x));
    a.innerHTML = '<b>' + esc(x.name) + ' →</b><span>' + esc(x.sub) + ' · ' + esc(x.day || '') + '</span>';
    next.appendChild(a);
  });
}

/* ---------- 복사 ---------- */
async function copyText(text){
  try { await navigator.clipboard.writeText(text); return true; }
  catch (e) {
    const ta = document.createElement('textarea');
    ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select();
    let ok = false; try { ok = document.execCommand('copy'); } catch (_) {}
    ta.remove(); return ok;
  }
}
function stampCard(card){ card.classList.remove('approved'); void card.offsetWidth; card.classList.add('approved'); }
function bindCopy(){
  $$('.copy-btn').forEach(btn => btn.addEventListener('click', async () => {
    const card = btn.closest('.rule-card');
    if (await copyText($('.rule-text', card).textContent.trim())) {
      stampCard(card); btn.textContent = '복사됨 ✓'; setTimeout(() => btn.textContent = '복사', 1800);
      toast('결재 완료! 지침이 복사됐어요.');
    } else toast('복사가 안 됐어요. 글자를 길게 눌러 직접 복사해 주세요.');
  }));
  const all = $('#copyAll');
  if (all) all.addEventListener('click', async () => {
    const cards = $$('.rule-card');
    const text = cards.map((c, i) => (i + 1) + '. ' + $('.rule-text', c).textContent.trim()).join('\n');
    if (await copyText(text)) { cards.forEach(stampCard); toast('지침 3개 일괄 결재 완료! 복사됐어요.'); }
    else toast('복사가 안 됐어요. 직접 복사해 주세요.');
  });
  $$('.prompt-copy').forEach(btn => btn.addEventListener('click', async () => {
    const card = btn.closest('.prompt-card');
    if (await copyText($('.prompt-text', card).textContent.trim())) {
      stampCard(card); btn.textContent = '복사됨 ✓'; setTimeout(() => btn.textContent = '복사', 1800);
      toast('복사 완료! AI 채팅창에 붙여 넣어 보세요.');
    } else toast('복사가 안 됐어요. 글자를 길게 눌러 직접 복사해 주세요.');
  }));
  const tpl = $('#copyTemplate');
  if (tpl) tpl.addEventListener('click', async () => {
    const ok = await copyText($('#reportTemplate').innerText.trim());
    toast(ok ? '제보 양식 복사 완료! 영상 댓글에 붙여 넣어 주세요.' : '복사가 안 됐어요. 직접 복사해 주세요.');
  });
}

/* ---------- 옛 주소(#rules 등)로 들어오면 새 페이지로 ---------- */
function redirectOldHash(){
  if (PAGE !== 'home') return;
  const map = { '#rules':'simal.html#rules', '#prompts':'silleon.html#prompts', '#memory':'sajang.html#memory', '#howto':'silleon.html#howto', '#series':'#seriesSec' };
  const to = map[location.hash];
  if (to) location.replace(to);
}

/* ---------- 시작 ---------- */
redirectOldHash();
buildChrome();
bindCopy();
(async function start(){
  let data = null;
  try {
    const r = await fetch('data.json?v=' + Date.now(), { cache:'no-store' });
    if (r.ok) data = await r.json();
  } catch (e) {}
  const ok = !!data;
  data = data || {};
  const L = Object.assign({ channel:'', rule1:'', rule2:'', rule3:'' }, data.links || {});
  if (!L.channel) L.channel = FALLBACK_CHANNEL;
  const series = Array.isArray(data.series) ? data.series : [];
  renderNotice(data.notice || {});
  if (PAGE === 'home') { renderLatest(series); renderWeek(series); renderSeriesCards(series, !ok, L.channel); }
  else renderSeriesPage(series, !ok, L.channel);
  bindLinks(L);
})();
})();
