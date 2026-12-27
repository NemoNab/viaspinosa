/* Раздел Лизы /strangejell/: главная, страница работы, CV. Данные — strangejell/data.js и config.js.
   Сетка та же, что у Сергея (/spotted/spotted.css): 5 колонок, у Лизы сверху шоурил на три средние. */
(function () {
  var L = window.LIZA || {}, S = window.SITE || {}, V = window.V;
  var me = V.person(S, "l"), tx = V.tx, esc = V.esc, UI = V.UI, safe = V.safe;
  var page = document.body.getAttribute("data-page"), root = document.getElementById("app");
  var BASE = "/strangejell/", REELS = [];
  document.body.classList.add("sj");

  /* светлая палитра Лизы: та, что выпала на главной, иначе первая включённая с её меткой → переменные сетки */
  var pal = V.pal("l") || { bg: "#e5e4de", fg: "#b83f45", grain: .3 };
  var ink = "#1d1c19", r = document.documentElement.style;
  function mix(c, p, d) { return "color-mix(in srgb, " + c + " " + p + "%, " + (d || pal.bg) + ")"; }
  /* контраст с фоном не ниже 4.5:1 (норма для мелкого текста): если цвет палитры светлее — чуть притемняем к чернилам,
     серые метки темнеют от 52% чернил, пока не дотянут до нормы */
  function rgb(h) { h = h.replace("#", ""); if (h.length === 3) h = h.replace(/./g, "$&$&"); return [0, 2, 4].map(function (i) { return parseInt(h.substr(i, 2), 16); }); }
  function hex(c) { return "#" + c.map(function (v) { return ("0" + Math.round(v).toString(16)).slice(-2); }).join(""); }
  function blend(a, p, b) { a = rgb(a); b = rgb(b); return hex(a.map(function (v, i) { return v * p / 100 + b[i] * (100 - p) / 100; })); }
  function lum(h) { return rgb(h).map(function (v) { v /= 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }).reduce(function (s, v, i) { return s + v * [.2126, .7152, .0722][i]; }, 0); }
  function cr(a, b) { var x = lum(a), y = lum(b); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05); }
  var acc = pal.fg; for (var q = 100; q > 70 && cr(acc, pal.bg) < 4.5; q -= 1) acc = blend(pal.fg, q, ink);
  var muted = blend(ink, 52, pal.bg); for (var mq = 52; mq < 80 && cr(muted, pal.bg) < 4.5; mq += 1) muted = blend(ink, mq, pal.bg);
  r.setProperty("--bg", pal.bg); r.setProperty("--f", acc); r.setProperty("--i", ink);
  r.setProperty("--t", mix(ink, 82)); r.setProperty("--m", muted); r.setProperty("--dim", mix(ink, 38));
  r.setProperty("--ln", mix(ink, 12, "transparent")); r.setProperty("--ln2", mix(ink, 24, "transparent"));
  r.setProperty("--ph", mix(pal.fg, 9, "transparent"));

  /* направления: анимация, иллюстрация, объекты, рандом — у каждого свой экран /strangejell/<slug>/ */
  var K = L.kinds || [];
  function kx(k) { return K.filter(function (y) { return y.k === V.pick(k); })[0]; }
  function kname(x) { return V.lang === "en" && x.en ? x.en : x.k; }
  function ktag(x) { return V.lang === "en" && x.tagEn ? x.tagEn : x.tag; }
  function kl(k) { var x = kx(k); return x ? ktag(x) + " " + kname(x) : V.pick(k) || ""; }
  function cap(s) { s = String(s || ""); return s.charAt(0).toUpperCase() + s.slice(1); }
  function wurl(w) { return BASE + w.id + "/"; }
  function filled(v) { v = V.pick(v); return v && !/^\[/.test(v) ? v : ""; }
  var stText = V.status(S, "l");
  var draft = L.draft ? '<div class="draft">' + esc(UI("черновик раздела · тексты и картинки в работе")) + '</div>' : "";

  /* верхнее меню: на главной ведёт к разделам на той же странице, с других страниц — туда же через /strangejell/#раздел */
  var onHome = page === "home", HB = onHome ? "" : BASE;
  function top(active, cls) {
    return '<header class="top' + (cls ? ' ' + cls : '') + '"><a href="' + (onHome ? '#sun' : BASE) + '">' + esc(me.name || "Лиза Конышева") + '</a>' +
      K.map(function (x) { return '<a href="' + HB + '#' + x.slug + '" data-s="' + x.slug + '"' + (active === x.k ? ' class="on"' : '') + '>' + esc(cap(kname(x))) + '</a>'; }).join("") +
      '<div class="tools"><a href="' + BASE + 'cv/"' + (active === "cv" ? ' class="on"' : '') + '>CV</a>' + (safe(me.channel) ? '<a href="' + esc(me.channel) + '">' + esc(UI("канал")) + ' ↗</a>' : '') + V.langSwitch() + '</div></header>';
  }
  function contactLinks() {
    var c = [];
    if (safe(me.write)) c.push('<a href="' + esc(me.write) + '">Telegram ↗</a>');
    if (L.links && L.links.email) c.push('<a href="mailto:' + esc(L.links.email) + '">' + esc(L.links.email) + '</a>');
    [["instagram", "Instagram"], ["behance", "Behance"], ["youtube", "YouTube"]].forEach(function (k) { if (L.links && safe(L.links[k[0]])) c.push('<a href="' + esc(L.links[k[0]]) + '">' + k[1] + ' ↗</a>'); });
    if (safe(me.channel)) c.push('<a href="' + esc(me.channel) + '">' + esc(UI("канал")) + ' ↗</a>');
    return c.join("<br>");
  }
  /* на солнышке: ссылки в ряд, почта — отдельной строкой последней, по центру */
  function socLinks() {
    var mail = L.links && L.links.email ? '<span class="mailrow"><a href="mailto:' + esc(L.links.email) + '">' + esc(L.links.email) + '</a></span>' : '';
    return contactLinks().split("<br>").filter(function (x) { return x.indexOf("mailto:") < 0; }).join("") + mail;
  }
  function bottom(right) {
    return '<div class="bottom"><a href="/">← viaspinosa.art</a><span>viaspinosa.art / strangejell</span><span>' + right + '</span></div>';
  }

  /* ---------- главная: «солнышко» и пять планет ---------- */
  function covers(k) { return (L.works || []).filter(function (w) { return V.pick(w.kind) === k && w.cover && /^\/assets\/img\//.test(w.cover); }); }
  function pickOne(a) { return a.length ? a[Math.floor(Math.random() * a.length)] : null; }
  if (page === "home") {
    /* планеты: направления по порядку и CV; угол — место на орбите (−90 — вверху); ведут к разделам ниже на этой же странице */
    var ANG = { "анимация": -90, "иллюстрация": -155, "объекты": -25, "рандом": 165 };
    var PL = K.map(function (x, n) { return { label: kname(x), href: "#" + x.slug, k: x.k, a: ANG[x.k] != null ? ANG[x.k] : -90 + n * 72 }; });
    PL.splice(3, 0, { label: "cv", href: BASE + "cv/", k: "", a: 15 });
    PL.forEach(function (p, n) { p.n = "0" + (n + 1); p.w = p.k ? pickOne(covers(p.k)) : null; });
    var h = [draft, top("", "float"), '<div class="sunstage" id="sun"><svg class="rays" aria-hidden="true"></svg><div class="orbit" aria-hidden="true"></div><div class="mlang">' + V.langSwitch() + '</div>'];
    h.push('<div class="sun"><canvas class="gava" data-photo="/assets/liza.jpg" width="300" height="300" aria-hidden="true"></canvas><h1>' + tx(me.name || "Лиза Конышева") + '</h1><p>' + tx(me.desc || "") + '</p>' +
      (stText ? '<div class="status">' + tx(stText) + '</div>' : '') + '<div class="soc">' + socLinks() + '</div></div>');
    PL.forEach(function (p) {
      var im = p.w ? '<span class="im"><img src="' + p.w.cover + '-400.webp" alt="" loading="lazy" decoding="async"></span>' : '<span class="im"></span>';
      var cap = p.w ? '<span class="pcap">' + esc(p.label) + ' — ' + esc(V.pick(p.w.title).replace(/[\[\]]/g, "")) + (p.w.year ? ' · ' + esc(p.w.year) : '') + '</span>' : '';
      h.push('<a class="planet' + (p.w ? ' has' : '') + '" href="' + p.href + '" data-a="' + p.a + '">' + im + '<span class="lab"><span class="k">' + p.n + '</span><b>' + esc(p.label) + '</b></span>' + cap + '</a>');
    });
    if (K[0]) h.push('<a class="down" href="#' + K[0].slug + '">' + esc(UI("листать")) + ' ↓</a>');
    h.push('</div>');
    /* ниже солнышка — все разделы подряд; CV — отдельной страницей */
    var nums = {}; PL.forEach(function (p) { nums[p.href] = p.n; });
    K.forEach(function (x) { h.push(kindSection(x, nums["#" + x.slug])); });
    h.push(bottom('<a href="#sun">' + esc(UI("наверх")) + ' ↑</a>'));
    root.innerHTML = h.join("");
    V.gava(root);
    reels(root);
    sunMotion(document.getElementById("sun"));
    homeNav();
  }

  /* меню появляется, когда солнышко ушло за верх экрана; подсвечивает раздел, который сейчас на экране */
  function homeNav() {
    var nav = root.querySelector(".top.float"), sun = document.getElementById("sun");
    var secs = [].slice.call(root.querySelectorAll(".ksec")), links = [].slice.call(nav.querySelectorAll("[data-s]"));
    var still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    function go(id, smooth) {
      var el = document.getElementById(id); if (!el) return;
      var y = id === "sun" ? 0 : el.getBoundingClientRect().top + scrollY - (id === "sun" ? 0 : 55);
      scrollTo({ top: y, behavior: smooth && !still ? "smooth" : "auto" });
    }
    root.addEventListener("click", function (e) {
      var a = e.target.closest && e.target.closest('a[href^="#"]'); if (!a) return;
      var id = a.getAttribute("href").slice(1); if (!document.getElementById(id)) return;
      e.preventDefault(); go(id, true);
      history.replaceState(null, "", id === "sun" ? location.pathname + location.search : "#" + id);
    });
    function spy() {
      var sb = sun.getBoundingClientRect().bottom;
      nav.classList.toggle("show", sb < 60);
      var cur = ""; secs.forEach(function (s) { if (s.getBoundingClientRect().top < 140) cur = s.id; });
      if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4 && secs.length) cur = secs[secs.length - 1].id;
      links.forEach(function (l) { var on = l.getAttribute("data-s") === cur; l.classList.toggle("on", on); if (on && nav.scrollWidth > nav.clientWidth && l.offsetLeft !== undefined) { var r = l.offsetLeft - nav.clientWidth / 2 + l.offsetWidth / 2; if (Math.abs(nav.scrollLeft - r) > 40) nav.scrollLeft = r; } });
    }
    addEventListener("scroll", spy, { passive: true }); addEventListener("resize", spy);
    /* пришли по ссылке /strangejell/#animation — страница строится скриптом, поэтому к якорю прыгаем сами */
    var hid = decodeURIComponent(location.hash.slice(1)); if (hid) requestAnimationFrame(function () { go(hid, false); spy(); });
    spy();
  }

  /* орбита: планеты по эллипсу вокруг солнца, медленно плавают; лучи тянутся за ними; при наведении всё замирает */
  function sunMotion(st) {
    var sun = st.querySelector(".sun"), svg = st.querySelector(".rays"), orb = st.querySelector(".orbit");
    var P = [].slice.call(st.querySelectorAll(".planet")), NS = "http://www.w3.org/2000/svg";
    var lines = P.map(function (p) { var l = document.createElementNS(NS, "line"); svg.appendChild(l); return l; });
    var still = matchMedia("(prefers-reduced-motion: reduce)").matches, hold = false, t0 = performance.now(), base = [];
    P.forEach(function (p, i) {
      p.addEventListener("mouseenter", function () { hold = true; lines[i].classList.add("hot"); });
      p.addEventListener("mouseleave", function () { hold = false; lines[i].classList.remove("hot"); });
      p.addEventListener("focus", function () { lines[i].classList.add("hot"); });
      p.addEventListener("blur", function () { lines[i].classList.remove("hot"); });
    });
    function layout() {
      var m = st.clientWidth <= 700;
      /* телефон: всё солнце в один экран без прокрутки */
      if (m) { st.style.height = Math.max(560, innerHeight - st.getBoundingClientRect().top - scrollY) + "px"; sun.style.top = Math.round(st.clientHeight * 0.53) + "px"; }
      else { st.style.height = ""; sun.style.top = ""; }
      var W = st.clientWidth, H = st.clientHeight, cx = W / 2, cy = sun.offsetTop;
      var rx = m ? W * 0.34 : Math.min(W * 0.4, 640), ry = m ? cy - 110 : Math.min(st.clientHeight * 0.4, cy - 115, 360);
      orb.style.cssText = m ? "display:none" : "left:" + (cx - rx) + "px;top:" + (cy - ry) + "px;width:" + 2 * rx + "px;height:" + 2 * ry + "px";
      base = P.map(function (p) {
        var a = +p.getAttribute("data-a") * Math.PI / 180;
        if (m) { var mp = { "-90": [cx, 62], "-155": [W * 0.18, H * 0.19], "-25": [W * 0.82, H * 0.19], "15": [W * 0.8, H - 74], "165": [W * 0.2, H - 74] }[p.getAttribute("data-a")]; if (mp) return { x: mp[0], y: mp[1], cx: cx, cy: cy }; }
        return { a: a, rx: rx, ry: ry, x: cx + rx * Math.cos(a), y: cy + ry * Math.sin(a), cx: cx, cy: cy };
      });
      frame(performance.now(), true);
    }
    var tt = 0;
    function frame(now, force) {
      if (!hold || force) tt += hold ? 0 : (now - (frame.last || now)); frame.last = now;
      P.forEach(function (p, i) {
        var b = base[i]; if (!b) return;
        /* движение: планета скользит по орбите туда-обратно (±7°), орбита чуть «дышит», сверху лёгкое покачивание */
        var x = b.x, y = b.y;
        if (!still) {
          if (b.a != null) {
            var a = b.a + Math.sin(tt / 9000 + i * 1.3) * 0.12, k = 1 + Math.sin(tt / 7000 + i) * 0.03;
            x = b.cx + b.rx * k * Math.cos(a); y = b.cy + b.ry * k * Math.sin(a);
          }
          x += Math.sin(tt / 3100 + i * 1.7) * 6; y += Math.cos(tt / 3700 + i * 2.3) * 6;
        }
        p.style.left = x + "px"; p.style.top = y + "px";
        /* луч начинается от края солнца (эллипс по размеру текста), а не из центра — чтобы не ложился на текст и контакты */
        var dx = x - b.cx, dy = y - b.cy, ea = sun.offsetWidth / 2 + 6, eb = sun.offsetHeight / 2 + 6, t = 1 / Math.sqrt(dx * dx / (ea * ea) + dy * dy / (eb * eb));
        if (t > 1) t = 1;
        var l = lines[i]; l.setAttribute("x1", b.cx + dx * t); l.setAttribute("y1", b.cy + dy * t); l.setAttribute("x2", x); l.setAttribute("y2", y);
      });
    }
    function loop(now) { if (!document.body.contains(st)) return; frame(now); if (!still) requestAnimationFrame(loop); }
    layout(); addEventListener("resize", layout); if (!still) requestAnimationFrame(loop);
  }

  /* ---------- раздел-направление на главной: анимация (сверху шоурил), иллюстрация, объекты, рандом ---------- */
  function shead(n, title, right) {
    return '<div class="shead"><span class="k">' + esc(n || "") + '</span><h2>' + esc(title) + '</h2><span class="cnt">' + right + '</span></div>';
  }
  function kindSection(X, n) {
    var list = (L.works || []).filter(function (w) { return V.pick(w.kind) === X.k; });
    var q = ['<section class="ksec" id="' + esc(X.slug) + '">', shead(n, kname(X), list.length ? list.length + ' ' + esc(UI("работ")) : '')];
    if (X.k === "анимация") {
      var RE = (L.showreels || []).slice();
      var ly = function (x) { var m = String(x.years || "").match(/\d{4}/g); return m ? +m[m.length - 1] : 0; };
      RE.sort(function (a, b) { return ly(b) - ly(a); });
      /* все шоурилы — на выбор; у кого ещё нет видео, показывается заглушка «скоро» */
      if (RE.length) {
        REELS = RE;
        q.push('<div class="reelwide"><div class="rhead"><div class="meta">' + esc(UI("шоурил")) + '</div>' +
          (RE.length > 1 ? '<div class="years">' + RE.map(function (x, i) { return '<button type="button" data-r="' + i + '"' + (i ? '' : ' class="on"') + '>' + esc(x.years || "—") + '</button>'; }).join("") + '</div>' : '') +
          '</div><div class="reelbox"></div></div>');
      }
    }
    q.push('<div class="kgrid">');
    if (!list.length) q.push('<div class="entry empty"><p>' + tx("[работы появятся здесь]") + '</p></div>');
    list.forEach(function (w) {
      q.push('<a class="entry" href="' + wurl(w) + '">' + V.img(w.cover, w.ph, w.title, null, "(max-width: 560px) 90vw, (max-width: 900px) 45vw, 25vw") +
        '<div class="meta"><i>' + tx(w.title) + '</i>' + (w.year ? ' / ' + esc(w.year) : '') + '</div>' +
        '<p>' + tx(w.line) + '</p>' + (filled(w.role) ? '<span class="tag">' + tx(w.role) + '</span>' : '') + '</a>');
    });
    q.push('</div></section>');
    return q.join("");
  }
  /* шоурил: видео грузится только по нажатию (preload="none") */
  function reels(box0) {
    /* свои файлы с сайта тоже годятся (видео лежат рядом, на GitHub Pages) */
    var safe = function (u) { return V.safe(u) || /^\/assets\/video\/[\w\/.-]+\.(mp4|jpg)$/.test(u || ""); };
    var box = box0.querySelector(".reelbox"); if (!box || !REELS.length) return;
    function show(n) {
      var x = REELS[n] || {}, u = x.url && safe(x.url) ? x.url : "", v;
      if (!u) v = '<div class="ph" style="aspect-ratio:16/9">' + esc(UI("шоурил") + " " + (x.years || "") + " — " + UI("скоро")) + '</div>';
      else if (/youtube|youtu\.be|vimeo/.test(u)) v = '<iframe src="' + esc(u) + '" allowfullscreen loading="lazy" title="showreel"></iframe>';
      else v = '<video src="' + esc(u) + '" controls playsinline preload="none"' + (x.poster && safe(x.poster) ? ' poster="' + esc(x.poster) + '"' : '') + '></video>';
      box.innerHTML = v + (V.pick(x.caption) ? '<p>' + tx(x.caption) + '</p>' : '');
    }
    /* открываем самый свежий шоурил, у которого уже есть видео */
    var f0 = 0; for (var i = 0; i < REELS.length; i++) if (REELS[i].url && safe(REELS[i].url)) { f0 = i; break; }
    show(f0);
    Array.prototype.forEach.call(box0.querySelectorAll(".years button"), function (b) { b.classList.toggle("on", +b.getAttribute("data-r") === f0); });
    Array.prototype.forEach.call(box0.querySelectorAll(".years button"), function (b, n, all) {
      b.addEventListener("click", function () { Array.prototype.forEach.call(all, function (y) { y.classList.toggle("on", y === b); }); show(+b.getAttribute("data-r")); var vd = box.querySelector("video"); if (vd) { vd.preload = "metadata"; } });
    });
  }

  /* ---------- страница работы: как страница проекта у Сергея ---------- */
  if (page === "work") {
    var id = document.body.getAttribute("data-id") || decodeURIComponent(location.search.replace(/^\?/, "").split("&")[0]);
    var W = L.works || [], i = -1; W.forEach(function (w, n) { if (w.id === id) i = n; });
    if (i < 0) { root.innerHTML = draft + top("") + '<div class="ptitle"><a class="back" href="' + BASE + '">← ' + esc(UI("все работы")) + '</a><h1>' + esc(UI("такого проекта нет")) + '</h1></div>'; return; }
    var w = W[i], x = kx(w.kind) || {}, SK = W.filter(function (q) { return V.pick(q.kind) === V.pick(w.kind); }), nx = SK[(SK.indexOf(w) + 1) % SK.length];
    document.title = V.pick(w.title).replace(/[\[\]]/g, "") + " · " + (me.name || "Лиза Конышева") + " · viaspinosa.art";
    var g = [draft, top(x.k)];
    g.push('<div class="ptitle"><a class="back" href="' + BASE + (x.slug ? '#' + x.slug : '') + '">← ' + esc(x.k ? cap(kname(x)) : UI("все работы")) + '</a><h1>' + V.title(w.title) + '</h1></div>');
    g.push('<div class="pmeta"><div>' + esc(UI("Год")) + '<b>' + tx(w.year || "[год]") + '</b></div><div>' + esc(UI("Роль")) + '<b>' + tx(w.role || "[роль]") + '</b></div>' +
      (w.client === "" ? '' : '<div>' + esc(UI("Для кого")) + '<b>' + tx(w.client || "[для кого]") + '</b></div>') + '<div>' + esc(UI("Направление")) + '<b>' + esc(kl(w.kind)) + '</b></div></div>');
    g.push('<div class="pbody"><div class="theses"><div><div class="n">01</div><h3>' + esc(UI("о работе")) + '</h3><p>' + tx(w.text || w.line || "[текст]") + '</p>' +
      (w.url && safe(w.url) ? '<p><a href="' + esc(w.url) + '">' + esc(UI("смотреть")) + ' ↗</a></p>' : '') + '</div>');
    g.push('<div class="next">' + esc(UI("следующая работа")) + ': <a href="' + wurl(nx) + '">' + tx(nx.title) + ' →</a></div></div>');
    var imgs = w.images && w.images.length ? w.images : [{ ratio: w.ph || "3:2", label: "главный кадр " + (w.ph || "") }, { ratio: "3:4", label: "раскадровка или скетч" }, { ratio: "1:1", label: "деталь" }];
    /* раскладка: горизонтальные — через одну на всю ширину, вертикальные и квадратные — парами по половине */
    var half = 0;
    function place(m, n) {
      var r = String(m.ratio || "3:2").split(":"), tall = +r[1] >= +r[0];
      if (!tall && half === 0 && n % 3 === 0) return "grid-column:1/7";
      half = 1 - half;
      return half ? "grid-column:1/4" + (tall ? "" : ";margin-top:80px") : "grid-column:4/7";
    }
    /* видео в галерее: короткие (loop) крутятся без звука, пока видны на экране; длинные — по кнопке */
    function vid(m) {
      if (!/^\/assets\/video\/[\w\/.-]+\.mp4$/.test(m.video)) return '';
      var po = m.poster && /^\/assets\/img\/[\w\/.-]+$/.test(m.poster) ? ' poster="' + m.poster + '-800.webp"' : '';
      var loop = m.loop && !matchMedia("(prefers-reduced-motion: reduce)").matches;
      return '<video class="pic ok" src="' + m.video + '"' + po + ' playsinline' + (loop ? ' muted loop data-auto' + (m.sound ? ' controls' : '') + ' preload="metadata"' : ' controls preload="none"') +
        ' style="aspect-ratio:' + esc(String(m.ratio || "16:9").replace(":", "/")) + ';width:100%;display:block;background:var(--ph)"></video>';
    }
    g.push('<div class="pgal">' + imgs.map(function (m, n) {
      return '<figure style="' + place(m, n) + '">' + (m.video ? vid(m) : V.img(m.src, m.ratio, m.cap, m.label)) + (m.cap ? '<figcaption>' + tx(m.cap) + '</figcaption>' : (m.src || m.video ? '' : '<figcaption>' + tx("[подпись]") + '</figcaption>')) + '</figure>';
    }).join("") + '</div></div>');
    g.push('<div class="bottom"><a href="' + BASE + (x.slug ? '#' + x.slug : '') + '">← ' + esc(x.k ? cap(kname(x)) : UI("все работы")) + '</a><span>viaspinosa.art / strangejell</span><a href="' + wurl(nx) + '">' + esc(UI("дальше")) + ' →</a></div>');
    root.innerHTML = g.join("");
    /* автозапуск коротких роликов только в зоне видимости — не грузим и не крутим то, что за экраном */
    var auto = root.querySelectorAll("video[data-auto]");
    if (auto.length && "IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (es) { es.forEach(function (e) { var v = e.target; if (e.isIntersecting) { var p = v.play(); if (p && p.catch) p.catch(function () {}); } else v.pause(); }); }, { threshold: .25 });
      auto.forEach(function (v) { io.observe(v); });
    }
  }

  /* ---------- CV: отдельная страница ---------- */
  if (page === "cv") {
    var C = L.cv || {}, c = [draft, top("cv")];
    c.push('<div class="ptitle cvhead"><div><a class="back" href="' + BASE + '">← ' + esc(me.name || "Лиза Конышева") + '</a><h1>cv</h1></div>' +
      '<canvas class="gava cvava" data-photo="' + esc(C.photo || "/assets/liza.jpg") + '" width="336" height="336" role="img" aria-label="' + esc(me.name || "Лиза Конышева") + '"></canvas></div>');
    c.push('<div class="pmeta"><div>' + esc(UI("Имя")) + '<b>' + tx(me.name || "Лиза Конышева") + '</b></div><div>' + esc(UI("Город")) + '<b>' + tx(me.city || "") + '</b></div>' +
      '<div>' + esc(UI("Направление")) + '<b>' + esc(K.map(function (x) { return ktag(x); }).join(" ")) + '</b></div><div>' + esc(UI("Контакты")) + '<b>' + contactLinks() + '</b></div></div>');
    c.push('<div class="cvabout"><div class="cvblock"><div class="n">00</div><h3>' + esc(UI("обо мне")) + '</h3>' + String(V.pick(L.about) || "").split(/\n\s*\n/).map(function (p) { return '<p>' + tx(p) + '</p>'; }).join("") + '</div>' +
      (V.pick(L.clients) ? '<div class="cvblock"><div class="n">—</div><h3>' + esc(UI("хочу работать с")) + '</h3><p>' + tx(L.clients) + '</p></div>' : '') +
      '<div class="cvblock"><div class="n">—</div><h3>' + esc(UI("купить работу")) + '</h3><p>' + tx(L.buy) + '</p></div></div>');
    c.push('<div class="cvgrid">');
    [["образование", C.education], ["опыт", C.experience], ["выставки и фестивали", C.exhibitions], ["программы и техники", (C.software || []).concat(C.techniques || [])]].forEach(function (b, i) {
      c.push('<div class="cvblock"><div class="n">0' + (i + 1) + '</div><h3>' + esc(UI(b[0])) + '</h3><ul>' + (b[1] || []).map(function (y) { return '<li>' + tx(y) + '</li>'; }).join("") + '</ul></div>');
    });
    c.push('</div>');
    c.push(bottom('<a href="' + BASE + '">' + esc(UI("все работы")) + ' →</a>'));
    root.innerHTML = c.join("");
    V.gava(root);
  }
})();
