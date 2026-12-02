/* =========================================================
   PORTAFOLIO LUIYI BRITO — render e interacciones
   Todo el contenido proviene de js/data.js (SITE_DATA).
   ========================================================= */
(function () {
  "use strict";

  const D = window.SITE_DATA;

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
    return /^(https?:|mailto:|#)/i.test(s) ? s : "";
  }

  function safeSrc(src) {
    const s = String(src || "").trim();
    return s && !/^javascript:/i.test(s) ? s : "";
  }

  function setLink(node, url) {
    const clean = safeUrl(url);
    if (!clean) { node.remove(); return null; }
    node.setAttribute("href", clean);
    if (/^https?:/i.test(clean)) {
      node.setAttribute("target", "_blank");
      node.setAttribute("rel", "noopener noreferrer");
    }
    return node;
  }

  const icons = {
    mail: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/></svg>',
    linkedin: '<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.55V9h3.57v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.72v20.55C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.72C24 .77 23.2 0 22.22 0Z"/></svg>',
    github: '<svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z"/></svg>',
    external: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><path d="M15 3h6v6"/><path d="M10 14 21 3"/></svg>',
    chevron: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>',
    camera: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3Z"/><circle cx="12" cy="13" r="3.5"/></svg>',
  };

  function icon(name) {
    const span = el("span");
    span.style.display = "inline-flex";
    span.innerHTML = icons[name] || "";
    return span;
  }

  const pad2 = (n) => String(n).padStart(2, "0");

  /* =========================================================
     COLUMNA IZQUIERDA
     ========================================================= */
  const SEMESTER = "Sexto semestre";

  function renderSidebar() {
    // Avatar: fotografía personal o iniciales como marcador
    const avatar = $("[data-fill='avatar']");
    const photo = String(D.identity.photo || "").trim();
    if (photo && !/^javascript:/i.test(photo)) {
      const img = el("img");
      img.src = photo;
      img.alt = "Fotografía de " + D.identity.shortName;
      avatar.appendChild(img);
    } else {
      avatar.appendChild(el("span", "avatar__initials", D.identity.initials));
    }

    $("[data-fill='name']").textContent = D.identity.name;
    $("[data-fill='role']").textContent =
      D.identity.title + " · Universidad Nacional de Colombia – Sede de La Paz";
    $("[data-fill='pill-text']").textContent =
      SEMESTER + " · Top 15 promedios (6 semestres)";

    $("[data-fill='quote']").textContent = "“" + D.hero.quote + "”";

    // Redes sociales (iconos)
    const social = $("[data-fill='social']");
    const mail = el("a", "social-link");
    mail.setAttribute("aria-label", "Correo: " + D.links.email);
    mail.innerHTML = icons.mail;
    setLink(mail, "mailto:" + D.links.email);
    social.appendChild(mail);

    const li = el("a", "social-link");
    li.setAttribute("aria-label", "LinkedIn");
    li.innerHTML = icons.linkedin;
    setLink(li, D.links.linkedin);
    social.appendChild(li);

    const gh = el("a", "social-link");
    gh.setAttribute("aria-label", "GitHub");
    gh.innerHTML = icons.github;
    setLink(gh, D.links.githubUrl);
    social.appendChild(gh);
  }

  /* =========================================================
     HEADER SUPERIOR — navegación de secciones
     ========================================================= */
  function renderTopNav() {
    const nav = $("[data-fill='top-nav']");
    [
      { id: "proyectos", label: "Proyectos" },
      { id: "articulos", label: "Artículos" },
      { id: "certificaciones", label: "Certificaciones" },
      { id: "habilidades", label: "Habilidades" },
    ].forEach((item, i) => {
      const a = el("a", "top-nav__link");
      a.href = "#" + item.id;
      a.dataset.spy = item.id;
      a.appendChild(el("span", "top-nav__index mono", pad2(i + 1)));
      a.appendChild(el("span", null, item.label));
      nav.appendChild(a);
    });
  }

  /* =========================================================
     BENTO DE MÉTRICAS (solo datos reales)
     ========================================================= */
  function renderMetrics() {
    const metrics = [
      { number: "6°", label: "Semestre actual · Ingeniería Mecatrónica" },
      { number: "6", label: "Semestres entre los 15 mejores promedios" },
      { number: pad2(D.projects.length), label: "Proyectos en portafolio" },
      { number: pad2(D.publications.length), label: "Artículo publicado" },
    ];
    const wrap = $("[data-fill='metrics']");
    metrics.forEach((m, i) => {
      const card = el("article", "metric fade-up");
      card.style.setProperty("--delay", i * 70 + "ms");
      card.appendChild(el("p", "metric__number", m.number));
      card.appendChild(el("p", "metric__label", m.label));
      wrap.appendChild(card);
    });
  }

  /* =========================================================
     01 / PROYECTOS
     ========================================================= */
  function renderProjects() {
    $("[data-fill='count-proyectos']").textContent = "/ " + pad2(D.projects.length);
    const grid = $("#projects-grid");

    D.projects.forEach((p, i) => {
      const card = el("article", "project-card fade-up");
      card.style.setProperty("--delay", 120 + i * 70 + "ms");

      // Espacio de imagen: foto/render real o marcador reservado
      const media = el("div", "project-card__media");
      const srcs = (p.media || []).map(safeSrc).filter(Boolean);
      if (srcs.length) {
        srcs.forEach((src) => {
          const img = el("img");
          img.src = src;
          img.alt = "Material visual del proyecto: " + p.name;
          img.loading = "lazy";
          media.appendChild(img);
        });
      } else {
        const ph = el("div", "project-card__placeholder");
        ph.appendChild(icon("camera"));
        ph.appendChild(el("span", null, "Espacio para imagen del proyecto"));
        media.appendChild(ph);
      }
      card.appendChild(media);

      const title = el("h3", "project-card__title");
      if (p.link) {
        const a = el("a", null, p.name);
        setLink(a, p.link);
        title.appendChild(a);
      } else {
        title.appendChild(document.createTextNode(p.name));
      }
      card.appendChild(title);

      if (p.status) card.appendChild(el("span", "project-card__status", p.status));
      card.appendChild(el("p", "project-card__desc", p.description));

      grid.appendChild(card);
    });
  }

  /* =========================================================
     02 / ARTÍCULOS
     ========================================================= */
  function renderArticles() {
    $("[data-fill='count-articulos']").textContent = "/ " + pad2(D.publications.length);
    const list = $("#article-list");

    D.publications.forEach((pub, i) => {
      const yearMatch = String(pub.venue || "").match(/\((\d{4})\)/);
      const year = yearMatch ? yearMatch[1] : "";

      const row = el("a", "article-row fade-up");
      row.style.setProperty("--delay", 200 + i * 80 + "ms");
      const target = pub.url || pub.doi;
      if (!setLink(row, target)) return;

      row.appendChild(el("span", "article-row__year mono", year));

      const body = el("span");
      body.appendChild(el("span", "article-row__title", pub.title));
      if (pub.venue) body.appendChild(el("span", "article-row__venue", pub.venue));
      if (pub.note) body.appendChild(el("span", "article-row__note", pub.note));
      row.appendChild(body);

      const arrow = el("span", "article-row__arrow", "↗");
      arrow.setAttribute("aria-hidden", "true");
      row.appendChild(arrow);

      list.appendChild(row);
    });
  }

  /* =========================================================
     03 / CERTIFICACIONES
     ========================================================= */
  function renderCerts() {
    $("[data-fill='count-certs']").textContent = "/ " + pad2(D.certifications.length);
    const grid = $("#cert-grid");

    D.certifications.forEach((c, i) => {
      const card = el("article", "cert-card fade-up");
      card.style.setProperty("--delay", 260 + i * 70 + "ms");
      card.appendChild(el("h3", "cert-card__name", c.name));
      card.appendChild(el("p", "cert-card__issuer", c.issuer));
      const link = el("a", "cert-card__link", "Credencial ↗");
      setLink(link, c.link);
      card.appendChild(link);
      grid.appendChild(card);
    });
  }

  /* =========================================================
     04 / HABILIDADES (acordeón) + herramientas
     ========================================================= */
  function renderSkills() {
    $("[data-fill='count-skills']").textContent = "/ " + pad2(D.skills.length);
    const acc = $("#skills-accordion");

    D.skills.forEach((cat, i) => {
      const item = el("div", "acc-item" + (i === 0 ? " is-open" : ""));

      const trigger = el("button", "acc-trigger");
      trigger.type = "button";
      trigger.setAttribute("aria-expanded", String(i === 0));
      trigger.appendChild(el("span", null, cat.name));
      trigger.appendChild(el("span", "acc-trigger__count", pad2(cat.items.length)));
      const chev = el("span", "acc-trigger__chevron");
      chev.innerHTML = icons.chevron;
      trigger.appendChild(chev);

      const panel = el("div", "acc-panel");
      if (cat.intro) panel.appendChild(el("p", "acc-panel__intro", cat.intro));
      const ul = el("ul", "acc-panel__items");
      cat.items.forEach((s) => ul.appendChild(el("li", null, s)));
      panel.appendChild(ul);

      trigger.addEventListener("click", () => {
        const open = item.classList.toggle("is-open");
        trigger.setAttribute("aria-expanded", String(open));
      });

      item.append(trigger, panel);
      acc.appendChild(item);
    });

    // Herramientas con nivel confirmado
    const tools = $("[data-fill='tools']");
    if (D.tools && D.tools.length) {
      tools.appendChild(el("h3", "tools__title", "Herramientas y software"));
      D.tools.forEach((t) => {
        const row = el("div", "tools__row");
        row.appendChild(el("span", null, t.tool));
        row.appendChild(el("span", "tools__level", t.level));
        tools.appendChild(row);
      });
    }
  }

  /* =========================================================
     FOOTER
     ========================================================= */
  function renderFooter() {
    const wrap = $("[data-fill='footer']");
    const year = new Date().getFullYear();

    const links = el("nav", "footer__links");
    const mail = el("a", "footer__link");
    mail.innerHTML = icons.mail + "<span>Correo</span>";
    setLink(mail, "mailto:" + D.links.email);
    links.appendChild(mail);

    const li = el("a", "footer__link");
    li.innerHTML = icons.linkedin + "<span>LinkedIn</span>";
    setLink(li, D.links.linkedin);
    links.appendChild(li);

    const gh = el("a", "footer__link");
    gh.innerHTML = icons.github + "<span>GitHub</span>";
    setLink(gh, D.links.githubUrl);
    links.appendChild(gh);

    wrap.appendChild(links);
    wrap.appendChild(
      el("p", "footer__note", "© " + year + " · " + D.identity.name + " · Valledupar, Colombia")
    );
  }

  /* =========================================================
     SCROLL SPY (marca la sección activa en la nav izquierda)
     ========================================================= */
  function buildScrollSpy() {
    const links = $$(".top-nav__link");
    const sections = links
      .map((l) => document.getElementById(l.dataset.spy))
      .filter(Boolean);

    if (!("IntersectionObserver" in window) || !sections.length) return;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          links.forEach((l) =>
            l.classList.toggle("is-active", l.dataset.spy === entry.target.id)
          );
        });
      },
      { rootMargin: "-30% 0px -60% 0px" }
    );
    sections.forEach((s) => io.observe(s));
  }

  /* =========================================================
     INICIO
     ========================================================= */
  document.addEventListener("DOMContentLoaded", () => {
    renderTopNav();
    renderSidebar();
    renderMetrics();
    renderProjects();
    renderArticles();
    renderCerts();
    renderSkills();
    renderFooter();
    buildScrollSpy();
  });
})();
