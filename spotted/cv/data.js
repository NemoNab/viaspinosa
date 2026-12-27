/* Данные CV. Страница /spotted/cv/ собирается из этого файла.
   Концепция: мост между двумя мирами — структура, креатив, люди.
   Тексты в квадратных скобках — заглушки: их пишет Сергей (вкладка «Тексты Сергей» в доке).
   Цифры — только проверенные, без абсолютных сумм (NDA). */
window.CV = {
  draft: false,
  updated: "2026-12",
  name: "Сергей Потапов",
  contacts: {
    telegram: "https://t.me/nemonab",
    email: "spotted@viaspinosa.art",
    city: "Екатеринбург → Алматы"
  },
  photo: "/assets/nab-grain.png", grain: { n: "screen", th: 0.57 },   /* уже с ползунками «Зерна»: экспозиция −0.7, яркость +0.05, контраст +0.31, гамма 1.53 */
  pitch: { ru: "Структурирую творческий процесс и привношу креатив в технические задачи. Десять лет работаю с книгами и комиксами — от продажи и продвижения до вёрстки и редактуры.", en: "I bring structure to creative work and creativity to technical tasks. For ten years I have worked with books and comics, from selling and promotion to layout and editing." },
  about: { ru: "Когда-то давно занимался комиксами. Сделал комикс о ПАУКО-ЗМЕЕ, антологию «БЕНЗИН», паблик и подкаст «ДРКШ». После 2020 года променял комиксы на книготорговлю, а сибирский андерграунд на нормисную жизнь. С тех пор о маргиналах читаю только в книжках, увлекаюсь цифровой графикой и небольшими литературными практиками.", en: "A long time ago I was into comics. I made a comic about PAUKO-ZMEYA (the Spider-Snake), the anthology BENZIN, and the DRKSH community page and podcast. After 2020 I traded comics for bookselling, and the Siberian underground for a normie life. These days I only read about outsiders in books, and I am into digital graphics and small writing practices." },
  /* факты, кейсы и навыки раскладываются по трём колонкам по cat: a структура, d креатив, pr люди */
  facts: [
    { cat: "a", n: "×4", t: { ru: "рост онлайн-продаж за 2023–2025, нижняя оценка", en: "online sales growth in 2023–2025, conservative estimate" } },
    { cat: "d", n: "100+", t: { ru: "предоплат на флагманские книги до закупки партии", en: "prepaid orders for flagship books before the stock was bought" } },
    { cat: "pr", n: { ru: "2 года подряд", en: "2 years running" }, t: { ru: "рекорд выручки «Веранды» за пределами Москвы и Петербурга", en: "record revenue for the Veranda book festival outside Moscow and St Petersburg" } }
  ],
  /* по кейсу на направление: cat — a структура, d креатив, pr люди; id — страница проекта в «Дневнике» */
  cases: [
    { cat: "a", id: "shop", title: { ru: "Интернет-магазин целиком", en: "The whole online store" }, years: { ru: "2023 — сейчас", en: "2023 — now" }, line: { ru: "Сменил студию, перестроил сайт и учёт остатков: выручка выросла вдвое за год, сайт стал витриной двух городов.", en: "Switched web studios and rebuilt the site and stock accounting: revenue doubled in a year, and the site became the storefront for two cities." } },
    { cat: "d", id: "torzhishche", title: { ru: "«ТОРЖИЩЕ»", en: "TORZHISHCHE" }, years: "2026", line: { ru: "Разработал формат распродаж со своим визуальным и медийным стилем — он стал регулярным и узнаваемым.", en: "Developed a sale format with its own visual and media style. It became a regular, recognisable event." } },
    { cat: "pr", id: "t-business", title: { ru: "Интеграция Т-Бизнеса в «Пиотровском»", en: "T-Business integration at Piotrovsky" }, years: "2026", line: { ru: "Впервые вывел магазин в коммерческое партнёрство не только про книги: придумал нативную историю для Т-Бизнеса.", en: "Took the store into its first commercial partnership beyond books: came up with a native story for T-Business." } }
  ],
  skills: [
    { cat: "a", h: "структура", items: [{ ru: "описание процессов", en: "process documentation" }, { ru: "требования и пользовательские истории|учу", en: "requirements and user stories|learning" }, { ru: "BPMN|учу", en: "BPMN|learning" }, { ru: "1С и Битрикс — со стороны заказчика", en: "1C and Bitrix, client side" }, { ru: "Google Таблицы, Apps Script", en: "Google Sheets, Apps Script" }, { ru: "Telegram-боты", en: "Telegram bots" }, { ru: "Jira, Confluence|учу", en: "Jira, Confluence|learning" }] },
    { cat: "d", h: "креатив", items: ["Photoshop, Illustrator, InDesign", "Figma", { ru: "вёрстка HTML и CSS", en: "HTML and CSS" }, { ru: "работа с текстами: копирайтинг, редактура", en: "writing: copywriting, editing" }] },
    { cat: "pr", h: "люди", items: [{ ru: "переговоры и партнёрства", en: "negotiations and partnerships" }, { ru: "работа с подрядчиками", en: "working with contractors" }, { ru: "обучение персонала", en: "staff training" }, { ru: "гайдлайны и процессы работы", en: "guidelines and workflows" }, { ru: "ивент-менеджмент", en: "event management" }] }
  ],

  jobs: [
    { when: { ru: "2025.08 — сейчас", en: "2025.08 — now" }, title: { ru: "PR-директор", en: "PR Director" }, co: { ru: "«Пиотровский», книжный магазин", en: "Piotrovsky bookstore" }, note: "", scope: [{ ru: "интернет-ретейл", en: "online retail" }, { ru: "соцсети и внешние коммуникации", en: "social media and external communications" }, { ru: "ивенты и фестивали", en: "events and festivals" }, { ru: "коммуникация между филиалами в Екатеринбурге и Москве", en: "communication between the Yekaterinburg and Moscow branches" }] },
    { when: "2021.01 — 2025.08", title: { ru: "Контент-менеджер", en: "Content Manager" }, co: { ru: "«Пиотровский»", en: "Piotrovsky" }, note: "", scope: [{ ru: "интернет-магазин и соцсети", en: "online store and social media" }] },
    { when: "2019 — 2020", title: { ru: "Технический редактор", en: "Technical Editor" }, co: { ru: "в газете про охоту", en: "at a hunting newspaper" }, note: "", scope: [] },
    { when: { ru: "с 2019", en: "since 2019" }, title: { ru: "Редактор комиксов", en: "Comics Editor" }, co: { ru: "издательства и собственные проекты", en: "publishers and my own projects" }, note: "", scope: [] },
    { when: "2018", title: { ru: "Верстальщик-ретушёр", en: "Layout Artist and Retoucher" }, co: { ru: "в издательстве комиксов", en: "at a comics publisher" }, note: "", scope: [] },
    { when: "2016 — 2019", title: { ru: "Вёл магазин комиксов", en: "Ran a comics store" }, co: { ru: "в Томске", en: "in Tomsk" }, note: "", scope: [] }
  ],
  education: { ru: "Неоконченное высшее, ФТФ ТГУ; курс школы культурной журналистики", en: "Incomplete higher education, Faculty of Physics and Engineering, Tomsk State University; a course at a cultural journalism school" }
};
