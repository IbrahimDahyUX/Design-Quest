/* ============================================================
   DESIGN QUEST — product shell screens
   Auth (local testing build) · The Field · Case Library ·
   Progress · Profile · Sources
   Content: approved product documents + approved Figma library.
   No invented case facts, metrics, identities or security claims.
   ============================================================ */
/* global DQ_UI, DQ_I18N */
(function () {
  const { el, btn, badge } = DQ_UI;

  const A = () => window.DQ_STATE;
  const txt = (v) => String(v == null ? "" : v);

  /* ---------- shared chrome ---------- */
  function productHead(t, { kicker, title, lede, back }) {
    const head = el(`<div class="prodhead">
      ${back ? `<a class="prodhead__back" href="${back.href}"><span class="arr">→</span><span>${back.label}</span></a>` : ""}
      <div class="hero__kicker"><span class="rule"></span><span class="t-mono-label">${kicker}</span></div>
      <h1 class="t-display-l" id="prod-h">${title}</h1>
      <p class="t-body-l lede mt-3" style="max-width:62ch">${lede}</p>
    </div>`);
    return head;
  }

  function authShell(t, inner, { title }) {
    const wrap = el(`<section class="screen-product auth" aria-labelledby="auth-h"></section>`);
    const back = el(`<a class="prodhead__back" href="#/intro/4"><span class="arr">→</span><span>${t.auth.back}</span></a>`);
    wrap.appendChild(back);
    const panel = DQ_UI.panel({
      tone: "slate",
      brackets: true,
      inner: `
        <div class="authcard">
          <div class="hero__kicker"><span class="rule"></span><span class="t-mono-label">${title.kicker}</span></div>
          <h1 class="t-display-l" id="auth-h">${title.title}</h1>
          <p class="t-body-m lede mt-3">${title.lede}</p>
          <p class="authnotice mt-4">${t.auth.notice}</p>
          <div class="authform mt-5"></div>
        </div>`
    });
    panel.querySelector(".authform").appendChild(inner);
    wrap.appendChild(panel);
    return wrap;
  }

  function setErr(input, message) {
    const box = document.getElementById(input.id + "-err");
    if (message) {
      input.setAttribute("aria-invalid", "true");
      if (box) { box.textContent = message; box.hidden = false; }
    } else {
      input.removeAttribute("aria-invalid");
      if (box) { box.textContent = ""; box.hidden = true; }
    }
  }

  const validEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

  /* ================= CREATE ACCOUNT ================= */
  window.DQ_SCREENS.createAccount = function () {
    const t = DQ_I18N[A().lang];
    const C = t.auth.create;
    const form = el(`<form class="form" novalidate></form>`);

    const fName = DQ_UI.field({ id: "au-name", label: C.name, placeholder: C.namePh, autocomplete: "name" });
    const fEmail = DQ_UI.field({ id: "au-email", label: C.email, type: "email", placeholder: C.emailPh, autocomplete: "email" });
    const fPass = DQ_UI.field({ id: "au-pass", label: C.password, type: "password", placeholder: C.passwordPh, autocomplete: "new-password" });
    const fConfirm = DQ_UI.field({ id: "au-confirm", label: C.confirm, type: "password", placeholder: C.confirmPh, autocomplete: "new-password" });
    [fName, fEmail, fPass, fConfirm].forEach((f) => form.appendChild(f));

    const actions = el(`<div class="form__actions">
      <button type="submit" class="btn"><span>${C.submit}</span><span class="btn__arrow">→</span></button>
      <span class="form__alt">${C.have} <a href="#/login">${C.link}</a></span>
    </div>`);
    form.appendChild(actions);

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = form.querySelector("#au-name");
      const email = form.querySelector("#au-email");
      const pass = form.querySelector("#au-pass");
      const confirm = form.querySelector("#au-confirm");
      let ok = true;

      setErr(name, ""); setErr(email, ""); setErr(pass, ""); setErr(confirm, "");
      if (!name.value.trim()) { setErr(name, C.err.name); ok = false; }
      if (!validEmail(email.value.trim())) { setErr(email, C.err.email); ok = false; }
      if (!pass.value) { setErr(pass, C.err.pass); ok = false; }
      if (pass.value !== confirm.value) { setErr(confirm, C.err.match); ok = false; }
      if (!ok) { form.querySelector('[aria-invalid="true"]').focus(); return; }

      const account = { name: name.value.trim(), email: email.value.trim() };
      A().addAccount(account);
      A().setSession({ mode: "local", name: account.name, email: account.email });
      location.hash = "#/field";
    });

    return authShell(t, form, { title: C });
  };

  /* ================= LOG IN ================= */
  window.DQ_SCREENS.logIn = function () {
    const t = DQ_I18N[A().lang];
    const L = t.auth.login;
    const form = el(`<form class="form" novalidate></form>`);

    const fEmail = DQ_UI.field({ id: "li-email", label: L.email, type: "email", placeholder: L.emailPh, autocomplete: "email" });
    const fPass = DQ_UI.field({ id: "li-pass", label: L.password, type: "password", placeholder: L.passwordPh, autocomplete: "current-password" });
    form.appendChild(fEmail);
    form.appendChild(fPass);

    form.appendChild(el(`<div class="form__row">
      <a class="form__link" href="#/reset-password">${L.forgot}</a>
    </div>`));

    form.appendChild(el(`<div class="form__actions">
      <button type="submit" class="btn"><span>${L.submit}</span><span class="btn__arrow">→</span></button>
      <span class="form__alt">${L.noAccount} <a href="#/create-account">${L.createLink}</a></span>
    </div>`));

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const email = form.querySelector("#li-email");
      const pass = form.querySelector("#li-pass");
      setErr(email, ""); setErr(pass, "");
      let ok = true;
      if (!validEmail(email.value.trim())) { setErr(email, L.err.email); ok = false; }
      if (!pass.value) { setErr(pass, L.err.pass); ok = false; }
      if (!ok) { form.querySelector('[aria-invalid="true"]').focus(); return; }

      const account = A().findAccount(email.value.trim());
      if (!account) { setErr(email, L.err.none); email.focus(); return; }

      A().setSession({ mode: "local", name: account.name, email: account.email });
      location.hash = "#/field";
    });

    return authShell(t, form, { title: L });
  };

  /* ================= RESET PASSWORD ================= */
  window.DQ_SCREENS.resetPassword = function () {
    const t = DQ_I18N[A().lang];
    const R = t.auth.reset;
    const form = el(`<form class="form" novalidate></form>`);
    form.appendChild(DQ_UI.field({ id: "rp-email", label: R.email, type: "email", placeholder: R.emailPh, autocomplete: "email" }));
    form.appendChild(el(`<div class="form__actions">
      <button type="submit" class="btn"><span>${R.submit}</span><span class="btn__arrow">→</span></button>
      <span class="form__alt"><a href="#/login">${R.back}</a></span>
    </div>`));
    form.appendChild(el(`<p class="authstatus" id="rp-status" role="status" hidden>${R.unavailable}</p>`));

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const email = form.querySelector("#rp-email");
      setErr(email, "");
      if (!validEmail(email.value.trim())) { setErr(email, t.auth.login.err.email); email.focus(); return; }
      const status = form.querySelector("#rp-status");
      status.hidden = false;
    });

    return authShell(t, form, { title: R });
  };

  /* ================= THE FIELD ================= */
  window.DQ_SCREENS.field = function () {
    const state = A();
    const t = DQ_I18N[state.lang];
    const F = t.field;
    const wrap = el(`<section class="screen-product" aria-labelledby="prod-h"></section>`);

    wrap.appendChild(productHead(t, { kicker: F.kicker, title: F.title, lede: F.lede }));

    const grid = el(`<div class="fieldgrid mt-6"></div>`);

    /* card 1 — Case Library (live destination) */
    grid.appendChild(el(`<a class="fieldtile fieldtile--link" href="#/cases">
      <span class="fieldtile__tag t-mono-label">${F.cards.cases.tag}</span>
      <h2 class="t-heading-l mt-3">${F.cards.cases.title}</h2>
      <p class="t-body-m lede mt-3">${F.cards.cases.lede}</p>
      <span class="fieldtile__cta">
        <span class="btn btn--ondark"><span>${F.cards.cases.cta}</span><span class="btn__arrow">→</span></span>
      </span>
    </a>`));

    /* card 2 — UX/UI Principles (clearly unavailable) */
    const soon = el(`<article class="fieldtile fieldtile--soon">
      <span class="fieldtile__tag t-mono-label">${F.cards.principles.tag}</span>
      <span class="fieldtile__badge">${badge({ text: F.cards.principles.badge, tone: "amber" }).outerHTML}</span>
      <h2 class="t-heading-l mt-3">${F.cards.principles.title}</h2>
      <p class="t-body-m lede mt-3">${F.cards.principles.lede}</p>
      <p class="fieldtile__note t-body-s mt-3">${F.cards.principles.note}</p>
      <span class="fieldtile__cta">
        <button type="button" class="btn btn--ghost" disabled><span>${F.cards.principles.disabled}</span></button>
      </span>
    </article>`);
    grid.appendChild(soon);

    wrap.appendChild(grid);
    return wrap;
  };

  /* ================= CASE LIBRARY ================= */
  window.DQ_SCREENS.caseLibrary = function () {
    const t = DQ_I18N[A().lang];
    const L = t.library;
    const wrap = el(`<section class="screen-product" aria-labelledby="prod-h"></section>`);

    wrap.appendChild(productHead(t, {
      kicker: L.kicker, title: L.title, lede: L.lede,
      back: { href: "#/field", label: L.back }
    }));

    const meta = {
      ready: { cls: "amber", label: L.ready },
      unavailable: { cls: "brass", label: L.unavailable },
      pending: { cls: "teal", label: L.pending }
    };

    const grid = el(`<div class="caselib mt-6"></div>`);
    L.cases.forEach((c) => {
      const m = meta[c.state];
      const head = `<div class="casecard__head">
        <span class="casecard__id ltr">CASE #${c.id}</span>
        <span class="badge badge--${m.cls}">${m.label}</span>
      </div>`;
      const focus = c.focus ? `<p class="casecard__focus t-body-s">${c.focus}</p>` : "";
      if (c.state === "ready") {
        grid.appendChild(el(`<a class="casecard casecard--ready" href="#/case-001">
          ${head}
          <h2 class="t-heading-m">${c.title}</h2>
          ${focus}
          <span class="casecard__cta"><span class="btn btn--onlight"><span>${L.open}</span><span class="btn__arrow">→</span></span></span>
        </a>`));
      } else {
        const note = c.state === "pending" ? L.pendingNote : L.lockedNote;
        grid.appendChild(el(`<article class="casecard casecard--locked">
          ${head}
          <h2 class="t-heading-m">${c.title}</h2>
          ${focus}
          <p class="casecard__note t-caption">${note}</p>
          <span class="casecard__cta"><button type="button" class="btn btn--ghost" disabled><span>${c.state === "pending" ? L.pending : L.unavailable}</span></button></span>
        </article>`));
      }
    });

    wrap.appendChild(grid);
    wrap.appendChild(el(`<p class="t-caption text-linen-dim mt-6">${L.footNote}</p>`));
    return wrap;
  };

  /* ================= PROGRESS ================= */
  window.DQ_SCREENS.progress = function () {
    const state = A();
    const t = DQ_I18N[state.lang];
    const P = t.progress;
    const wrap = el(`<section class="screen-product" aria-labelledby="prod-h"></section>`);

    wrap.appendChild(productHead(t, {
      kicker: P.kicker, title: P.title, lede: P.lede,
      back: { href: "#/field", label: P.back }
    }));

    const hasNote = !!state.state.baselineNote;
    const signalCount = (state.state.signals || []).length;
    const hypoCount = (state.state.hypotheses || []).length;
    const inspected = Object.keys(state.state.discovered || {}).length;
    const collected = (state.state.collected || []).length;
    const connections = (state.state.connections || []).length;
    const started = hasNote || signalCount > 0 || hypoCount > 0 || !!state.state.hypoExtra ||
      inspected > 0 || !!state.state.initialHypo || !!state.state.hypothesis;
    const status = state.state.completedAt
      ? P.values.complete
      : started ? P.values.inProgress : P.values.none;

    const rows = [
      { label: P.rows.baseline, value: hasNote ? P.values.saved : P.values.none },
      { label: P.rows.signals, value: signalCount ? P.values.selected.replace("{{n}}", signalCount) : P.values.noneSaved },
      { label: P.rows.workspace, value: inspected ? P.values.investigated.replace("{{n}}", inspected) : P.values.notStarted },
      { label: P.rows.evidence, value: collected ? P.values.selected.replace("{{n}}", collected) : P.values.noneSaved },
      { label: P.rows.connections, value: connections ? P.values.selected.replace("{{n}}", connections) : P.values.noneSaved },
      { label: P.rows.status, value: status }
    ];

    const panel = DQ_UI.panel({
      tone: "slate",
      brackets: true,
      inner: `
        <div class="prog">
          <div class="prog__case">
            <span class="t-mono-label text-brass">${P.kicker}</span>
            <h2 class="t-heading-m mt-2">${P.caseLabel}</h2>
            ${started ? "" : `<p class="t-body-s lede mt-2">${P.empty}</p>`}
          </div>
          <dl class="prog__rows">
            ${rows.map((r) => `<div class="prog__row"><dt>${r.label}</dt><dd>${r.value}</dd></div>`).join("")}
          </dl>
          <div class="prog__cta"><span class="btn btn--ondark" data-href="#/case-001"><span>${P.openCase}</span><span class="btn__arrow">→</span></span></div>
        </div>`
    });
    /* real link, not a fake button */
    const ctaWrap = panel.querySelector(".prog__cta");
    ctaWrap.innerHTML = "";
    ctaWrap.appendChild(btn({ href: "#/case-001", label: P.openCase }));

    wrap.appendChild(panel);
    wrap.appendChild(el(`<p class="t-caption text-linen-dim mt-5">${P.note}</p>`));
    return wrap;
  };

  /* ================= PROFILE ================= */
  window.DQ_SCREENS.profile = function () {
    const state = A();
    const t = DQ_I18N[state.lang];
    const P = t.profile;
    const s = state.session || {};
    const isGuest = s.mode === "guest";

    const wrap = el(`<section class="screen-product" aria-labelledby="prod-h"></section>`);
    wrap.appendChild(productHead(t, {
      kicker: P.kicker, title: P.title, lede: P.lede,
      back: { href: "#/field", label: P.back }
    }));

    const panel = DQ_UI.panel({
      tone: "slate",
      brackets: true,
      inner: `
        <div class="profile">
          <dl class="prog__rows">
            <div class="prog__row"><dt>${P.modeLabel}</dt><dd>${isGuest ? P.modeGuest : P.modeLocal}</dd></div>
            <div class="prog__row"><dt>${P.nameLabel}</dt><dd data-profile="name">${P.nameGuest}</dd></div>
            <div class="prog__row"><dt>${P.emailLabel}</dt><dd data-profile="email">${P.emailNone}</dd></div>
            <div class="prog__row"><dt>${P.langLabel}</dt><dd>${state.lang === "ar" ? "العربية" : "English"}</dd></div>
            <div class="prog__row"><dt>${P.storageLabel}</dt><dd>${P.storageValue}</dd></div>
          </dl>
          <div class="profile__actions">
            <a class="btn btn--ghost" href="#/field"><span>${P.back}</span></a>
            <button type="button" class="btn btn--ghost" data-action="logout"><span>${P.clear}</span></button>
          </div>
          <p class="t-caption text-linen-dim mt-4">${P.clearNote}</p>
          <p class="t-caption text-linen-dim mt-2">${P.notice}</p>
        </div>`
    });

    /* set user values as text, never as markup */
    if (!isGuest && s.name) panel.querySelector('[data-profile="name"]').textContent = s.name;
    if (!isGuest && s.email) panel.querySelector('[data-profile="email"]').textContent = s.email;

    wrap.appendChild(panel);
    return wrap;
  };

  /* ================= SOURCES ================= */
  window.DQ_SCREENS.sources = function () {
    const t = DQ_I18N[A().lang];
    const S = t.sources;
    const wrap = el(`<section class="screen-product" aria-labelledby="prod-h"></section>`);

    wrap.appendChild(productHead(t, {
      kicker: S.kicker, title: S.title, lede: S.lede,
      back: { href: "#/field", label: S.back }
    }));

    const list = el(`<div class="sourcelist mt-6"></div>`);
    S.items.forEach((it, i) => {
      list.appendChild(el(`<article class="sourceitem">
        <span class="sourceitem__num ltr">${String(i + 1).padStart(2, "0")}</span>
        <div>
          <h2 class="t-heading-m">${it.title}</h2>
          <p class="t-mono-label text-brass mt-2" style="font-size:11px">${it.meta}</p>
          <p class="t-body-s lede mt-2">${it.note}</p>
        </div>
      </article>`));
    });
    wrap.appendChild(list);

    wrap.appendChild(DQ_UI.panel({
      tone: "slate",
      inner: `<div class="scopenote">
        <h2 class="t-heading-m">${S.limitationTitle}</h2>
        <p class="t-body-m lede mt-2">${S.limitation}</p>
      </div>`
    }));
    return wrap;
  };
})();
