/* ============================================================
   ОБЩИЙ JS: шапка, подвал, форма брони, контакты, слайдеры,
   меню кухни, анимации, страницы бани/номера, памятка.
   Подключается после js/data.js.
   ============================================================ */
(function () {
  "use strict";

  /* ---------- иконки ---------- */
  var ICON = {
    arrow:
      '<svg width="16" height="12" viewBox="0 0 16 12" fill="none" aria-hidden="true"><path d="M1 6h13M10 1.5 14.5 6 10 10.5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    phone:
      '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6.6 10.8c1.4 2.8 3.8 5.2 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.4c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.4 0 .8-.2 1l-2.2 2.2Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    tg:
      '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M21.9 4.1c.3-1.2-.9-2.2-2-1.7L2.7 9.2c-1.2.5-1.1 2.2.1 2.6l4.6 1.5 1.7 5.5c.3 1.1 1.7 1.4 2.5.6l2.5-2.5 4.4 3.3c.9.7 2.2.2 2.4-.9l3-15.2ZM8.5 12.9l9.3-6.1c.4-.2.7.3.4.6l-7.6 7.1c-.3.3-.5.7-.6 1.1l-.3 2.2-1.2-4.9Z"/></svg>',
    wa:
      '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2c-1.6 0-3.1-.4-4.4-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.6-6.1c-.3-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1-.2.3-.6.8-.8 1-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.4-3c-.3-.4 0-.5.1-.7l.4-.5c.1-.2.2-.3.3-.5v-.5c0-.1-.5-1.4-.7-1.9-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.3.3-1 1-1 2.4s1 2.8 1.2 3c.1.2 2 3.1 4.9 4.3.7.3 1.2.5 1.6.6.7.2 1.3.2 1.8.1.6-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.2-.2-.5-.3Z"/></svg>',
  };

  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };
  var page = document.body.getAttribute("data-page") || "";
  var pad2 = function (n) { return (n < 10 ? "0" : "") + n; };
  var ph = function (src, alt, cls) {
    return '<div class="ph ph--img ' + (cls || "") + '"><img src="' + src + '" alt="' + (alt || "") + '" loading="lazy"></div>';
  };
  var bathUrl = function (b) { return "banya.html?id=" + b.id; };
  var waLink = "https://wa.me/" + SITE.wa + "?text=" + encodeURIComponent("Здравствуйте! Хочу забронировать баню на хуторе.");

  /* ---------- шапка ---------- */
  function renderNav() {
    var links = [
      ["index.html", "Главная", "home"],
      ["hutor.html", "Хутор", "hutor"],
      ["index.html#rooms", "Номера", ""],
      ["index.html#events", "Эвент-локации", ""],
      ["bani.html", "Бани", "bani"],
      ["#contact", "Контакты", ""],
    ];
    var li = links.map(function (l) {
      var active = l[2] && (l[2] === page || (l[2] === "bani" && page === "banya")) ? ' class="active"' : "";
      return '<li><a href="' + l[0] + '"' + active + ">" + l[1] + "</a></li>";
    }).join("");

    var header = document.createElement("header");
    header.className = "nav";
    header.innerHTML =
      '<a class="brand" href="index.html"><b>Хутор Русский лес</b><span>На реке Медвенка · Лапино</span></a>' +
      "<nav>" +
      '<div class="nav-overlay" aria-hidden="true"></div>' +
      '<ul class="nav-links">' + li +
      '<li class="nav-cta"><button class="btn btn--solid btn--block" data-book="">Забронировать</button></li>' +
      "</ul></nav>" +
      '<div class="nav-right">' +
      '<a class="nav-phone" href="tel:' + SITE.phone + '">' + SITE.phoneText + "<small>ежедневно 10–23</small></a>" +
      '<a class="nav-callbtn" href="tel:' + SITE.phone + '" aria-label="Позвонить: ' + SITE.phoneText + '">' + ICON.phone + "</a>" +
      '<button class="btn btn--solid" data-book="">Забронировать</button>' +
      '<button class="burger" aria-label="Меню" aria-expanded="false"><span></span><span></span><span></span></button>' +
      "</div>";
    document.body.insertBefore(header, document.body.firstChild);

    var burger = $(".burger", header), ul = $(".nav-links", header), overlay = $(".nav-overlay", header);
    var setMenu = function (open) {
      burger.classList.toggle("open", open);
      ul.classList.toggle("open", open);
      overlay.classList.toggle("open", open);
      burger.setAttribute("aria-expanded", open ? "true" : "false");
      document.body.classList.toggle("menu-open", open);
    };
    burger.addEventListener("click", function () { setMenu(!ul.classList.contains("open")); });
    overlay.addEventListener("click", function () { setMenu(false); });
    ul.addEventListener("click", function () { setMenu(false); });

    var onScroll = function () { header.classList.toggle("scrolled", window.scrollY > 24); };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* ---------- подвал ---------- */
  function renderFooter() {
    var f = document.createElement("footer");
    f.className = "site-foot";
    f.innerHTML =
      '<div class="container">' +
      '<div class="brand"><b>Хутор Русский лес</b><span>На реке Медвенка · Лапино</span></div>' +
      '<nav class="foot-links">' +
      '<a href="index.html">Главная</a><a href="hutor.html">Хутор</a>' +
      '<a href="index.html#rooms">Номера</a><a href="index.html#events">Эвент-локации</a>' +
      '<a href="bani.html">Бани</a><a href="pamyatka.html">Памятка гостю</a>' +
      '<a href="tel:' + SITE.phone + '">' + SITE.phoneText + "</a>" +
      "</nav>" +
      "<small>© " + new Date().getFullYear() + " Хутор «Русский лес»</small>" +
      "</div>";
    document.body.appendChild(f);
  }

  /* ---------- волнистая линия ---------- */
  function renderRivers() {
    $$("[data-river]").forEach(function (el) {
      el.outerHTML =
        '<div class="riverline" aria-hidden="true"><svg viewBox="0 0 1440 46" preserveAspectRatio="none">' +
        '<path d="M0 23 C 120 8, 240 38, 360 23 S 600 8, 720 23 S 960 38, 1080 23 S 1320 8, 1440 23"/></svg></div>';
    });
    // градиент для линии — один раз на страницу
    var defs = document.createElement("div");
    defs.innerHTML =
      '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>' +
      '<linearGradient id="rg" x1="0" y1="0" x2="1" y2="0">' +
      '<stop offset="0" stop-color="#3A3526" stop-opacity="0"/><stop offset=".5" stop-color="#8C2F26"/>' +
      '<stop offset="1" stop-color="#3A3526" stop-opacity="0"/></linearGradient></defs></svg>';
    document.body.appendChild(defs.firstChild);
  }

  /* ---------- контакты ---------- */
  var MAP_SRC = "https://yandex.ru/map-widget/v1/?ll=37.152883%2C55.682585&z=15&pt=37.152883%2C55.682585%2Cpm2rdm";
  function contactHTML(eyebrow, heading, text) {
    return (
      '<section class="section" id="contact"><div class="container contact"><div>' +
      '<span class="eyebrow ember">' + eyebrow + "</span>" +
      '<h2 class="raccoon__title">' + heading + "</h2>" +
      '<p style="color:var(--text-dim);margin-top:1.2rem">' + text + "</p>" +
      '<div class="contact__rows">' +
      '<div class="crow"><span>Телефон</span><b><a href="tel:' + SITE.phone + '">' + SITE.phoneText + "</a></b></div>" +
      '<div class="crow"><span>Адрес</span><b>Московская область, д. Лапино</b><b>на берегу реки Медвенка</b></div>' +
      '<div class="crow"><span>Режим работы</span><b>Ежедневно, 10:00 — 23:00</b></div>' +
      "</div>" +
      '<div class="mt-2"><button class="btn btn--solid" data-book="">Оставить заявку</button></div>' +
      "</div>" +
      '<div class="contact__map"><iframe title="Яндекс Карты — хутор на реке Медвенка, Лапино" src="' + MAP_SRC + '" loading="lazy" allowfullscreen></iframe></div>' +
      "</div></section>"
    );
  }
  function renderContacts() {
    $$("[data-contact]").forEach(function (el) {
      el.outerHTML = contactHTML(el.dataset.eyebrow, el.dataset.heading, el.dataset.text);
    });
  }

  /* ---------- форма бронирования ---------- */
  var modal;
  function renderModal() {
    modal = document.createElement("div");
    modal.className = "modal";
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.setAttribute("aria-label", "Бронирование");
    var msgr = function (center, tgLabel) {
      return (
        '<div class="msgr' + (center ? " msgr--center" : "") + '">' +
        '<a class="msgr__btn msgr__btn--tg" href="' + SITE.tg + '" target="_blank" rel="noopener noreferrer">' + ICON.tg + "<span>" + tgLabel + "</span></a>" +
        '<a class="msgr__btn msgr__btn--wa" href="' + waLink + '" target="_blank" rel="noopener noreferrer">' + ICON.wa + "<span>WhatsApp</span></a>" +
        "</div>"
      );
    };
    modal.innerHTML =
      '<div class="modal__bg"></div>' +
      '<div class="modal__card">' +
      '<button class="modal__close" aria-label="Закрыть">×</button>' +
      '<form class="modal__form" novalidate>' +
      '<span class="eyebrow ember">Бронирование</span>' +
      "<h3>Записаться на баню</h3>" +
      "<p>Заполните форму — откроем чат с нами в Telegram. Или напишите напрямую:</p>" +
      msgr(false, "Telegram") +
      '<div class="field"><label for="bk-name">Ваше имя</label><input id="bk-name" type="text" placeholder="Имя" autocomplete="name" required></div>' +
      '<div class="field"><label for="bk-phone">Телефон</label><input id="bk-phone" type="tel" placeholder="+7 ___ ___-__-__" autocomplete="tel" required></div>' +
      '<div class="field"><label for="bk-bath">Что бронируем</label><select id="bk-bath">' +
      BOOKING_OPTIONS.map(function (o) { return "<option>" + o + "</option>"; }).join("") +
      "</select></div>" +
      '<button type="submit" class="btn btn--solid btn--block">Отправить заявку в Telegram</button>' +
      "</form>" +
      '<div class="modal__ok" hidden>' +
      '<div class="tick">✓</div><h3>Почти готово!</h3>' +
      "<p>Мы открыли наш чат в Telegram, а текст заявки скопировали — просто вставьте его в сообщение и отправьте.</p>" +
      msgr(true, "Открыть Telegram") +
      '<button type="button" class="btn btn--ghost btn--block" data-close>Закрыть</button>' +
      "</div></div>";
    document.body.appendChild(modal);

    var form = $(".modal__form", modal), ok = $(".modal__ok", modal);
    $(".modal__bg", modal).addEventListener("click", closeModal);
    $(".modal__close", modal).addEventListener("click", closeModal);
    $("[data-close]", modal).addEventListener("click", closeModal);
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && modal.classList.contains("open")) closeModal();
    });
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = $("#bk-name").value.trim(), phone = $("#bk-phone").value.trim(), what = $("#bk-bath").value;
      if (!name || !phone) {
        (name ? $("#bk-phone") : $("#bk-name")).focus();
        return;
      }
      // t.me не умеет предзаполнять текст личного чата —
      // копируем заявку в буфер и открываем диалог с @HutorBanya
      var msg = "Здравствуйте! Хочу забронировать: " + what + ".\nИмя: " + name + "\nТелефон: " + phone;
      if (navigator.clipboard) navigator.clipboard.writeText(msg).catch(function () {});
      window.open(SITE.tg, "_blank", "noopener");
      form.hidden = true;
      ok.hidden = false;
    });
  }
  function openModal(what) {
    $(".modal__form", modal).hidden = false;
    $(".modal__ok", modal).hidden = true;
    if (what && BOOKING_OPTIONS.indexOf(what) !== -1) $("#bk-bath").value = what;
    modal.classList.add("open");
    document.body.style.overflow = "hidden";
  }
  function closeModal() {
    modal.classList.remove("open");
    document.body.style.overflow = "";
  }
  document.addEventListener("click", function (e) {
    var t = e.target.closest("[data-book]");
    if (t) { e.preventDefault(); openModal(t.getAttribute("data-book")); }
  });

  /* ---------- карточки бань ---------- */
  function bathCard(b) {
    return (
      '<article class="bcard reveal">' +
      '<a class="bcard__img" href="' + bathUrl(b) + '">' + ph(b.img, b.name) + "</a>" +
      '<div class="bcard__body">' +
      '<h3><a href="' + bathUrl(b) + '">' + b.name + "</a></h3>" +
      '<div class="bcard__meta"><span>' + b.area + "</span><span>" + b.capFull + "</span><span>" + b.tag + "</span></div>" +
      "<p>" + b.short + "</p>" +
      '<p class="bcard__more"><a class="link-arrow" href="' + bathUrl(b) + '">Подробнее ' + ICON.arrow + "</a></p>" +
      '<div class="bcard__foot"><div class="price"><b>' + b.price + "</b> <span>/ час</span></div>" +
      '<button class="btn" data-book="' + b.name + '">Бронь</button></div>' +
      "</div></article>"
    );
  }
  function bathDetail(b) {
    return (
      '<div class="detail reveal" id="' + b.id + '">' +
      '<div class="detail__media"><span class="detail__tag">' + b.tag + "</span>" + ph(b.img, b.name) + "</div>" +
      '<div class="detail__body">' +
      '<span class="eyebrow ember">' + b.eyebrow + "</span><h2>" + b.name + "</h2><p>" + b.long + "</p>" +
      '<div class="statline"><div><b>' + b.area + "</b><span>площадь</span></div><div><b>" + b.statCap +
      "</b><span>человек</span></div><div><b>" + b.price + "</b><span>в час</span></div></div>" +
      '<div class="detail__foot"><button class="btn btn--solid" data-book="' + b.name + '">Забронировать</button>' +
      '<a class="link-arrow" href="' + bathUrl(b) + '">Подробнее ' + ICON.arrow + "</a>" +
      '<span class="detail__hint">' + b.foot + "</span></div>" +
      "</div></div>"
    );
  }
  function renderBathLists() {
    $$("[data-bath-cards]").forEach(function (el) {
      var skip = el.getAttribute("data-bath-cards");
      el.innerHTML = BATHS.filter(function (b) { return b.id !== skip; }).map(bathCard).join("");
    });
    $$("[data-bath-details]").forEach(function (el) { el.innerHTML = BATHS.map(bathDetail).join(""); });
    $$("[data-pricelist]").forEach(function (el) {
      el.innerHTML =
        BATHS.map(function (b) {
          return (
            '<div class="prow"><h4>' + b.name + '</h4><div class="pm">' + b.area + " · " + b.capFull + " · " + b.tag +
            '</div><div class="pp">' + b.price + '<small>в час</small></div><button class="btn" data-book="' + b.name + '">Забронировать</button></div>'
          );
        }).join("") +
        '<div class="prow"><h4>Встреча с енотом</h4><div class="pm">покормить, погладить, фото</div><div class="pp">визит</div>' +
        '<button class="btn" data-book="Встреча с енотом">Записаться</button></div>';
    });
  }

  /* ---------- памятка гостю ---------- */
  function pamyatkaHTML(b, printable) {
    var rows = extrasFor(b.id).map(function (e) {
      return (
        '<li><span class="pam__name">' + e.name + (e.note ? " <small>(" + e.note + ")</small>" : "") +
        '</span><i class="pam__dots"></i><b class="pam__price">' + e.price + "</b></li>"
      );
    }).join("");
    return (
      '<article class="pam' + (printable ? " pam--print" : "") + '" id="pam-' + b.id + '">' +
      '<div class="pam__head"><span class="eyebrow ember">Памятка гостю</span>' +
      "<h3>" + b.name + "</h3>" +
      "<p>Хутор «Русский лес» · река Медвенка</p></div>" +
      '<ul class="pam__list">' + rows + "</ul>" +
      '<p class="pam__steam"><b>Парения.</b> Также у нас можно заказать индивидуальные и коллективные парения.</p>' +
      '<div class="pam__call"><span>Мы всегда на связи и рады вам помочь</span>' +
      '<a href="tel:' + SITE.staffPhone + '">' + SITE.staffPhoneText + "</a></div>" +
      "</article>"
    );
  }
  window.pamyatkaHTML = pamyatkaHTML;

  /* ---------- страница бани ---------- */
  function renderBathPage(root) {
    var id = new URLSearchParams(location.search).get("id");
    var b = BATHS.filter(function (x) { return x.id === id; })[0];
    if (!b) { location.replace("bani.html"); return; }
    document.title = b.name + " на реке в Лапино — Хутор «Русский лес»";
    var feats = function (list) {
      return list.map(function (f, i) {
        return '<div class="feature"><span class="num">' + pad2(i + 1) + '</span><div><h3 class="feature__title">' + f.title + "</h3><p>" + f.text + "</p></div></div>";
      }).join("");
    };
    root.innerHTML =
      '<section class="hero hero--sm hero--page"><div class="hero__media">' + ph(b.img, b.name) + "</div>" +
      '<div class="hero__inner"><span class="eyebrow ember">' + b.eyebrow + "</span><h1>" + b.name + "</h1>" +
      '<p class="hero__sub">' + b.heroLine + "</p>" +
      '<div class="hero__meta"><div class="chip"><span class="dot"></span><b>' + b.area + '</b> площадь</div>' +
      '<div class="chip"><span class="dot"></span><b>' + b.statCap + '</b> человек</div>' +
      '<div class="chip"><span class="dot"></span><b>' + b.price + "</b> в час</div></div></div></section>" +
      "<div data-river></div>" +

      '<section class="section"><div class="container split"><div class="split__body reveal">' +
      '<span class="eyebrow">О бане</span><h2>' + b.heroLine + "</h2>" +
      b.about.map(function (p) { return "<p>" + p + "</p>"; }).join("") +
      '<div class="hero__cta"><button class="btn btn--solid" data-book="' + b.name + '">Забронировать баню</button>' +
      '<a class="btn btn--ghost" href="bani.html">Все бани</a></div></div>' +
      ph(b.gallery[1], b.name, "reveal") + "</div></section>" +

      '<section class="section section--alt"><div class="container">' +
      '<div class="section-head reveal"><span class="eyebrow">Галерея</span><h2>Как выглядит ' + b.name.toLowerCase() + "</h2></div>" +
      '<div class="gallery reveal">' + ph(b.gallery[0], b.name, "g-big") + ph(b.gallery[1], b.name) + ph(b.gallery[2], b.name) + ph(b.gallery[3], b.name, "g-wide") + "</div>" +
      "</div></section>" +

      '<section class="section"><div class="container">' +
      '<div class="section-head reveal"><span class="eyebrow ember">Особенности</span><h2>Из чего складывается пар</h2></div>' +
      '<div class="features features--2x2 reveal">' + feats(b.features) + "</div></div></section>" +

      '<section class="section section--alt"><div class="container">' +
      '<div class="section-head reveal"><span class="eyebrow">Как проходит визит</span><h2>От порога до самовара</h2></div>' +
      '<div class="features reveal">' + feats(b.program) + "</div></div></section>" +

      '<section class="section" id="pamyatka"><div class="container">' +
      '<div class="section-head reveal"><span class="eyebrow ember">Дополнительно</span><h2>Допы в бане и цены</h2>' +
      "<p>Всё это можно заказать на месте — просто позвоните сотрудникам.</p></div>" +
      '<div class="pam-wrap reveal">' + pamyatkaHTML(b) +
      '<p class="pam-print"><a class="link-arrow" href="pamyatka.html?id=' + b.id + '">Версия для печати ' + ICON.arrow + "</a></p></div>" +
      "</div></section>" +

      '<section class="section section--alt"><div class="container quote reveal">' +
      '<span class="eyebrow ember center">Стоимость</span>' +
      "<blockquote>" + b.price + " <em>в час</em> — баня полностью ваша, " + b.capFull + "</blockquote>" +
      '<div class="hero__cta price-cta"><button class="btn btn--solid" data-book="' + b.name + '">Забронировать</button></div>' +
      "</div></section>" +

      '<section class="section"><div class="container">' +
      '<div class="section-head reveal"><span class="eyebrow ember">Другие бани</span><h2>Посмотрите остальные</h2></div>' +
      '<div class="baths baths--pair" data-bath-cards="' + b.id + '"></div></div></section>' +

      "<div data-river></div>" +
      '<div data-contact data-eyebrow="Бронирование" data-heading="Забронировать «' + b.name + '»" data-text="Оставьте заявку или позвоните — подтвердим дату и подготовим баню к вашему приезду."></div>';
  }

  /* ---------- страница номера ---------- */
  function renderRoomPage(root) {
    var id = new URLSearchParams(location.search).get("id");
    var r = ROOMS.filter(function (x) { return x.id === id; })[0];
    if (!r) { location.replace("index.html#rooms"); return; }
    var o = ROOMS.filter(function (x) { return x.id !== r.id; })[0];
    document.title = r.name + " у реки в Лапино — Хутор «Русский лес»";
    root.innerHTML =
      '<section class="hero hero--sm hero--page"><div class="hero__media">' + ph(r.img, r.name) + "</div>" +
      '<div class="hero__inner"><span class="eyebrow ember">' + r.eyebrow + "</span><h1>" + r.name + "</h1>" +
      '<p class="hero__sub">' + r.heroLine + "</p>" +
      '<div class="hero__meta"><div class="chip"><span class="dot"></span><b>' + r.capacity + "</b></div>" +
      '<div class="chip"><span class="dot"></span><b>' + r.price + "</b> за " + r.per + "</div></div></div></section>" +
      "<div data-river></div>" +

      '<section class="section"><div class="container split"><div class="split__body reveal">' +
      '<span class="eyebrow">О номере</span><h2>' + r.heroLine + "</h2>" +
      r.about.map(function (p) { return "<p>" + p + "</p>"; }).join("") +
      '<div class="hero__cta"><button class="btn btn--solid" data-book="' + r.name + '">Забронировать номер</button>' +
      '<a class="btn btn--ghost" href="index.html#rooms">Все номера</a></div></div>' +
      ph(r.gallery[1], r.name, "reveal") + "</div></section>" +

      '<section class="section section--alt"><div class="container">' +
      '<div class="section-head reveal"><span class="eyebrow">Галерея</span><h2>Как выглядит номер</h2></div>' +
      '<div class="gallery reveal">' + ph(r.gallery[0], r.name, "g-big") + ph(r.gallery[1], r.name) + ph(r.gallery[2], r.name) + ph(r.gallery[3], r.name, "g-wide") + "</div>" +
      "</div></section>" +

      '<section class="section"><div class="container">' +
      '<div class="section-head reveal"><span class="eyebrow ember">Что внутри</span><h2>Всё для спокойной ночёвки</h2></div>' +
      '<div class="features features--2x2 reveal">' +
      r.features.map(function (f, i) {
        return '<div class="feature"><span class="num">' + pad2(i + 1) + '</span><div><h3 class="feature__title">' + f.title + "</h3><p>" + f.text + "</p></div></div>";
      }).join("") +
      "</div></div></section>" +

      '<section class="section section--alt"><div class="container quote reveal">' +
      '<span class="eyebrow ember center">Стоимость</span>' +
      "<blockquote>" + r.price + " <em>за " + r.per + "</em> — " + r.capacity + "</blockquote>" +
      '<p class="room-note">Заезд и выезд — по договорённости с менеджером. Завтрак и баню можно добавить при бронировании.</p>' +
      '<div class="hero__cta price-cta"><button class="btn btn--solid" data-book="' + r.name + '">Забронировать</button></div>' +
      "</div></section>" +

      '<section class="section"><div class="container">' +
      '<div class="section-head reveal"><span class="eyebrow ember">Посмотрите ещё</span><h2>Другой номер</h2></div>' +
      '<div class="scard reveal"><div class="scard__media"><img src="' + o.img + '" alt="' + o.name + '" loading="lazy">' +
      '<span class="detail__tag">' + o.tag + "</span></div>" +
      '<div class="scard__body"><span class="eyebrow ember">' + o.eyebrow + "</span><h3>" + o.name + "</h3>" +
      '<p class="scard__bio">' + o.about[0] + "</p>" +
      '<div class="ocard__foot"><div class="price"><b>' + o.price + "</b> <span>/ " + o.per + "</span></div>" +
      '<a class="btn" href="nomer.html?id=' + o.id + '">Подробнее</a></div></div></div>' +
      "</div></section>" +

      "<div data-river></div>" +
      '<div data-contact data-eyebrow="Бронирование" data-heading="Забронировать «' + r.short + '»" data-text="Оставьте заявку или позвоните — подтвердим даты и подготовим номер к вашему приезду."></div>';
  }

  /* ---------- горизонтальные слайдеры ---------- */
  // своя анимация вместо behavior:"smooth" — тот молча отменяется
  // в связке со scroll-snap в части браузеров
  function initSliders() {
    $$("[data-slider]").forEach(function (box) {
      var track = $(".fslider__track", box);
      $$("[data-dir]", box).forEach(function (btn) {
        btn.addEventListener("click", function () {
          var dir = +btn.getAttribute("data-dir");
          var card = track.firstElementChild;
          var step = card ? card.offsetWidth + 16 : 360;
          var start = track.scrollLeft;
          var target = Math.max(0, Math.min(start + dir * step, track.scrollWidth - track.clientWidth));
          if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { track.scrollLeft = target; return; }
          var t0 = null, dur = 450;
          var frame = function (ts) {
            if (t0 === null) t0 = ts;
            var p = Math.min(1, (ts - t0) / dur);
            track.scrollLeft = start + (target - start) * (1 - Math.pow(1 - p, 3));
            if (p < 1) requestAnimationFrame(frame);
          };
          requestAnimationFrame(frame);
        });
      });
    });
  }

  /* ---------- меню кухни (вкладки) ---------- */
  function initFoodTabs() {
    $$(".ftab").forEach(function (tab) {
      tab.addEventListener("click", function () {
        var id = tab.getAttribute("data-tab");
        $$(".ftab").forEach(function (t) {
          var on = t === tab;
          t.classList.toggle("ftab--on", on);
          t.setAttribute("aria-pressed", on ? "true" : "false");
        });
        $$(".fmenu__board").forEach(function (b) { b.hidden = b.getAttribute("data-board") !== id; });
      });
    });
  }

  /* ---------- плавное появление ---------- */
  function initReveal() {
    var els = $$(".reveal");
    if (!("IntersectionObserver" in window)) { els.forEach(function (el) { el.classList.add("in"); }); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    els.forEach(function (el) { io.observe(el); });
  }

  /* ---------- запуск ---------- */
  var root = $("#page");
  if (page === "banya" && root) renderBathPage(root);
  if (page === "nomer" && root) renderRoomPage(root);
  renderNav();
  renderBathLists();
  renderRivers();
  renderContacts();
  renderFooter();
  renderModal();
  // стрелки «→» в разметке заменяем на svg-иконку
  $$(".link-arrow, .fslider__nav button").forEach(function (el) {
    el.innerHTML = el.innerHTML.replace(/→/g, ICON.arrow);
  });
  initSliders();
  initFoodTabs();
  initReveal();
  // якорь в адресе (index.html#rooms) — докручиваем после отрисовки
  if (location.hash.length > 1) {
    var target = document.getElementById(location.hash.slice(1));
    if (target) setTimeout(function () { target.scrollIntoView(); }, 50);
  }
})();
