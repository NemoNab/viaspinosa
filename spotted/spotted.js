/* Собирает главную раздела и страницу проекта из window.PROJECTS и window.SITE (config.js). */
(function () {
  var P = window.PROJECTS || [], CATS = window.CATS || {}, S = window.SITE || {};
  var me = window.V.person(S, "n");
  var page = document.body.getAttribute("data-page");
  var root = document.getElementById("app");
  var V = window.V, esc = V.esc, tx = V.tx, safe = V.safe, UI = V.UI;
  function ph(r, label, h) { return '<div class="ph" style="aspect-ratio:' + r.replace(":", "/") + (h ? ';height:' + h : '') + '">' + esc(label || r) + '</div>'; }
  function url(p) { return "/spotted/" + p.id + "/"; }
  var stText = V.status(S, "n");

  function top(active) {
    return '<header class="top">' +
      '<a href="/spotted/">' + esc(me.name || "Сергей Потапов") + '</a>' +
      ["a", "d", "pr"].map(function (k) { return '<a href="/spotted/#' + k + '"' + (k === active ? ' class="on"' : '') + '>' + esc(UI(CATS[k])) + '</a>'; }).join("") +
      '<div class="tools"><a href="/spotted/cv/">CV</a>' + (safe(me.channel) ? '<a href="' + esc(me.channel) + '">' + esc(UI("канал")) + ' ↗</a>' : '') +
      V.langSwitch() + '</div></header>';
  }
  var draft = '<div class="draft">' + esc(UI("черновик раздела · тексты и картинки в работе")) + '</div>';

  /* ---------- главная ---------- */
  if (page === "home") {
    var h = [draft, top("")];
    h.push('<div class="cols">');
    /* профиль */
    h.push('<div class="col profile"><div class="stick"><div><div class="meta">' + esc(UI("Профиль")) + '</div><h1>' + tx(me.name || "Сергей Потапов") + '</h1><p>' + tx(me.desc || "") + '</p></div>');
    /* о себе от первого лица: window.ABOUT в projects.js, абзацы через пустую строку */
    var ab = window.ABOUT ? (typeof window.ABOUT === "string" ? window.ABOUT : (window.ABOUT[V.lang] || window.ABOUT.ru)) : "";
    if (ab) h.push('<div class="about">' + tx(ab).split(/\n\s*\n/).map(function (x) { return '<p>' + x + '</p>'; }).join("") + '</div>');
    if (stText) h.push('<div class="status">' + tx(stText) + '</div>');
    h.push('<div class="meta">' + tx(me.city || "") + '</div>');
    h.push('<div class="legend">' + (V.lang === "en" ? '<b>[S]</b> structure: processes, systems, automation<br><b>[C]</b> creative: design and images<br><b>[P]</b> people: PR, events, partnerships' : '<b>[С]</b> структура: процессы, системы, автоматизация<br><b>[К]</b> креатив: дизайн и картинки<br><b>[Л]</b> люди: пиар, события, партнёрства') + '</div>');
    h.push('<div class="pills">' + (safe(me.write) ? '<a class="pill main" href="' + esc(me.write) + '">' + esc(UI("написать")) + ' ↗</a>' : '') +
      '<a class="pill" href="/spotted/cv/">CV</a></div></div></div>');
    /* одна карточка в списке; cls — доп. класс */
    function entry(p, cls) {
      var h = [];
        if (p.short) { h.push('<div class="entry short' + (cls ? ' ' + cls : '') + '"><div class="meta"><i>' + tx(p.title) + '</i>' + (p.year ? ' / ' + esc(p.year) : '') + '</div><p>' + tx(p.line) + '</p><span class="tag">' + esc(p.tags || "") + '</span></div>'); return h.join(""); }
        h.push('<a class="entry' + (cls ? ' ' + cls : '') + '" href="' + url(p) + '">' + (p.cover || p.ph ? V.img(p.cover, p.ph, p.title, null, "(max-width: 900px) 66vw, 20vw") : '') +
          '<div class="meta"><i>' + tx(p.title) + '</i>' + (p.year ? ' / ' + esc(p.year) : '') + '</div>' +
          '<p>' + tx(p.line) + '</p><span class="tag">' + esc(p.tags || "") + (p.demo ? ' · <b class="demo-tag">' + esc(UI("демо")) + '</b>' : '') + '</span></a>');
      return h.join("");
    }
    /* закреплённые: на телефоне идут подряд в начале (p.pin = 1, 2, 3 — по порядку), в колонках на телефоне скрыты */
    var PIN = P.filter(function (p) { return p.pin; }).sort(function (x, y) { return x.pin - y.pin; });
    if (PIN.length) h.push('<div class="col pins"><div class="meta chead">' + esc(UI("главное")) + '</div>' + PIN.map(function (p) { return entry(p); }).join("") + '</div>');
    /* три колонки проектов */
    ["a", "d", "pr"].forEach(function (k) {
      h.push('<div class="col" id="' + k + '"><div class="meta chead">' + esc(CATS[k]) + '</div>');
      P.filter(function (p) { return p.cat === k; }).forEach(function (p) {
        h.push(entry(p, p.pin ? "pinned" : ""));
      });
      h.push('</div>');
    });
    /* канал и контакты */
    h.push('<div class="col side"><div class="stick"><div class="meta">' + esc(UI("Канал и контакты")) + '</div>');
    if (safe(me.channel)) h.push('<a class="entry" href="' + esc(me.channel) + '"><div class="meta"><i>' + esc(UI("незаметные слова")) + '</i></div><p>' + esc(UI("рефлексия и картинки")) + '</p><span class="tag">' + esc(me.channel.replace(/^https?:\/\//, "")) + ' ↗</span></a>');
    h.push('<div class="entry"><div class="meta">CV</div><p><a href="/spotted/cv/">' + esc(V.lang === "en" ? "structure, creative, people →" : "структура, креатив, люди →") + '</a></p></div>');
    h.push('<div class="entry"><div class="meta">' + esc(UI("Контакты")) + '</div><p>' + (safe(me.write) ? '<a href="' + esc(me.write) + '">Telegram ↗</a><br>' : '') + '<a href="mailto:spotted@viaspinosa.art">spotted@viaspinosa.art</a></p></div>');
    h.push('</div></div></div>');
    h.push('<div class="bottom"><a href="/">← viaspinosa.art</a><span>viaspinosa.art / spotted</span><span>' + P.length + ' ' + esc(UI("проектов")) + '</span></div>');
    root.innerHTML = h.join("");
    if (location.hash) { var t = document.getElementById(location.hash.slice(1)); if (t) t.scrollIntoView(); }
  }

  /* ---------- страница проекта ---------- */
  if (page === "project") {
    var id = document.body.getAttribute("data-id") || decodeURIComponent(location.search.replace(/^\?/, "").split("&")[0]);
    var i = -1; P.forEach(function (p, n) { if (p.id === id) i = n; });
    if (i < 0) { root.innerHTML = draft + top("") + '<div class="ptitle"><a class="back" href="/spotted/">← ' + esc(UI("все проекты")) + '</a><h1>' + esc(UI("такого проекта нет")) + '</h1></div>'; return; }
    var p = P[i], PG = P.filter(function (q) { return !q.short; }), nx = PG[(PG.indexOf(p) + 1) % PG.length];
    document.title = String(V.pick(p.title)).replace(/[\[\]]/g, "") + " · " + (me.name || "Сергей Потапов") + " · viaspinosa.art";
    var g = [draft, top(p.cat)];
    g.push('<div class="ptitle"><a class="back" href="/spotted/#' + p.cat + '">← ' + esc(UI("все проекты")) + '</a><h1>' + V.title(p.title) + '</h1>' +
      (p.concept ? '<span class="tag concept">' + esc(UI("концепт, не внедрён")) + '</span>' : '') +
      (p.demo && /^\/spotted\/demo\//.test(p.demo) ? '<div class="pills" style="margin-top:22px"><a class="pill main" href="' + esc(p.demo) + '">' + esc(UI("демо")) + ' →</a></div>' : '') + '</div>');
    g.push('<div class="pmeta"><div>' + esc(UI("Год")) + '<b>' + tx(p.year || "[год]") + '</b></div>' + (p.where === "" ? '' : '<div>' + esc(UI("Где")) + '<b>' + tx(p.where || "[где]") + '</b></div>') +
      (p.role === "" ? '' : '<div>' + esc(UI("Роль")) + '<b>' + tx(p.role || "[роль]") + '</b></div>') + '<div>' + esc(UI("Направление")) + '<b>' + esc(p.tags || "") + '</b></div></div>');
    g.push('<div class="pbody"><div class="theses">');
    /* кейс-рассказ: только «от себя», без задачи и результата — тезисы не показываем */
    var story = !p.task && !p.did && !p.result && (p.voice || p.points);
    /* кейс тезисами: p.points = [{ h, t }] — каждый тезис своим блоком вместо задачи/результата */
    if (p.points) p.points.forEach(function (t, n) { g.push('<div><div class="n">' + (n < 9 ? '0' : '') + (n + 1) + '</div><h3>' + (V.title ? V.title(t.h) : tx(t.h)) + '</h3><p>' + tx(t.t) + '</p></div>'); });
    if (!story) [["Задача", p.task], ["Что я сделал", p.did], ["Результат", p.result]].forEach(function (t, n) {
      g.push('<div><div class="n">0' + (n + 1) + '</div><h3>' + esc(UI(t[0])) + '</h3><p>' + tx(t[1] || "[текст]") + '</p></div>');
    });
    /* ссылки на публикации: p.links = [{ t, u }] */
    var ln = (p.links || []).filter(function (l) { return l && V.safe(l.u); });
    if (ln.length) g.push('<div class="pills plinks">' + ln.map(function (l) { return '<a class="pill" href="' + esc(l.u) + '" target="_blank" rel="noopener">' + tx(l.t || "публикация") + ' ↗</a>'; }).join("") + '</div>');
    /* необязательный блок от первого лица: если поле пустое, его нет */
    if (p.voice) g.push('<div class="voice">' +   /* без подзаголовка «от себя»: голос и так читается по цвету и шрифту */ String(V.pick(p.voice)).split(/\n\s*\n/).map(function (x) { return '<p>' + tx(x) + '</p>'; }).join("") + '</div>');
    g.push('<div class="next">' + esc(UI("следующий проект")) + ': <a href="' + url(nx) + '">' + tx(nx.title) + ' →</a></div></div>');
    /* если у кейса есть карточки и нет картинок — карточки встают на место галереи, крупнее */
    var side = !!(p.cards && p.cards.length && !(p.images && p.images.length));
    /* карточки коллабораций: p.cards = [{ h, when, t, img, u }] — фото, название, когда, что делали, ссылка */
    var cardsHtml = !(p.cards && p.cards.length) ? '' : ('<div class="cards' + (side ? ' side' : '') + '"><div class="chd">' + esc(UI(p.cardsTitle || "коллаборации")) + '</div><div class="cgrid">' + p.cards.map(function (c) {
      var link = c.u && (V.safe(c.u) || /^\/spotted\/[\w\/-]+\/$/.test(c.u)), ext = link && !/^\//.test(c.u);
      /* c.big — карточка во всю ширину блока; c.rows = [[подпись, текст], …] — вместо одной строки t */
      var body = c.rows ? '<dl class="crows">' + c.rows.map(function (r) { return '<dt>' + esc(UI(r[0])) + '</dt><dd>' + tx(r[1] || "[" + r[0] + "]") + '</dd>'; }).join("") + '</dl>' : (c.t ? '<p>' + tx(c.t) + '</p>' : '');
      var ratio = c.ratio || (c.big ? "2:1" : (side ? "1:1" : "4:5"));
      return '<article class="card' + (c.big ? ' big' : '') + '">' + (c.img ? V.img(c.img, ratio, c.h, "", c.big ? "(max-width: 900px) 100vw, 60vw" : side ? "(max-width: 900px) 50vw, 30vw" : "(max-width: 900px) 50vw, 20vw") : '<div class="pic noimg"><span>' + tx(c.h) + '</span></div>') +
        '<div class="cw">' + tx(c.when || "") + '</div><h3>' + (V.title ? V.title(c.h) : tx(c.h)) + '</h3>' + body + (c.note ? '<div class="cnote">' + tx(c.note).split(/\n\s*\n/).map(function (x) { return '<p>' + x + '</p>'; }).join("") + '</div>' : '') +
        (link ? '<a class="cl" href="' + esc(c.u) + '"' + (ext ? ' target="_blank" rel="noopener"' : '') + '>' + esc(UI(c.ul || (ext ? "подробнее" : "кейс"))) + (ext ? ' ↗' : ' →') + '</a>' : '') + '</article>';
    }).join("") + '</div></div>');
    if (side) g.push(cardsHtml + '</div>');   /* закрываем .pbody */
    else {
    /* галерея: p.images = [{ src, ratio, cap }]; пока картинок нет — три плашки */
    var imgs = p.images && p.images.length ? p.images : [{ ratio: "3:2", label: "главная картинка 3:2" }, { ratio: "3:4", label: "картинка 3:4" }, { ratio: "1:1", label: "картинка 1:1" }];
    /* ширина картинки: m.w = full | half | third; если ни у одной не задана — прежняя раскладка по три */
    var place = ["grid-column:1/7", "grid-column:1/4;margin-top:80px", "grid-column:4/7"];
    var byW = imgs.some(function (m) { return m.w; });
    g.push('<div class="pgal">' + imgs.map(function (m, n) {
      var w = { full: "full", half: "half", third: "third" }[m.w] || "full";
      var SZ = !byW ? "(max-width: 900px) 66vw, 50vw" : { full: "(max-width: 900px) 66vw, 50vw", half: "(max-width: 900px) 66vw, 25vw", third: "(max-width: 900px) 33vw, 17vw" }[w];
      return '<figure ' + (byW ? 'class="w-' + w + '"' : 'style="' + place[n % 3] + '"') + '>' + (m.video && /^\/assets\/video\/[\w\/.-]+\.mp4$/.test(m.video)
        ? '<video class="pic" src="' + m.video + '"' + (m.src ? ' poster="' + esc(m.src) + '"' : '') + ' controls playsinline preload="none" style="aspect-ratio:' + esc(String(m.ratio || "9:16").replace(":", "/")) + '"></video>'
        : (m.href && /^\/spotted\/demo\/[\w\/-]*$/.test(m.href) ? '<a href="' + m.href + '">' + V.img(m.src, m.ratio, m.cap, m.label, SZ) + '</a>' : V.img(m.src, m.ratio, m.cap, m.label, SZ))) + '<figcaption>' + tx(m.cap || '[подпись]') + '</figcaption></figure>';
    }).join("") + '</div></div>');
    }
    if (!side) g.push(cardsHtml);
    g.push('<div class="bottom"><a href="/spotted/">← ' + esc(UI("все проекты")) + '</a><span>viaspinosa.art / spotted</span><a href="' + url(nx) + '">дальше →</a></div>');
    root.innerHTML = g.join("");
  }
})();
