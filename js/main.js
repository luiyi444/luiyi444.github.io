/* =========================================================
   RENDER DEL PORTAFOLIO
   Construye las secciones a partir de window.SITE_DATA.
   Sin dependencias externas: funciona en GitHub Pages y en local.
   ========================================================= */
(function () {
  "use strict";

  const D = window.SITE_DATA;

  /* ---------- utilidades ---------- */
  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
  }

  function safeUrl(url) {
    const s = String(url || "").trim();
    // Solo http(s), mailto y anclas internas: nada de javascript: ni data:
    return /^(https?:|mailto:|#)/i.test(s) ? s : "";
  }

  function setLink(node, url) {
    const clean = safeUrl(url);
    if (!clean) {
      node.remove();
      return null;
    }
    node.setAttribute("href", clean);
    if (/^https?:/i.test(clean)) {
      node.setAttribute("target", "_blank");
      node.setAttribute("rel", "noopener noreferrer");
    }
    return node;
  }

  /* Iconos SVG inline (sin dependencias) */
  const icons = {
    github:
      '<svg viewBox="0 0 16 16" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z"/></svg>',
    linkedin:
      '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.55V9h3.57v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.72v20.55C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.72C24 .77 23.2 0 22.22 0Z"/></svg>',
    mail: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/></svg>',
    external:
      '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><path d="M15 3h6v6"/><path d="M10 14 21 3"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>',
    award:
      '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="6"/><path d="M15.5 13 17 22l-5-3-5 3 1.5-9"/></svg>',
    pin: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>',
    camera:
      '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3Z"/><circle cx="12" cy="13" r="3.5"/></svg>',
    print3d:
      '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 3h16"/><path d="M6 3v4l6 5 6-5V3"/><path d="M3 15h5v6H3z"/><path d="m12 12 4 4-4 4-4-4z"/></svg>',
  };

  function icon(name) {
    const span = el("span", "icon");
    span.innerHTML = icons[name] || "";
    span.setAttribute("aria-hidden", "true");
    return span;
  }

  /* =========================================================
     NAVEGACIÓN
     ========================================================= */
  const NAV = [
    { id: "inicio", label: "Inicio" },
    { id: "sobre-mi", label: "Sobre mí" },
    { id: "habilidades", label: "Habilidades" },
    { id: "proyectos", label: "Proyectos" },
    { id: "formacion", label: "Formación" },
    { id: "publicaciones", label: "Publicaciones" },
    { id: "contacto", label: "Contacto" },
  ];

  function buildNav() {
    const menu = $("[data-nav-menu]");
    NAV.forEach((item) => {
      const li = el("li", "nav__item");
      const a = el("a", "nav__link", item.label);
      a.href = "#" + item.id;
      a.dataset.sectionLink = item.id;
      li.appendChild(a);
      menu.appendChild(li);
    });

    $("[data-brand] .nav__name").textContent = "Luiyi Brito";

    const toggle = $("[data-nav-toggle]");
    const menuEl = $("[data-nav-menu]");
    toggle.addEventListener("click", () => {
      const open = document.body.classList.toggle("nav-open");
      toggle.setAttribute("aria-expanded", String(open));
    });
    menuEl.addEventListener("click", (e) => {
      if (e.target.closest("a")) {
        document.body.classList.remove("nav-open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });

    // Resaltar sección activa
    const links = $$("[data-section-link]");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          links.forEach((l) =>
            l.classList.toggle("is-active", l.dataset.sectionLink === entry.target.id)
          );
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    NAV.forEach((item) => {
      const sec = document.getElementById(item.id);
      if (sec) observer.observe(sec);
    });
  }

  /* =========================================================
     SECCIÓN ENCABEZADO COMÚN
     ========================================================= */
  function sectionHead(container, kicker, title, lead) {
    const head = el("div", "section__head");
    if (kicker) head.appendChild(el("p", "section__kicker", kicker));
    head.appendChild(el("h2", "section__title", title));
    if (lead) head.appendChild(el("p", "section__lead", lead));
    container.appendChild(head);
  }

  /* =========================================================
     HERO
     ========================================================= */
  function renderHero() {
    const sec = $('[data-section="inicio"]');
    const grid = el("div", "hero__grid container");

    const info = el("div", "hero__info");
    info.appendChild(el("p", "hero__badge", D.identity.title + " · " + D.identity.location));

    const h1 = el("h1", "hero__title", D.hero.greeting);
    info.appendChild(h1);

    D.hero.paragraphs.forEach((p) => info.appendChild(el("p", "hero__text", p)));

    const quote = el("blockquote", "hero__quote");
    quote.appendChild(el("p", null, "“" + D.hero.quote + "”"));
    info.appendChild(quote);

    const ctas = el("div", "hero__ctas");
    const btnProjects = el("a", "btn btn--primary", D.hero.ctaProjects + " ");
    btnProjects.href = "#proyectos";
    btnProjects.appendChild(icon("arrow"));
    const btnContact = el("a", "btn btn--ghost", D.hero.ctaContact);
    btnContact.href = "#contacto";
    ctas.append(btnProjects, btnContact);
    info.appendChild(ctas);

    const social = el("div", "hero__social");
    const li = el("a", "hero__social-link");
    li.setAttribute("aria-label", "LinkedIn");
    li.innerHTML = icons.linkedin;
    setLink(li, D.links.linkedin);
    social.appendChild(li);

    if (D.links.githubUrl && safeUrl(D.links.githubUrl)) {
      const gh = el("a", "hero__social-link");
      gh.setAttribute("aria-label", "GitHub");
      gh.innerHTML = icons.github;
      setLink(gh, D.links.githubUrl);
      social.appendChild(gh);
    }
    info.appendChild(social);

    // Retrato: espacio reservado hasta tener la fotografía real
    const figure = el("figure", "hero__figure");
    const avatar = el("div", "hero__avatar");
    avatar.appendChild(el("span", "hero__initials", D.identity.initials));
    const caption = el("figcaption", "hero__figcaption", "Espacio para fotografía personal");
    figure.append(avatar, caption);

    grid.append(figure, info);
    sec.appendChild(grid);

    // Fondo decorativo accesible
    const deco = el("div", "hero__grid-bg");
    deco.setAttribute("aria-hidden", "true");
    sec.prepend(deco);
  }

  /* =========================================================
     SOBRE MÍ
     ========================================================= */
  function renderAbout() {
    const sec = $('[data-section="sobre-mi"]');
    sectionHead(sec, "Sobre mí", "Curiosidad, ingeniería y ganas de construir");

    const a = D.about;
    const grid = el("div", "about__grid");

    const cardAcademic = el("article", "card about__card");
    cardAcademic.appendChild(el("h3", "card__title", a.academic.heading));
    a.academic.body.forEach((p) => cardAcademic.appendChild(el("p", "card__text", p)));
    const recog = el("p", "recognition");
    recog.appendChild(icon("award"));
    recog.appendChild(el("span", null, a.academic.recognition));
    cardAcademic.appendChild(recog);

    const cardTeach = el("article", "card about__card");
    cardTeach.appendChild(el("h3", "card__title", a.teaching.heading));
    a.teaching.body.forEach((p) => cardTeach.appendChild(el("p", "card__text", p)));

    grid.append(cardAcademic, cardTeach);
    sec.appendChild(grid);

    const interests = el("div", "chips");
    a.interests.items.forEach((item) => interests.appendChild(el("span", "chip", item)));
    const interestBlock = el("div", "about__interests");
    interestBlock.appendChild(el("h3", "about__interests-title", a.interests.heading));
    interestBlock.appendChild(interests);
    sec.appendChild(interestBlock);
  }

  /* =========================================================
     HABILIDADES
     ========================================================= */
  function renderSkills() {
    const sec = $('[data-section="habilidades"]');
    sectionHead(
      sec,
      "Habilidades",
      "Caja de herramientas",
      "Organizadas por áreas de trabajo. Prefiero mostrar en qué he trabajado antes que asignar porcentajes de dominio."
    );

    const grid = el("div", "skills__grid");
    D.skills.forEach((cat) => {
      const card = el("article", "card skill-card" + (cat.featured ? " skill-card--featured" : ""));
      const title = el("h3", "card__title", cat.name);
      card.appendChild(title);
      if (cat.intro) card.appendChild(el("p", "card__text", cat.intro));
      const list = el("ul", "skill-list");
      cat.items.forEach((item) => {
        const li = el("li", "skill-list__item");
        li.appendChild(el("span", "skill-list__marker", "▸"));
        li.appendChild(el("span", null, item));
        list.appendChild(li);
      });
      card.appendChild(list);

      if (cat.featured) {
        const badge = el("span", "skill-card__badge");
        badge.innerHTML = icons.print3d;
        badge.setAttribute("aria-hidden", "true");
        card.prepend(badge);
      }
      grid.appendChild(card);
    });
    sec.appendChild(grid);

    // Tabla de herramientas con nivel confirmado
    const toolsWrap = el("div", "tools");
    toolsWrap.appendChild(el("h3", "tools__title", "Herramientas y software"));
    const table = el("table", "tools__table");
    table.innerHTML =
      "<thead><tr><th scope=\"col\">Herramienta</th><th scope=\"col\">Nivel o experiencia</th></tr></thead>";
    const tbody = el("tbody");
    D.tools.forEach((t) => {
      const tr = el("tr");
      tr.appendChild(el("td", null, t.tool));
      tr.appendChild(el("td", null, t.level));
      tbody.appendChild(tr);
    });
    table.appendChild(tbody);
    toolsWrap.appendChild(table);
    sec.appendChild(toolsWrap);
  }

  /* =========================================================
     PROYECTOS
     ========================================================= */
  function renderProjects() {
    const sec = $('[data-section="proyectos"]');
    sectionHead(
      sec,
      "Proyectos",
      "Lo que estoy construyendo",
      "Una mezcla de modelamiento, simulación, diseño y fabricación. Varios están en desarrollo: así se ve un cuaderno de exploración, no un escaparate terminado."
    );

    const grid = el("div", "projects__grid");
    D.projects.forEach((p, i) => {
      const card = el("article", "card project-card");
      card.style.setProperty("--delay", i * 60 + "ms");

      // Espacio para material visual real (fotos, renders, videos)
      const media = el("div", "project-card__media");
      if (p.media && p.media.length) {
        p.media.forEach((src) => {
          const img = el("img", "project-card__img");
          img.src = safeUrl(src) || "#";
          img.alt = "Material visual del proyecto: " + p.name;
          img.loading = "lazy";
          media.appendChild(img);
        });
      } else {
        const ph = el("div", "project-card__placeholder");
        ph.appendChild(icon("camera"));
        ph.appendChild(el("span", null, "Espacio para foto, render o diagrama"));
        media.appendChild(ph);
      }
      card.appendChild(media);

      const body = el("div", "project-card__body");
      const meta = el("div", "project-card__meta");
      meta.appendChild(el("span", "tag tag--status", p.status));
      meta.appendChild(el("span", "tag", p.area));
      body.appendChild(meta);

      body.appendChild(el("h3", "project-card__title", p.name));
      body.appendChild(el("p", "card__text", p.description));

      const actions = el("div", "project-card__actions");
      const more = el("button", "btn btn--small btn--ghost", "Ver detalles ");
      more.type = "button";
      more.appendChild(icon("arrow"));
      more.addEventListener("click", () => openProjectModal(p));
      actions.appendChild(more);
      body.appendChild(actions);

      card.appendChild(body);
      grid.appendChild(card);
    });
    sec.appendChild(grid);
  }

  /* ---------- Modal de proyecto ---------- */
  function openProjectModal(p) {
    const modal = $("[data-modal]");
    const content = $("[data-modal-content]");
    content.innerHTML = "";

    const meta = el("div", "project-card__meta");
    meta.appendChild(el("span", "tag tag--status", p.status));
    meta.appendChild(el("span", "tag", p.area));
    content.appendChild(meta);

    const title = el("h3", "modal__title", p.name);
    title.id = "modal-title";
    content.appendChild(title);

    content.appendChild(el("p", "card__text", p.description));

    if (p.aspects && p.aspects.length) {
      content.appendChild(el("h4", "modal__subtitle", "Aspectos técnicos"));
      const list = el("ul", "skill-list");
      p.aspects.forEach((a) => {
        const li = el("li", "skill-list__item");
        li.appendChild(el("span", "skill-list__marker", "▸"));
        li.appendChild(el("span", null, a));
        list.appendChild(li);
      });
      content.appendChild(list);
    }

    const ph = el("div", "project-card__placeholder project-card__placeholder--wide");
    ph.appendChild(icon("camera"));
    ph.appendChild(el("span", null, "Espacio para fotografías, renders, diagramas o videos"));
    content.appendChild(ph);

    if (p.link) {
      const btn = el("a", "btn btn--primary", "Consultar más detalles ");
      btn.appendChild(icon("external"));
      if (setLink(btn, p.link)) content.appendChild(btn);
    }

    modal.hidden = false;
    document.body.classList.add("modal-open");
    $(".modal__close", modal).focus();
  }

  function closeModal() {
    const modal = $("[data-modal]");
    modal.hidden = true;
    document.body.classList.remove("modal-open");
  }

  function buildModal() {
    $$("[data-modal-close]").forEach((btn) => btn.addEventListener("click", closeModal));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !$("[data-modal]").hidden) closeModal();
    });
  }

  /* =========================================================
     FORMACIÓN + DOCENCIA + CERTIFICACIONES
     ========================================================= */
  function renderEducation() {
    const sec = $('[data-section="formacion"]');
    sectionHead(sec, "Formación", "Trayectoria académica");

    const grid = el("div", "education__grid");

    // Universidad
    const uni = el("article", "card education__card");
    uni.appendChild(el("h3", "card__title", D.education.institution));
    uni.appendChild(el("p", "education__degree", D.education.degree + " · " + D.education.semester));
    uni.appendChild(el("h4", "education__subtitle", "Áreas de formación"));
    const areas = el("div", "chips");
    D.education.areas.forEach((a) => areas.appendChild(el("span", "chip chip--small", a)));
    uni.appendChild(areas);
    const recog = el("p", "recognition");
    recog.appendChild(icon("award"));
    recog.appendChild(el("span", null, D.education.recognition));
    uni.appendChild(recog);
    grid.appendChild(uni);

    // Docencia
    const teach = el("article", "card education__card");
    teach.appendChild(el("h3", "card__title", D.teaching.role));
    teach.appendChild(el("p", "education__degree", D.teaching.time));
    const subj = el("p", "education__subjects");
    D.teaching.subjects.forEach((s, i) => {
      if (i > 0) subj.appendChild(document.createTextNode(" · "));
      subj.appendChild(document.createTextNode(s));
    });
    teach.appendChild(subj);
    D.teaching.body.forEach((p) => teach.appendChild(el("p", "card__text", p)));
    const strengths = el("div", "chips");
    D.teaching.strengths.forEach((s) => strengths.appendChild(el("span", "chip chip--small", s)));
    teach.appendChild(strengths);
    grid.appendChild(teach);

    sec.appendChild(grid);

    // Certificaciones
    const certWrap = el("div", "certs");
    certWrap.appendChild(el("h3", "certs__title", "Certificaciones y formación complementaria"));
    const certGrid = el("div", "certs__grid");
    D.certifications.forEach((c) => {
      const card = el("article", "card cert-card");
      card.appendChild(el("h4", "cert-card__name", c.name));
      card.appendChild(el("p", "cert-card__issuer", c.issuer));
      const btn = el("a", "btn btn--small btn--ghost", "Ver certificado ");
      btn.appendChild(icon("external"));
      if (setLink(btn, c.link)) card.appendChild(btn);
      certGrid.appendChild(card);
    });
    certWrap.appendChild(certGrid);
    sec.appendChild(certWrap);
  }

  /* =========================================================
     PUBLICACIONES
     ========================================================= */
  function renderPublications() {
    const sec = $('[data-section="publicaciones"]');
    sectionHead(sec, "Publicaciones", "Contribución académica");

    D.publications.forEach((pub) => {
      const card = el("article", "card pub-card");
      card.appendChild(el("h3", "pub-card__title", pub.title));
      card.appendChild(el("p", "pub-card__venue", pub.venue));
      if (pub.note) card.appendChild(el("p", "card__text", pub.note));
      const btn = el("a", "btn btn--primary", "Consultar publicación ");
      btn.appendChild(icon("external"));
      if (setLink(btn, pub.url)) card.appendChild(btn);
      sec.appendChild(card);
    });
  }

  /* =========================================================
     CONTACTO
     ========================================================= */
  function renderContact() {
    const sec = $('[data-section="contacto"]');
    sectionHead(sec, D.contact.heading, "Conversemos");

    const card = el("div", "card contact__card");
    card.appendChild(el("p", "contact__lead", D.contact.lead));
    card.appendChild(el("p", "card__text", D.contact.body));

    const actions = el("div", "contact__actions");

    const mail = el("a", "btn btn--primary", D.links.email + " ");
    mail.prepend(icon("mail"));
    setLink(mail, "mailto:" + D.links.email);
    actions.appendChild(mail);

    const li = el("a", "btn btn--ghost", "LinkedIn ");
    li.prepend(icon("linkedin"));
    setLink(li, D.links.linkedin);
    actions.appendChild(li);

    if (D.links.githubUrl && safeUrl(D.links.githubUrl)) {
      const gh = el("a", "btn btn--ghost", "GitHub ");
      gh.prepend(icon("github"));
      setLink(gh, D.links.githubUrl);
      actions.appendChild(gh);
    } else {
      const ghPending = el("span", "contact__pending", D.contact.githubPending);
      ghPending.prepend(icon("github"));
      actions.appendChild(ghPending);
    }

    card.appendChild(actions);
    sec.appendChild(card);
  }

  /* =========================================================
     FOOTER
     ========================================================= */
  function renderFooter() {
    const footer = $("[data-footer]");
    footer.appendChild(
      el("p", "footer__name", D.identity.name + " — " + D.identity.title)
    );
    footer.appendChild(el("p", "footer__line", D.footer.line));
    const loc = el("p", "footer__loc");
    loc.appendChild(icon("pin"));
    loc.appendChild(el("span", null, D.identity.location));
    footer.appendChild(loc);
  }

  /* =========================================================
     SEO dinámico
     ========================================================= */
  function renderSEO() {
    const s = D.seo;
    document.title = s.title;
    const setMeta = (attr, key, value) => {
      let m = document.head.querySelector(`meta[${attr}="${key}"]`);
      if (!m) {
        m = document.createElement("meta");
        m.setAttribute(attr, key);
        document.head.appendChild(m);
      }
      m.setAttribute("content", value);
    };
    setMeta("name", "description", s.description);
    setMeta("property", "og:title", s.title);
    setMeta("property", "og:description", s.description);
    if (s.siteUrl) {
      setMeta("property", "og:url", s.siteUrl);
      const img = new URL(s.ogImage, s.siteUrl).href;
      setMeta("property", "og:image", img);
    }
  }

  /* =========================================================
     Animaciones de aparición (sutiles, respetan reduced-motion)
     ========================================================= */
  function buildReveals() {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const targets = $$(".card, .certs__grid .card, .section__head, .about__interests, .contact__card, .pub-card");
    if (reduced || !("IntersectionObserver" in window)) {
      targets.forEach((t) => t.classList.add("is-visible"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    targets.forEach((t) => {
      t.classList.add("reveal");
      io.observe(t);
    });
  }

  /* =========================================================
     INICIO
     ========================================================= */
  document.addEventListener("DOMContentLoaded", () => {
    renderSEO();
    buildNav();
    renderHero();
    renderAbout();
    renderSkills();
    renderProjects();
    renderEducation();
    renderPublications();
    renderContact();
    renderFooter();
    buildModal();
    buildReveals();
  });
})();
