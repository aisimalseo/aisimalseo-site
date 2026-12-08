/* AI 시말서 홈페이지 영어 화면 (261208)
   - 브라우저 언어가 한국어가 아니면 영어로 보여 줍니다. 메뉴의 언어 버튼으로 고른 언어는 기억해 둬요.
   - 주소 끝에 ?lang=en / ?lang=ko 를 붙이면 그 언어로 열립니다.
   - 쪽 HTML은 한국어 그대로 두고, 여기 사전(T)에서 같은 한국어 덩어리를 찾아 영어로 바꿉니다.
     한국어 문장을 고치면 여기 영어 줄도 같이 고쳐 주세요. 못 찾은 덩어리는 한국어로 남고, 영어 화면 콘솔에 [i18n] 줄로 나와요.
   - 편 제목·시리즈 설명 영어는 data.json의 *_en 칸(title_en, name_en, sub_en, desc_en, day_en, tab_en, notice.text_en)에 있습니다. */
(function(){
  var KEY = 'aisimalseo-lang';
  var q = (location.search.match(/[?&]lang=(ko|en)\b/) || [])[1];
  var saved = null;
  try { if (q) localStorage.setItem(KEY, q); saved = localStorage.getItem(KEY); } catch (e) {}
  var nav = ((navigator.languages && navigator.languages[0]) || navigator.language || 'ko').toLowerCase();
  var lang = q || saved || (nav.indexOf('ko') === 0 ? 'ko' : 'en');
  var html = document.documentElement;
  function reveal(){ html.classList.add('i18n-ready'); }
  if (lang === 'en') { html.lang = 'en'; html.classList.add('lang-en'); setTimeout(reveal, 2500); }

  var HANGUL = /[가-힣]/;
  var norm = function(s){ return String(s).replace(/\s+/g, ' ').trim(); };
  var DICT = null;
  function dict(){
    if (DICT) return DICT;
    DICT = {};
    var T = window.I18N.T;
    for (var k in T) DICT[norm(k)] = T[k];
    return DICT;
  }
  function ownHangul(el){
    for (var n = el.firstChild; n; n = n.nextSibling)
      if (n.nodeType === 3 && HANGUL.test(n.nodeValue)) return true;
    return false;
  }
  var missing = [];
  function walk(el){
    if (el.nodeType !== 1 || el.tagName === 'SCRIPT' || el.tagName === 'STYLE' || el.hasAttribute('data-no-i18n')) return;
    ['aria-label', 'title', 'placeholder'].forEach(function(a){
      var v = el.getAttribute(a);
      if (v && HANGUL.test(v)) { var e = dict()[norm(v)]; if (e != null) el.setAttribute(a, e); else missing.push(v); }
    });
    if (ownHangul(el)) {
      var en = dict()[norm(el.innerHTML)];
      if (en != null) { el.innerHTML = en; return; }
      missing.push(el.innerHTML);
    }
    for (var c = el.firstElementChild; c; c = c.nextElementSibling) walk(c);
  }

  window.I18N = {
    lang: lang,
    en: lang === 'en',
    T: {},
    /* 짧은 말 하나 바꾸기(site.js가 씀). 사전에 없으면 한국어 그대로 */
    t: function(ko){ if (lang !== 'en') return ko; var e = dict()[norm(ko)]; return e == null ? ko : e; },
    /* data.json 칸: 영어면 xxx_en 칸이 있으면 그걸 */
    f: function(obj, k){ obj = obj || {}; return (lang === 'en' && obj[k + '_en']) ? obj[k + '_en'] : obj[k]; },
    apply: function(root){
      if (lang !== 'en') return;
      missing = [];
      walk(root || document.body);
      var d = dict();
      if (d[norm(document.title)]) document.title = d[norm(document.title)];
      var md = document.querySelector('meta[name="description"]');
      if (md && d[norm(md.content)]) md.content = d[norm(md.content)];
      if (missing.length && window.console) console.warn('[i18n] 영어 없음 ' + missing.length + '개', missing);
      return missing;
    },
    set: function(l){ try { localStorage.setItem(KEY, l); } catch (e) {} location.href = location.pathname + location.hash; },
    reveal: reveal
  };
})();
