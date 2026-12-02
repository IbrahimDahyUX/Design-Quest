/* ============================================================
   TEST INTRO 1 — Introduction to the Field
   4-step briefing: The Field → The Method → Evidence → The Mindset
   ============================================================ */
/* global DQ_UI, DQ_I18N */
(function () {
  const { el, icon, btn, marker } = DQ_UI;

  /* --- CSS clue board (approved Welcome motif, rebuilt in DOM/CSS) --- */
  function clueBoard(s) {
    const b = s.board;
    const card = (meta, icon_, pos, cls = "") => `
      <div class="cluecard ${cls}" style="${pos}">
        <span class="cluecard__pin" aria-hidden="true"></span>
        <div class="cluecard__icon">${DQ_ICONS[icon_]}</div>
        <div class="cluecard__meta ltr">${meta}</div>
      </div>`;
    return `
      <div class="clueboard" aria-hidden="true">
        <div class="clueboard__ring"></div>
        <svg class="clue-thread" viewBox="0 0 100 100" preserveAspectRatio="none">
          <path d="M16 16 C 38 26, 44 38, 52 48 S 72 60, 84 20" vector-effect="non-scaling-stroke"/>
          <path d="M16 16 C 26 62, 36 76, 50 84 S 68 88, 80 78" vector-effect="non-scaling-stroke"/>
          <path d="M84 20 C 92 48, 84 66, 80 78" vector-effect="non-scaling-stroke"/>
        </svg>
        ${card(b.card1.meta, "users", "top:4%; left:2%")}
        <div class="cluecard cluecard--screen" style="top:30%; left:34%">
          <div class="cluecard__screenface"><div class="row"></div><div class="row"></div><div class="row"></div></div>
          <div class="cluecard__meta ltr">${b.screenTag}</div>
        </div>
        ${card(b.card2.meta, "chart", "top:2%; right:14%")}
        ${card(b.card3.meta, "chat", "bottom:2%; left:4%")}
        ${card(b.card4.meta, "tree", "top:56%; left:12%")}
        ${card(b.card5.meta, "idea", "bottom:6%; right:6%")}
        <div class="clue-lens" style="top:37%; left:39%"></div>
        <span class="clue-flag" style="top:14%; right:0">${b.flag}</span>
      </div>`;
  }

  window.DQ_SCREENS = window.DQ_SCREENS || {};

  window.DQ_SCREENS.introStep = function (step) {
    const A = window.DQ_STATE;
    const t = DQ_I18N[A.lang];
    const L = t.intro;
    const wrap = el(`<section class="screen-intro" aria-labelledby="intro-h"></section>`);

    /* --- step stepper --- */
    const stepsNav = el(`<div class="intro-steps" role="list" aria-label="Briefing steps"></div>`);
    L.steps.forEach((label, i) => {
      if (i > 0) stepsNav.appendChild(el(`<span class="intro-steps__line" aria-hidden="true"></span>`));
      const node = el(`<span class="intro-steps__node" role="listitem" ${i + 1 === step ? 'aria-current="step"' : ""}></span>`);
      const dot = el(`<a class="intro-steps__link" href="#/intro/${i + 1}" aria-label="${label}"><span class="intro-steps__dot">${i + 1}</span></a>`);
      node.appendChild(dot);
      node.appendChild(el(`<span class="intro-steps__label">${label}</span>`));
      stepsNav.appendChild(node);
    });
    wrap.appendChild(stepsNav);

    const P = (inner, tone = "parchment", brackets = false) =>
      DQ_UI.panel({ tone, brackets, inner });

    /* ================= STEP 1 — THE FIELD ================= */
    if (step === 1) {
      const s = L.s1;
      wrap.appendChild(P(`
        <div class="hero">
          <div>
            <div class="hero__kicker"><span class="rule"></span><span class="t-mono-label">${s.kicker}</span></div>
            <h1 id="intro-h" class="t-display-xl">${s.h1}</h1>
            <p class="lede t-body-l hero__lede">${s.lede}</p>
            <div class="mt-4">
              <p class="t-body-m lede">${s.body1}</p>
              <p class="t-body-m lede mt-3">${s.body2}</p>
            </div>
            <div class="hero__cta" id="intro-cta"></div>
          </div>
          <div>${clueBoard(s)}</div>
        </div>
      `));
      wrap.querySelector("#intro-cta").appendChild(
        btn({ href: "#/intro/2", label: s.cta })
      );
    }

    /* ================= STEP 2 — THE METHOD ================= */
    if (step === 2) {
      const s = L.s2;
      let chainHtml = "";
      s.chain.forEach((n, i) => {
        chainHtml += `
          <div class="chain__row">
            <div class="chain__node ${i === 3 ? "chain__node--amber" : ""}">
              <span class="chain__num ltr">${String(i + 1).padStart(2, "0")}</span>
              <div><div class="chain__name">${n.name}</div><div class="chain__hint">${n.hint}</div></div>
            </div>
          </div>`;
        if (i < s.chain.length - 1) chainHtml += `<span class="chain__link" aria-hidden="true"></span>`;
      });
      let evals = "";
      s.evals.forEach((e, i) => {
        evals += `
          <div class="eval-card eval-card--${["s", "m", "w"][i]}">
            <span class="eval-card__glyph" aria-hidden="true">${e.glyph}</span>
            <span class="eval-card__name">${e.name}</span>
            <span class="t-body-s lede">${e.desc}</span>
          </div>`;
      });
      wrap.appendChild(P(`
        <div class="hero__kicker"><span class="rule"></span><span class="t-mono-label">${s.kicker}</span></div>
        <h1 id="intro-h" class="t-display-l">${s.h1}</h1>
        <p class="lede t-body-l mt-4" style="max-width:56ch">${s.lede}</p>
        <div class="grid-2 mt-6" style="grid-template-columns: minmax(0,5fr) minmax(0,6fr)">
          <div>
            ${marker(s.chainTitle)}
            <div class="chain">${chainHtml}</div>
          </div>
          <div>
            ${marker(s.evalTitle, "teal")}
            <p class="t-body-m lede">${s.evalLede}</p>
            <div class="eval-trio" style="margin-top:var(--space-4)">${evals}</div>
          </div>
        </div>
        <div class="mt-6" id="intro-cta"></div>
      `));
      const ctaRow = wrap.querySelector("#intro-cta");
      ctaRow.appendChild(btn({ href: "#/intro/3", label: L.next }));
      ctaRow.appendChild(btn({ href: "#/intro/1", label: L.back, variant: "btn--ghost", arrow: false }));
    }

    /* ================= STEP 3 — EVIDENCE ================= */
    if (step === 3) {
      const s = L.s3;
      let rules = "";
      s.rules.forEach((r) => {
        rules += `
          <div class="rule-card">
            <div class="rule-card__icon">${DQ_ICONS[r.icon]}</div>
            <h3 class="t-heading-m">${r.title}</h3>
            <p class="mt-2">${r.desc}</p>
          </div>`;
      });
      wrap.appendChild(P(`
        <div class="hero__kicker"><span class="rule"></span><span class="t-mono-label">${s.kicker}</span></div>
        <h1 id="intro-h" class="t-display-l">${s.h1}</h1>
        <p class="lede t-body-l mt-4" style="max-width:56ch">${s.lede}</p>
        <div class="rules mt-6">${rules}</div>
        <div class="mt-6" id="intro-cta"></div>
      `, "parchment"));
      const ctaRow = wrap.querySelector("#intro-cta");
      ctaRow.appendChild(btn({ href: "#/intro/4", label: L.next }));
      ctaRow.appendChild(btn({ href: "#/intro/2", label: L.back, variant: "btn--ghost", arrow: false }));
    }

    /* ================= STEP 4 — THE MINDSET (bridge to access) ================= */
    if (step === 4) {
      const s = L.s4;
      const habits = s.habits.map((h) => `<li class="t-body-m lede">${h}</li>`).join("");
      const bridge = DQ_UI.panel({
        tone: "slate",
        brackets: true,
        inner: `
          <div class="fieldcard">
            <div class="fieldcard__meta">
              <div class="case-chip text-brass">${s.caseReady}</div>
              <h3 class="t-heading-l mt-2">${s.fieldTitle}</h3>
              <p class="t-body-m lede mt-3">${s.fieldLede}</p>
              <p class="t-caption text-linen-dim mt-3">${s.caseNote}</p>
            </div>
            <div class="fieldcard__access">
              <div class="t-mono-label text-brass">${s.access.title}</div>
              <div id="field-cta" class="fieldcard__actions"></div>
            </div>
          </div>`
      });
      wrap.appendChild(P(`
        <div class="hero__kicker"><span class="rule"></span><span class="t-mono-label">${s.kicker}</span></div>
        <h1 id="intro-h" class="t-display-l">${s.h1}</h1>
        <p class="lede t-body-l mt-4" style="max-width:56ch">${s.lede}</p>
        <ul class="mt-5" style="display:flex;flex-direction:column;gap:var(--space-3);padding-inline-start:1.1em">${habits}</ul>
        <div class="bridge">${bridge.innerHTML.replace("<div", "<div")}</div>
        <div class="mt-6" id="intro-cta"></div>
      `));
      /* place real bridge node (not innerHTML clone) */
      const slateSlot = wrap.querySelector(".bridge");
      slateSlot.innerHTML = "";
      slateSlot.appendChild(bridge);

      const access = s.access;
      const cta = wrap.querySelector("#field-cta");
      cta.appendChild(btn({ href: "#/create-account", label: access.create }));
      cta.appendChild(btn({ href: "#/login", label: access.login, variant: "btn--secondary" }));

      const ctaRow = wrap.querySelector("#intro-cta");
      ctaRow.appendChild(btn({ href: "#/intro/3", label: L.back, variant: "btn--ghost", arrow: false }));
    }

    return wrap;
  };
})();
