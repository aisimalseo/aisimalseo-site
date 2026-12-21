/* AI 시말서 홈페이지 공통 코드 (261203 전면 개편)
   - 메뉴·공지·바닥글은 여기서 모든 페이지에 똑같이 그립니다.
   - 바뀌는 내용(공지·링크·시리즈·편 목록)은 전부 data.json에 있습니다. 관리자 화면에서 고치면 바로 반영돼요.
   - 편 목록은 data.json에 오래된 편부터 적고, 화면에는 최신 편부터 보여 줍니다. */
(function(){
const FALLBACK_CHANNEL = "https://www.youtube.com/@aisimalseo";
const COLORS = { sky:'var(--sky)', yellow:'var(--yellow)', orange:'var(--orange)', lime:'var(--lime)', pink:'var(--pink)' };
const PAGE = document.body.dataset.page || 'home';
/* 261216 서류철은 실전편·활용편·시말서 3개만(사장님). 1분 정보 쇼츠는 '새로 올라온 영상'에만 뜨고,
   info.html은 검색·옛 링크로 들어온 분을 위해 그대로 둠 */
const HIDDEN_SERIES = ['info'];
const shown = list => list.filter(s => !HIDDEN_SERIES.includes(s.key));
const NEW_DAYS = 7;   // 공개 뒤 며칠 동안 NEW 표시
/* 261208 영어 화면: assets/en.js가 있으면 그걸로, 없으면 한국어 그대로 */
const I = window.I18N || { lang:'ko', en:false, t:k => k, f:(o, k) => (o || {})[k], apply(){}, reveal(){}, set(){} };
const EN = I.en, t = I.t, f = I.f;

const MENU = [
  { key:'home',    href:'./',            label:'홈' },
  { key:'silleon', href:'silleon.html',  label:'실전편',      c:'yellow' },
  { key:'sajang',  href:'sajang.html',   label:'활용편',      c:'orange' },
  { key:'simal',   href:'simal.html',    label:'시말서',      c:'sky' },
  { hr:true },
  { key:'tools',   href:'tools.html',    label:'네넵이가 사용하는 도구', c:'pink' }
];

const NENEP = '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><symbol id="nenep" viewBox="0 0 200 230"><line x1="100" y1="46" x2="100" y2="18" stroke="#1B1E1C" stroke-width="5" stroke-linecap="round"/><circle cx="100" cy="14" r="9" fill="#E5484D" stroke="#1B1E1C" stroke-width="4"/><circle cx="22" cy="142" r="16" fill="#8ED4F5" stroke="#1B1E1C" stroke-width="5"/><circle cx="178" cy="142" r="16" fill="#8ED4F5" stroke="#1B1E1C" stroke-width="5"/><circle cx="100" cy="126" r="80" fill="#8ED4F5" stroke="#1B1E1C" stroke-width="5"/><path d="M44 100 A62 62 0 0 1 84 56" stroke="#fff" stroke-width="8" stroke-linecap="round" fill="none" opacity=".55"/><rect x="48" y="80" width="104" height="66" rx="30" fill="#EAF8FF" stroke="#1B1E1C" stroke-width="5"/><ellipse cx="80" cy="110" rx="8" ry="11" fill="#1B1E1C"/><ellipse cx="120" cy="110" rx="8" ry="11" fill="#1B1E1C"/><circle cx="83" cy="106" r="3" fill="#fff"/><circle cx="123" cy="106" r="3" fill="#fff"/><ellipse cx="63" cy="128" rx="8" ry="5" fill="#FFAFB8"/><ellipse cx="137" cy="128" rx="8" ry="5" fill="#FFAFB8"/><path d="M90 132 Q100 124 110 132" stroke="#1B1E1C" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M162 70 q9 12 0 19 q-9 -7 0 -19z" fill="#fff" stroke="#1B1E1C" stroke-width="3"/><path d="M80 168 L100 179 L120 168 L116 160 L100 167 L84 160Z" fill="#fff" stroke="#1B1E1C" stroke-width="4" stroke-linejoin="round"/><path d="M93 174 L107 174 L104 184 L96 184Z" fill="#E5484D" stroke="#1B1E1C" stroke-width="4" stroke-linejoin="round"/><path d="M96 184 L104 184 L112 214 L100 226 L88 214Z" fill="#E5484D" stroke="#1B1E1C" stroke-width="4" stroke-linejoin="round"/></symbol></svg>';

const $ = (s, el) => (el || document).querySelector(s);
const $$ = (s, el) => [...(el || document).querySelectorAll(s)];
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* ---------- 메뉴·공지·바닥글 ---------- */
function buildChrome(){
  const nav = MENU.map(m => m.hr ? '<hr>' :
    '<a href="' + m.href + '"' + (m.key === PAGE ? ' class="active" aria-current="page"' : '') + '>' +
    '<i style="--dot:' + (m.c ? COLORS[m.c] : '#fff') + '"></i>' + t(m.label) + '</a>').join('');
  const chips = MENU.filter(m => !m.hr).map(m => '<a href="' + m.href + '"' + (m.key === PAGE ? ' class="active"' : '') + '>' + t(m.label) + '</a>').join('');
  const brand = EN ? 'AI Incident Report' : 'AI 시말서';
  const langBtn = '<button type="button" class="lang-btn" data-no-i18n data-lang="' + (EN ? 'ko' : 'en') + '" aria-label="' + (EN ? '한국어로 보기' : 'View in English') + '">🌐 ' + (EN ? '한국어' : 'English') + '</button>';
  const year = Math.max(2026, new Date().getFullYear());
  const copy = EN ? '© ' + year + ' AI Incident Report (AI 시말서). All rights reserved. · This page was made by AI, too.'
                  : '© ' + year + ' AI 시말서. All rights reserved. · 이 페이지도 AI가 만들었습니다';
  document.body.insertAdjacentHTML('afterbegin',
    NENEP +
    '<div class="notice" id="notice" hidden><a class="notice-body" id="noticeBody"><span class="tag">' + t('공지') + '</span><span id="noticeText"></span></a><button class="notice-close" id="noticeClose" aria-label="' + t('공지 닫기') + '">×</button></div>' +
    '<aside class="side"><div class="side-card"><a href="./" class="brand"><svg><use href="#nenep"/></svg>' + brand + '</a>' +
    '<nav>' + nav + '</nav>' + langBtn + '</div>' +
    '<a class="btn btn-red" data-link="subscribe"><span class="yt-dot"></span>' + t('구독하러 가기') + '</a></aside>' +
    '<header class="topbar"><div class="topbar-row"><a href="./" class="brand" style="padding:0"><svg><use href="#nenep"/></svg>' + brand + '</a>' +
    '<span class="topbar-right">' + langBtn + '<a class="btn btn-red" data-link="subscribe">' + t('구독하러 가기') + '</a></span></div><nav class="chips">' + chips + '</nav></header>');
  const TOOLS = [
    ['🧠', 'AI 두뇌', 'Claude · ChatGPT · Gemini'],
    ['🎙️', '목소리', 'Typecast'],
    ['🎬', '영상 만들기', 'FFmpeg · Node.js · Python · OBS'],
    ['🚀', '올리기·자동화', 'GitHub · Cloudflare · YouTube API']
  ];
  const toolsBox = PAGE === 'home' ? '<div class="footer-tools"><b>' + t('네넵이가 쓰는 도구') + '</b><ul>' +
    TOOLS.map(x => '<li><span>' + x[0] + ' ' + t(x[1]) + '</span><em data-no-i18n>' + x[2] + '</em></li>').join('') +
    '</ul><a href="tools.html">' + t('도구·장비 전체 보기 →') + '</a></div>' : '';
  document.body.insertAdjacentHTML('beforeend',
    '<footer class="footer"><svg viewBox="0 0 200 230" aria-hidden="true"><use href="#nenep"/></svg>' +
    '<h2>' + t('네넵이는 오늘도<br>사고 칠 예정입니다.') + '</h2>' +
    '<p class="lead">' + t('구독해서 감시해 주세요. 사장님 혼자서는 감당이 안 됩니다.') + '</p>' +
    '<a class="btn btn-red" data-link="subscribe"><span class="yt-dot"></span>' + t('구독하러 가기') + '</a>' +
    '<nav class="footer-nav">' + MENU.filter(m => !m.hr).map(m => '<a href="' + m.href + '">' + t(m.label) + '</a>').join('') + '<a href="admin-demo.html">' + t('관리자 화면 구경') + '</a></nav>' + toolsBox +
    '<small data-no-i18n>' + copy + '</small></footer>' +
    '<div class="toast" id="toast" role="status" aria-live="polite"></div>');
}

/* ---------- 작은 도구 ---------- */
let toastTimer;
function toast(msg){
  const el = $('#toast'); if (!el) return;
  el.textContent = t(msg); el.classList.add('show');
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
  if (m && EN) return ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][+m[2] - 1] + ' ' + (+m[3]) + ', ' + m[1];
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
/* 261216 왼쪽 메뉴가 공지를 덮지 않게: 공지가 보이는 만큼 메뉴를 내리고, 공지가 올라가거나 닫히면 제자리(16px)로 */
function placeSide(){
  const n = $('#notice');
  const below = n.hidden ? 0 : Math.max(0, n.getBoundingClientRect().bottom);
  $('.side').style.top = (below + 16) + 'px';
}
function renderNotice(n){
  const text = (f(n, 'text') || '').trim();
  if (!text) return;
  $('#noticeText').textContent = text;
  const body = $('#noticeBody');
  const link = (n.link || '').trim();
  if (http(link)) { body.href = link; body.target = '_blank'; body.rel = 'noopener'; body.append(' →'); }
  else if (/^#|\.html/.test(link)) { body.href = link; body.append(' →'); }
  $('#notice').hidden = false;
  $('#noticeClose').addEventListener('click', () => { $('#notice').hidden = true; placeSide(); });
  addEventListener('scroll', placeSide, { passive:true });
  addEventListener('resize', placeSide);
  placeSide();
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
    (withTag ? '<span class="vtag">' + esc(f(s, 'name')) + '</span>' : '') +
    (isNew(ep.date) ? '<span class="vnew">NEW</span>' : '') + '</div>' +
    '<div class="vbody"><span class="vtitle">' + esc(f(ep, 'title')) + '</span>' +
    '<span class="vdate">' + (url ? fmtDate(ep.date) : esc((f(ep, 'status') || '').trim() || t('공개 예정'))) + '</span></div>';
  if (url) linkTo(el, url);
  return el;
}

/* ---------- 홈: 새로 올라온 영상 ---------- */
function renderLatest(series){
  const box = $('#latest'); if (!box) return;
  const all = [];
  series.forEach(s => newestFirst(s.episodes).forEach(ep => { if (http(ep.video)) all.push({ ep, s }); }));
  all.sort((a, b) => (b.ep.date || '').localeCompare(a.ep.date || ''));
  /* 261210 폰 첫 화면엔 가장 새 영상 하나를 제목 바로 아래에(사장님 "1 2번 적용하자").
     아래 목록은 5개를 그려 두고 폰은 2~5번째, 넓은 화면은 1~4번째를 보여 줌(같은 영상이 두 번 안 나오게) */
  const hero = $('#heroLatest');
  if (hero && all[0]) {
    const card = videoCard(all[0].ep, all[0].s, true);
    const img = $('img', card); if (img) img.loading = 'eager';
    $('.vthumb', card).insertAdjacentHTML('beforeend', '<span class="vplay" aria-hidden="true"></span>');
    hero.appendChild(card);
  } else if (hero) hero.hidden = true;
  all.slice(0, 5).forEach(x => box.appendChild(videoCard(x.ep, x.s, true)));
}

/* ---------- 홈: 시리즈 카드 (261204 정리: 이름·요일·한 줄만, 편 목록은 시리즈 페이지에) ---------- */
function renderSeriesCards(series, failed){
  const grid = $('#seriesGrid'); if (!grid) return;
  if (failed) { grid.innerHTML = '<p class="load-fail">' + t('시리즈를 불러오지 못했어요. 잠시 뒤 새로고침해 주세요.') + '</p>'; return; }
  shown(series).forEach(s => {
    const n = (Array.isArray(s.episodes) ? s.episodes : []).filter(e => http((e || {}).video)).length;
    const a = document.createElement('a');
    a.className = 'scard'; a.href = s.page || './';
    a.style.setProperty('--c', color(s));
    a.innerHTML =
      '<span class="scard-tab">' + esc(f(s, 'sub') || '') + '</span>' +
      '<b>' + esc(f(s, 'name')) + '</b>' +
      '<span class="scard-when">🗓 ' + esc((f(s, 'day') || '').replace(/^매주\s*/, '').replace(/^Every\s+/, '')) + '</span>' +
      '<p>' + esc(f(s, 'desc')) + '</p>' +
      '<span class="go">' + (EN ? 'See all ' + n + ' →' : n + '편 보러 가기 →') + '</span>';
    grid.appendChild(a);
  });
}

/* ---------- 시리즈 페이지 ---------- */
function renderSeriesPage(series, failed, channel){
  const s = series.find(x => x.key === PAGE);
  const grid = $('#epGrid');
  if (!s) { if (grid) grid.innerHTML = '<p class="load-fail">' + t('편 목록을 불러오지 못했어요. 잠시 뒤 새로고침해 주세요.') + '</p>'; return; }
  document.documentElement.style.setProperty('--c', color(s));
  const set = (id, v) => { const el = $('#' + id); if (el && v) el.textContent = v; };
  set('sTab', '📁 ' + (f(s, 'tab') || '') + ' · ' + (f(s, 'sub') || ''));
  set('sDesc', f(s, 'desc'));
  set('sDay', '🗓 ' + (EN ? 'New ' + (f(s, 'day') || '').replace(/^Every/, 'every') : (s.day || '') + ' 공개'));
  const eps = newestFirst(s.episodes);
  const cnt = eps.filter(e => http(e.video)).length;
  set('sCount', EN ? cnt + (cnt === 1 ? ' episode' : ' episodes') + ' so far' : '지금까지 ' + cnt + '편');
  const latest = eps.find(e => http(e.video));
  const lb = $('#sLatest'); if (lb) linkTo(lb, latest ? latest.video : (s.video || channel));
  if (grid) eps.forEach(ep => grid.appendChild(videoCard(ep, s, false)));
  const next = $('#nextGrid');
  if (next) shown(series).filter(x => x.key !== s.key).forEach(x => {
    const a = document.createElement('a');
    a.className = 'next'; a.href = x.page || './';
    a.style.setProperty('--c', color(x));
    a.innerHTML = '<b>' + esc(f(x, 'name')) + ' →</b><span>' + esc(f(x, 'sub')) + ' · ' + esc(f(x, 'day') || '') + '</span>';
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
      stampCard(card); btn.textContent = t('복사됨 ✓'); setTimeout(() => btn.textContent = t('복사'), 1800);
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
      stampCard(card); btn.textContent = t('복사됨 ✓'); setTimeout(() => btn.textContent = t('복사'), 1800);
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
  const map = { '#rules':'simal.html#rules', '#prompts':'silleon.html#prompts', '#memory':'sajang.html#memory', '#howto':'silleon.html#howto', '#series':'#seriesSec', '#res':'#seriesSec' };
  const to = map[location.hash];
  if (to) location.replace(to);
}

/* ---------- 시작 ---------- */
redirectOldHash();
buildChrome();
bindCopy();
document.addEventListener('click', e => { const b = e.target.closest('.lang-btn'); if (b) I.set(b.dataset.lang); });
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
  if (PAGE === 'home') { renderLatest(series); renderSeriesCards(series, !ok); }
  else renderSeriesPage(series, !ok, L.channel);
  bindLinks(L);
  I.apply(document.body);   // 영어 화면이면 쪽 글자를 영어로(한국어 화면은 아무것도 안 함)
  I.reveal();
})();
})();
