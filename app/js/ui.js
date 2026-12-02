/* ============================================================
   DESIGN QUEST — UI component helpers (vanilla, zero deps)
   ============================================================ */
/* global DQ_I18N */

/* ---- pixel-adjacent 24px icons (Foundations §19: simple silhouettes) ---- */
window.DQ_ICONS = (function () {
  const s = (inner, vb) =>
    `<svg viewBox="${vb || "0 0 24 24"}" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="square" aria-hidden="true">${inner}</svg>`;
  return {
    users: s(`<circle cx="9" cy="8" r="3"/><path d="M3 19c0-3 3-5 6-5s6 2 6 5"/><path d="M16 10a3 3 0 1 0-1.5-5.6"/><path d="M17 14.3c2.2.5 4 2.2 4 4.7"/>`),
    chart: s(`<path d="M4 20h16"/><rect x="6" y="11" width="3" height="7"/><rect x="11" y="7" width="3" height="11"/><rect x="16" y="13" width="3" height="5"/>`),
    chat: s(`<path d="M4 5h16v11H9l-5 4z"/><path d="M8 9h8M8 12h5"/>`),
    tree: s(`<rect x="10" y="3" width="4" height="4"/><rect x="4" y="17" width="4" height="4"/><rect x="16" y="17" width="4" height="4"/><path d="M12 7v4M6 17v-3h12v3M12 11v3"/>`),
    idea: s(`<path d="M12 3a6 6 0 0 1 3.5 10.9c-.7.5-1 1.3-1 2.1h-5c0-.8-.3-1.6-1-2.1A6 6 0 0 1 12 3z"/><path d="M10 19h4M11 21h2"/>`),
    cart: s(`<path d="M4 6h2l2 9h9l2-7H7"/><circle cx="10" cy="18" r="1.4"/><circle cx="16" cy="18" r="1.4"/><path d="M9 6V5a2 2 0 0 1 2-2h2"/>`),
    store: s(`<path d="M4 9l1.5-5h13L20 9"/><path d="M4 9h16v11H4z"/><path d="M9 20v-6h6v6"/><path d="M4 9c0 1.4 1.1 2.5 2.5 2.5S9 10.4 9 9c0 1.4 1.1 2.5 2.5 2.5S14 10.4 14 9c0 1.4 1.1 2.5 2.5 2.5S19 10.4 19 9"/>`),
    checkout: s(`<rect x="4" y="4" width="16" height="16"/><path d="M4 9h16M9 13h6M9 16h4"/>`),
    summary: s(`<rect x="5" y="3" width="14" height="18"/><path d="M8 7h8M8 11h8M8 15h5"/><path d="M15 17.5l1.5 1.5 3-3"/>`),
    pricing: s(`<circle cx="12" cy="12" r="8"/><path d="M12 8v8M9.5 10c0-1 1-1.8 2.5-1.8s2.5.7 2.5 1.8-1 1.5-2.5 2-2.5.9-2.5 2 1 1.8 2.5 1.8 2.5-.8 2.5-1.8"/>`),
    analytics: s(`<path d="M4 20h16"/><path d="M6 16v-4M11 16V8M16 16v-6"/><path d="M4 20V4"/>`),
    feedback: s(`<path d="M4 5h16v10H10l-4 4v-4H4z"/><path d="M8 9h8M8 12h5"/>`),
    product: s(`<rect x="5" y="3" width="14" height="18"/><path d="M9 7h6M9 11h6M9 15h4"/>`),
    final: s(`<path d="M5 4v16"/><path d="M5 5h12l-2.5 3.5L17 12H5"/>`),
    compass: s(`<circle cx="12" cy="12" r="8"/><path d="M15 9l-2 4-4 2 2-4z"/>`),
    target: s(`<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r="1"/>`),
    crd: s(`<circle cx="12" cy="12" r="8"/><path d="M9.5 15.5v-7h3a2 2 0 0 1 0 4h-3"/>`),
    lens: s(`<circle cx="10" cy="10" r="5.5"/><path d="M14.5 14.5L20 20"/><path d="M8 10.5l1.5 1.5 2.5-3"/>`),
    doc: s(`<rect x="5" y="3" width="14" height="18"/><path d="M8 7h8M8 11h8M8 15h5"/>`),
    warn: s(`<path d="M12 4L2.5 20h19z"/><path d="M12 10v4M12 16.5v.5"/>`),
    globe: s(`<circle cx="12" cy="12" r="8"/><path d="M4 12h16M12 4c2.5 2.5 2.5 13 0 16M12 4c-2.5 2.5-2.5 13 0 16"/>`)
  };
})();

window.DQ_UI = (function () {
  const { DQ_ICONS: I } = window;
  const el = (html) => {
    const t = document.createElement("template");
    t.innerHTML = html.trim();
    return t.content.firstElementChild;
  };

  const api = { el };

  api.icon = (name, cls) => `<span class="${cls || ""}">${I[name] || I.doc}</span>`;

  /* Phase 3 asset slots. Files live in app/assets/case001/.
     A missing file becomes a loud dev marker at mount time — never a box. */
  const ASSET_BASE = "assets/case001/";
  api.asset = ({ id, file, alt = "", cls = "", width, height }) => {
    const src = ASSET_BASE + (file || id + ".jpg");
    const klass = ("asset " + cls).trim();
    const a = String(alt).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
    return `<img class="${klass}" src="${src}" alt="${a}" data-asset="${id}"${width ? ` width="${width}"` : ""}${height ? ` height="${height}"` : ""} loading="lazy" decoding="async" />`;
  };

  api.btn = ({ href, id, label, variant = "", arrow = true, disabled = false, cls = "" }) => {
    const tag = href ? "a" : "button";
    const arrowHtml = arrow ? `<span class="btn__arrow">→</span>` : "";
    const attrs = [
      href ? `href="${href}"` : `type="button"`,
      id ? `id="${id}"` : "",
      disabled ? "disabled" : "",
      `class="btn ${variant} ${cls}"`.trim()
    ].join(" ");
    return el(`<${tag} ${attrs}><span>${label}</span>${arrowHtml}</${tag}>`);
  };

  api.badge = ({ text, tone = "brass", dot = false, onlight = false }) =>
    el(`<span class="badge badge--${tone} ${onlight ? "badge--onlight" : ""}">${dot ? '<span class="badge__dot"></span>' : ""}<span>${text}</span></span>`);

  api.marker = (text, tone) => `<div class="marker ${tone ? "marker--" + tone : ""}"><span>${text}</span></div>`;

  /* stepped-corner panel: outer mahogany frame + surface + inner brass highlight */
  api.panel = ({ tone = "parchment", cls = "", inner = "", brackets = false }) => {
    const bk = brackets ? "<span class='bk'></span>" : "";
    return el(`
      <div class="stepped ${cls}">
        <div class="stepped__outer ${brackets ? "brackets" : ""}">${bk}
          <div class="stepped__inner panel--${tone}">
            <div class="inner-pad">${inner}</div>
          </div>
        </div>
      </div>`);
  };

  api.stagebar = (stages, current, done) => {
    const wrap = el(`<nav class="stagebar" aria-label="Case progress"></nav>`);
    stages.forEach((st, i) => {
      if (i > 0) wrap.appendChild(el(`<span class="stagebar__sep" aria-hidden="true">▸</span>`));
      const chip = el(`<span class="stagebar__chip ${done.includes(i) ? "stagebar__chip--done" : ""}" ${i === current ? 'aria-current="step"' : ""}>${st}</span>`);
      wrap.appendChild(chip);
    });
    return wrap;
  };

  api.langtoggle = (current) => {
    const t = el(`<div class="langtoggle" role="group" aria-label="Language">
      <button type="button" class="langtoggle__btn" data-lang="en" aria-pressed="${current === "en"}">English</button>
      <button type="button" class="langtoggle__btn" data-lang="ar" aria-pressed="${current === "ar"}" lang="ar">العربية</button>
    </div>`);
    return t;
  };

  api.navbar = (t, active) => {
    const items = [
      { key: "field", href: "#/field", label: t.nav.items.field },
      { key: "progress", href: "#/progress", label: t.nav.items.progress },
      { key: "profile", href: "#/profile", label: t.nav.items.profile },
      { key: "sources", href: "#/sources", label: t.nav.items.sources }
    ];
    const rail = el(`<nav class="navrail" id="navrail" aria-label="${t.nav.navLabel}"></nav>`);
    items.forEach((it, i) => {
      if (i > 0) rail.appendChild(el(`<span class="navrail__sep" aria-hidden="true">|</span>`));
      const cls = "navrail__link" + (it.key === active ? " is-active" : "");
      rail.appendChild(el(`<a class="${cls}" href="${it.href}"${it.key === active ? ' aria-current="page"' : ""}>${it.label}</a>`));
    });
    return rail;
  };

  api.navtoggle = (t) => el(`
    <button type="button" class="navtoggle" id="navtoggle" aria-expanded="false" aria-controls="navrail" aria-label="${t.nav.menu}">
      <span class="navtoggle__bars" aria-hidden="true"><i></i><i></i><i></i></span>
      <span class="navtoggle__label">${t.nav.menu}</span>
    </button>`);

  api.field = ({ id, label, type = "text", placeholder = "", autocomplete = "off", hint = "" }) => el(`
    <div class="field">
      <label class="field__label" for="${id}">${label}</label>
      <input class="field__input" id="${id}" name="${id}" type="${type}" placeholder="${placeholder}" autocomplete="${autocomplete}" />
      ${hint ? `<p class="field__hint">${hint}</p>` : ""}
      <p class="field__err" id="${id}-err" role="alert" hidden></p>
    </div>`);

  api.topbar = (t, lang, { stagebar = null, nav = null, homeHref = "#/" } = {}) => {
    const bar = el(`
      <header class="topbar">
        <a class="topbar__brand" href="${homeHref}" aria-label="${t.nav.homeLabel}">
          <span class="brand-badge">${t.brand.badge}</span>
          <span class="topbar__word ltr">${t.brand.word}</span>
        </a>
        <span class="topbar__divider" aria-hidden="true"></span>
        ${nav ? '<div class="topbar__navslot"></div>' : ""}
        <span class="topbar__spacer"></span>
        <div class="langtoggle-slot"></div>
        ${nav ? '<div class="topbar__menuslot"></div>' : ""}
        ${stagebar ? `<div class="stagebar-slot"></div>` : ""}
      </header>`);
    if (nav) {
      bar.querySelector(".topbar__navslot").replaceWith(nav);
      bar.querySelector(".topbar__menuslot").replaceWith(api.navtoggle(t));
    }
    if (stagebar) bar.querySelector(".stagebar-slot").replaceWith(stagebar);
    bar.querySelector(".langtoggle-slot").replaceWith(api.langtoggle(lang));
    return bar;
  };

  api.footer = (t) => el(`
    <footer class="foot">
      <span class="mono ltr">${t.footer.status} // ${t.footer.rtl}</span>
      <span>${t.footer.note}</span>
    </footer>`);

  return api;
})();
