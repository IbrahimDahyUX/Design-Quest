/* ============================================================
   DESIGN QUEST — app state, session, hash router, mounting (vanilla)
   ============================================================ */
/* global DQ_I18N, DQ_UI, DQ_SCREENS */
(function () {
  /* Phase 3 state contract. One config object owns the economy. */
  const CASE_SCHEMA_VERSION = 3;
  const CRD_CONFIG = { start: 3, costPerSource: 1, freeReinspect: true };
  const SOURCE_IDS = ["summary", "analytics", "feedback"];
  const LEGACY_LOCATION_IDS = ["cart", "checkout", "summary", "pricing", "analytics", "feedback"];

  const caseDefaults = () => ({
    schemaVersion: CASE_SCHEMA_VERSION,

    /* canonical evidence lifecycle (item ids) */
    discovered: {},
    placed: [],
    dismissed: [],

    /* inspection records */
    inspectedArtifacts: {},
    inspectedSources: {},

    /* economy */
    crd: CRD_CONFIG.start,

    /* local, append-only trace */
    events: [],

    /* compatibility mirrors — kept until Phase 3 acceptance */
    collected: [],
    left: [],
    placedOnBoard: [],

    /* board mechanics */
    connections: [],
    groups: [],
    boardPositions: {},
    sceneState: { cartQty: { a: 1, b: 1 }, storeStep: "store", selectedProduct: "a", hotelStep: "browse" },

    /* reasoning */
    baselineNote: "",
    signals: [],
    hypotheses: [],
    hypoExtra: "",
    initialHypo: null,
    hypothesis: null,
    support: [],
    checkAnswer: null,
    checkNote: "",
    checkSubmitted: false,
    intervention: null,
    interventionNote: "",
    interventionOther: "",
    interventionSubmitted: false,
    interventionTested: false,
    interventionLabStep: 0,
    transferApproach: null,
    transferEvidence: [],
    transferNote: "",
    transferApplied: false,
    transferLabStep: 0,
    transferTested: false,
    transferDone: false,
    reflection: { q1: "", q2: "", q3: "", q4: "" },
    reflectionSeen: false,
    summarySeen: false,
    completedAt: null
  });

  const str = (v, d) => (typeof v === "string" ? v : d);
  const arr = (v) => (Array.isArray(v) ? v.slice() : []);
  const clampInt = (v, lo, hi) => {
    const n = Number(v);
    if (!isFinite(n)) return lo;
    return Math.max(lo, Math.min(hi, Math.round(n)));
  };
  const obj = (v) => (v && typeof v === "object" && !Array.isArray(v) ? v : {});
  const uniqueStrings = (v) => Array.from(new Set(arr(v).filter((x) => typeof x === "string" && x)));

  /* Never throws. Legacy `discovered` was location-keyed; schema v3 uses
     `inspectedSources` for sources and `discovered` for evidence items. */
  function normalizeCaseState(raw) {
    const s = caseDefaults();
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) return s;
    const legacyVersion = Number(raw.schemaVersion) || 0;

    s.baselineNote = str(raw.baselineNote, "");
    s.signals = uniqueStrings(raw.signals);
    s.hypotheses = uniqueStrings(raw.hypotheses);
    s.hypoExtra = str(raw.hypoExtra, "");
    s.initialHypo = typeof raw.initialHypo === "string" ? raw.initialHypo : null;
    s.hypothesis = typeof raw.hypothesis === "string" ? raw.hypothesis : null;
    s.support = uniqueStrings(raw.support);
    s.checkAnswer = typeof raw.checkAnswer === "string" ? raw.checkAnswer : null;
    s.checkNote = str(raw.checkNote, "");
    s.checkSubmitted = raw.checkSubmitted === true;
    s.intervention = typeof raw.intervention === "string" ? raw.intervention : null;
    s.interventionNote = str(raw.interventionNote, "");
    s.interventionOther = str(raw.interventionOther, "");
    s.interventionSubmitted = raw.interventionSubmitted === true;
    s.interventionTested = raw.interventionTested === true;
    s.interventionLabStep = clampInt(raw.interventionLabStep, 0, 3);
    s.transferApproach = typeof raw.transferApproach === "string" ? raw.transferApproach : null;
    s.transferEvidence = uniqueStrings(raw.transferEvidence);
    s.transferNote = str(raw.transferNote, "");
    s.transferApplied = raw.transferApplied === true;
    s.transferLabStep = clampInt(raw.transferLabStep, 0, 3);
    s.transferTested = raw.transferTested === true;
    s.transferDone = raw.transferDone === true;
    s.reflection = Object.assign({ q1: "", q2: "", q3: "", q4: "" }, obj(raw.reflection));
    s.reflectionSeen = raw.reflectionSeen === true;
    s.summarySeen = raw.summarySeen === true;
    s.completedAt = typeof raw.completedAt === "string" ? raw.completedAt : null;

    s.inspectedArtifacts = obj(raw.inspectedArtifacts);
    s.inspectedSources = obj(raw.inspectedSources);
    s.discovered = obj(raw.discovered);
    s.boardPositions = obj(raw.boardPositions);
    s.connections = arr(raw.connections).filter((c) => c && typeof c === "object" && c.a && c.b);
    s.groups = arr(raw.groups)
      .filter((g) => g && typeof g === "object" && typeof g.name === "string")
      .map((g) => ({ name: g.name, items: uniqueStrings(g.items) }));

    s.collected = uniqueStrings(raw.collected);
    s.left = uniqueStrings(raw.left);
    s.placedOnBoard = uniqueStrings(raw.placedOnBoard);

    /* scene state */
    const scene = obj(raw.sceneState);
    const cartQty = obj(scene.cartQty);
    s.sceneState = {
      cartQty: {
        a: Math.max(1, Math.min(9, Number(cartQty.a) || 1)),
        b: Math.max(1, Math.min(9, Number(cartQty.b) || 1))
      },
      storeStep: typeof scene.storeStep === "string" ? scene.storeStep : "store",
      selectedProduct: typeof scene.selectedProduct === "string" ? scene.selectedProduct : "a",
      hotelStep: typeof scene.hotelStep === "string" ? scene.hotelStep : "browse"
    };

    /* legacy `discovered` location keys -> inspectedSources */
    LEGACY_LOCATION_IDS.forEach((loc) => {
      if (s.discovered[loc]) {
        const src = loc === "analytics" ? "analytics" : loc === "feedback" ? "feedback" : "summary";
        s.inspectedSources[src] = true;
        delete s.discovered[loc];
      }
    });
    Object.keys(s.discovered).forEach((id) => {
      if (s.discovered[id] !== true) delete s.discovered[id];
    });
    Object.keys(s.inspectedSources).forEach((id) => {
      if (SOURCE_IDS.indexOf(id) === -1) delete s.inspectedSources[id];
      else s.inspectedSources[id] = s.inspectedSources[id] === true;
    });

    /* mirrors -> canonical */
    s.collected.forEach((id) => { s.discovered[id] = true; });
    s.placed = uniqueStrings(raw.placed).length ? uniqueStrings(raw.placed) : s.placedOnBoard.slice();
    s.dismissed = uniqueStrings(raw.dismissed).length ? uniqueStrings(raw.dismissed) : s.left.slice();

    s.placed = s.placed.filter((id) => s.discovered[id] && s.dismissed.indexOf(id) === -1);
    s.dismissed = s.dismissed.filter((id) => s.placed.indexOf(id) === -1);

    /* canonical -> mirrors (transitional, removed after acceptance) */
    s.collected = Object.keys(s.discovered);
    s.left = s.dismissed.slice();
    s.placedOnBoard = s.placed.slice();

    /* economy: never charge retroactively on migration */
    if (legacyVersion < CASE_SCHEMA_VERSION) s.crd = CRD_CONFIG.start;
    else s.crd = Math.max(0, Math.min(CRD_CONFIG.start, Number(raw.crd)));
    if (!Number.isFinite(s.crd)) s.crd = CRD_CONFIG.start;

    /* event log */
    s.events = arr(raw.events).filter((e) => e && typeof e === "object").slice(-500);
    if (legacyVersion < CASE_SCHEMA_VERSION) {
      s.events.push({ t: new Date().toISOString(), type: "migrated", from: legacyVersion || "legacy" });
      s.events = s.events.slice(-500);
    }

    s.schemaVersion = CASE_SCHEMA_VERSION;
    return s;
  }

  const A = {
    lang: localStorage.getItem("dq.lang") || "ar", // Arabic-first product
    state: caseDefaults(),
    session: null,
    crdConfig: CRD_CONFIG,
    schemaVersion: CASE_SCHEMA_VERSION,
    /* persistence (local only — no server, no recovery promises) */
    save() { try { localStorage.setItem("dq.case001", JSON.stringify(A.state)); } catch (e) { /* storage full/blocked */ } },
    logEvent(type, id, extra) {
      const e = { t: new Date().toISOString(), type: String(type) };
      if (id != null) e.id = String(id);
      if (extra && typeof extra === "object") Object.assign(e, extra);
      A.state.events = (A.state.events || []).concat([e]).slice(-500);
    },
    resetCase() {
      A.state = caseDefaults();
      try { localStorage.removeItem("dq.case001"); } catch (e) { /* ignore */ }
      A.logEvent("reset");
      A.save();
      return A.state;
    },
    setBaselineNote(v) { A.state.baselineNote = v; A.save(); },
    setSignals(v) { A.state.signals = v; A.save(); },
    setHypotheses(v) { A.state.hypotheses = v; A.save(); },
    setHypoExtra(v) { A.state.hypoExtra = v; A.save(); },

    /* session = { mode: "guest" | "local", name?, email? } */
    setSession(s) {
      A.session = s;
      if (s) localStorage.setItem("dq.session", JSON.stringify(s));
      else localStorage.removeItem("dq.session");
    },
    hasSession() { return !!(A.session && A.session.mode); },

    /* local accounts: identity only. No password is stored or verified. */
    accounts() {
      try { return JSON.parse(localStorage.getItem("dq.accounts") || "[]"); } catch (e) { return []; }
    },
    addAccount(acc) {
      const list = A.accounts().filter((x) => x.email !== acc.email);
      list.push(acc);
      localStorage.setItem("dq.accounts", JSON.stringify(list));
    },
    findAccount(email) {
      return A.accounts().find((x) => x.email === email) || null;
    }
  };
  try {
    const saved = JSON.parse(localStorage.getItem("dq.case001") || "null");
    A.state = normalizeCaseState(saved);
  } catch (e) { A.state = caseDefaults(); }
  try {
    A.session = JSON.parse(localStorage.getItem("dq.session") || "null");
  } catch (e) { A.session = null; }
  window.DQ_STATE = A;

  function setLang(lang) {
    A.lang = lang;
    localStorage.setItem("dq.lang", lang);
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    render();
  }
  A.setLang = setLang;

  /* ---- router ----
     kind: intro | auth | product | case
     active: which product nav item is current
     needsSession: product/case areas are entered through access       */
  const routes = {
    "#/": () => ({ redirect: A.hasSession() ? "#/field" : "#/intro/1" }),
    "#/intro": () => ({ redirect: "#/intro/1" }),
    "#/intro/1": () => ({ kind: "intro", screen: () => DQ_SCREENS.introStep(1) }),
    "#/intro/2": () => ({ kind: "intro", screen: () => DQ_SCREENS.introStep(2) }),
    "#/intro/3": () => ({ kind: "intro", screen: () => DQ_SCREENS.introStep(3) }),
    "#/intro/4": () => ({ kind: "intro", screen: () => DQ_SCREENS.introStep(4) }),
    "#/welcome": () => ({ redirect: "#/intro/4" }),

    "#/create-account": () => ({ kind: "auth", screen: () => DQ_SCREENS.createAccount() }),
    "#/login": () => ({ kind: "auth", screen: () => DQ_SCREENS.logIn() }),
    "#/reset-password": () => ({ kind: "auth", screen: () => DQ_SCREENS.resetPassword() }),

    "#/field": () => ({ kind: "product", active: "field", needsSession: true, screen: () => DQ_SCREENS.field() }),
    "#/cases": () => ({ kind: "product", active: "field", needsSession: true, screen: () => DQ_SCREENS.caseLibrary() }),
    "#/progress": () => ({ kind: "product", active: "progress", needsSession: true, screen: () => DQ_SCREENS.progress() }),
    "#/profile": () => ({ kind: "product", active: "profile", needsSession: true, screen: () => DQ_SCREENS.profile() }),
    "#/sources": () => ({ kind: "product", active: "sources", needsSession: true, screen: () => DQ_SCREENS.sources() }),

    "#/case-001": () => ({ kind: "case", active: "field", stage: "entry", needsSession: true, screen: () => DQ_SCREENS.caseEntry() }),
    "#/case-001/baseline": () => ({ kind: "case", active: "field", stage: "baseline", needsSession: true, screen: () => DQ_SCREENS.caseBaseline() }),
    "#/case-001/hypotheses": () => ({ redirect: "#/case-001/baseline" }),
    "#/case-001/workspace": () => ({ redirect: "#/case-001/investigation" }),
    "#/case-001/investigation": () => ({ kind: "case", active: "field", stage: "investigation", needsSession: true, screen: () => DQ_SCREENS.caseWorkspace() }),
    "#/case-001/board": () => ({ kind: "case", active: "field", stage: "synthesis", needsSession: true, screen: () => DQ_SCREENS.caseBoard() }),
    "#/case-001/hypothesis": () => ({ kind: "case", active: "field", stage: "hypothesis", needsSession: true, screen: () => DQ_SCREENS.caseHypothesis() }),
    "#/case-001/check": () => ({ kind: "case", active: "field", stage: "hypothesis", needsSession: true, screen: () => DQ_SCREENS.caseCheck() }),
    "#/case-001/intervention": () => ({ kind: "case", active: "field", stage: "intervention", needsSession: true, screen: () => DQ_SCREENS.caseIntervention() }),
    "#/case-001/evaluation": () => ({ kind: "case", active: "field", stage: "evaluation", needsSession: true, screen: () => DQ_SCREENS.caseEvaluation() }),
    "#/case-001/feedback": () => ({ kind: "case", active: "field", stage: "evaluation", needsSession: true, screen: () => DQ_SCREENS.caseFeedback() }),
    "#/case-001/transfer": () => ({ kind: "case", active: "field", stage: "transfer", needsSession: true, screen: () => DQ_SCREENS.caseTransfer() }),
    "#/case-001/reflection": () => ({ kind: "case", active: "field", stage: "reflection", needsSession: true, screen: () => DQ_SCREENS.caseReflection() }),
    "#/case-001/summary": () => ({ kind: "case", active: "field", stage: "reflection", needsSession: true, screen: () => DQ_SCREENS.caseSummary() }),
    "#/case-001/complete": () => ({ kind: "case", active: "field", stage: "complete", needsSession: true, screen: () => DQ_SCREENS.caseComplete() })
  };

  /* each investigation source is its own inspectable route.
     Phase 3: three sources. Cart and Checkout are steps inside the
     Order Summary source, not separate sources. Pricing is removed. */
  const LOCATION_IDS = ["store", "cart", "checkout", "summary", "analytics", "feedback"];
  LOCATION_IDS.forEach((id) => {
    routes["#/case-001/location/" + id] = () => ({
      kind: "case", active: "field", stage: "investigation", needsSession: true,
      screen: () => DQ_SCREENS.caseLocation(id, null)
    });
  });

  function resolve() {
    const h = location.hash || "#/";
    let r = null;
    /* location + optional artifact deep link: #/case-001/location/cart/a/art-cart */
    const lm = h.match(/^#\/case-001\/location\/([a-z0-9-]+)(?:\/a\/([a-z0-9-]+))?$/);
    if (lm && LOCATION_IDS.indexOf(lm[1]) !== -1) {
      r = {
        kind: "case", active: "field", stage: "investigation", needsSession: true,
        screen: () => DQ_SCREENS.caseLocation(lm[1], lm[2] || null)
      };
    } else {
      const def = routes[h] || (() => ({ redirect: A.hasSession() ? "#/field" : "#/intro/1" }));
      r = def();
    }
    if (r.redirect) { location.hash = r.redirect; return null; }
    if (r.needsSession && !A.hasSession()) { location.hash = "#/intro/4"; return null; }
    return r;
  }

  function stagebarFor(key) {
    const t = DQ_I18N[A.lang];
    const order = ["entry", "baseline", "investigation", "synthesis", "hypothesis", "intervention", "evaluation", "transfer", "reflection", "complete"];
    const idx = order.indexOf(key);
    if (idx < 0) return null;
    return DQ_UI.stagebar(t.case001.stages, idx, order.slice(0, idx).map((_, i) => i));
  }

  function render() {
    const t = DQ_I18N[A.lang];
    document.title = t.meta.title;
    const shell = document.getElementById("shell");
    shell.innerHTML = "";
    document.body.classList.remove("nav-open");

    const r = resolve();
    if (!r) return; // redirect in flight

    const showNav = r.kind === "product" || r.kind === "case";
    const nav = showNav ? DQ_UI.navbar(t, r.active) : null;
    const topbar = DQ_UI.topbar(t, A.lang, {
      nav,
      homeHref: showNav ? "#/field" : "#/intro/1"
    });
    shell.appendChild(topbar);

    /* case-level context bar — deliberately separate from product navigation */
    if (r.kind === "case") {
      const bar = document.createElement("div");
      bar.className = "casebar";
      bar.innerHTML = `<div class="casebar__inner">
        <span class="casebar__id ltr">${t.case001.id}</span>
        <span class="casebar__title">${t.case001.title}</span>
      </div>`;
      bar.querySelector(".casebar__inner").appendChild(stagebarFor(r.stage));
      if (r.stage !== "entry") {
        const n = (A.state.collected || []).length;
        bar.querySelector(".casebar__inner").appendChild(
          DQ_UI.el(`<span class="casebar__ev"><span class="casebar__ev-n ltr">${n}</span> ${t.case001.evidenceWord}</span>`)
        );
      }
      shell.appendChild(bar);
    }

    const main = document.createElement("main");
    main.className = "main" + (r.kind === "intro" ? " main--narrow" : "");
    main.appendChild(r.screen());

    /* central one-Primary guard: detect, never silently accept */
    const primaries = main.querySelectorAll(".btn:not(.btn--ghost):not(.btn--secondary):not(.btn--sm)");
    if (primaries.length > 1) {
      main.dataset.primaryViolation = String(primaries.length);
      console.warn("[DQ one-Primary]", location.hash, primaries.length,
        Array.prototype.map.call(primaries, (b) => (b.textContent || "").trim()).join(" | "));
    }

    shell.appendChild(main);

    /* asset contract: a missing file becomes a loud marker, never a box */
    main.querySelectorAll("img[data-asset]").forEach((img) => {
      const fail = () => {
        if (!img.isConnected) return;
        const mark = document.createElement("span");
        mark.className = "assetmissing";
        mark.setAttribute("role", "alert");
        mark.textContent = "ASSET MISSING: " + img.dataset.asset;
        img.replaceWith(mark);
      };
      img.addEventListener("error", fail, { once: true });
      if (img.complete && img.naturalWidth === 0) fail();
    });

    shell.appendChild(DQ_UI.footer(t));

    /* language toggle binding (recreated each render) */
    shell.querySelectorAll(".langtoggle__btn").forEach((b) => {
      b.addEventListener("click", () => { if (b.dataset.lang !== A.lang) setLang(b.dataset.lang); });
    });

    /* mobile nav toggle */
    const toggle = shell.querySelector("#navtoggle");
    const rail = shell.querySelector("#navrail");
    if (toggle && rail) {
      toggle.addEventListener("click", () => {
        const open = !rail.classList.contains("is-open");
        rail.classList.toggle("is-open", open);
        toggle.setAttribute("aria-expanded", open ? "true" : "false");
        document.body.classList.toggle("nav-open", open);
      });
      rail.querySelectorAll("a").forEach((a) => {
        a.addEventListener("click", () => {
          rail.classList.remove("is-open");
          toggle.setAttribute("aria-expanded", "false");
          document.body.classList.remove("nav-open");
        });
      });
    }

    /* scroll to top on navigation */
    window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });
  }

  /* screens may request a full re-render after changing persistent state */
  A.render = render;

  /* ---- global actions (single delegated listeners) ---- */
  document.addEventListener("click", (e) => {
    const logout = e.target.closest('[data-action="logout"]');
    if (logout) {
      e.preventDefault();
      A.setSession(null);
      if (location.hash === "#/intro/4") render(); else location.hash = "#/intro/4";
      return;
    }
    const resetCase = e.target.closest('[data-action="reset-case"]');
    if (resetCase) {
      e.preventDefault();
      const t = DQ_I18N[A.lang];
      if (!window.confirm(t.case001.reset.confirm)) return;
      A.resetCase();
      if (location.hash === "#/case-001") render(); else location.hash = "#/case-001";
      requestAnimationFrame(() => {
        const h = document.querySelector(".screen-case h1, .screen-case h2");
        if (h) { h.setAttribute("tabindex", "-1"); h.focus({ preventScroll: true }); }
      });
      return;
    }
    /* close mobile nav when clicking outside the topbar */
    if (!e.target.closest(".topbar")) {
      const rail = document.querySelector("#navrail.is-open");
      const toggle = document.querySelector("#navtoggle");
      if (rail) {
        rail.classList.remove("is-open");
        if (toggle) toggle.setAttribute("aria-expanded", "false");
        document.body.classList.remove("nav-open");
      }
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    const rail = document.querySelector("#navrail.is-open");
    const toggle = document.querySelector("#navtoggle");
    if (rail) {
      rail.classList.remove("is-open");
      if (toggle) { toggle.setAttribute("aria-expanded", "false"); toggle.focus(); }
      document.body.classList.remove("nav-open");
    }
  });

  window.addEventListener("hashchange", render);
  document.addEventListener("DOMContentLoaded", () => {
    document.documentElement.lang = A.lang;
    document.documentElement.dir = A.lang === "ar" ? "rtl" : "ltr";
    render();
  });
})();
