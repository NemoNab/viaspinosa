/* Собирает страницу CV из window.CV. Концепция «мост»: шапка, затем три колонки —
   структура, креатив, люди; в каждой факт, кейс и навыки. Ниже опыт. */
(function () {
  var C = window.CV, root = document.getElementById("cv");
  if (!C || !root) return;
  var H = window.V, esc = H.esc, UI = H.UI, tx = H.tx, en = H.lang === "en";
  var S = window.SITE || {}, stText = H.status(S, "n"), me = H.person(S, "n");
  var COLS = [
    { k: "a", tag: ["[С]", "[S]"], name: ["структура", "structure"], sub: ["процессы, системы, автоматизация", "processes, systems, automation"] },
    { k: "d", tag: ["[К]", "[C]"], name: ["креатив", "creative"], sub: ["дизайн, картинки, решения", "design, images, ideas"] },
    { k: "pr", tag: ["[Л]", "[P]"], name: ["люди", "people"], sub: ["пиар, события, команда", "PR, events, team"] }
  ];
  function L(a) { return a[en ? 1 : 0]; }
  function of(list, k) { return (list || []).filter(function (x) { return x.cat === k; }); }
  var h = [];

  if (C.draft) h.push('<div class="draft">' + esc(UI("черновик · тексты в работе")) + '</div>');
  h.push('<div class="wrap">');
  h.push('<div class="bar"><a href="/spotted/">← ' + esc(UI("портфолио")) + '</a>' +
    '<span class="st">' + (stText ? '● ' + tx(stText) + '<span class="sep"> · </span>' : '') + H.langSwitch() + '</span></div>');

  /* шапка: имя и фраза, контакты */
  h.push('<header class="hero">');
  h.push('<div class="lead">' + (C.photo ? '<canvas class="photo gava" data-print data-photo="' + esc(C.photo) + '"' + (C.grain ? ' data-n="' + C.grain.n + '" data-cell="1" data-th="' + C.grain.th + '"' : '') + ' width="336" height="336" role="img" aria-label="' + esc(me.name || C.name) + '"></canvas>' : ''));
  h.push('<h1 class="name">' + esc(String(me.name || C.name).toLowerCase()) + '</h1></div>');
  h.push('<div class="side"><p class="pitch">' + tx(C.pitch) + '</p>');
  h.push('<div class="contacts">' +
    '<a class="pill main keep" href="' + esc(C.contacts.telegram) + '">telegram ↗</a>' +
    '<a class="pill keep" href="mailto:' + esc(C.contacts.email) + '">' + esc(C.contacts.email) + '</a>' +
    '<span class="pill dim keep">' + tx(me.city || C.contacts.city) + '</span>' +
    '<button class="pill" type="button" id="pdf">' + esc(UI("скачать pdf ↓")) + '</button></div></div>');
  h.push('</header>');

  /* мост: три колонки */
  h.push('<section class="bridge">');
  COLS.forEach(function (c) {
    h.push('<div class="pier">');
    h.push('<div class="ph1"><span class="t">' + esc(L(c.tag)) + '</span><h2>' + esc(L(c.name)) + '</h2><span class="sub">' + esc(L(c.sub)) + '</span></div>');
    of(C.facts, c.k).forEach(function (f) { h.push('<div class="fact"><b>' + tx(f.n) + '</b><span>' + tx(f.t) + '</span></div>'); });
    of(C.cases, c.k).forEach(function (x) {
      h.push('<div class="case"><div class="k">' + esc(UI("кейс")) + (x.years ? ' · ' + tx(x.years) : '') + '</div>' +
        '<h3>' + (x.id ? '<a href="/spotted/' + esc(x.id) + '/">' + tx(x.title) + '</a>' : tx(x.title)) + '</h3>' +
        '<p>' + tx(x.line) + '</p>' + (x.id ? '<a class="more" href="/spotted/' + esc(x.id) + '/">' + esc(UI("подробнее")) + ' →</a>' : '') + '</div>');
    });
    of(C.skills, c.k).forEach(function (g) {
      h.push('<ul class="skills">' + g.items.map(function (s) {
        var p = String(H.pick(s)).split("|"); return '<li>' + tx(p[0]) + (p[1] ? '<em>' + esc(p[1]) + '</em>' : '') + '</li>';
      }).join("") + '</ul>');
    });
    h.push('</div>');
  });
  h.push('</section>');

  /* обо мне */
  if (C.about) h.push('<section class="row about"><div class="lbl">' + esc(UI("обо мне")) + '</div><div class="body"><p>' + tx(C.about) + '</p></div></section>');

  /* опыт */
  h.push('<section class="row"><div class="lbl">' + esc(UI("опыт")) + '</div><div class="body">');
  C.jobs.forEach(function (j) {
    h.push('<div class="job"><div class="when">' + tx(j.when) + '</div><div>');
    h.push('<h3>' + tx(j.title) + ' <span class="co">· ' + tx(j.co) + '</span></h3>');
    if (j.note) h.push('<p class="note">' + tx(j.note) + '</p>');
    if (j.scope && j.scope.length) h.push('<p class="scope">' + j.scope.map(function (s) { return tx(s); }).join(' <i>·</i> ') + '</p>');
    h.push('</div></div>');
  });
  h.push('</div></section>');
  if (C.education) h.push('<section class="row"><div class="lbl">' + esc(UI("образование")) + '</div><div class="body"><p class="edu">' + tx(C.education) + '</p></div></section>');

  h.push('<div class="end"><a class="big" href="' + esc(C.contacts.telegram) + '">' + esc(UI("написать")) + ' ↗</a>' +
    '<span class="mono" style="color:var(--m)">' + esc(UI("обновлено")) + ' ' + esc(C.updated) + '</span></div></div>');

  root.innerHTML = h.join("");
  H.gava(root);
  var b = document.getElementById("pdf");
  if (b) b.addEventListener("click", function () { window.print(); });
})();
