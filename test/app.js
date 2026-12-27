/* WITHMATE KOREAN · /test/ — Learning Personality Test + Quick Level Check */
(function () {
  'use strict';

  var ORDER = ['en', 'ko', 'zh-Hant', 'zh-Hans', 'ja', 'vi'];
  var LANG_LABEL = { en: 'English', ko: '한국어', 'zh-Hant': '繁體中文', 'zh-Hans': '简体中文', ja: '日本語', vi: 'Tiếng Việt' };
  var LANG_ALIAS = {
    en: 'en', english: 'en',
    zh: 'zh-Hant', 'zh-hant': 'zh-Hant', 'zh-tw': 'zh-Hant', zh_tw: 'zh-Hant', tw: 'zh-Hant',
    'zh-hans': 'zh-Hans', 'zh-cn': 'zh-Hans', zh_cn: 'zh-Hans', cn: 'zh-Hans',
    vi: 'vi', 'vi-vn': 'vi', vietnamese: 'vi',
    ja: 'ja', jp: 'ja', japanese: 'ja',
    ko: 'ko', kr: 'ko', korean: 'ko'
  };
  var TYPES = ['A', 'B', 'C', 'D'];
  var TYPE_COLOR = { A: '#1B4D3E', B: '#B89758', C: '#C26A3D', D: '#6E8F76' };
  var CHAR = { A: 'assets/frog.webp', B: 'assets/rabbit.webp', C: 'assets/fox.webp', D: 'assets/squirrel.webp' };
  var AXIS_KEYS = ['speak', 'grammar', 'listen', 'apply', 'steady'];
  var AXIS_W = {
    A: { speak: 0.15, grammar: 1.0, listen: 0.20, apply: 0.30, steady: 0.50 },
    B: { speak: 0.40, grammar: 0.15, listen: 1.0, apply: 0.25, steady: 0.30 },
    C: { speak: 1.0, grammar: 0.15, listen: 0.35, apply: 0.80, steady: 0.25 },
    D: { speak: 0.10, grammar: 0.40, listen: 0.25, apply: 0.55, steady: 1.0 }
  };
  var LEVEL_KEYS = ['vocab', 'grammar', 'honor', 'reading', 'speaking'];
  // Display order of the 4 options for each of the 10 level-check questions (display slot -> original option index)
  var LEVEL_ORDER = [
    [2, 0, 3, 1], [1, 3, 0, 2], [0, 2, 1, 3], [3, 1, 2, 0], [1, 0, 2, 3],
    [2, 3, 1, 0], [3, 0, 2, 1], [1, 2, 0, 3], [0, 3, 1, 2], [2, 1, 3, 0]
  ];
  var FONT_STACK = '"Pretendard Variable", Pretendard, "Noto Sans KR", "Noto Sans TC", "Noto Sans SC", "Noto Sans JP", "Noto Sans", sans-serif';
  var N = 10;

  var state = {
    lang: 'en',
    tab: 'persona',
    persona: { screen: 'intro', idx: 0, answers: blank(), busy: false },
    level: { screen: 'intro', idx: 0, answers: blank(), busy: false }
  };
  function blank() { var a = []; for (var i = 0; i < N; i++) a.push(null); return a; }

  /* ---------------- helpers ---------------- */
  function el(id) { return document.getElementById(id); }
  function L() { return window.WM_LANGS[state.lang] || window.WM_LANGS.en; }
  function U() { return L().ui; }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (m) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m];
    });
  }
  function fmt(s, v) {
    return String(s).replace(/\{(\w+)\}/g, function (m, k) { return v && v[k] !== undefined ? v[k] : m; });
  }
  function arrowSvg() { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></svg>'; }
  function chevLeft() { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 6-6 6 6 6"/></svg>'; }
  function copySvg() { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="2.5"/><path d="M5 15V6.5A2.5 2.5 0 0 1 7.5 4H15"/></svg>'; }
  function dlSvg() { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v11"/><path d="m7.5 11 4.5 4.5 4.5-4.5"/><path d="M5 19.5h14"/></svg>'; }
  function retrySvg() { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12a8 8 0 1 0 2.5-5.8"/><path d="M4 4v4.5h4.5"/></svg>'; }
  function sparkSvg() { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3.5 14 9l5.5 2-5.5 2-2 5.5-2-5.5L4.5 11 10 9z"/></svg>'; }

  var toastTimer = null;
  function toast(msg) {
    var t = el('toast'); if (!t) return;
    t.textContent = msg; t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove('show'); }, 2200);
  }

  function scrollToEl(node) {
    if (!node) return;
    var y = node.getBoundingClientRect().top + window.pageYOffset - 68;
    try { window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' }); } catch (e) { window.scrollTo(0, Math.max(0, y)); }
  }

  /* ---------------- radar (inline SVG) ---------------- */
  var WIDE_RE = /[\u1100-\u115F\u2E80-\uA4CF\uAC00-\uD7A3\uF900-\uFAFF\uFE30-\uFE4F\uFF00-\uFF60\uFFE0-\uFFE6]/;
  function estTextW(text, fs) {
    var w = 0;
    for (var i = 0; i < text.length; i++) {
      var ch = text.charAt(i);
      if (ch === ' ') w += fs * 0.3;
      else if (WIDE_RE.test(ch)) w += fs * 1.0;
      else w += fs * 0.6;
    }
    return w;
  }
  function splitLabel(text, fs, maxW) {
    if (estTextW(text, fs) <= maxW) return [text];
    var parts = text.split(/\s*[·・]\s*/);
    var lines = [], cur = '', i;
    function glue(list, sep) {
      var out = [], c = '';
      for (var j = 0; j < list.length; j++) {
        var t = c ? (c + sep + list[j]) : list[j];
        if (c && estTextW(t, fs) > maxW) { out.push(c); c = list[j]; } else c = t;
      }
      if (c) out.push(c);
      return out;
    }
    if (parts.length > 1) { lines = glue(parts, '·'); if (lines.length <= 2) return lines; }
    var words = text.split(/\s+/);
    if (words.length > 1) { lines = glue(words, ' '); if (lines.length <= 3) return lines; }
    return [text];
  }
  function radarSVG(vals, labels, aria) {
    var W = 440, H = 330, cx = 220, cy = 168, R = 98, n = 5, i;
    var FS = 14, LH = 16, SIDE_MAX = 102;
    function pt(idx, r) {
      var a = (-90 + idx * 360 / n) * Math.PI / 180;
      return [cx + Math.cos(a) * r, cy + Math.sin(a) * r];
    }
    function f(v) { return v.toFixed(1); }
    var s = '<svg class="radar" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(aria || 'radar chart') + '">';
    [0.25, 0.5, 0.75, 1].forEach(function (k) {
      var pts = [];
      for (var j = 0; j < n; j++) { var p = pt(j, R * k); pts.push(f(p[0]) + ',' + f(p[1])); }
      s += '<polygon class="r-grid' + (k === 1 ? ' r-grid-o' : '') + '" points="' + pts.join(' ') + '"/>';
    });
    for (i = 0; i < n; i++) { var e = pt(i, R); s += '<line class="r-axis" x1="' + cx + '" y1="' + cy + '" x2="' + f(e[0]) + '" y2="' + f(e[1]) + '"/>'; }
    var vp = [];
    for (i = 0; i < n; i++) { var q = pt(i, R * Math.max(0.06, vals[i]) / 100); vp.push(f(q[0]) + ',' + f(q[1])); }
    s += '<polygon class="r-value" style="transform-origin:' + cx + 'px ' + cy + 'px" points="' + vp.join(' ') + '"/>';
    for (i = 0; i < n; i++) { var d = pt(i, R * Math.max(0.06, vals[i]) / 100); s += '<circle class="r-dot" cx="' + f(d[0]) + '" cy="' + f(d[1]) + '" r="4.5"><title>' + esc(labels[i] + ' ' + vals[i]) + '</title></circle>'; }
    for (i = 0; i < n; i++) {
      var a = (-90 + i * 360 / n) * Math.PI / 180, c = Math.cos(a), sn = Math.sin(a);
      var lp = pt(i, R + 24), x = lp[0], y = lp[1], anchor = 'middle', maxW = 210;
      if (c > 0.3) { anchor = 'start'; x -= 10; maxW = SIDE_MAX; } else if (c < -0.3) { anchor = 'end'; x += 10; maxW = SIDE_MAX; }
      if (i === 0) y -= 8; else if (sn > 0.5) y += 16; else if (sn < -0.5) y -= 2;
      if (sn < -0.5 && anchor === 'middle') y -= 6;
      var lines = splitLabel(labels[i], FS, maxW);
      // for two-line side labels keep the block centered on the vertex
      if (lines.length > 1 && sn < 0.5) y -= (lines.length - 1) * LH / 2;
      if (lines.length === 1) {
        s += '<text class="r-label" x="' + f(x) + '" y="' + f(y) + '" text-anchor="' + anchor + '">' + esc(lines[0]) + '</text>';
      } else {
        s += '<text class="r-label" x="' + f(x) + '" y="' + f(y) + '" text-anchor="' + anchor + '">';
        for (var li = 0; li < lines.length; li++) s += '<tspan x="' + f(x) + '"' + (li === 0 ? '' : ' dy="' + LH + '"') + '>' + esc(lines[li]) + '</tspan>';
        s += '</text>';
      }
      var vy = y + (lines.length - 1) * LH + (lines.length > 1 ? 13 : 16);
      s += '<text class="r-val" x="' + f(x) + '" y="' + f(vy) + '" text-anchor="' + anchor + '">' + vals[i] + '</text>';
    }
    s += '</svg>';
    return s;
  }

  /* ---------------- scoring ---------------- */
  function computePersona(answers) {
    var counts = { A: 0, B: 0, C: 0, D: 0 }, i;
    for (i = 0; i < N; i++) counts[answers[i]]++;
    var points = { A: counts.A * 10, B: counts.B * 10, C: counts.C * 10, D: counts.D * 10 };
    var ranked = TYPES.slice().sort(function (a, b) { return (points[b] - points[a]) || (TYPES.indexOf(a) - TYPES.indexOf(b)); });
    var top = points[ranked[0]];
    var topTypes = TYPES.filter(function (k) { return points[k] === top; });
    var kind = topTypes.length === 1 ? 'single' : (topTypes.length === 2 ? 'composite' : 'balanced');
    var second = points[ranked[1]], third = points[ranked[2]];
    var secondary = null;
    if (kind === 'single' && second > 0 && top - second <= 10 && second > third) secondary = ranked[1];
    var axes = {};
    AXIS_KEYS.forEach(function (ax) {
      var raw = 0;
      for (var j = 0; j < N; j++) raw += AXIS_W[answers[j]][ax];
      axes[ax] = Math.max(0, Math.min(100, Math.round(15 + raw * 8.5)));
    });
    return { answers: answers.slice(), counts: counts, points: points, topTypes: topTypes, kind: kind, ranked: ranked, secondary: secondary, axes: axes };
  }

  function computeLevel(answers) {
    var l = L(), qs = l.level, results = [];
    LEVEL_KEYS.forEach(function (k) { results.push({ key: k, base: false, plus: false, score: 0 }); });
    function area(k) { for (var i = 0; i < results.length; i++) if (results[i].key === k) return results[i]; return null; }
    qs.forEach(function (q, i) {
      var disp = answers[i];
      var correctDisp = LEVEL_ORDER[i].indexOf(q.answer);
      var ok = disp !== null && disp === correctDisp;
      var a = area(q.area);
      if (q.weight === 'base') a.base = ok; else a.plus = ok;
    });
    var sum = 0;
    results.forEach(function (a) { a.score = (a.base ? 40 : 0) + (a.plus ? 60 : 0); sum += a.score; });
    var total = Math.round(sum / results.length);
    var band = total < 40 ? 'starter' : (total < 65 ? 'beginner' : (total < 85 ? 'intermediate' : 'advanced'));
    var max = 0, min = 100;
    results.forEach(function (a) { if (a.score > max) max = a.score; if (a.score < min) min = a.score; });
    var strong = [], weak = [];
    if (max === min) {
      if (max === 0) weak = results.map(function (a) { return a.key; });
      else strong = results.map(function (a) { return a.key; });
    } else {
      strong = results.filter(function (a) { return a.score === max; }).map(function (a) { return a.key; });
      weak = results.filter(function (a) { return a.score === min && a.score < 100; }).map(function (a) { return a.key; });
    }
    var correct = 0;
    qs.forEach(function (q, i) { if (answers[i] !== null && answers[i] === LEVEL_ORDER[i].indexOf(q.answer)) correct++; });
    return { results: results, total: total, band: band, strong: strong, weak: weak, correct: correct };
  }
  function scoreOf(comp, key) { for (var i = 0; i < comp.results.length; i++) if (comp.results[i].key === key) return comp.results[i].score; return 0; }

  /* ---------------- static text ---------------- */
  function applyStatic() {
    var l = L(), u = U(), lang = state.lang;
    document.documentElement.setAttribute('lang', l.htmlLang || lang);
    document.title = l.title;
    var md = document.querySelector('meta[name="description"]');
    if (md) md.setAttribute('content', l.desc);
    el('heroEyebrow').textContent = u.heroEyebrow;
    el('heroTitle').textContent = u.heroTitle;
    el('heroSub').textContent = u.heroSub;
    el('tabPersonaT').textContent = u.tabPersona;
    el('tabPersonaS').textContent = u.tabPersonaSub;
    el('tabLevelT').textContent = u.tabLevel;
    el('tabLevelS').textContent = u.tabLevelSub;
    el('langBtnLabel').textContent = LANG_LABEL[lang] || lang;
    el('langBtn').setAttribute('aria-label', u.langSwitch);
    var brand = el('brandLink');
    brand.setAttribute('href', '/?lang=' + encodeURIComponent(lang));
    brand.setAttribute('aria-label', u.home);
    el('fHome').textContent = u.footerHome; el('fHome').setAttribute('href', '/?lang=' + encodeURIComponent(lang));
    el('fBook').textContent = u.footerBook; el('fBook').setAttribute('href', '/book/?lang=' + encodeURIComponent(lang));
    el('fGroup').textContent = u.footerGroup; el('fGroup').setAttribute('href', '/group/?lang=' + encodeURIComponent(lang));
    var menu = el('langMenu');
    menu.innerHTML = ORDER.map(function (c) {
      return '<li role="none"><button type="button" role="option" data-lang="' + c + '" lang="' + c + '" aria-current="' + (c === lang ? 'true' : 'false') + '">' + esc(LANG_LABEL[c]) + '</button></li>';
    }).join('');
  }

  /* ---------------- shared result pieces ---------------- */
  function personaDirection(r) {
    var l = L(), types = l.types;
    return types[r.topTypes[0]].classDir[0];
  }
  /* Compact result summary sent to /book/ (?memo=) so the teacher sees it with the trial request. */
  function trialMemo(kind) {
    var l = L(), u = U(), lang = state.lang, lines = [];
    var url = 'https://withmatekorean.com/test/?lang=' + encodeURIComponent(lang) + (kind === 'l' ? '&tab=level' : '');
    if (kind === 'p') {
      var r = computePersona(state.persona.answers), types = l.types;
      lines.push(u.copyTitleP);
      if (r.kind === 'single') lines.push(u.copyType + ': ' + r.topTypes[0] + ' ' + types[r.topTypes[0]].name);
      else if (r.kind === 'composite') lines.push(u.copyType + ': ' + u.compositeWord + ' — ' + types[r.topTypes[0]].name + ' × ' + types[r.topTypes[1]].name);
      else lines.push(u.copyType + ': ' + u.balancedWord);
      lines.push(u.copyTrack + ': ' + personaDirection(r));
    } else {
      var s = computeLevel(state.level.answers);
      lines.push(u.copyTitleL);
      lines.push(u.copyBand + ': ' + l.bands[s.band].name + ' (' + s.total + '/100)');
      lines.push(u.copyAreas + ': ' + LEVEL_KEYS.map(function (k) { return l.areas[k].name + ' ' + scoreOf(s, k); }).join(' · '));
      if (s.weak.length) lines.push(u.copyWeak + ': ' + s.weak.map(function (k) { return l.areas[k].name; }).join(', '));
      lines.push(l.bands[s.band].next);
    }
    lines.push(url);
    return lines.join('\n');
  }
  function trialUrl(kind, lang) {
    var ql = encodeURIComponent(lang);
    return '/book/?type=trial&lang=' + ql + '&from=test&memo=' + encodeURIComponent(trialMemo(kind));
  }
  function flowCardHTML(kind, u, lang, dirText) {
    return '<div class="card flow-cta fade-in">'
      + '<p class="flow-kicker">' + esc(u.flowKicker) + '</p>'
      + '<ol class="flow-steps">'
      + '<li class="is-done"><span>1</span>' + esc(u.flowStep1) + '</li>'
      + '<li class="is-now"><span>2</span>' + esc(u.flowStep2) + '</li>'
      + '<li><span>3</span>' + esc(u.flowStep3) + '</li>'
      + '</ol>'
      + '<h3 class="flow-title">' + esc(u.flowTitle) + '</h3>'
      + '<div class="flow-dir"><span class="flow-dir-k">' + esc(u.flowDirLabel) + '</span><p>' + esc(dirText) + '</p></div>'
      + '<a class="btn btn-primary flow-trial-btn" href="' + trialUrl(kind, lang) + '" data-cta="trial">' + esc(u.ctaTrial) + arrowSvg() + '</a>'
      + '<p class="flow-note">' + esc(u.flowTrialNote) + '</p>'
      + '</div>';
  }
  function ctaHTML(kind, u, lang) {
    var ql = encodeURIComponent(lang);
    return '<div class="cta-block">'
      + '<div class="cta-row">'
      + '<a class="btn btn-primary" href="' + trialUrl(kind, lang) + '" data-cta="trial">' + esc(u.ctaTrial) + arrowSvg() + '</a>'
      + '<a class="btn btn-outline" href="/group/?lang=' + ql + '" target="_blank" rel="noopener" data-cta="group">' + esc(u.ctaGroup) + arrowSvg() + '</a>'
      + '</div>'
      + '<div class="mini-actions">'
      + '<button type="button" class="chip-btn" id="' + kind + 'Copy">' + copySvg() + '<span>' + esc(u.copyBtn) + '</span></button>'
      + '<button type="button" class="chip-btn" id="' + kind + 'Dl">' + dlSvg() + '<span>' + esc(u.dlBtn) + '</span></button>'
      + '<button type="button" class="chip-btn" id="' + kind + 'Retry">' + retrySvg() + '<span>' + esc(kind === 'p' ? u.ctaRetryP : u.ctaRetryL) + '</span></button>'
      + '</div></div>';
  }

  function couponCardHTML(kind, u, lang) {
    var ql = encodeURIComponent(lang);
    return '<div class="card coupon-card fade-in" data-coupon="TEST10">'
      + '<p class="cp-kicker">' + esc(u.couponKicker) + '</p>'
      + '<h3 class="cp-title">' + esc(u.couponTitle) + '</h3>'
      + '<p class="cp-desc">' + esc(u.couponDesc) + '</p>'
      + '<div class="cp-code-row">'
      + '<span class="cp-code" id="' + kind + 'CouponCode">TEST10</span>'
      + '<button type="button" class="chip-btn cp-copy" id="' + kind + 'CouponCopy">' + copySvg() + '<span>' + esc(u.couponCopy) + '</span></button>'
      + '</div>'
      + '<p class="cp-note">' + esc(u.couponNote) + '</p>'
      + '<a class="btn btn-primary cp-go" href="/book/?coupon=TEST10&lang=' + ql + '" data-cta="coupon">' + esc(u.couponCta) + arrowSvg() + '</a>'
      + '</div>';
  }
  function bindCouponCopy(kind) {
    var btn = el(kind + 'CouponCopy');
    if (!btn) return;
    btn.addEventListener('click', function () {
      copyToClipboard('TEST10').then(function () {
        toast(U().copied);
        var sp = btn.querySelector('span');
        if (sp && !btn.dataset.orig) { btn.dataset.orig = sp.textContent; }
        btn.classList.add('ok');
        if (sp) sp.textContent = U().copied;
        clearTimeout(btn._t);
        btn._t = setTimeout(function () { btn.classList.remove('ok'); if (sp && btn.dataset.orig) sp.textContent = btn.dataset.orig; btn.dataset.orig = ''; }, 2200);
      }).catch(function () { toast(U().copyFail); });
    });
  }

  function routineHTML(arr) {
    return '<div class="routine">' + arr.map(function (row) {
      return '<div class="routine-row"><span class="tm">' + esc(row[0]) + '</span><span class="tx">' + esc(row[1]) + '</span></div>';
    }).join('') + '</div>';
  }
  function challengeHTML(text, u) {
    return '<div class="challenge"><span class="ci">' + sparkSvg() + '</span><div><b>' + esc(u.secChallenge) + '</b><p>' + esc(text) + '</p></div></div>';
  }
  function ulHTML(arr, cls) {
    return '<ul class="ulist' + (cls ? ' ' + cls : '') + '">' + arr.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>';
  }

  /* ---------------- persona ---------------- */
  function personaIntroHTML() {
    var u = U();
    return '<div class="card intro fade-in">'
      + '<div class="intro-art"><img src="' + CHAR.A + '" alt=""><img src="' + CHAR.B + '" alt=""><img src="' + CHAR.C + '" alt=""><img src="' + CHAR.D + '" alt=""></div>'
      + '<h2>' + esc(u.pIntroTitle) + '</h2>'
      + '<p class="lead">' + esc(u.pIntroDesc) + '</p>'
      + '<ul class="ticks"><li>' + esc(u.pIntroB1) + '</li><li>' + esc(u.pIntroB2) + '</li><li>' + esc(u.pIntroB3) + '</li></ul>'
      + '<button type="button" class="btn btn-primary" id="pStart">' + esc(u.pStart) + arrowSvg() + '</button>'
      + '</div>';
  }

  function personaQuizHTML() {
    var p = state.persona, l = L(), u = U();
    var q = l.quiz[p.idx], picked = p.answers[p.idx], n = p.idx + 1, total = N;
    var opts = TYPES.map(function (k, i) {
      return '<button type="button" class="opt' + (picked === k ? ' is-picked' : '') + '" data-k="' + k + '"><span class="let">' + k + '</span><span class="otxt">' + esc(q.opts[i]) + '</span></button>';
    }).join('');
    return '<div class="card fade-in">'
      + '<div class="quiz-top"><span class="qnum">' + esc(fmt(u.qnum, { n: n })) + '</span><span class="qcount">' + esc(fmt(u.progress, { n: n, total: total })) + '</span></div>'
      + '<div class="qbar" role="progressbar" aria-valuemin="0" aria-valuemax="' + total + '" aria-valuenow="' + n + '"><i style="width:' + (n / total * 100) + '%"></i></div>'
      + '<h2 class="qtext">' + esc(q.q) + '</h2>'
      + '<div class="options" role="group" aria-label="' + esc(fmt(u.qnum, { n: n })) + '">' + opts + '</div>'
      + '<div class="quiz-foot"><button type="button" class="prev-btn" id="pPrev"' + (p.idx === 0 ? ' disabled' : '') + '>' + chevLeft() + esc(u.prev) + '</button><span class="qhint">' + esc(u.hint) + '</span></div>'
      + '</div>';
  }

  function personaHeroHTML(r) {
    var l = L(), u = U(), types = l.types, ht = '';
    var badges = '', name = '', sub = '', tagline = '', imgs = '', chips = '';
    var extraLine = '';
    if (r.kind === 'single') {
      var t = types[r.topTypes[0]];
      badges = '<span class="badge type">' + esc(u.typeWord + ' ' + r.topTypes[0]) + '</span>';
      if (r.secondary) badges += '<span class="badge gold">' + esc(fmt(u.secondaryFmt, { name: types[r.secondary].name, score: r.points[r.secondary] })) + '</span>';
      name = esc(t.name);
      sub = (t.sub && t.sub.toLowerCase() !== String(t.name).toLowerCase()) ? esc(t.sub) : '';
      tagline = esc(t.tagline);
      imgs = '<img src="' + CHAR[r.topTypes[0]] + '" alt="">';
    } else if (r.kind === 'composite') {
      var a = r.topTypes[0], b = r.topTypes[1];
      badges = '<span class="badge type">' + esc(u.compositeWord) + '</span><span class="badge gold">' + esc(u.typeWord + ' ' + a + ' × ' + b) + '</span>';
      name = esc(types[a].name) + ' × ' + esc(types[b].name);
      tagline = esc(types[a].tagline);
      imgs = '<img src="' + CHAR[a] + '" alt=""><img src="' + CHAR[b] + '" alt="">';
    } else {
      badges = '<span class="badge type">' + esc(u.balancedWord) + '</span>';
      name = esc(u.balancedWord);
      tagline = '';
      imgs = r.topTypes.map(function (k) { return '<img src="' + CHAR[k] + '" alt="">'; }).join('');
    }
    var charCls = 'rh-char' + (r.topTypes.length === 2 ? ' two' : (r.topTypes.length >= 3 ? ' three' : ''));
    chips = '<div class="ans-chips">' + r.answers.map(function (k) { return '<span class="chip c-' + k + '">' + k + '</span>'; }).join('') + '<span class="lbl-inline">' + esc(u.yourAnswers) + '</span></div>';
    ht = '<div class="card res-hero fade-in">'
      + '<div class="rh-top">'
      + '<div class="rh-head">'
      + '<div class="badges">' + badges + '</div>'
      + '<h2 class="res-name' + (r.kind !== 'single' ? ' is-multi' : '') + '">' + name + '</h2>'
      + (sub ? '<p class="res-sub">' + sub + '</p>' : '')
      + extraLine
      + '</div><div class="' + charCls + '" aria-hidden="true">' + imgs + '</div>'
      + '</div>'
      + (tagline ? '<p class="res-tag">' + tagline + '</p>' : '')
      + chips
      + '</div>';
    return ht;
  }

  function personaResultHTML() {
    var l = L(), u = U(), lang = state.lang, types = l.types;
    var r = computePersona(state.persona.answers);
    var ql = encodeURIComponent(lang);

    /* radar + bars */
    var axisVals = AXIS_KEYS.map(function (k) { return r.axes[k]; });
    var axisLabels = AXIS_KEYS.map(function (k) { return l.axes[k]; });
    var radar = radarSVG(axisVals, axisLabels, u.radarTitle);
    var bars = TYPES.map(function (k) {
      var pts = r.points[k], on = r.topTypes.indexOf(k) >= 0;
      return '<div class="bar-row' + (on ? ' is-top' : '') + (pts === 0 ? ' dim' : '') + '">'
        + '<span class="lb c-' + k + '">' + k + '</span>'
        + '<span class="nm">' + esc(types[k].name) + '</span>'
        + '<span class="sc">' + esc(fmt(u.pts, { n: pts })) + '</span>'
        + '<span class="track"><i style="width:' + pts + '%;background:' + TYPE_COLOR[k] + '"></i></span>'
        + '</div>';
    }).join('');
    var radarCard = '<div class="card radar-card"><h3 class="sec-head">' + esc(u.radarTitle) + '</h3><p class="sec-note">' + esc(u.radarNote) + '</p>'
      + '<div class="two-col"><div class="radar-wrap">' + radar + '</div>'
      + '<div class="bars"><div class="sec-head" style="font-size:14px;margin-bottom:2px">' + esc(u.barsTitle) + '</div>' + bars + '</div></div></div>';

    /* body */
    var body = '';
    if (r.kind === 'single') {
      var t = types[r.topTypes[0]];
      body = '<div class="card"><h3 class="sec-head">' + esc(u.secCore) + '</h3><p class="core-text">' + esc(t.core) + '</p>' + ulHTML(t.traits) + '</div>'
        + '<div class="duo">'
        + '<div class="panel-soft"><h4><span class="dot"></span>' + esc(u.secStrength) + '</h4>' + ulHTML(t.strengths) + '</div>'
        + '<div class="panel-soft warm"><h4><span class="dot"></span>' + esc(u.secCaution) + '</h4>' + ulHTML(t.cautions) + '</div>'
        + '</div>'
        + '<div class="card"><h3 class="sec-head">' + esc(u.secRoutine) + '</h3>' + routineHTML(t.routine) + challengeHTML(t.challenge, u) + '</div>'
        + '<div class="card"><h3 class="sec-head">' + esc(u.secMethods) + '</h3>' + ulHTML(t.methods) + '</div>'
        + '<div class="card"><h3 class="sec-head">' + esc(u.secClass) + '</h3>' + ulHTML(t.classDir, 'num') + '</div>';
    } else if (r.kind === 'composite') {
      var a = r.topTypes[0], b = r.topTypes[1], ta = types[a], tb = types[b];
      var pair = l.pairs[a + '+' + b];
      body = '<div class="card"><h3 class="sec-head">' + esc(u.secCore) + '</h3>'
        + '<p class="core-text">' + esc(pair.desc) + '</p>'
        + '<ul class="ulist"><li><b>' + esc(ta.name) + '</b> — ' + esc(ta.tagline) + '</li><li><b>' + esc(tb.name) + '</b> — ' + esc(tb.tagline) + '</li></ul>'
        + '<p class="pair-note">' + esc(pair.tip) + '</p></div>'
        + '<div class="duo">'
        + '<div class="panel-soft"><h4><span class="dot"></span>' + esc(u.secStrength) + '</h4>' + ulHTML([ta.strengths[0], ta.strengths[1], tb.strengths[0], tb.strengths[1]]) + '</div>'
        + '<div class="panel-soft warm"><h4><span class="dot"></span>' + esc(u.secCaution) + '</h4>' + ulHTML([ta.cautions[0], tb.cautions[0], ta.cautions[1], tb.cautions[1]]) + '</div>'
        + '</div>'
        + '<div class="card"><h3 class="sec-head">' + esc(u.secRoutine) + '</h3>'
        + '<h4 class="sub-h">' + esc(ta.name) + '</h4>' + routineHTML(ta.routine)
        + '<h4 class="sub-h" style="margin-top:16px">' + esc(tb.name) + '</h4>' + routineHTML(tb.routine)
        + challengeHTML(ta.challenge, u) + '</div>'
        + '<div class="card"><h3 class="sec-head">' + esc(u.secMethods) + '</h3>' + ulHTML(ta.methods) + '</div>'
        + '<div class="card"><h3 class="sec-head">' + esc(u.secClass) + '</h3>' + ulHTML(ta.classDir.concat([tb.classDir[0]]), 'num') + '</div>';
    } else {
      var mini = r.topTypes.map(function (k) {
        return '<div class="mini-type"><span class="badge type">' + esc(u.typeWord + ' ' + k) + '</span><b>' + esc(types[k].name) + '</b><p>' + esc(types[k].tagline) + '</p></div>';
      }).join('');
      body = '<div class="card"><h3 class="sec-head">' + esc(u.secCore) + '</h3><p class="core-text">' + esc(l.balanced.body) + '</p><div class="mini-types">' + mini + '</div></div>'
        + '<div class="card"><h3 class="sec-head">' + esc(u.secStrength) + '</h3>' + ulHTML(r.topTypes.map(function (k) { return types[k].name + ' — ' + types[k].strengths[0]; })) + '</div>'
        + '<div class="card"><h3 class="sec-head">' + esc(u.secCaution) + '</h3>' + ulHTML(r.topTypes.map(function (k) { return types[k].name + ' — ' + types[k].cautions[0]; })) + '</div>'
        + '<div class="card"><h3 class="sec-head">' + esc(u.secClass) + '</h3>' + ulHTML(r.topTypes.map(function (k) { return types[k].classDir[0]; }), 'num') + '</div>';
    }

    return '<div class="fade-in">'
      + personaHeroHTML(r)
      + flowCardHTML('p', u, lang, personaDirection(r))
      + '<div class="res-grid">' + radarCard + '</div>'
      + '<div class="res-body">' + body + '</div>'
      + ctaHTML('p', u, lang)
      + couponCardHTML('p', u, lang)
      + '<p class="disclaimer">' + esc(u.disclaimerP) + '</p>'
      + '</div>';
  }

  function renderPersona() {
    var p = state.persona;
    el('personaIntro').hidden = p.screen !== 'intro';
    el('personaQuiz').hidden = p.screen !== 'quiz';
    el('personaResult').hidden = p.screen !== 'result';
    if (p.screen === 'intro') el('personaIntro').innerHTML = personaIntroHTML();
    else if (p.screen === 'quiz') el('personaQuiz').innerHTML = personaQuizHTML();
    else el('personaResult').innerHTML = personaResultHTML();
    bindPersona();
  }

  function bindPersona() {
    var p = state.persona;
    var start = el('pStart');
    if (start) start.addEventListener('click', function () { p.screen = 'quiz'; p.idx = 0; renderPersona(); scrollToEl(el('panel-persona')); });
    var prev = el('pPrev');
    if (prev) prev.addEventListener('click', function () { if (p.idx > 0) { p.idx--; renderPersona(); } });
    Array.prototype.forEach.call(document.querySelectorAll('#personaQuiz .opt'), function (btn) {
      btn.addEventListener('click', function () {
        if (p.busy) return;
        var k = btn.getAttribute('data-k');
        p.answers[p.idx] = k; p.busy = true;
        btn.classList.add('is-picked');
        setTimeout(function () {
          p.busy = false;
          if (p.idx < N - 1) { p.idx++; renderPersona(); }
          else { p.screen = 'result'; renderPersona(); scrollToEl(el('panel-persona')); }
        }, 200);
      });
    });
    bindResultActions('p', personaCopyText, renderPersonaCard, function () { state.persona = { screen: 'intro', idx: 0, answers: blank(), busy: false }; renderPersona(); scrollToEl(el('panel-persona')); });
    bindCouponCopy('p');
  }

  /* ---------------- level ---------------- */
  function levelIntroHTML() {
    var l = L(), u = U();
    var pills = LEVEL_KEYS.map(function (k) { return '<span class="area-pill">' + esc(l.areas[k].name) + '</span>'; }).join('');
    return '<div class="card intro fade-in">'
      + '<div class="area-pills">' + pills + '</div>'
      + '<h2>' + esc(u.lIntroTitle) + '</h2>'
      + '<p class="lead">' + esc(u.lIntroDesc) + '</p>'
      + '<ul class="ticks"><li>' + esc(u.lIntroB1) + '</li><li>' + esc(u.lIntroB2) + '</li><li>' + esc(u.lIntroB3) + '</li></ul>'
      + '<button type="button" class="btn btn-primary" id="lStart">' + esc(u.lStart) + arrowSvg() + '</button>'
      + '</div>';
  }

  function levelQuizHTML() {
    var p = state.level, l = L(), u = U();
    var q = l.level[p.idx], ord = LEVEL_ORDER[p.idx], picked = p.answers[p.idx], n = p.idx + 1, total = N;
    var opts = ord.map(function (origIdx, disp) {
      return '<button type="button" class="opt' + (picked === disp ? ' is-picked' : '') + '" data-d="' + disp + '"><span class="let">' + TYPES[disp] + '</span><span class="otxt">' + esc(q.opts[origIdx]) + '</span></button>';
    }).join('');
    return '<div class="card fade-in">'
      + '<div class="quiz-top"><span class="qnum">' + esc(fmt(u.qnum, { n: n })) + '</span><span class="qcount">' + esc(fmt(u.progress, { n: n, total: total })) + '</span></div>'
      + '<div class="qbar" role="progressbar" aria-valuemin="0" aria-valuemax="' + total + '" aria-valuenow="' + n + '"><i style="width:' + (n / total * 100) + '%"></i></div>'
      + '<div class="qtag">' + esc(l.areas[q.area].name) + '</div>'
      + '<h2 class="qtext">' + esc(q.prompt) + '</h2>'
      + (q.text ? '<div class="qpass" lang="ko">' + q.text + '</div>' : '')
      + (q.ask ? '<p class="qask">' + esc(q.ask) + '</p>' : '')
      + '<div class="options" role="group" lang="ko">' + opts + '</div>'
      + '<div class="quiz-foot"><button type="button" class="prev-btn" id="lPrev"' + (p.idx === 0 ? ' disabled' : '') + '>' + chevLeft() + esc(u.prev) + '</button><span class="qhint">' + esc(u.hint) + '</span></div>'
      + '</div>';
  }

  function levelResultHTML() {
    var l = L(), u = U(), lang = state.lang;
    var s = computeLevel(state.level.answers);
    var band = l.bands[s.band];
    var radarVals = LEVEL_KEYS.map(function (k) { return scoreOf(s, k); });
    var radarLabels = LEVEL_KEYS.map(function (k) { return l.areas[k].name; });
    var radar = radarSVG(radarVals, radarLabels, u.radarTitleL);
    var rows = LEVEL_KEYS.map(function (k) {
      var sc = scoreOf(s, k), cls = s.weak.indexOf(k) >= 0 ? ' is-weak' : '';
      return '<div class="area-row' + cls + '"><span class="an">' + esc(l.areas[k].name) + '</span><span class="as">' + sc + '</span><span class="track"><i style="width:' + sc + '%"></i></span></div>';
    }).join('');

    var hero = '<div class="card lvl-hero fade-in">'
      + '<p class="lh-eyebrow">' + esc(u.resLevelEyebrow) + '</p>'
      + '<h2 class="lh-band">' + esc(band.name) + '</h2>'
      + '<div class="lh-score"><b>' + s.total + '</b><span>' + esc(u.ptUnit) + ' / 100 · ' + esc(u.totalLabel) + '</span></div>'
      + '<p class="lh-note">' + esc(band.note) + '</p>'
      + '<div class="lh-next">' + esc(band.next) + '</div>'
      + '<p class="lh-note-sm">' + esc(u.bandNote) + '</p>'
      + '</div>';

    var radarCard = '<div class="card radar-card"><h3 class="sec-head">' + esc(u.radarTitleL) + '</h3><p class="sec-note">' + esc(u.radarNoteL) + '</p>'
      + '<div class="two-col"><div class="radar-wrap">' + radar + '</div><div class="bars"><div class="area-legend">' + rows + '</div></div></div></div>';

    var good = '', warn = '';
    if (s.strong.length) {
      good = '<div class="advice-box good"><div class="ab-top"><span class="ab-k">' + esc(u.secStrong) + '</span><span class="ab-tag">' + s.strong.map(function (k) { return scoreOf(s, k); }).join(' / ') + '</span></div>'
        + '<h4>' + s.strong.map(function (k) { return esc(l.areas[k].name); }).join(' · ') + '</h4>'
        + s.strong.map(function (k) { return '<div class="ab-tip"><b>' + esc(l.areas[k].name) + ' · ' + esc(u.secStrongTip) + '</b><br>' + esc(l.areas[k].strongTip) + '</div>'; }).join('')
        + '</div>';
    }
    if (s.weak.length) {
      warn = '<div class="advice-box warn"><div class="ab-top"><span class="ab-k">' + esc(u.secWeak) + '</span><span class="ab-tag">' + s.weak.map(function (k) { return scoreOf(s, k); }).join(' / ') + '</span></div>'
        + '<h4>' + s.weak.map(function (k) { return esc(l.areas[k].name); }).join(' · ') + '</h4>'
        + s.weak.map(function (k) { return '<div class="ab-tip"><b>' + esc(l.areas[k].name) + ' · ' + esc(u.secWeakTip) + '</b><br>' + esc(l.areas[k].weakTip) + '</div>'; }).join('')
        + '</div>';
    }
    var advice = (good || warn) ? '<div class="advice-grid' + (good && warn ? '' : ' single') + '">' + good + warn + '</div>' : '';

    var rev = l.level.map(function (q, i) {
      var disp = state.level.answers[i];
      var correctDisp = LEVEL_ORDER[i].indexOf(q.answer);
      var ok = disp !== null && disp === correctDisp;
      var yourTxt = disp === null ? '—' : (TYPES[disp] + '. ' + q.opts[LEVEL_ORDER[i][disp]]);
      var rightTxt = TYPES[correctDisp] + '. ' + q.opts[q.answer];
      var head = (q.text ? '<p class="rev-k" lang="ko">' + q.text + '</p>' : '<p class="rev-k">' + esc(q.prompt) + '</p>')
        + (q.ask ? '<p class="rev-ask">' + esc(q.ask) + '</p>' : '');
      return '<div class="rev-item ' + (ok ? 'ok' : 'no') + '">'
        + '<div class="rev-head"><span class="rev-qn">' + esc(fmt(u.qnum, { n: i + 1 })) + '</span><span class="rev-area">' + esc(l.areas[q.area].name) + '</span><span class="rev-mark ' + (ok ? 'ok' : 'no') + '">' + esc(ok ? u.okMark : u.noMark) + '</span></div>'
        + head
        + '<p class="rev-line' + (ok ? ' ans' : ' pick-wrong') + '"><b>' + esc(u.yourPick) + '</b><span lang="ko">' + esc(yourTxt) + '</span></p>'
        + (ok ? '' : '<p class="rev-line ans"><b>' + esc(u.rightPick) + '</b><span lang="ko">' + esc(rightTxt) + '</span></p>')
        + '<p class="rev-exp">' + esc(q.explain) + '</p>'
        + '</div>';
    }).join('');
    var review = '<div class="card"><h3 class="sec-head">' + esc(u.secReview) + '</h3><div class="review">' + rev + '</div></div>';

    var dirText = band.next;
    if (s.weak.length) dirText += ' · ' + u.copyWeak + ': ' + s.weak.map(function (k) { return l.areas[k].name; }).join(', ');
    return '<div class="fade-in">' + hero
      + flowCardHTML('l', u, lang, dirText)
      + '<div class="res-grid">' + radarCard + '</div>'
      + (advice ? '<div class="res-body">' + advice + '</div>' : '')
      + '<div class="res-body">' + review + '</div>'
      + ctaHTML('l', u, lang)
      + couponCardHTML('l', u, lang)
      + '<p class="disclaimer">' + esc(u.disclaimerL) + '</p>'
      + '</div>';
  }

  function renderLevel() {
    var p = state.level;
    el('levelIntro').hidden = p.screen !== 'intro';
    el('levelQuiz').hidden = p.screen !== 'quiz';
    el('levelResult').hidden = p.screen !== 'result';
    if (p.screen === 'intro') el('levelIntro').innerHTML = levelIntroHTML();
    else if (p.screen === 'quiz') el('levelQuiz').innerHTML = levelQuizHTML();
    else el('levelResult').innerHTML = levelResultHTML();
    bindLevel();
  }

  function bindLevel() {
    var p = state.level;
    var start = el('lStart');
    if (start) start.addEventListener('click', function () { p.screen = 'quiz'; p.idx = 0; renderLevel(); scrollToEl(el('panel-level')); });
    var prev = el('lPrev');
    if (prev) prev.addEventListener('click', function () { if (p.idx > 0) { p.idx--; renderLevel(); } });
    Array.prototype.forEach.call(document.querySelectorAll('#levelQuiz .opt'), function (btn) {
      btn.addEventListener('click', function () {
        if (p.busy) return;
        var d = parseInt(btn.getAttribute('data-d'), 10);
        p.answers[p.idx] = d; p.busy = true;
        btn.classList.add('is-picked');
        setTimeout(function () {
          p.busy = false;
          if (p.idx < N - 1) { p.idx++; renderLevel(); }
          else { p.screen = 'result'; renderLevel(); scrollToEl(el('panel-level')); }
        }, 200);
      });
    });
    bindResultActions('l', levelCopyText, renderLevelCard, function () { state.level = { screen: 'intro', idx: 0, answers: blank(), busy: false }; renderLevel(); scrollToEl(el('panel-level')); });
    bindCouponCopy('l');
  }

  /* ---------------- copy / download / retry bindings ---------------- */
  function bindResultActions(prefix, getCopyText, drawFn, onRetry) {
    var copyBtn = el(prefix + 'Copy');
    if (copyBtn) copyBtn.addEventListener('click', function () {
      copyToClipboard(getCopyText()).then(function () {
        toast(U().copied);
        var sp = copyBtn.querySelector('span');
        if (sp && !copyBtn.dataset.orig) { copyBtn.dataset.orig = sp.textContent; }
        copyBtn.classList.add('ok');
        if (sp) sp.textContent = U().copied;
        clearTimeout(copyBtn._t);
        copyBtn._t = setTimeout(function () { copyBtn.classList.remove('ok'); if (sp && copyBtn.dataset.orig) sp.textContent = copyBtn.dataset.orig; copyBtn.dataset.orig = ''; }, 2200);
      }).catch(function () { toast(U().copyFail); });
    });
    var dlBtn = el(prefix + 'Dl');
    if (dlBtn) dlBtn.addEventListener('click', function () {
      if (dlBtn.disabled) return;
      var sp = dlBtn.querySelector('span');
      dlBtn.disabled = true; dlBtn.classList.add('ok');
      var orig = sp ? sp.textContent : '';
      if (sp) sp.textContent = U().dlWorking;
      drawFn().then(function (res) { downloadCanvas(res.canvas, res.filename); })
        .catch(function (e) { toast('⚠︎ ' + (e && e.message ? e.message : 'error')); })
        .then(function () { dlBtn.disabled = false; dlBtn.classList.remove('ok'); if (sp) sp.textContent = orig; });
    });
    var retryBtn = el(prefix + 'Retry');
    if (retryBtn) retryBtn.addEventListener('click', onRetry);
  }

  function copyToClipboard(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).catch(function () { return legacyCopy(text); });
    }
    return legacyCopy(text);
  }
  function legacyCopy(text) {
    return new Promise(function (resolve, reject) {
      try {
        var ta = document.createElement('textarea');
        ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.top = '-1000px'; ta.style.opacity = '0';
        document.body.appendChild(ta); ta.focus(); ta.select();
        var ok = document.execCommand('copy');
        document.body.removeChild(ta);
        ok ? resolve() : reject(new Error('copy failed'));
      } catch (e) { reject(e); }
    });
  }

  function copyTexts() {
    var l = L(), u = U(), lang = state.lang;
    var out = { p: '', l: '' };
    /* persona */
    var r = computePersona(state.persona.answers), types = l.types, lines = [];
    lines.push('[' + u.copyTitleP + ']');
    if (r.kind === 'single') {
      lines.push(u.copyType + ': ' + u.typeWord + ' ' + r.topTypes[0] + ' ' + types[r.topTypes[0]].name + ' (' + fmt(u.pts, { n: r.points[r.topTypes[0]] }) + ', ' + r.counts[r.topTypes[0]] + '/10)');
      if (r.secondary) lines.push(u.copySecondary + ': ' + types[r.secondary].name + ' (' + fmt(u.pts, { n: r.points[r.secondary] }) + ')');
    } else if (r.kind === 'composite') {
      lines.push(u.copyType + ': ' + u.compositeWord + ' — ' + types[r.topTypes[0]].name + ' × ' + types[r.topTypes[1]].name + ' (' + fmt(u.pts, { n: r.points[r.topTypes[0]] }) + ' × ' + fmt(u.pts, { n: r.points[r.topTypes[1]] }) + ')');
    } else {
      lines.push(u.copyType + ': ' + u.balancedWord);
    }
    lines.push(u.copyAnswers + ': ' + r.answers.join(''));
    lines.push(u.copyAxes + ': ' + AXIS_KEYS.map(function (k) { return l.axes[k] + ' ' + r.axes[k]; }).join(' · '));
    if (r.kind === 'single') {
      var t = types[r.topTypes[0]];
      lines.push(u.copyStrong + ': ' + t.strengths.slice(0, 2).join(' / '));
      lines.push(u.copyCaution + ': ' + t.cautions.slice(0, 2).join(' / '));
      lines.push(u.copyTrack + ': ' + t.classDir[0]);
    } else if (r.kind === 'composite') {
      var a = types[r.topTypes[0]], b = types[r.topTypes[1]];
      lines.push(u.copyStrong + ': ' + [a.strengths[0], b.strengths[0]].join(' / '));
      lines.push(u.copyCaution + ': ' + [a.cautions[0], b.cautions[0]].join(' / '));
      lines.push(u.copyTrack + ': ' + a.classDir[0]);
    } else {
      lines.push(u.copyTrack + ': ' + r.topTypes.map(function (k) { return types[k].classDir[0]; }).join(' / '));
    }
    lines.push('https://withmatekorean.com/test/?lang=' + encodeURIComponent(lang));
    out.p = lines.join('\n');
    /* level */
    var s = computeLevel(state.level.answers), ll = [];
    ll.push('[' + u.copyTitleL + ']');
    ll.push(u.copyBand + ': ' + l.bands[s.band].name + ' (' + s.total + '/100)');
    ll.push(u.copyAreas + ': ' + LEVEL_KEYS.map(function (k) { return l.areas[k].name + ' ' + scoreOf(s, k); }).join(' · '));
    if (s.strong.length) ll.push(u.copyStrong + ': ' + s.strong.map(function (k) { return l.areas[k].name; }).join(', '));
    if (s.weak.length) {
      ll.push(u.copyWeak + ': ' + s.weak.map(function (k) { return l.areas[k].name; }).join(', '));
      ll.push(u.copyTip + ': ' + s.weak.map(function (k) { return l.areas[k].weakTip; }).join(' '));
    }
    ll.push('https://withmatekorean.com/test/?lang=' + encodeURIComponent(lang) + '&tab=level');
    out.l = ll.join('\n');
    return out;
  }
  function personaCopyText() { return copyTexts().p; }
  function levelCopyText() { return copyTexts().l; }

  /* =====================================================================
     CANVAS RESULT CARDS (1080 × 1350 PNG)
     ===================================================================== */
  var imgCache = {};
  function loadImg(src) {
    if (imgCache[src]) return imgCache[src];
    imgCache[src] = new Promise(function (resolve, reject) {
      var im = new Image();
      im.onload = function () { resolve(im); };
      im.onerror = function () { reject(new Error('image load failed: ' + src)); };
      im.src = src;
    });
    return imgCache[src];
  }
  function roundRect(ctx, x, y, w, h, r) {
    r = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }
  function wrapLines(ctx, text, maxW) {
    var out = [], line = '';
    var tokens = String(text).split(/(\s+)/);
    function flush() { if (line.trim() !== '') out.push(line.replace(/\s+$/, '')); line = ''; }
    for (var i = 0; i < tokens.length; i++) {
      var tk = tokens[i];
      if (tk === '') continue;
      if (/^\s+$/.test(tk)) { if (line !== '') line += ' '; continue; }
      var test = line + tk;
      if (ctx.measureText(test).width <= maxW) { line = test; continue; }
      if (line.trim() !== '') flush();
      // token longer than a line -> break by character
      if (ctx.measureText(tk).width > maxW) {
        var cur = '';
        for (var j = 0; j < tk.length; j++) {
          var ch = tk.charAt(j);
          if (cur !== '' && ctx.measureText(cur + ch).width > maxW) { out.push(cur); cur = ch; }
          else cur += ch;
        }
        line = cur;
      } else {
        line = tk;
      }
    }
    if (line.trim() !== '') out.push(line.replace(/\s+$/, ''));
    return out;
  }
  function fitFont(ctx, text, weight, maxSize, minSize, maxW) {
    var size = maxSize;
    while (size > minSize) {
      ctx.font = weight + ' ' + size + 'px ' + FONT_STACK;
      if (ctx.measureText(text).width <= maxW) break;
      size -= 2;
    }
    ctx.font = weight + ' ' + size + 'px ' + FONT_STACK;
    return size;
  }
  // draw wrapped text; returns bottom y (baseline of last line) and line count
  function drawPara(ctx, text, x, y, o) {
    ctx.font = (o.weight || 600) + ' ' + (o.size || 28) + 'px ' + FONT_STACK;
    ctx.fillStyle = o.color || '#141816';
    ctx.textAlign = o.align || 'left';
    ctx.textBaseline = 'alphabetic';
    var lh = o.lh || (o.size * 1.34);
    var lines = wrapLines(ctx, text, o.maxW);
    if (o.maxLines && lines.length > o.maxLines) {
      lines = lines.slice(0, o.maxLines);
      var last = lines[o.maxLines - 1];
      while (last.length > 1 && ctx.measureText(last + '…').width > o.maxW) last = last.slice(0, -1);
      lines[o.maxLines - 1] = last + '…';
    }
    for (var i = 0; i < lines.length; i++) ctx.fillText(lines[i], x, y + i * lh);
    return y + (lines.length - 1) * lh;
  }
  function circleBadge(ctx, x, y, r, fill, label, color, fsize) {
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fillStyle = fill; ctx.fill();
    ctx.fillStyle = color || '#fff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.font = '800 ' + (fsize || r * 0.95) + 'px ' + FONT_STACK;
    ctx.fillText(label, x, y + 1);
    ctx.textBaseline = 'alphabetic';
  }
  function drawRadarCanvas(ctx, cx, cy, R, vals, labels, o) {
    o = o || {};
    var n = 5, i;
    function pt(idx, r) { var a = (-90 + idx * 72) * Math.PI / 180; return [cx + Math.cos(a) * r, cy + Math.sin(a) * r]; }
    [0.25, 0.5, 0.75, 1].forEach(function (k) {
      ctx.beginPath();
      for (i = 0; i < n; i++) { var p = pt(i, R * k); if (i === 0) ctx.moveTo(p[0], p[1]); else ctx.lineTo(p[0], p[1]); }
      ctx.closePath();
      ctx.strokeStyle = k === 1 ? 'rgba(22,63,51,.32)' : 'rgba(22,63,51,.14)';
      ctx.lineWidth = k === 1 ? 2.5 : 1.6;
      ctx.stroke();
    });
    for (i = 0; i < n; i++) {
      var e = pt(i, R); ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(e[0], e[1]);
      ctx.strokeStyle = 'rgba(22,63,51,.14)'; ctx.lineWidth = 1.6; ctx.stroke();
    }
    ctx.beginPath();
    for (i = 0; i < n; i++) { var v = pt(i, R * Math.max(0.06, vals[i]) / 100); if (i === 0) ctx.moveTo(v[0], v[1]); else ctx.lineTo(v[0], v[1]); }
    ctx.closePath(); ctx.fillStyle = 'rgba(22,63,51,.18)'; ctx.fill();
    ctx.strokeStyle = '#163F33'; ctx.lineWidth = 4.5; ctx.lineJoin = 'round'; ctx.stroke();
    for (i = 0; i < n; i++) {
      var d = pt(i, R * Math.max(0.06, vals[i]) / 100);
      ctx.beginPath(); ctx.arc(d[0], d[1], 7.5, 0, Math.PI * 2); ctx.fillStyle = '#163F33'; ctx.fill();
      ctx.strokeStyle = '#fff'; ctx.lineWidth = 3; ctx.stroke();
    }
    var ls = o.labelSize || 23, vs = o.valSize || 20, lh = ls * 1.08;
    var rightLimit = o.rightLimit || 1024, leftLimit = o.leftLimit || 60;
    for (i = 0; i < n; i++) {
      var a = (-90 + i * 72) * Math.PI / 180, c = Math.cos(a), sn = Math.sin(a);
      var lp = pt(i, R + (o.pad || 30));
      var align = c > 0.3 ? 'left' : (c < -0.3 ? 'right' : 'center');
      var x = lp[0] + (c > 0.3 ? 4 : (c < -0.3 ? -4 : 0));
      var y = lp[1] + (i === 0 ? -12 : (sn > 0.5 ? 18 : 0));
      var maxW = 260;
      if (c > 0.3) maxW = Math.max(70, rightLimit - x - 8);
      else if (c < -0.3) maxW = Math.max(70, x - leftLimit - 8);
      var lines = splitLabel(labels[i], ls, maxW);
      if (lines.length > 1 && sn < 0.5) y -= (lines.length - 1) * lh / 2;
      ctx.textAlign = align;
      ctx.fillStyle = '#163F33'; ctx.font = '800 ' + ls + 'px ' + FONT_STACK;
      for (var li = 0; li < lines.length; li++) ctx.fillText(lines[li], x, y + li * lh);
      ctx.fillStyle = '#94743A'; ctx.font = '800 ' + vs + 'px ' + FONT_STACK;
      ctx.fillText(String(vals[i]), x, y + (lines.length - 1) * lh + ls * 0.86 + (lines.length > 1 ? 4 : 0));
    }
    ctx.textAlign = 'left';
  }
  function cardChrome(ctx, pill) {
    var W = 1080, H = 1350;
    ctx.fillStyle = '#F7F5F0'; ctx.fillRect(0, 0, W, H);
    ctx.beginPath(); ctx.arc(1010, 20, 300, 0, Math.PI * 2); ctx.fillStyle = 'rgba(227,235,227,.85)'; ctx.fill();
    ctx.beginPath(); ctx.arc(20, 1330, 260, 0, Math.PI * 2); ctx.fillStyle = 'rgba(239,226,198,.5)'; ctx.fill();
    // top-right pill
    ctx.font = '700 22px ' + FONT_STACK;
    var tw = ctx.measureText(pill).width;
    var pw = tw + 44, px = 1024 - pw, py = 52;
    roundRect(ctx, px, py, pw, 48, 24); ctx.strokeStyle = 'rgba(22,63,51,.35)'; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = '#163F33'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(pill, px + pw / 2, py + 25);
    ctx.textBaseline = 'alphabetic'; ctx.textAlign = 'left';
  }
  function cardFooter(ctx, u, y, h) {
    y = (y === undefined) ? 1150 : y; h = h || 100;
    var g = ctx.createLinearGradient(56, 0, 1024, 0); g.addColorStop(0, '#1E5445'); g.addColorStop(1, '#0E2B23');
    roundRect(ctx, 56, y, 968, h, Math.min(30, h / 3)); ctx.fillStyle = g; ctx.fill();
    ctx.fillStyle = '#fff'; ctx.textAlign = 'left'; ctx.font = '800 ' + Math.round(h * 0.31) + 'px ' + FONT_STACK;
    ctx.fillText('withmatekorean.com/test', 96, y + h * 0.63);
    ctx.fillStyle = '#D9C08D'; ctx.textAlign = 'right'; ctx.font = '700 ' + Math.round(h * 0.24) + 'px ' + FONT_STACK;
    ctx.fillText('@withmate__korean', 1004, y + h * 0.62);
    ctx.textAlign = 'left';
  }
  function canvasFontScale(lang) { return (lang === 'en' || lang === 'vi') ? 1 : 1; }

  function ensureFonts(sample) {
    if (!document.fonts || !document.fonts.load) return Promise.resolve();
    var sample = sample || '가나다 ABC';
    var jobs = [
      document.fonts.load('800 40px "Pretendard Variable"', sample),
      document.fonts.load('700 40px "Pretendard Variable"', sample),
      document.fonts.load('600 40px "Pretendard Variable"', sample),
      document.fonts.load('800 40px "Noto Sans KR"', sample),
      document.fonts.load('700 40px "Noto Sans TC"', sample),
      document.fonts.load('700 40px "Noto Sans SC"', sample),
      document.fonts.load('700 40px "Noto Sans JP"', sample),
      document.fonts.load('700 40px "Noto Sans"', sample)
    ];
    return Promise.all(jobs.map(function (p) { return p.catch(function () { return null; }); }));
  }

  function renderPersonaCard() {
    var l = L(), u = U(), types = l.types, lang = state.lang;
    var r = computePersona(state.persona.answers);
    var sample = (types[r.topTypes[0]].name || '') + (types[r.topTypes[0]].tagline || '') + u.disclaimerP;
    return ensureFonts(sample).then(function () {
      var imgSrcs = r.topTypes.map(function (k) { return CHAR[k]; });
      return Promise.all([loadImg('assets/brand-logo.webp')].concat(imgSrcs.map(loadImg)));
    }).then(function (imgs) {
      var logo = imgs[0], chars = imgs.slice(1);
      var canvas = document.createElement('canvas'); canvas.width = 1080; canvas.height = 1350;
      var ctx = canvas.getContext('2d');
      var W = 1080, H = 1350;
      cardChrome(ctx, 'withmatekorean.com/test');
      // logo
      ctx.drawImage(logo, 56, 40, 68 * 520 / 248, 68);

      /* ---- hero ---- */
      roundRect(ctx, 56, 128, 968, 318, 40); ctx.fillStyle = '#E3EBE3'; ctx.fill();
      var heroX = 98, heroY = 178;
      var heroMaxW = r.topTypes.length === 1 ? 600 : (r.topTypes.length === 2 ? 480 : 450);
      var badgeLabel = r.kind === 'single' ? (u.typeWord + ' ' + r.topTypes[0]) : (r.kind === 'composite' ? (u.compositeWord + ' · ' + u.typeWord + ' ' + r.topTypes[0] + ' × ' + r.topTypes[1]) : u.balancedWord);
      ctx.font = '800 24px ' + FONT_STACK; ctx.fillStyle = '#94743A'; ctx.textAlign = 'left';
      ctx.fillText(badgeLabel, heroX, heroY);
      heroY += 26;
      // name
      var name;
      if (r.kind === 'single') name = types[r.topTypes[0]].name;
      else if (r.kind === 'composite') name = types[r.topTypes[0]].name + ' × ' + types[r.topTypes[1]].name;
      else name = u.balancedWord;
      var nsize = 80;
      // shrink single-line first, else wrap at 60
      ctx.font = '800 80px ' + FONT_STACK;
      if (ctx.measureText(name).width > heroMaxW) {
        nsize = fitFont(ctx, name, '800', 80, 44, heroMaxW);
      }
      var nameLines = wrapLines(ctx, name, heroMaxW);
      nsize = Math.min(nsize, 80);
      ctx.font = '800 ' + nsize + 'px ' + FONT_STACK; ctx.fillStyle = '#0E2B23';
      if (nameLines.length > 1) {
        // re-measure per line to avoid overflow on 2nd line
        nsize = Math.min(nsize, 60);
        ctx.font = '800 ' + nsize + 'px ' + FONT_STACK;
        nameLines = wrapLines(ctx, name, heroMaxW);
      }
      var nlh = nsize * 1.1;
      nameLines.forEach(function (ln, i) { ctx.fillText(ln, heroX, heroY + nsize * 0.86 + i * nlh); });
      heroY += nsize * 0.86 + (nameLines.length - 1) * nlh + 32;
      // sub (english subtitle)
      var sub = '';
      if (r.kind === 'single') { var t0 = types[r.topTypes[0]]; if (t0.sub && String(t0.sub).toLowerCase() !== String(t0.name).toLowerCase()) sub = t0.sub; }
      if (sub) {
        ctx.font = '800 22px ' + FONT_STACK; ctx.fillStyle = '#163F33';
        ctx.fillText(sub, heroX, heroY + 2);
        heroY += 40;
      }
      // tagline
      var tag = '';
      if (r.kind === 'single') tag = types[r.topTypes[0]].tagline;
      else if (r.kind === 'composite') tag = types[r.topTypes[0]].tagline;
      if (tag) {
        var bottom = drawPara(ctx, tag, heroX, heroY + 14, { size: 27, weight: 600, color: '#2B3A33', maxW: heroMaxW, lh: 36, maxLines: 2 });
        heroY = bottom + 8;
      }
      if (r.kind === 'single' && r.secondary) {
        drawPara(ctx, fmt(u.secondaryFmt, { name: types[r.secondary].name, score: r.points[r.secondary] }), heroX, heroY + 26, { size: 21, weight: 700, color: '#5C6560', maxW: heroMaxW, lh: 28, maxLines: 1 });
      }
      // characters
      if (chars.length === 1) {
        var ch = 296, cw = ch * chars[0].width / chars[0].height;
        ctx.drawImage(chars[0], 1024 - cw - 20, 128 + 318 - ch - 8, cw, ch);
      } else if (chars.length === 2) {
        var ch2 = 232, cw2a = ch2 * chars[0].width / chars[0].height, cw2b = ch2 * chars[1].width / chars[1].height;
        var tot2 = cw2a + cw2b - 30, x2 = 1024 - 24 - tot2;
        ctx.drawImage(chars[0], x2, 128 + 318 - ch2 - 8, cw2a, ch2);
        ctx.drawImage(chars[1], x2 + cw2a - 30, 128 + 318 - ch2 - 8, cw2b, ch2);
      } else {
        var ch3 = 168, x3 = 1024 - 30;
        for (var ci = chars.length - 1; ci >= 0; ci--) {
          var cw3 = ch3 * chars[ci].width / chars[ci].height;
          x3 -= cw3 - 18;
          ctx.drawImage(chars[ci], x3, 128 + 318 - ch3 - 8, cw3, ch3);
        }
      }

      /* ---- bars ---- */
      roundRect(ctx, 56, 462, 968, 258, 34); ctx.fillStyle = '#FFFFFF'; ctx.fill();
      ctx.strokeStyle = 'rgba(20,24,22,.08)'; ctx.lineWidth = 2; ctx.stroke();
      TYPES.forEach(function (k, i) {
        var y = 522 + i * 50;
        var on = r.topTypes.indexOf(k) >= 0;
        ctx.globalAlpha = r.points[k] === 0 ? .55 : 1;
        circleBadge(ctx, 112, y - 8, 21, TYPE_COLOR[k], k, '#fff', 22);
        ctx.fillStyle = '#141816'; ctx.textAlign = 'left';
        fitFont(ctx, types[k].name, on ? '800' : '700', 26, 18, 328);
        ctx.fillText(types[k].name, 148, y + 1);
        // track
        roundRect(ctx, 494, y - 15, 300, 14, 7); ctx.fillStyle = '#EFECE4'; ctx.fill();
        if (r.points[k] > 0) { roundRect(ctx, 494, y - 15, Math.max(14, 300 * r.points[k] / 100), 14, 7); ctx.fillStyle = TYPE_COLOR[k]; ctx.fill(); }
        ctx.fillStyle = on ? '#94743A' : '#163F33'; ctx.textAlign = 'right'; ctx.font = '800 25px ' + FONT_STACK;
        ctx.fillText(fmt(u.pts, { n: r.points[k] }), 1000, y + 1);
        ctx.globalAlpha = 1;
      });

      /* ---- radar + focus / strengths ---- */
      var axisVals = AXIS_KEYS.map(function (k) { return r.axes[k]; });
      var axisLabels = AXIS_KEYS.map(function (k) { return l.axes[k]; });
      drawRadarCanvas(ctx, 286, 938, 134, axisVals, axisLabels, { labelSize: 22, valSize: 19, pad: 28, rightLimit: 592, leftLimit: 62 });

      var rx = 600, ry = 786;
      // focus
      var focus = '';
      if (r.kind === 'single') focus = types[r.topTypes[0]].focus;
      else if (r.kind === 'composite') focus = l.pairs[r.topTypes[0] + '+' + r.topTypes[1]].tip;
      else focus = '';
      if (focus) {
        ctx.fillStyle = '#94743A'; ctx.font = '800 20px ' + FONT_STACK; ctx.textAlign = 'left';
        ctx.fillText(r.kind === 'composite' ? 'TIP' : u.secCore, rx, ry);
        var fb = drawPara(ctx, focus, rx, ry + 44, { size: 30, weight: 800, color: '#0E2B23', maxW: 424, lh: 39, maxLines: 3 });
        ry = fb + 58;
      }
      // strengths (first two)
      ctx.fillStyle = '#94743A'; ctx.font = '800 20px ' + FONT_STACK;
      ctx.fillText(u.secStrength, rx, ry);
      ry += 36;
      var st = [];
      if (r.kind === 'single') st = types[r.topTypes[0]].strengths.slice(0, 2);
      else if (r.kind === 'composite') st = [types[r.topTypes[0]].strengths[0], types[r.topTypes[1]].strengths[0]];
      else st = r.topTypes.map(function (k) { return types[k].strengths[0]; }).slice(0, 2);
      st.forEach(function (s) {
        ctx.beginPath(); ctx.arc(rx + 7, ry + 10, 6, 0, Math.PI * 2); ctx.fillStyle = '#B89758'; ctx.fill();
        var b = drawPara(ctx, s, rx + 24, ry + 18, { size: 22, weight: 600, color: '#2B3A33', maxW: 396, lh: 29, maxLines: 2 });
        ry = b + 26;
        if (ry > 1100) ry = 1100;
      });

      cardFooter(ctx, u);
      var db = drawPara(ctx, u.disclaimerP, W / 2, 1298, { size: 18, weight: 500, color: '#5C6560', maxW: 900, lh: 25, maxLines: 2, align: 'center' });

      var tag = r.kind === 'single' ? r.topTypes[0] : (r.kind === 'composite' ? r.topTypes.join('') : 'balanced');
      return { canvas: canvas, filename: 'withmate-korean-personality-' + tag + '-' + lang + '.png' };
    });
  }

  function renderLevelCard() {
    var l = L(), u = U(), lang = state.lang;
    var s = computeLevel(state.level.answers);
    var band = l.bands[s.band];
    var sample = band.name + band.note + u.disclaimerL;
    return ensureFonts(sample).then(function () {
      return loadImg('assets/brand-logo.webp');
    }).then(function (logo) {
      var canvas = document.createElement('canvas'); canvas.width = 1080; canvas.height = 1350;
      var ctx = canvas.getContext('2d');
      var W = 1080;
      cardChrome(ctx, 'withmatekorean.com/test');
      ctx.drawImage(logo, 56, 40, 68 * 520 / 248, 68);

      /* hero: 136..386 */
      var g = ctx.createLinearGradient(56, 136, 1024, 386); g.addColorStop(0, '#1E5445'); g.addColorStop(.55, '#163F33'); g.addColorStop(1, '#0C2A22');
      roundRect(ctx, 56, 136, 968, 250, 40); ctx.fillStyle = g; ctx.fill();
      ctx.fillStyle = '#D9C08D'; ctx.font = '800 21px ' + FONT_STACK; ctx.textAlign = 'left';
      ctx.fillText(u.resLevelEyebrow, 98, 182);
      var bb = drawPara(ctx, band.name, 98, 246, { size: 50, weight: 800, color: '#FFFFFF', maxW: 884, lh: 56, maxLines: 2 });
      var sy = 366;
      ctx.textAlign = 'left'; ctx.fillStyle = '#FFFFFF'; ctx.font = '800 56px ' + FONT_STACK;
      var stw = ctx.measureText(String(s.total)).width;
      ctx.fillText(String(s.total), 98, sy);
      ctx.fillStyle = 'rgba(255,255,255,.78)'; ctx.font = '700 24px ' + FONT_STACK;
      ctx.fillText(u.ptUnit + ' / 100 · ' + u.totalLabel, 98 + stw + 12, sy - 3);

      /* note + next: 398..560 */
      roundRect(ctx, 56, 398, 968, 162, 32); ctx.fillStyle = '#FFFFFF'; ctx.fill();
      ctx.strokeStyle = 'rgba(20,24,22,.08)'; ctx.lineWidth = 2; ctx.stroke();
      drawPara(ctx, band.note, 96, 440, { size: 23, weight: 600, color: '#2B3A33', maxW: 884, lh: 30, maxLines: 2 });
      roundRect(ctx, 88, 486, 904, 54, 16); ctx.fillStyle = '#F6EFDF'; ctx.fill();
      ctx.strokeStyle = 'rgba(184,151,88,.4)'; ctx.lineWidth = 2; ctx.stroke();
      drawPara(ctx, band.next, 110, 521, { size: 21, weight: 700, color: '#5A4420', maxW: 860, lh: 26, maxLines: 1 });

      /* radar + areas: 572..992 */
      roundRect(ctx, 56, 572, 968, 420, 32); ctx.fillStyle = '#FFFFFF'; ctx.fill();
      ctx.strokeStyle = 'rgba(20,24,22,.08)'; ctx.lineWidth = 2; ctx.stroke();
      var vals = LEVEL_KEYS.map(function (k) { return scoreOf(s, k); });
      var labels = LEVEL_KEYS.map(function (k) { return l.areas[k].name; });
      drawRadarCanvas(ctx, 282, 790, 108, vals, labels, { labelSize: 20, valSize: 17, pad: 24, rightLimit: 600, leftLimit: 62 });
      LEVEL_KEYS.forEach(function (k, i) {
        var sc = scoreOf(s, k), y = 646 + i * 70;
        var weak = s.weak.indexOf(k) >= 0;
        ctx.textAlign = 'left'; ctx.fillStyle = '#141816'; ctx.font = '800 23px ' + FONT_STACK;
        ctx.fillText(l.areas[k].name, 606, y);
        ctx.textAlign = 'right'; ctx.fillStyle = weak ? '#B4442A' : '#163F33'; ctx.font = '800 23px ' + FONT_STACK;
        ctx.fillText(String(sc), 1000, y);
        roundRect(ctx, 606, y + 13, 394, 12, 6); ctx.fillStyle = '#EFECE4'; ctx.fill();
        if (sc > 0) { roundRect(ctx, 606, y + 13, Math.max(12, 394 * sc / 100), 12, 6); ctx.fillStyle = weak ? '#B4442A' : '#1E5445'; ctx.fill(); }
      });

      /* advice boxes: 1004..1192 */
      var boxes = [];
      if (s.strong.length) boxes.push({ kind: 'good', keys: s.strong });
      if (s.weak.length) boxes.push({ kind: 'warn', keys: s.weak });
      if (boxes.length) {
        var bw = boxes.length === 1 ? 968 : 476, gap = 16, by = 1004, bh = 188;
        boxes.forEach(function (b, idx) {
          var x = 56 + idx * (bw + gap);
          roundRect(ctx, x, by, bw, bh, 26);
          ctx.fillStyle = b.kind === 'good' ? '#EDF2EC' : '#FBF1EC'; ctx.fill();
          ctx.strokeStyle = b.kind === 'good' ? 'rgba(22,63,51,.12)' : 'rgba(180,68,42,.24)'; ctx.lineWidth = 2; ctx.stroke();
          var tx = x + 26, tw = bw - 52, ty = by + 38;
          ctx.textAlign = 'left'; ctx.fillStyle = b.kind === 'good' ? '#94743A' : '#B4442A'; ctx.font = '800 19px ' + FONT_STACK;
          ctx.fillText(b.kind === 'good' ? u.secStrong : u.secWeak, tx, ty);
          ty += 34;
          var names = b.keys.map(function (k) { return l.areas[k].name; }).join(' · ');
          var oneBox = boxes.length === 1;
          var nEnd = drawPara(ctx, names, tx, ty, { size: oneBox ? 22 : 26, weight: 800, color: '#0E2B23', maxW: tw, lh: oneBox ? 27 : 30, maxLines: oneBox ? 2 : 1 });
          ty = nEnd + (oneBox ? 24 : 26);
          var tipKey = b.kind === 'good' ? 'strongTip' : 'weakTip';
          var tip = b.keys.map(function (k) { return l.areas[k][tipKey]; }).join(' ');
          drawPara(ctx, tip, tx, ty, { size: oneBox ? 18 : 19, weight: 600, color: '#2B3A33', maxW: tw, lh: oneBox ? 23 : 24, maxLines: oneBox ? 2 : 3 });
        });
      }

      cardFooter(ctx, u, 1206, 84);
      drawPara(ctx, u.disclaimerL, W / 2, 1318, { size: 17, weight: 500, color: '#5C6560', maxW: 900, lh: 22, maxLines: 2, align: 'center' });

      return { canvas: canvas, filename: 'withmate-korean-level-' + s.band + '-' + lang + '.png' };
    });
  }

  function downloadCanvas(canvas, filename) {
    function save(url, revoke) {
      var a = document.createElement('a');
      a.href = url; a.download = filename; a.rel = 'noopener';
      document.body.appendChild(a); a.click(); document.body.removeChild(a);
      if (revoke) setTimeout(function () { try { URL.revokeObjectURL(url); } catch (e) {} }, 4000);
    }
    return new Promise(function (resolve, reject) {
      try {
        if (canvas.toBlob) {
          canvas.toBlob(function (blob) {
            if (!blob) { reject(new Error('toBlob failed')); return; }
            save(URL.createObjectURL(blob), true); resolve();
          }, 'image/png');
        } else {
          save(canvas.toDataURL('image/png'), false); resolve();
        }
      } catch (e) { reject(e); }
    });
  }

  /* ---------------- tabs & language ---------------- */
  function setTab(tab, doScroll) {
    state.tab = tab;
    el('panel-persona').hidden = tab !== 'persona';
    el('panel-level').hidden = tab !== 'level';
    el('tabPersona').setAttribute('aria-selected', tab === 'persona' ? 'true' : 'false');
    el('tabLevel').setAttribute('aria-selected', tab === 'level' ? 'true' : 'false');
    updateURL();
    if (doScroll) scrollToEl(el(tab === 'persona' ? 'panel-persona' : 'panel-level'));
  }

  function updateURL() {
    try {
      var p = new URLSearchParams(location.search);
      p.set('lang', state.lang);
      if (state.tab === 'level') p.set('tab', 'level'); else p.delete('tab');
      var qs = p.toString();
      history.replaceState(null, '', location.pathname + (qs ? '?' + qs : '') + location.hash);
    } catch (e) { /* ignore */ }
  }

  function setLang(lang, remember) {
    if (!window.WM_LANGS[lang]) lang = 'en';
    state.lang = lang;
    if (remember !== false) { try { localStorage.setItem('wm_lang', lang); } catch (e) {} }
    applyStatic();
    renderPersona();
    renderLevel();
    updateURL();
  }

  function detectLang() {
    var list = (navigator.languages && navigator.languages.length) ? navigator.languages : [navigator.language || 'en'];
    for (var i = 0; i < list.length; i++) {
      var s = String(list[i]).toLowerCase();
      if (s.indexOf('zh') === 0) return /(tw|hk|mo|hant)/.test(s) ? 'zh-Hant' : 'zh-Hans';
      if (s.indexOf('ko') === 0) return 'ko';
      if (s.indexOf('ja') === 0) return 'ja';
      if (s.indexOf('vi') === 0) return 'vi';
      if (s.indexOf('en') === 0) return 'en';
    }
    return 'en';
  }

  function bindGlobals() {
    Array.prototype.forEach.call(document.querySelectorAll('.tab'), function (b) {
      b.addEventListener('click', function () { setTab(b.getAttribute('data-tab'), true); });
    });
    var langBtn = el('langBtn'), langMenu = el('langMenu');
    function closeMenu() { langMenu.hidden = true; langBtn.setAttribute('aria-expanded', 'false'); }
    langBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      var open = langMenu.hidden;
      langMenu.hidden = !open;
      langBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    langMenu.addEventListener('click', function (e) {
      var b = e.target && e.target.closest ? e.target.closest('button[data-lang]') : null;
      if (!b) return;
      setLang(b.getAttribute('data-lang'), true);
      closeMenu();
    });
    document.addEventListener('click', function (e) {
      if (!langMenu.hidden && !(e.target.closest && e.target.closest('.lang-dd'))) closeMenu();
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeMenu(); });
  }

  function init() {
    var params = new URLSearchParams(location.search);
    var q = (params.get('lang') || '').trim().toLowerCase();
    var lang = '';
    if (q && LANG_ALIAS[q] && window.WM_LANGS[LANG_ALIAS[q]]) lang = LANG_ALIAS[q];
    if (!lang) { try { var saved = localStorage.getItem('wm_lang'); if (saved && window.WM_LANGS[saved]) lang = saved; } catch (e) {} }
    if (!lang) lang = detectLang();
    if (!window.WM_LANGS[lang]) lang = 'en';
    state.lang = lang;
    state.tab = (params.get('tab') || '').toLowerCase() === 'level' || location.hash === '#level' ? 'level' : 'persona';
    bindGlobals();
    applyStatic();
    setTab(state.tab);
    renderPersona();
    renderLevel();
    updateURL();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();

  // test hooks (used only by automated QA screenshots)
  window.__wmCard = { persona: renderPersonaCard, level: renderLevelCard, computePersona: computePersona, computeLevel: computeLevel };
})();
