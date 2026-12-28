/* Общие функции для всех страниц: типографика, экранирование, проверка ссылок, языки.
   Подключается до скриптов страниц: <script src="/assets/site.js"></script> */
(function () {
  var SHORT = /(^|[\s(«])([А-Яа-яЁёA-Za-z]{1,2}|без|для|над|под|при|про|что|как|или|это|все|так) (?=\S)/g;

  /* ---------- язык ----------
     ?lang=en в адресе или выбор в переключателе (запоминается в браузере).
     Текст в данных может быть строкой (русский) или объектом { ru: "...", en: "..." }.
     Если английского нет, показывается русский. */
  var lang = "ru";
  try {
    var q = (location.search.match(/[?&]lang=(ru|en)\b/) || [])[1];
    if (q) { lang = q; localStorage.setItem("lang", q); }
    else lang = localStorage.getItem("lang") || "ru";
  } catch (e) {}
  if (lang !== "en") lang = "ru";
  document.documentElement.lang = lang;

  function pick(v) {
    if (v && typeof v === "object" && !Array.isArray(v)) return v[lang] != null && v[lang] !== "" ? v[lang] : (v.ru != null ? v.ru : "");
    return v == null ? "" : v;
  }
  function nb(t) {
    t = String(t == null ? "" : t);
    if (lang === "ru") { t = t.replace(/ (—|–)/g, " $1"); var p; do { p = t; t = t.replace(SHORT, "$1$2 "); } while (p !== t); }
    return t;
  }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  /* текст для вывода: язык + типографика + заглушки [в скобках] подчёркнуты пунктиром.
     Метки направлений вроде [PR] [Д] [А] [И] [О] остаются как есть. */
  function tx(v) {
    /* ссылки в тексте — markdown: [текст](https://…) */
    return esc(nb(pick(v))).replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>').replace(/\[([^\]]*)\](?!\()/g, function (m, x) {
      return /^(PR|Д|А|Т|Ш|И|О|С|К|Л|A|I|T|D|S|C|P)$/.test(x) ? m : '<span class="ph-t">' + x + '</span>';
    });
  }
  /* заголовок без переносов внутри слов: слова через дефис не рвутся */
  function title(v) {
    return tx(v).replace(/([^\s<>]+-[^\s<>]+)(?![^<]*>)/g, '<span class="nw">$1</span>')
      .replace(/([A-ZА-ЯЁ]{2,}[A-ZА-ЯЁ-]*)(?![^<]*>)/g, '<span class="caps">$1</span>');   /* слова капсом остаются капсом */
  }
  function safe(u) { return typeof u === "string" && /^(https?:|mailto:|tg:)/i.test(u); }
  function setLang(l) {
    try { localStorage.setItem("lang", l); sessionStorage.setItem("skipIntro", "1"); } catch (e) {}
    var u = location.pathname + location.search.replace(/([?&])lang=(ru|en)&?/, "$1").replace(/[?&]$/, "") + location.hash;
    /* тот же адрес с другим #якорем браузер не перезагружает — тогда просто перезагружаем страницу */
    if (u.split("#")[0] === location.pathname + location.search) location.reload(); else location.href = u;
  }
  /* кнопка RU / EN: <span data-lang-switch></span> */
  function langSwitch() {
    return '<span class="lang">' + ["ru", "en"].map(function (l) {
      return l === lang ? '<b>' + l.toUpperCase() + '</b>' : '<a href="#" data-set-lang="' + l + '">' + l.toUpperCase() + '</a>';
    }).join(" / ") + '</span>';
  }
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("[data-set-lang]");
    if (a) { e.preventDefault(); setLang(a.getAttribute("data-set-lang")); }
  });
  /* подписи интерфейса: UI("написать") */
  var D = {
    "написать": "write", "канал": "channel", "рефлексия и картинки": "reflections and pictures", "незаметные слова": "unnoticed words", "раздел": "section", "портфолио": "portfolio", "беру проекты": "open to projects", "скоро": "soon", "все проекты": "all projects",
    "все работы": "all works", "следующий проект": "next project", "дальше": "next", "наверх": "to the top", "листать": "scroll", "Задача": "Task", "Что я сделал": "What I did",
    "Результат": "Result", "От себя": "In my words", "Год": "Year", "Где": "Where", "Роль": "Role", "Направление": "Field", "Профиль": "Profile",
    "Канал и контакты": "Channel and contacts", "Контакты": "Contacts", "проектов": "projects", "концепт, не внедрён": "concept, not implemented",
    "черновик раздела · тексты и картинки в работе": "draft · texts and images in progress", "черновик · тексты в работе": "draft · texts in progress", "работ": "works", "смотреть": "watch", "хочу работать с": "want to work with", "образование, опыт, выставки": "education, experience, exhibitions", "о работе": "about the work", "следующая работа": "next work", "Для кого": "Client", "Имя": "Name", "Город": "City", "шоурил": "showreel", "обо мне": "about", "купить работу": "buy a work",
    "образование": "education", "опыт": "experience", "выставки и фестивали": "exhibitions and festivals", "программы и техники": "software and techniques",
    "обновлено": "updated", "скачать pdf ↓": "download pdf ↓", "такого проекта нет": "no such project", "демо": "demo", "Структура": "Structure", "Креатив": "Creative", "Люди": "People", "подробнее": "more", "главное": "highlights", "кейс": "case", "структура": "structure", "креатив": "creative", "люди": "people", "раздел →": "section →", "портфолио →": "portfolio →", "портфолио — скоро": "portfolio — soon", "портфолио — скоро": "portfolio — soon", "раздел — скоро": "section — soon"
  };
  /* имена и город по-английски, пока нет своих текстов */
  var EN_PEOPLE = { n: { name: "Sergey Potapov", city: "Yekaterinburg → Almaty", tags: "[S] structure · [C] creative · [P] people" }, l: { name: "Liza Konysheva", city: "Yekaterinburg → Almaty", tags: "[A] animation · [I] illustration · [O] objects" } };
  function person(S, k) {
    var p = (S && S.people && S.people[k]) || {}, o = {};
    for (var f in p) o[f] = p[f];
    if (lang === "en") { var e = p.en || {}, d = EN_PEOPLE[k] || {}; ["name", "city", "desc", "tags"].forEach(function (f) { if (e[f]) o[f] = e[f]; else if (d[f]) o[f] = d[f]; }); }
    return o;
  }
  function status(S, k) {
    var st = (S && S.status) || {}; if ("on" in st) st = { n: st };
    st = st[k] || {};
    var t = lang === "en" ? (st.en || UI(st.text || "")) : st.text;   /* без своего en — перевод из словаря */
    return st.on && t ? t : "";
  }
  function UI(s) { return lang === "en" && D[s] ? D[s] : s; }

  /* картинка из tools/images.py: src без размера и расширения, например "/assets/img/spotted/veranda/01".
     Пока картинки нет, рисуется серая плашка нужной пропорции с подписью. */
  /* sizes — какой ширины картинка на экране: по нему браузер берёт 400, 800 или 1600 пикселей.
     Пока картинка грузится, на её месте пульсирует плашка; загрузилась — плавно проявляется. */
  function img(src, ratio, alt, label, sizes) {
    var ar = String(ratio || "4:3").replace(":", "/");
    if (!src || typeof src !== "string" || !/^\/assets\/img\/[\w\/.-]+$/.test(src))
      return '<div class="ph" style="aspect-ratio:' + esc(ar) + '">' + esc(label || ratio || "") + '</div>';
    imgStyle();
    /* гифка — как есть, без нарезки на размеры (анимация в webp выходит тяжелее исходника) */
    if (/\.gif$/.test(src)) return '<img class="pic" src="' + src + '" alt="' + esc(nb(pick(alt)).replace(/[\[\]]/g, "")) + '" loading="lazy" decoding="async" onload="this.classList.add(\'ok\')" onerror="this.classList.add(\'ok\')" style="aspect-ratio:' + esc(ar) + '">';
    return '<img class="pic" src="' + src + '-800.webp" srcset="' + src + '-400.webp 400w, ' + src + '-800.webp 800w, ' + src + '-1600.webp 1600w" sizes="' + esc(sizes || "(max-width: 900px) 66vw, 50vw") + '"' +
      ' alt="' + esc(nb(pick(alt)).replace(/[\[\]]/g, "")) + '" loading="lazy" decoding="async" onload="this.classList.add(\'ok\')" onerror="this.classList.add(\'ok\')" style="aspect-ratio:' + esc(ar) + '">';
  }
  var imgStyled = false;
  function imgStyle() {
    if (imgStyled) return; imgStyled = true;
    var st = document.createElement("style");
    st.textContent = "img.pic{color:transparent;animation:picwait 1.4s ease-in-out infinite}" +
      "img.pic.ok{animation:picin .45s ease both}" +
      "@keyframes picin{from{opacity:0}to{opacity:1}}" +
      "@keyframes picwait{0%,100%{background-color:var(--ph)}50%{background-color:color-mix(in srgb,var(--ph) 70%,var(--f,#888))}}" +
      "@media (prefers-reduced-motion:reduce){img.pic{animation:none;transition:none}}";
    document.head.appendChild(st);
  }

  /* типографика для готового текста на странице: пройти по всем текстовым узлам */
  function typo(root) {
    if (lang !== "ru") return;
    var w = document.createTreeWalker(root || document.body, NodeFilter.SHOW_TEXT, { acceptNode: function (n) {
      var p = n.parentNode && n.parentNode.nodeName; return p === "SCRIPT" || p === "STYLE" || p === "TEXTAREA" ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT; } }), n;
    while ((n = w.nextNode())) { var t = nb(n.nodeValue); if (t !== n.nodeValue) n.nodeValue = t; }
  }


  /* аватар в духе развилки: однобитный портрет в круге, без мерцания.
     Точки раскладываются диффузией ошибки (Флойд — Стейнберг): лицо читается чётче, чем в случайном зерне.
     Цвет точек — CSS color у canvas, фон круга — background-color (не задан — прозрачный).
     data-print: рядом кладётся статичная копия для печати, белая с тёмными тенями. */
  function gava(scope) {
    (scope || document).querySelectorAll("canvas.gava").forEach(function (cv) {
      if (cv._g) return; cv._g = 1;
      /* data-n — точек по стороне, data-th — порог (как в «Зерне»); холст подгоняем под сетку */
      var cell = +cv.getAttribute("data-cell") || 2, TH = +cv.getAttribute("data-th") || .5, dn = cv.getAttribute("data-n");
      /* data-n="screen": точка = один пиксель экрана, иначе браузер растягивает холст и рисует полосы (муар) */
      var N = dn === "screen" ? Math.round((cv.getBoundingClientRect().width || cv.width / 2) * (window.devicePixelRatio || 1)) : +dn || cv.width / cell;
      cv.width = cv.height = N * cell; var S = cv.width, ctx = cv.getContext("2d");
      var cs = getComputedStyle(cv), m = cs.color.match(/[\d.]+/g), b = cs.backgroundColor.match(/[\d.]+/g);
      var F = m ? [+m[0], +m[1], +m[2]] : [242, 240, 234], B = b && (b.length < 4 || +b[3] > 0) ? [+b[0], +b[1], +b[2]] : null;
      function paint(mask, inC, f, bg) {
        var im = ctx.createImageData(S, S), o = im.data;
        for (var y = 0; y < N; y++) for (var x = 0; x < N; x++) {
          var i = y * N + x; if (!inC[i]) continue;
          var C = mask[i] ? f : bg; if (!C) continue;
          for (var yy = 0; yy < cell; yy++) for (var xx = 0; xx < cell; xx++) {
            var p = ((y * cell + yy) * S + x * cell + xx) * 4; o[p] = C[0]; o[p + 1] = C[1]; o[p + 2] = C[2]; o[p + 3] = 255;
          }
        }
        ctx.putImageData(im, 0, 0);
      }
      var img = new Image();
      img.onload = function () {
        var t = document.createElement("canvas"); t.width = t.height = N; var c = t.getContext("2d");
        var s = Math.min(img.width, img.height); c.drawImage(img, (img.width - s) / 2, (img.height - s) / 2, s, s, 0, 0, N, N);
        var d = c.getImageData(0, 0, N, N).data, L = new Float32Array(N * N), inC = new Uint8Array(N * N), mask = new Uint8Array(N * N);
        for (var i = 0; i < N * N; i++) {
          var dx = (i % N + .5) / N * 2 - 1, dy = (Math.floor(i / N) + .5) / N * 2 - 1;
          inC[i] = dx * dx + dy * dy <= 1 ? 1 : 0;
          L[i] = (d[i * 4] * .299 + d[i * 4 + 1] * .587 + d[i * 4 + 2] * .114) / 255;
        }
        for (var y = 0; y < N; y++) for (var x = 0; x < N; x++) {
          var k = y * N + x, v = L[k], q = v >= TH ? 1 : 0, e = v - q; mask[k] = q;
          if (x + 1 < N) L[k + 1] += e * 7 / 16;
          if (y + 1 < N) { if (x > 0) L[k + N - 1] += e * 3 / 16; L[k + N] += e * 5 / 16; if (x + 1 < N) L[k + N + 1] += e / 16; }
        }
        if (cv.hasAttribute("data-print")) {
          paint(mask, inC, [255, 255, 255], [17, 17, 17]);
          var pi = new Image(); pi.className = "gava-print " + cv.className.replace(/\bgava\b/, ""); pi.alt = ""; pi.src = cv.toDataURL("image/png");
          cv.parentNode.insertBefore(pi, cv.nextSibling);
        }
        /* тёмные точки на светлой странице: точки ставим в тени, иначе выйдет негатив */
        if ((F[0] * .299 + F[1] * .587 + F[2] * .114) / 255 < .5) for (var j = 0; j < mask.length; j++) mask[j] = 1 - mask[j];
        paint(mask, inC, F, B);
      };
      img.src = cv.getAttribute("data-photo");
    });
  }
  /* палитра стороны: та, что выпала на главной в этой вкладке, иначе первая включённая */
  function pal(by) {
    var P = ((window.SITE && window.SITE.palettes) || []).filter(function (p) { return p.by === by && p.on !== false; }), n = null;
    try { n = sessionStorage.getItem("vs-" + by); } catch (e) {}
    return P.filter(function (p) { return p.name === n; })[0] || P[0] || null;
  }
  /* раздел Сергея (тёмные палитры): фон и акцент из палитры, линии и плашки — смесь текста с фоном; печать не трогаем */
  if (/^\/spotted\//.test(location.pathname)) (function () {
    var p = pal("n"); if (!p) return;
    function mx(a) { return "color-mix(in srgb, #e9e6df " + a + "%, " + p.bg + ")"; }
    var st = document.createElement("style");
    st.textContent = "@media screen { :root { --bg: " + p.bg + "; --f: " + p.fg + "; --dim: " + mx(30) + "; --ln: " + mx(9) + "; --ph: " + mx(5) + "; } }";
    document.head.appendChild(st);
    var m = document.querySelector('meta[name="theme-color"]'); if (m) m.setAttribute("content", p.bg);
  })();
  window.V = { lang: lang, pal: pal, pick: pick, nb: nb, esc: esc, tx: tx, safe: safe, setLang: setLang, langSwitch: langSwitch, UI: UI, person: person, status: status, img: img, typo: typo, gava: gava, title: title };
})();
