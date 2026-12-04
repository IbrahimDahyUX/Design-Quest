/* ============================================================
   TEST INTRO 2 — Case 001: Surprise Cost (full playable case)
   Entry → Baseline → Investigation → Evidence Board → Hypothesis
   → Connection Check → Intervention → Evaluation → Feedback
   → Transfer → Reflection → Summary → Complete
   Content: Final Case Script Bible v1, Case 001 (EN/AR).
   ============================================================ */
/* global DQ_UI, DQ_I18N, DQ_ICONS */
(function () {
  const { el, btn, badge, marker } = DQ_UI;
  const CORE = ["ev-checkout", "ev-summary", "ev-analytics", "ev-feedback"];

  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => (
    { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]
  ));
  const fill = (s, vals) => String(s).replace(/\{\{(\w+)\}\}/g, (m, k) => (
    Object.prototype.hasOwnProperty.call(vals, k) ? vals[k] : m
  ));

  function state() { return window.DQ_STATE.state; }
  function save() { window.DQ_STATE.save(); }
  function hasItem(id) { return state().collected.indexOf(id) !== -1; }
  function addItem(id) {
    const s = state();
    if (s.collected.indexOf(id) === -1) s.collected.push(id);
    s.left = s.left.filter((x) => x !== id);
    save();
  }
  function removeItem(id, asLeft) {
    const s = state();
    s.collected = s.collected.filter((x) => x !== id);
    if (asLeft && s.left.indexOf(id) === -1) s.left.push(id);
    if (!asLeft) s.left = s.left.filter((x) => x !== id);
    save();
  }
  function hypoText(t, letter) {
    const h = (t.case001.hyp.items || []).find((x) => x.letter === letter);
    if (!h) return "";
    if (letter === "E" && state().hypoExtra) return h.text + " — " + state().hypoExtra;
    return h.text;
  }
  function optionText(t, group, id) {
    const list = (t.case001[group] && t.case001[group].options) || [];
    const o = list.find((x) => x.id === id);
    return o ? o.text || o.label : "";
  }
  function approachText(t, id) {
    const o = (t.case001.transfer.approaches || []).find((x) => x.id === id);
    return o ? o.label : "";
  }
  function interventionLabel(t, id) {
    const o = (t.case001.intervention.options || []).find((x) => x.id === id);
    if (!o) return "";
    return id === "other" && state().interventionOther ? state().interventionOther : o.label;
  }
  /* P0-1: conclusions (titles, weights, relevance judgments) are revealed only after the
     player has committed. Before that, every evidence card shows the neutral observation (obs)
     in one uniform style. canReveal() is the single gate. */
  function canReveal() {
    return /^#\/case-001\/(evaluation|feedback|summary|complete)(\/|$|\?)/.test(window.location.hash || "");
  }
  function evTitle(t, id) {
    const it = t.case001.items[id];
    if (!it) return id;
    return canReveal() ? it.title : (it.obs || it.title);
  }
  function evBadge(t, id) {
    const it = t.case001.items[id];
    if (!it || !canReveal()) return "";
    return `<span class="badge badge--${weightTone(it.weight)}">${it.weightLabel}</span>`;
  }
  function weightTone(w) { return w === "strong" ? "amber" : w === "moderate" ? "teal" : "crimson"; }
  function weightText(t, id) {
    const it = t.case001.items[id];
    return it ? it.weightLabel : "";
  }
  function sourceBadge(t) {
    return `<span class="badge badge--crimson srcbadge">${t.case001.source.unverified}</span>`;
  }
  function coreLinks() {
    const s = state();
    return s.connections.filter((c) => {
      const inCore = CORE.indexOf(c.a) !== -1 && CORE.indexOf(c.b) !== -1;
      const hasStrong = c.a === "ev-summary" || c.a === "ev-analytics" || c.b === "ev-summary" || c.b === "ev-analytics";
      return inCore && hasStrong;
    }).length;
  }
  /* Case 001 requirement: the Board may proceed to Hypothesis only after at least one
     connection between two placed pieces of evidence carries an explanatory note.
     MIN_CONN_NOTE is the single tunable: trimmed note length that counts as an explanation. */
  const MIN_CONN_NOTE = 3;
  function explainedConnections() {
    const s = state();
    const placed = placedIds();
    return (s.connections || []).filter((c) =>
      c && placed.indexOf(c.a) !== -1 && placed.indexOf(c.b) !== -1 &&
      String(c.note || "").trim().length >= MIN_CONN_NOTE);
  }
  function boardReady() { return explainedConnections().length >= 1; }
  function evalLevels() {
    const s = state();
    const items = s.collected;
    const strongCount = items.filter((id) => {
      const it = DQ_I18N[window.DQ_STATE.lang].case001.items[id];
      return it && it.weight === "strong";
    }).length;
    const moderateCount = items.filter((id) => {
      const it = DQ_I18N[window.DQ_STATE.lang].case001.items[id];
      return it && it.weight === "moderate";
    }).length;
    const weakCount = items.filter((id) => {
      const it = DQ_I18N[window.DQ_STATE.lang].case001.items[id];
      return it && it.weight === "weak";
    }).length;

    const relevance = strongCount >= 2 && weakCount <= 1 ? "strong"
      : (strongCount >= 1 || (moderateCount >= 2 && weakCount === 0)) ? "moderate" : "weak";

    const links = coreLinks();
    const connection = links >= 3 ? "strong" : links >= 1 ? "moderate" : "weak";

    const supportStrong = s.support.filter((id) => id === "ev-summary" || id === "ev-analytics").length;
    const supportRed = s.support.filter((id) => {
      const it = DQ_I18N[window.DQ_STATE.lang].case001.items[id];
      return it && it.type === "red";
    }).length;
    const hypothesis = s.hypothesis === "A" && supportStrong >= 2 && supportRed === 0 ? "strong"
      : s.hypothesis === "A" && supportStrong >= 1 && supportRed === 0 ? "moderate"
        : s.hypothesis === "A" && supportStrong >= 1 ? "moderate" : "weak";

    const intervention = s.intervention === "earlier-total" ? "strong"
      : (s.intervention === "trust" || s.intervention === "other") ? "moderate" : "weak";

    const all = [relevance, connection, hypothesis, intervention];
    const weakN = all.filter((x) => x === "weak").length;
    const strongN = all.filter((x) => x === "strong").length;
    const overall = weakN >= 2 ? "weak" : (strongN === 4 ? "strong" : "moderate");
    return { relevance, connection, hypothesis, intervention, overall, strongCount, moderateCount, weakCount, links };
  }

  /* pixel-art style case illustration (CSS scene, no invented case data) */
  function caseArt(tag) {
    return `
      <div class="dossier__art" role="img" aria-label="${tag}">
        <svg viewBox="0 0 200 150" width="220" height="165" aria-hidden="true">
          <rect x="0" y="118" width="200" height="32" fill="#231C16"/>
          <rect x="0" y="115" width="200" height="4" fill="#2A2621"/>
          <rect x="38" y="30" width="88" height="62" fill="#161B22" stroke="#C29B38" stroke-width="2"/>
          <rect x="44" y="36" width="76" height="50" fill="#1E2A33"/>
          <rect x="48" y="40" width="30" height="4" fill="#3B6E7D"/>
          <rect x="48" y="48" width="46" height="4" fill="#3B6E7D" opacity=".7"/>
          <rect x="48" y="56" width="38" height="4" fill="#3B6E7D" opacity=".5"/>
          <rect x="48" y="66" width="24" height="10" fill="#D97724" stroke="#231C16"/>
          <rect x="76" y="100" width="12" height="12" fill="#2A2621"/>
          <rect x="132" y="70" width="42" height="34" fill="#C29B38" stroke="#231C16" stroke-width="2"/>
          <rect x="132" y="70" width="42" height="8" fill="#D97724"/>
          <rect x="149" y="70" width="8" height="34" fill="#A83232" opacity=".6"/>
          <rect x="128" y="108" width="30" height="26" fill="#F0E8D8" stroke="#231C16"/>
          <rect x="132" y="113" width="22" height="2" fill="#2A2621" opacity=".6"/>
          <rect x="132" y="118" width="22" height="2" fill="#2A2621" opacity=".6"/>
          <rect x="132" y="123" width="14" height="2" fill="#2A2621" opacity=".6"/>
          <path d="M56 86l4 0 2 8 18 0 3-7-20 0" stroke="#F0E8D8" stroke-width="2" fill="none"/>
          <circle cx="66" cy="98" r="2" fill="#F0E8D8"/>
          <circle cx="76" cy="98" r="2" fill="#F0E8D8"/>
        </svg>
        <span class="dossier__art-tag ltr">${tag}</span>
      </div>`;
  }

  function caseHeader(t, backHref, backLabel) {
    const C = t.case001;
    return `
      <div class="casehead">
        <a class="casehead__back" href="${backHref}"><span class="arr">→</span><span>${backLabel}</span></a>
        <div class="case-chip text-brass ltr">${C.id}</div>
        <div class="casehead__title">
          <h1 class="t-display-l">${C.title}</h1>
          <span class="badge badge--teal badge--onlight">${C.typeBadge}</span>
          <span class="badge badge--brass badge--onlight">${C.diffBadge}</span>
        </div>
      </div>`;
  }

  function stageHead(t, kicker, title, lede, id) {
    return `
      ${marker(kicker)}
      <h2 class="t-heading-l" id="${id}">${title}</h2>
      <p class="t-body-m lede mt-3">${lede}</p>`;
  }

  function errLine(text) {
    return `<p class="stage-err" role="alert" hidden>${text}</p>`;
  }

  function sourceBlock(t, item) {
    const S = t.case001.source;
    const note = item.sourceType === "red" ? S.redRecord : S.scriptRecord;
    return `
      <div class="srcrec">
        <div class="srcrec__row">
          <span class="t-mono-label">${S.label}</span>
          ${sourceBadge(t)}
        </div>
        <p class="t-body-s">${note}</p>
      </div>`;
  }

  window.DQ_SCREENS = window.DQ_SCREENS || {};

  /* ================= CASE ENTRY ================= */
  window.DQ_SCREENS.caseEntry = function () {
    const A = window.DQ_STATE;
    const t = DQ_I18N[A.lang];
    const E = t.case001.entry;
    const C = t.case001;

    const resources = E.resources.map((r) => `
      <div class="resource">
        <div class="resource__icon">${DQ_ICONS[r.icon]}</div>
        <div><div class="resource__name">${r.name}</div><div class="resource__type">${r.type}</div></div>
      </div>`).join("");

    const panel = DQ_UI.panel({
      tone: "parchment",
      brackets: true,
      inner: `
        <div class="dossier" style="margin:-1px">
          ${caseArt(E.artTag)}
          <div class="dossier__body">
            ${marker(E.theCase)}
            <p class="t-body-m dossier__doc">${E.caseText}</p>
            <div class="dossier__question t-body-m">
              <div class="t-mono-label" style="font-size:11px;color:#8A4A10">${E.questionLabel}</div>
              <p class="mt-2">${E.question}</p>
            </div>
            <div class="dossier__section">
              ${marker(E.role)}
              <p class="t-body-m">${E.roleText}</p>
            </div>
            <div class="dossier__section">
              ${marker(E.mission)}
              <p class="t-body-m">${E.missionText}</p>
              <p class="t-body-m mt-3" style="font-weight:700">${E.rule}: <em>${E.ruleText}</em></p>
            </div>
            <div class="dossier__cta" id="entry-cta"></div>
          </div>
        </div>`
    });

    const wrap = el(`<section class="screen-case" aria-labelledby="case-h"></section>`);
    wrap.insertAdjacentHTML("afterbegin", caseHeader(t, "#/cases", C.backLibrary));
    wrap.appendChild(panel);
    wrap.insertAdjacentHTML("beforeend", `
      <div class="mt-6">
        ${marker(E.resourcesLabel, "teal")}
        <p class="t-body-m lede">${E.resourcesLede}</p>
        <div class="resources">${resources}</div>
        <p class="t-caption text-linen-dim mt-4">${E.noSpoiler}</p>
      </div>`);

    wrap.querySelector("#entry-cta").appendChild(btn({ href: "#/case-001/baseline", label: E.cta }));
    wrap.querySelector("#entry-cta").appendChild(el(`<button type="button" class="btn btn--ghost" data-action="reset-case"><span>${t.case001.reset.label}</span></button>`));
    return wrap;
  };

  /* ================= BASELINE ================= */
  window.DQ_SCREENS.caseBaseline = function () {
    const A = window.DQ_STATE;
    const t = DQ_I18N[A.lang];
    const B = t.case001.baseline;
    const C = t.case001;
    const H = t.case001.hyp;

    const journey = B.journey.map((j, i) => `
      <div class="journey__step ${i === 3 ? "journey__step--alert" : ""}">
        <div class="journey__icon">${DQ_ICONS[j.icon]}</div>
        <div class="journey__name">${j.name}</div>
        <div class="journey__desc">${j.desc}</div>
        ${i === 3 ? `<span class="journey__drop"><span aria-hidden="true">▼</span><span>${B.anomalyShort}</span></span>` : ""}
      </div>`).join("");

    const signals = B.signals.map((s, i) =>
      `<button type="button" class="signal-chip" data-signal-idx="${i}" aria-pressed="false"><span class="plus" aria-hidden="true">+</span><span>${s}</span></button>`
    ).join("");

    const ihypo = H.items.map((h) => `
      <button type="button" class="hypo ihypo" data-ihypo="${h.letter}" aria-pressed="false">
        <span class="hypo__letter" aria-hidden="true">${h.letter}</span>
        <span class="hypo__text">${h.text}</span>
        <span class="hypo__check" aria-hidden="true">✓</span>
      </button>`).join("");

    const main = DQ_UI.panel({
      tone: "parchment",
      brackets: true,
      inner: `
        ${marker(B.stage)}
        <h2 class="t-heading-l" id="baseline-h">${B.journeyTitle}</h2>
        <div class="journey">${journey}</div>
        <div class="anomaly-note mt-5">
          <span class="anomaly-note__icon" aria-hidden="true">!</span>
          <div>
            <p class="t-body-m" style="font-weight:600">${B.anomaly}</p>
            <p class="t-body-s mt-2" style="color:var(--color-text-primary-light)">${B.anomalyNote}</p>
          </div>
        </div>
        <div class="baseline-form">
          <div class="field-label">
            <h3 class="t-heading-m">${B.thinkLabel}</h3>
          </div>
          <p class="t-body-s" style="color:rgba(42,38,33,.65)">${B.thinkHint}</p>
          <textarea id="baseline-note" class="thought mt-3" placeholder="${B.placeholder}" aria-label="${B.thinkLabel}"></textarea>
          <div class="mt-4">
            <div class="t-mono-label" style="font-size:11px;color:#8A4A10">${B.signalsLabel}</div>
            <p class="t-body-s mt-2" style="color:rgba(42,38,33,.65)">${B.signalsHint}</p>
            <div class="signals">${signals}</div>
          </div>
          <div class="mt-5">
            <div class="t-mono-label" style="font-size:11px;color:#8A4A10">${B.initialHypoLabel}</div>
            <p class="t-body-s mt-2" style="color:rgba(42,38,33,.65)">${B.initialHypoHint}</p>
            <div class="hypo-grid ihypo-grid">${ihypo}</div>
          </div>
          <p class="t-caption mt-3" id="save-state" style="color:rgba(42,38,33,.5)" aria-live="polite">${B.saveState}</p>
        </div>
        <div class="dossier__cta" id="baseline-cta"></div>`
    });

    const wrap = el(`<section class="screen-case" aria-labelledby="baseline-h"></section>`);
    wrap.insertAdjacentHTML("afterbegin", caseHeader(t, "#/case-001", C.backEntry));
    wrap.appendChild(main);

    /* restore state (signals are stored as language-independent indices) */
    const note = wrap.querySelector("#baseline-note");
    note.value = A.state.baselineNote || "";
    (A.state.signals || []).forEach((idx) => {
      const chip = wrap.querySelector(`.signal-chip[data-signal-idx="${idx}"]`);
      if (chip) chip.setAttribute("aria-pressed", "true");
    });
    if (A.state.initialHypo) {
      const sel = wrap.querySelector(`.ihypo[data-ihypo="${A.state.initialHypo}"]`);
      if (sel) sel.setAttribute("aria-pressed", "true");
    }

    wrap.addEventListener("click", (e) => {
      const chip = e.target.closest(".signal-chip");
      if (chip) {
        const on = chip.getAttribute("aria-pressed") === "true";
        chip.setAttribute("aria-pressed", on ? "false" : "true");
        A.setSignals(
          Array.from(wrap.querySelectorAll('.signal-chip[aria-pressed="true"]'))
            .map((c) => Number(c.dataset.signalIdx))
        );
        return;
      }
      const ih = e.target.closest(".ihypo");
      if (ih) {
        const was = ih.getAttribute("aria-pressed") === "true";
        wrap.querySelectorAll(".ihypo").forEach((b) => b.setAttribute("aria-pressed", "false"));
        if (!was) ih.setAttribute("aria-pressed", "true");
        A.state.initialHypo = was ? null : ih.dataset.ihypo;
        A.save();
      }
    });
    note.addEventListener("input", () => A.setBaselineNote(note.value));

    wrap.querySelector("#baseline-cta").appendChild(btn({ href: "#/case-001/investigation", label: B.cta }));
    return wrap;
  };

  /* ================= INVESTIGATION WORKSPACE ================= */
  window.DQ_SCREENS.caseWorkspace = function () {
    const A = window.DQ_STATE;
    const t = DQ_I18N[A.lang];
    const W = t.case001.workspace;
    const C = t.case001;
    const s = A.state;

    const inspectedCount = W.locations.filter((l) => s.inspectedSources[sourceOfLocation(l.id)]).length;
    const collected = s.collected;

    const locs = W.locations.map((l) => {
      const collectedHere = l.items.filter((id) => hasItem(id)).length;
      const status = s.discovered[l.id] ? W.inspected : W.notInspected;
      const sub = l.gap ? W.detail.gapTitle : fill(W.detail.itemsCount, { n: l.items.length });
      return `
        <a class="loc ${s.discovered[l.id] ? "loc--seen" : ""}" href="#/case-001/location/${l.id}">
          <span class="loc__icon">${DQ_ICONS[l.icon] || DQ_ICONS.doc}</span>
          <span class="loc__body">
            <span class="loc__name">${l.name}</span>
            <span class="loc__type">${l.type}</span>
            <span class="loc__meta">${status} · ${sub}${collectedHere ? ` · ${fill(W.collectedCount, { n: collectedHere })}` : ""}</span>
          </span>
          <span class="loc__arrow" aria-hidden="true">→</span>
        </a>`;
    }).join("");

    const inv = collected.length ? collected.map((id) => {
      const it = t.case001.items[id];
      return `
        <div class="invitem">
          <span class="badge badge--${weightTone(it.weight)}">${it.weightLabel}</span>
          <span class="invitem__title">${it.title}</span>
        </div>`;
    }).join("") : `<p class="t-body-s lede">${W.inventoryEmpty}</p>`;

    const mainPanel = DQ_UI.panel({
      tone: "slate",
      brackets: true,
      inner: `
        ${stageHead(t, W.stage, W.title, W.lede, "ws-h")}
        <p class="t-caption text-linen-dim mt-4">${fill(W.progress, { n: inspectedCount })} · ${W.locationsHint}</p>
        <div class="locgrid">${locs}</div>
        <div class="dossier__cta">
          ${collected.length
            ? `<a class="btn" href="#/case-001/board"><span>${W.boardCta}</span><span class="btn__arrow">→</span></a>`
            : `<button type="button" class="btn" disabled><span>${W.boardCta}</span><span class="btn__arrow">→</span></button>`}
          <a class="btn btn--ghost" href="#/case-001/baseline"><span>${C.backBaseline}</span></a>
        </div>
        ${collected.length ? "" : `<p class="t-body-s stage-err mt-3" style="color:#E08A8A">${W.needOne}</p>`}
      `
    });

    const sidePanel = DQ_UI.panel({
      tone: "slate",
      inner: `
        ${marker(W.inventory, "teal")}
        <p class="t-body-s text-linen-dim mt-2">${fill(W.collectedCount, { n: collected.length })}</p>
        <div class="invlist">${inv}</div>
        <div class="srcnote mt-5">
          <div class="t-mono-label text-brass">${t.case001.source.label}</div>
          <p class="t-body-s mt-2">${t.case001.source.notice}</p>
        </div>`
    });

    const wrap = el(`<section class="screen-case" aria-labelledby="ws-h"></section>`);
    wrap.insertAdjacentHTML("afterbegin", caseHeader(t, "#/case-001/baseline", C.backBaseline));
    const grid = el(`<div class="wsgrid mt-5"></div>`);
    grid.appendChild(mainPanel);
    grid.appendChild(sidePanel);
    wrap.appendChild(grid);
    return wrap;
  };

  /* ================= LOCATION DETAIL ================= */
  window.DQ_SCREENS.caseLocation = function (id) {
    const A = window.DQ_STATE;
    const t = DQ_I18N[A.lang];
    const W = t.case001.workspace;
    const C = t.case001;
    const D = W.detail;
    const loc = W.locations.find((l) => l.id === id);

    if (!loc) {
      const wrap = el(`<section class="screen-case"></section>`);
      wrap.appendChild(el(`<p class="t-body-m">${W.notInspected}</p>`));
      return wrap;
    }

    if (!A.state.discovered[id]) {
      A.state.discovered[id] = true;
      A.save();
    }

    const items = loc.items.map((itemId) => {
      const it = t.case001.items[itemId];
      if (!it) return "";
      const collected = hasItem(itemId);
      const left = A.state.left.indexOf(itemId) !== -1;
      return `
        <article class="evcard ${it.type === "red" ? "evcard--red" : ""}" data-item="${itemId}">
          <div class="evcard__top">
            <span class="badge badge--${weightTone(it.weight)}">${it.weightLabel}</span>
            ${collected ? `<span class="evcard__done">${D.collected}</span>` : left ? `<span class="evcard__left">${D.left}</span>` : ""}
          </div>
          <h3 class="t-heading-m mt-3">${it.title}</h3>
          <div class="evsec">
            <div class="t-mono-label">${D.finding}</div>
            <p class="t-body-m">${it.finding}</p>
          </div>
          <div class="evsec">
            <div class="t-mono-label">${D.why}</div>
            <p class="t-body-s">${it.why}</p>
          </div>
          <div class="evsec evsec--limit">
            <div class="t-mono-label">${D.limit}</div>
            <p class="t-body-s">${it.limit}</p>
          </div>
          ${sourceBlock(t, it)}
          <div class="evcard__actions">
            ${collected
              ? `<button type="button" class="btn btn--ghost" data-act="remove" data-item="${itemId}"><span>${D.remove}</span></button>`
              : `<button type="button" class="btn" data-act="collect" data-item="${itemId}"><span>${D.collect}</span><span class="btn__arrow">→</span></button>`}
            ${collected || left ? "" : `<button type="button" class="btn btn--ghost" data-act="leave" data-item="${itemId}"><span>${D.leave}</span></button>`}
            ${left ? `<button type="button" class="btn btn--ghost" data-act="reconsider" data-item="${itemId}"><span>${D.reconsider}</span></button>` : ""}
          </div>
        </article>`;
    }).join("");

    const gap = loc.gap ? `
      <div class="gapnote">
        <span class="badge badge--crimson">${D.gapTitle}</span>
        <p class="t-body-m mt-3">${D.gapText}</p>
        <div class="dossier__cta">
          <a class="btn" href="#/case-001/investigation"><span>${D.gapCta}</span><span class="btn__arrow">→</span></a>
        </div>
      </div>` : "";

    const mainPanel = DQ_UI.panel({
      tone: "slate",
      brackets: true,
      inner: `
        ${marker(W.stage, "teal")}
        <div class="lochead">
          <span class="lochead__icon">${DQ_ICONS[loc.icon] || DQ_ICONS.doc}</span>
          <div>
            <h2 class="t-heading-l" id="loc-h">${loc.name}</h2>
            <p class="t-body-s text-linen-dim">${loc.type}</p>
          </div>
        </div>
        <p class="t-body-m lede mt-3">${loc.intro}</p>
        ${gap}
        ${loc.items.length ? `
          <div class="evlist">
            <div class="t-mono-label text-brass mt-5">${D.finding}</div>
            ${items}
          </div>` : ""}
        <p class="t-caption text-linen-dim mt-4">${D.revisit}</p>
        <div class="dossier__cta">
          <a class="btn btn--ghost" href="#/case-001/investigation"><span>${W.back}</span></a>
          ${A.state.collected.length ? `<a class="btn" href="#/case-001/board"><span>${W.boardCta}</span><span class="btn__arrow">→</span></a>` : ""}
        </div>`
    });

    const wrap = el(`<section class="screen-case" aria-labelledby="loc-h"></section>`);
    wrap.insertAdjacentHTML("afterbegin", caseHeader(t, "#/case-001/investigation", W.back));
    wrap.appendChild(mainPanel);

    wrap.addEventListener("click", (e) => {
      const b = e.target.closest("[data-act]");
      if (!b) return;
      const itemId = b.dataset.item;
      const act = b.dataset.act;
      if (act === "collect" || act === "reconsider") addItem(itemId);
      if (act === "remove") removeItem(itemId, false);
      if (act === "leave") removeItem(itemId, true);
      if (act === "collect" || act === "reconsider" || act === "remove" || act === "leave") {
        A.render();
      }
    });
    return wrap;
  };

  /* ================= EVIDENCE BOARD ================= */
  window.DQ_SCREENS.caseBoard = function () {
    const A = window.DQ_STATE;
    const t = DQ_I18N[A.lang];
    const B = t.case001.board;
    const C = t.case001;
    const s = A.state;
    const items = s.collected.map((id) => ({ id, it: t.case001.items[id] })).filter((x) => x.it);

    const cards = items.map(({ id, it }) => `
      <button type="button" class="evtile ${it.type === "red" ? "evtile--red" : ""}" data-ev="${id}" aria-pressed="false">
        <span class="evtile__badge badge badge--${weightTone(it.weight)}">${it.weightLabel}</span>
        <span class="evtile__title">${it.title}</span>
        <span class="evtile__src">${B.sourceLabel}: ${t.case001.source.unverified}</span>
      </button>`).join("");

    const conns = s.connections.length ? s.connections.map((c, i) => {
      const a = t.case001.items[c.a];
      const b = t.case001.items[c.b];
      if (!a || !b) return "";
      return `
        <div class="conn" data-conn="${i}">
          <div class="conn__pair">
            <span>${a.title}</span>
            <span class="conn__link" aria-hidden="true">↔</span>
            <span>${b.title}</span>
          </div>
          <label class="conn__label" for="conn-note-${i}">${B.notePh}</label>
          <input class="field__input conn__input" id="conn-note-${i}" data-conn-note="${i}" type="text"
            value="${esc(c.note || "")}" placeholder="${B.notePh}" />
          <button type="button" class="btn btn--ghost btn--sm" data-remove-conn="${i}"><span>${B.remove}</span></button>
        </div>`;
    }).join("") : `<p class="t-body-s lede">${B.noConnections}</p>`;

    const groups = s.groups.length ? s.groups.map((g, i) => `
      <div class="group">
        <div class="group__head">
          <span class="t-mono-label text-brass">${g.name}</span>
          <button type="button" class="btn btn--ghost btn--sm" data-remove-group="${i}"><span>${B.remove}</span></button>
        </div>
        <div class="group__items">${g.items.map((id) => `<span class="gchip">${t.case001.items[id] ? t.case001.items[id].title : id}</span>`).join("")}</div>
      </div>`).join("") : `<p class="t-body-s lede">${B.noGroups}</p>`;

    const thin = items.length < 3;

    const leftPanel = DQ_UI.panel({
      tone: "slate",
      brackets: true,
      inner: `
        ${stageHead(t, B.kicker, B.title, B.lede, "board-h")}
        <div class="boardbar">
          <span class="boardbar__count" id="board-count">${fill(B.selected, { n: 0 })}</span>
          <button type="button" class="btn btn--sm" data-board="connect"><span>${B.connect}</span></button>
          <button type="button" class="btn btn--sm btn--ghost" data-board="focus-group"><span>${B.group}</span></button>
          <button type="button" class="btn btn--sm btn--ghost" data-board="clear"><span>${B.clear}</span></button>
        </div>
        <p class="t-caption text-linen-dim mt-2">${B.legend}</p>
        <p class="stage-err mt-2" id="board-msg" role="alert" hidden></p>
        <div class="boardgrid">${cards}</div>
        <div class="groupform" id="group-form" hidden>
          <label class="t-mono-label" for="group-name">${B.groupName}</label>
          <div class="groupform__row">
            <input class="field__input" id="group-name" type="text" placeholder="${B.groupNamePh}" />
            <button type="button" class="btn btn--sm" data-board="add-group"><span>${B.addGroup}</span></button>
          </div>
        </div>
        <div class="dossier__cta">
          ${items.length
            ? `<a class="btn" href="#/case-001/hypothesis"><span>${B.toHypothesis}</span><span class="btn__arrow">→</span></a>`
            : `<button type="button" class="btn" disabled><span>${B.toHypothesis}</span><span class="btn__arrow">→</span></button>`}
          <a class="btn btn--ghost" href="#/case-001/investigation"><span>${B.backInvestigation}</span></a>
        </div>
        ${thin && items.length ? `<p class="t-body-s stage-warn mt-3">${B.thinWarning}</p>` : ""}
        ${items.length ? "" : `<p class="t-body-s stage-err mt-3" style="color:#E08A8A">${B.empty}</p>`}
      `
    });

    const rightPanel = DQ_UI.panel({
      tone: "slate",
      inner: `
        ${marker(B.connections, "teal")}
        <div class="connlist">${conns}</div>
        <div class="mt-5">${marker(B.groups, "teal")}</div>
        <div class="grouplist">${groups}</div>`
    });

    const wrap = el(`<section class="screen-case" aria-labelledby="board-h"></section>`);
    wrap.insertAdjacentHTML("afterbegin", caseHeader(t, "#/case-001/investigation", B.backInvestigation));
    const grid = el(`<div class="wsgrid mt-5"></div>`);
    grid.appendChild(leftPanel);
    grid.appendChild(rightPanel);
    wrap.appendChild(grid);

    const showMsg = (text) => {
      const m = wrap.querySelector("#board-msg");
      if (!m) return;
      m.textContent = text;
      m.hidden = false;
    };
    const selectedIds = () =>
      Array.from(wrap.querySelectorAll('.evtile[aria-pressed="true"]')).map((x) => x.dataset.ev);
    const refreshCount = () => {
      const n = selectedIds().length;
      const c = wrap.querySelector("#board-count");
      if (c) c.textContent = fill(B.selected, { n });
    };

    wrap.addEventListener("click", (e) => {
      const tile = e.target.closest(".evtile");
      if (tile) {
        const on = tile.getAttribute("aria-pressed") === "true";
        tile.setAttribute("aria-pressed", on ? "false" : "true");
        refreshCount();
        return;
      }

      const act = e.target.closest("[data-board]");
      if (act) {
        const what = act.dataset.board;
        if (what === "clear") {
          wrap.querySelectorAll(".evtile").forEach((x) => x.setAttribute("aria-pressed", "false"));
          refreshCount();
          return;
        }
        if (what === "focus-group") {
          const f = wrap.querySelector("#group-form");
          if (f) {
            f.hidden = false;
            const n = wrap.querySelector("#group-name");
            if (n) n.focus();
          }
          return;
        }
        if (what === "connect") {
          const sel = selectedIds();
          if (sel.length !== 2) { showMsg(B.connectHint); return; }
          const exists = s.connections.some((c) =>
            (c.a === sel[0] && c.b === sel[1]) || (c.a === sel[1] && c.b === sel[0]));
          if (!exists) s.connections.push({ a: sel[0], b: sel[1], note: "" });
          save();
          A.render();
          return;
        }
        if (what === "add-group") {
          const nameEl = wrap.querySelector("#group-name");
          const sel = selectedIds();
          if (sel.length < 2) { showMsg(B.groupHint); return; }
          const name = (nameEl.value || "").trim();
          if (!name) { showMsg(t.case001.ui.addGroupFirst); if (nameEl) nameEl.focus(); return; }
          s.groups.push({ name, items: sel.slice() });
          save();
          A.render();
          return;
        }
        if (what === "remove-conn") return;
      }

      const rc = e.target.closest("[data-remove-conn]");
      if (rc) {
        s.connections.splice(Number(rc.dataset.removeConn), 1);
        save();
        A.render();
        return;
      }
      const rg = e.target.closest("[data-remove-group]");
      if (rg) {
        s.groups.splice(Number(rg.dataset.removeGroup), 1);
        save();
        A.render();
      }
    });

    wrap.addEventListener("input", (e) => {
      const note = e.target.closest("[data-conn-note]");
      if (!note) return;
      const i = Number(note.dataset.connNote);
      if (s.connections[i]) {
        s.connections[i].note = note.value;
        save();
      }
    });

    return wrap;
  };

  /* ================= HYPOTHESIS ================= */
  window.DQ_SCREENS.caseHypothesis = function () {
    const A = window.DQ_STATE;
    const t = DQ_I18N[A.lang];
    const HP = t.case001.hypothesis;
    const C = t.case001;
    const s = A.state;

    if (!s.collected.length) {
      const wrap = el(`<section class="screen-case"></section>`);
      wrap.insertAdjacentHTML("afterbegin", caseHeader(t, "#/case-001/board", HP.back));
      wrap.appendChild(DQ_UI.panel({
        tone: "slate",
        brackets: true,
        inner: `${stageHead(t, HP.stage, HP.title, HP.lede, "hyp-h")}
          <p class="t-body-m mt-6">${t.case001.board.empty}</p>
          <div class="dossier__cta"><a class="btn" href="#/case-001/investigation"><span>${t.case001.workspace.open}</span></a></div>`
      }));
      return wrap;
    }

    if (!boardReady()) {
      const wrap = el(`<section class="screen-case"></section>`);
      wrap.insertAdjacentHTML("afterbegin", caseHeader(t, "#/case-001/board", HP.back));
      wrap.appendChild(DQ_UI.panel({
        tone: "slate",
        brackets: true,
        inner: `${stageHead(t, HP.stage, HP.title, HP.lede, "hyp-h")}
          <p class="t-body-m mt-6" role="alert">${HP.needConn}</p>
          <div class="dossier__cta"><a class="btn" href="#/case-001/board"><span>${HP.back}</span></a></div>`
      }));
      return wrap;
    }

    const hypos = t.case001.hyp.items.map((h) => `
      <button type="button" class="hypo hypick" data-hypo="${h.letter}" aria-pressed="${s.hypothesis === h.letter}">
        <span class="hypo__letter" aria-hidden="true">${h.letter}</span>
        <span class="hypo__text">${h.text}${h.letter === "E" && s.hypoExtra ? ` — ${esc(s.hypoExtra)}` : ""}</span>
        <span class="hypo__check" aria-hidden="true">✓</span>
      </button>`).join("");

    const support = s.collected.map((id) => {
      const it = t.case001.items[id];
      if (!it) return "";
      return `
        <button type="button" class="sitem" data-support="${id}" aria-pressed="${s.support.indexOf(id) !== -1}">
          <span class="sitem__check" aria-hidden="true">✓</span>
          <span class="sitem__body">
            <span class="sitem__title">${evTitle(t, id)}</span>
          </span>
        </button>`;
    }).join("");

    const baseline = s.initialHypo
      ? `<div class="baseline-recall"><div class="baseline-recall__label">${HP.baselineLabel}</div><div class="baseline-recall__text">${hypoText(t, s.initialHypo)}</div></div>`
      : `<div class="baseline-recall"><div class="baseline-recall__label">${HP.baselineLabel}</div><div class="baseline-recall__text">${HP.baselineNone}</div></div>`;

    const panel = DQ_UI.panel({
      tone: "parchment",
      brackets: true,
      inner: `
        ${stageHead(t, HP.stage, HP.title, HP.lede, "hyp-h")}
        <div class="hypo-grid">${hypos}</div>
        ${baseline}
        <div class="mt-5">
          <div class="t-mono-label" style="color:#8A4A10">${HP.supportLabel}</div>
          <p class="t-body-s mt-2" style="color:rgba(42,38,33,.65)">${HP.supportHint}</p>
          <div class="supportgrid">${support}</div>
        </div>
        <p class="stage-err" id="hyp-msg" role="alert" hidden></p>
        <div class="dossier__cta" id="hyp-cta"></div>`
    });

    const wrap = el(`<section class="screen-case" aria-labelledby="hyp-h"></section>`);
    wrap.insertAdjacentHTML("afterbegin", caseHeader(t, "#/case-001/board", HP.back));
    wrap.appendChild(panel);

    wrap.addEventListener("click", (e) => {
      const h = e.target.closest(".hypick");
      if (h) {
        wrap.querySelectorAll(".hypick").forEach((x) => x.setAttribute("aria-pressed", "false"));
        h.setAttribute("aria-pressed", "true");
        const prevHypo = s.hypothesis;
        s.hypothesis = h.dataset.hypo;
        if (prevHypo !== s.hypothesis) s.interventionSubmitted = false; /* a changed hypothesis must be re-tested and re-submitted */
        save();
        return;
      }
      const sup = e.target.closest(".sitem");
      if (sup) {
        const on = sup.getAttribute("aria-pressed") === "true";
        sup.setAttribute("aria-pressed", on ? "false" : "true");
        const prevSupport = JSON.stringify(s.support || []);
        s.support = Array.from(wrap.querySelectorAll('.sitem[aria-pressed="true"]')).map((x) => x.dataset.support);
        if (JSON.stringify(s.support) !== prevSupport) s.interventionSubmitted = false;
        save();
      }
    });

    const cta = btn({ label: HP.submit, arrow: true });
    cta.addEventListener("click", () => {
      const msg = wrap.querySelector("#hyp-msg");
      if (!s.hypothesis) {
        msg.textContent = HP.errHypo;
        msg.hidden = false;
        return;
      }
      if (!s.support.length) {
        msg.textContent = HP.errSupport;
        msg.hidden = false;
        return;
      }
      location.hash = "#/case-001/check";
    });
    wrap.querySelector("#hyp-cta").appendChild(cta);
    wrap.querySelector("#hyp-cta").appendChild(btn({ href: "#/case-001/board", label: HP.back, variant: "btn--ghost" }));
    return wrap;
  };

  /* ================= CONNECTION CHECK ================= */
  window.DQ_SCREENS.caseCheck = function () {
    const A = window.DQ_STATE;
    const t = DQ_I18N[A.lang];
    const K = t.case001.check;
    const C = t.case001;
    const s = A.state;

    if (!s.hypothesis || !s.support.length) {
      const wrap = el(`<section class="screen-case"></section>`);
      wrap.insertAdjacentHTML("afterbegin", caseHeader(t, "#/case-001/hypothesis", K.back));
      wrap.appendChild(DQ_UI.panel({
        tone: "slate",
        brackets: true,
        inner: `${stageHead(t, K.stage, K.title, K.lede, "check-h")}
          <p class="t-body-m mt-6">${t.case001.ui.incomplete}</p>
          <div class="dossier__cta"><a class="btn" href="#/case-001/hypothesis"><span>${K.back}</span></a></div>`
      }));
      return wrap;
    }

    const opts = K.options.map((o) => `
      <button type="button" class="opt ${o.id === "visual" || o.id === "complex" || o.id === "payment" ? "opt--alt" : ""}"
        data-check="${o.id}" aria-pressed="${s.checkAnswer === o.id}">
        <span class="opt__mark" aria-hidden="true"></span>
        <span class="opt__text">${o.text}</span>
      </button>`).join("");

    const supportList = s.support.map((id) => t.case001.items[id] ? `<li>${evTitle(t, id)}</li>` : "").join("");
    const links = Math.min(3, coreLinks());

    let feedback = "";
    if (s.checkSubmitted) {
      let text = "";
      if (s.checkAnswer === "chain") {
        text = links < 3 ? fill(K.weakLinks, { n: links }) : K.correct;
      } else if (s.checkAnswer === "visual") text = K.wrongVisual;
      else if (s.checkAnswer === "complex") text = K.wrongComplex;
      else if (s.checkAnswer === "payment") text = K.wrongPayment;
      feedback = `
        <div class="feedback ${s.checkAnswer === "chain" ? "feedback--strong" : "feedback--weak"}" id="check-fb">
          <div class="t-mono-label">${K.feedbackTitle}</div>
          <p class="t-body-m mt-2">${text}</p>
        </div>`;
    }

    const panel = DQ_UI.panel({
      tone: "parchment",
      brackets: true,
      inner: `
        ${stageHead(t, K.stage, K.title, K.lede, "check-h")}
        <div class="checkctx">
          <div>
            <div class="t-mono-label" style="color:#8A4A10">${K.currentHypo}</div>
            <p class="t-body-m mt-2">${hypoText(t, s.hypothesis)}</p>
          </div>
          <div>
            <div class="t-mono-label" style="color:#8A4A10">${K.support}</div>
            <ul class="checklist mt-2">${supportList}</ul>
          </div>
          <div>
            <div class="t-mono-label" style="color:#8A4A10">${K.boardState}</div>
            <p class="t-body-m mt-2">${fill(K.boardLine, { links: s.connections.length, groups: s.groups.length })}</p>
          </div>
        </div>
        <div class="optgrid">${opts}</div>
        <div class="mt-5">
          <label class="t-mono-label" style="color:#8A4A10" for="check-note">${K.noteLabel}</label>
          <textarea id="check-note" class="thought mt-2" style="min-height:80px" placeholder="${K.notePh}">${esc(s.checkNote)}</textarea>
        </div>
        ${feedback}
        <p class="stage-err" id="check-msg" role="alert" hidden></p>
        <div class="dossier__cta" id="check-cta"></div>`
    });

    const wrap = el(`<section class="screen-case" aria-labelledby="check-h"></section>`);
    wrap.insertAdjacentHTML("afterbegin", caseHeader(t, "#/case-001/hypothesis", K.back));
    wrap.appendChild(panel);

    wrap.addEventListener("click", (e) => {
      const o = e.target.closest(".opt");
      if (!o) return;
      wrap.querySelectorAll(".opt").forEach((x) => x.setAttribute("aria-pressed", "false"));
      o.setAttribute("aria-pressed", "true");
      s.checkAnswer = o.dataset.check;
      save();
    });
    wrap.querySelector("#check-note").addEventListener("input", (e) => {
      s.checkNote = e.target.value;
      save();
    });

    const cta = btn({ label: K.submit, arrow: false });
    cta.addEventListener("click", () => {
      if (!s.checkAnswer) {
        const m = wrap.querySelector("#check-msg");
        m.textContent = K.err;
        m.hidden = false;
        return;
      }
      s.checkSubmitted = true;
      save();
      A.render();
    });
    if (!s.checkSubmitted) {
      wrap.querySelector("#check-cta").appendChild(cta);
    } else {
      wrap.querySelector("#check-cta").appendChild(btn({ href: "#/case-001/intervention", label: K.toIntervention }));
    }
    wrap.querySelector("#check-cta").appendChild(btn({ href: "#/case-001/hypothesis", label: K.back, variant: "btn--ghost" }));
    return wrap;
  };

  /* ================= INTERVENTION ================= */
  window.DQ_SCREENS.caseIntervention = function () {
    const A = window.DQ_STATE;
    const t = DQ_I18N[A.lang];
    const V = t.case001.intervention;
    const C = t.case001;
    const s = A.state;

    if (!s.checkSubmitted) {
      const wrap = el(`<section class="screen-case"></section>`);
      wrap.insertAdjacentHTML("afterbegin", caseHeader(t, "#/case-001/check", V.back));
      wrap.appendChild(DQ_UI.panel({
        tone: "slate",
        brackets: true,
        inner: `${stageHead(t, V.stage, V.title, V.lede, "int-h")}
          <p class="t-body-m mt-6">${t.case001.ui.incomplete}</p>
          <div class="dossier__cta"><a class="btn" href="#/case-001/check"><span>${V.back}</span></a></div>`
      }));
      return wrap;
    }

    const opts = V.options.map((o) => `
      <button type="button" class="opt" data-int="${o.id}" aria-pressed="${s.intervention === o.id}">
        <span class="opt__mark" aria-hidden="true"></span>
        <span class="opt__text"><strong>${o.label}</strong><span class="opt__note">${o.note}</span></span>
      </button>`).join("");

    const evList = s.support.map((id) => t.case001.items[id] ? `<li>${evTitle(t, id)}</li>` : "").join("");

    /* ---- live purchase path (simulation fixture) ------------------------ */
    const L = V.lab;
    const T = { items: FIX.itemA + FIX.itemB, ship: FIX.shipping, fee: FIX.fee };
    T.checkout = T.items + T.ship;
    T.full = T.items + T.ship + T.fee;

    const stepKeys = () => (s.intervention === "simplify"
      ? ["store", "cart", "summary"]
      : ["store", "cart", "checkout", "summary"]);
    const stepName = (k) => L[k];
    const early = () => s.intervention === "earlier-total";
    const labRow = (label, value, cls) =>
      `<div class="labrow${cls ? " " + cls : ""}"><span>${label}</span><span class="labrow__v">${value}</span></div>`;
    const totalRow = () => `<div class="labtot"><span>${L.full}<em>${L.fullNote}</em></span><strong>${money(T.full)}</strong></div>`;

    const viewHTML = (key) => {
      if (key === "store") {
        return `<div class="labshop">
            <div class="labprod"><span class="labprod__thumb" aria-hidden="true"></span><span class="labprod__name">${L.prodA}</span><span class="labprod__price">${money(FIX.itemA)}</span><span class="labprod__add" aria-hidden="true">${L.add}</span></div>
            <div class="labprod"><span class="labprod__thumb" aria-hidden="true"></span><span class="labprod__name">${L.prodB}</span><span class="labprod__price">${money(FIX.itemB)}</span><span class="labprod__add" aria-hidden="true">${L.add}</span></div>
          </div>
          ${early() ? totalRow() : `<p class="labnote">${L.priceOnly}</p>`}`;
      }
      if (key === "cart") {
        return `<div class="labrows">
            ${labRow(L.prodA, money(FIX.itemA))}
            ${labRow(L.prodB, money(FIX.itemB))}
            ${labRow(L.subtotal, money(T.items), "is-sub")}
            ${early() ? labRow(L.shipping, money(T.ship)) + labRow(L.fees, money(T.fee)) + labRow(L.due, money(T.full), "is-total") : ""}
          </div>${early() ? "" : `<p class="labnote">${L.priceOnly}</p>`}`;
      }
      if (key === "checkout") {
        return `<div class="labrows">
            ${labRow(L.subtotal, money(T.items), "is-sub")}
            ${labRow(L.shipping, money(T.ship))}
            ${labRow(L.soFar, money(T.checkout), "is-total")}
            ${early() ? labRow(L.fees, money(T.fee)) + labRow(L.due, money(T.full), "is-total") : ""}
          </div>
          ${s.intervention === "trust" ? `<div class="labtrust"><span aria-hidden="true">✓</span>${L.secure}</div>` : ""}
          ${early() ? "" : `<p class="labnote">${L.feesLater}</p>`}`;
      }
      return `<div class="labrows">
          ${labRow(L.prodA, money(FIX.itemA))}
          ${labRow(L.prodB, money(FIX.itemB))}
          ${labRow(L.subtotal, money(T.items), "is-sub")}
          ${labRow(L.shipping, money(T.ship))}
          ${labRow(L.fees, money(T.fee))}
          ${labRow(L.due, money(T.full), "is-total")}
        </div>`;
    };

    const panel = DQ_UI.panel({
      tone: "parchment",
      brackets: true,
      inner: `
        ${stageHead(t, V.stage, V.title, V.lede, "int-h")}
        <div class="checkctx">
          <div>
            <div class="t-mono-label" style="color:#8A4A10">${V.contextHypo}</div>
            <p class="t-body-m mt-2">${hypoText(t, s.hypothesis)}</p>
          </div>
          <div>
            <div class="t-mono-label" style="color:#8A4A10">${V.contextEvidence}</div>
            <ul class="checklist mt-2">${evList}</ul>
          </div>
        </div>
        <div class="intlab">
          <div class="intlab__pick">
            <div class="t-mono-label" style="color:#8A4A10">${V.pickLabel}</div>
            <div class="optgrid">${opts}</div>
          </div>
          <div class="intlab__test">
        <div class="lab" id="int-lab">
          <div class="lab__head">
            <span class="lab__kicker">${V.labTitle}</span>
            <span class="lab__hint">${V.labHint}</span>
          </div>
          <p class="lab__applied" id="int-applied"></p>
          <div class="lab__device">
            <div class="lab__bar"><i aria-hidden="true"></i><i aria-hidden="true"></i><i aria-hidden="true"></i><span class="lab__url ltr">surprisecost.example</span></div>
            <div class="lab__path" id="int-path" aria-label="${V.labStepLabel}"></div>
            <div class="lab__view" id="int-view"></div>
            <div class="lab__readout" id="int-readout"></div>
            <div class="lab__foot">
              <button type="button" class="lab__ghost" id="int-restart">${L.restart}</button>
              <span class="lab__stepof" id="int-stepof"></span>
              <button type="button" class="lab__next" id="int-next">${L.next}</button>
            </div>
          </div>
          <span class="fixture-tag">${t.case001.simulationTag || "SIMULATION FIXTURE"}</span>
        </div>
          </div>
        </div>
        <div class="mt-4" id="other-wrap" ${s.intervention === "other" ? "" : "hidden"}>
          <label class="t-mono-label" style="color:#8A4A10" for="int-other">${V.otherLabel}</label>
          <textarea id="int-other" class="thought mt-2" style="min-height:70px" placeholder="${V.otherPh}">${esc(s.interventionOther)}</textarea>
        </div>
        <div class="mt-4">
          <label class="t-mono-label" style="color:#8A4A10" for="int-note">${V.rationale}</label>
          <textarea id="int-note" class="thought mt-2" style="min-height:80px" placeholder="${V.rationalePh}">${esc(s.interventionNote)}</textarea>
        </div>
        <p class="t-caption mt-3" style="color:rgba(42,38,33,.55)">${V.note}</p>
        <p class="stage-err" id="int-msg" role="alert" hidden></p>
        <div class="dossier__cta" id="int-cta"></div>`
    });

    const wrap = el(`<section class="screen-case" aria-labelledby="int-h"></section>`);
    wrap.insertAdjacentHTML("afterbegin", caseHeader(t, "#/case-001/check", V.back));
    wrap.appendChild(panel);

    /* ---- live lab: walk the purchase path ------------------------------- */
    const labPath = wrap.querySelector("#int-path");
    const labView = wrap.querySelector("#int-view");
    const labNext = wrap.querySelector("#int-next");
    const labRestart = wrap.querySelector("#int-restart");
    const labRead = wrap.querySelector("#int-readout");
    const labApplied = wrap.querySelector("#int-applied");
    const labStepOf = wrap.querySelector("#int-stepof");

    function renderLab() {
      const keys = stepKeys();
      const max = keys.length - 1;
      let cur = Number(s.interventionLabStep) || 0;
      if (cur < 0 || cur > max) cur = 0;
      s.interventionLabStep = cur;

      /* a test counts only after every step of this variant has been viewed */
      if (!Array.isArray(s.interventionVisited)) s.interventionVisited = [];
      if (s.interventionVisited.indexOf(keys[cur]) === -1) s.interventionVisited.push(keys[cur]);
      if (!s.interventionTested && keys.every((k) => s.interventionVisited.indexOf(k) !== -1)) {
        s.interventionTested = true;
      }
      save();

      labPath.innerHTML = keys.map((k, i) => `
        <button type="button" class="lab__step${i === cur ? " is-current" : ""}${i < cur ? " is-done" : ""}" data-lab-step="${i}" aria-current="${i === cur ? "step" : "false"}">
          <em>${i + 1}</em><span>${stepName(k)}</span>
        </button>`).join("");

      labView.className = "lab__view" + (s.intervention === "typography" ? " lab__view--type" : "");
      labView.innerHTML = viewHTML(keys[cur]);

      const shown = keys.filter((k) => early() || k === "summary").length;
      labRead.innerHTML = `<span class="lab__count">${fill(L.readout, { n: shown, total: keys.length })}</span><span class="lab__verdict${early() ? " is-good" : ""}">${early() ? L.readoutAll : L.readoutOne}</span>`;

      labStepOf.textContent = fill(L.stepOf, { n: cur + 1, total: keys.length });
      labNext.textContent = cur === max ? L.done : L.next;
      labNext.disabled = cur === max;

      const chosen = V.options.find((o) => o.id === s.intervention);
      labApplied.textContent = !chosen ? L.baseline : (s.intervention === "other" ? L.otherNote : chosen.effect);
    }

    labPath.addEventListener("click", (e) => {
      const b = e.target.closest("[data-lab-step]");
      if (!b) return;
      s.interventionLabStep = Number(b.dataset.labStep) || 0;
      save();
      renderLab();
    });
    labNext.addEventListener("click", () => {
      const max = stepKeys().length - 1;
      if (s.interventionLabStep >= max) return;
      s.interventionLabStep += 1;
      save();
      renderLab();
    });
    labRestart.addEventListener("click", () => {
      s.interventionLabStep = 0;
      save();
      renderLab();
    });
    renderLab();

    wrap.addEventListener("click", (e) => {
      const o = e.target.closest(".opt");
      if (!o) return;
      wrap.querySelectorAll(".opt").forEach((x) => x.setAttribute("aria-pressed", "false"));
      o.setAttribute("aria-pressed", "true");
      s.intervention = o.dataset.int;
      s.interventionLabStep = 0;
      s.interventionTested = false;
      s.interventionVisited = [];
      s.interventionSubmitted = false; /* a different intervention must be re-tested and re-submitted */
      save();
      renderLab();
      const ow = wrap.querySelector("#other-wrap");
      if (ow) ow.hidden = s.intervention !== "other";
      if (s.intervention === "other") {
        const ta = wrap.querySelector("#int-other");
        if (ta) ta.focus();
      }
    });
    wrap.querySelector("#int-note").addEventListener("input", (e) => {
      s.interventionNote = e.target.value;
      save();
    });
    wrap.querySelector("#int-other").addEventListener("input", (e) => {
      s.interventionOther = e.target.value;
      save();
    });

    const cta = btn({ label: V.submit, arrow: false });
    cta.addEventListener("click", () => {
      const msg = wrap.querySelector("#int-msg");
      if (!s.intervention) {
        msg.textContent = V.err;
        msg.hidden = false;
        return;
      }
      if (s.intervention === "other" && !s.interventionOther.trim()) {
        msg.textContent = V.errOther;
        msg.hidden = false;
        return;
      }
      if (!s.interventionTested) {
        msg.textContent = V.errTest;
        msg.hidden = false;
        return;
      }
      s.interventionSubmitted = true;
      save();
      location.hash = "#/case-001/evaluation";
    });
    wrap.querySelector("#int-cta").appendChild(cta);
    wrap.querySelector("#int-cta").appendChild(btn({ href: "#/case-001/check", label: V.back, variant: "btn--ghost" }));
    return wrap;
  };

  /* ================= EVALUATION ================= */
  window.DQ_SCREENS.caseEvaluation = function () {
    const A = window.DQ_STATE;
    const t = DQ_I18N[A.lang];
    const E = t.case001.evaluation;
    const C = t.case001;
    const s = A.state;

    if (!s.interventionSubmitted) {
      const wrap = el(`<section class="screen-case"></section>`);
      wrap.insertAdjacentHTML("afterbegin", caseHeader(t, "#/case-001/intervention", E.back));
      wrap.appendChild(DQ_UI.panel({
        tone: "slate",
        brackets: true,
        inner: `${stageHead(t, E.stage, E.title, E.lede, "eval-h")}
          <p class="t-body-m mt-6">${E.incomplete}</p>
          <div class="dossier__cta"><a class="btn" href="#/case-001/intervention"><span>${E.back}</span></a></div>`
      }));
      return wrap;
    }

    const ev = evalLevels();
    /* P0-1 Evidence Review: first point where classifications are revealed (canReveal() is true here). */
    const R = E.review;
    const reviewIds = Object.keys(C.items).filter((id) => s.collected.indexOf(id) !== -1 || (s.dismissed || []).indexOf(id) !== -1);
    const reviewStatus = (id) => (isPlaced(id) ? R.status.placed : s.collected.indexOf(id) !== -1 ? R.status.collected : R.status.left);
    const reviewHTML = reviewIds.length
      ? `<section class="evreview" aria-labelledby="evr-h">
          <h3 class="t-heading-m" id="evr-h">${R.title}</h3>
          <p class="t-body-s mt-2">${R.lede}</p>
          <ul class="evreview__list">${reviewIds.map((id) => {
            const it = C.items[id];
            return `<li class="evcard2 evcard2--${it.weight}">
              <div class="evcard2__head">
                <span class="evcard2__status">${reviewStatus(id)}</span>
                <span class="evtag evtag--${it.weight}"><span class="evtag__sym" aria-hidden="true">${R.tags[it.weight]}</span><span class="evtag__txt">${it.weightLabel}</span></span>
              </div>
              <h4 class="evcard2__obs">${it.obs}</h4>
              <dl class="evcard2__dl">
                <div><dt>${R.observation}</dt><dd>${it.finding}</dd></div>
                <div><dt>${R.why}</dt><dd>${it.why}</dd></div>
                <div><dt>${R.limit}</dt><dd>${it.limit}</dd></div>
              </dl>
            </li>`;
          }).join("")}</ul>
        </section>`
      : `<section class="evreview"><h3 class="t-heading-m">${R.title}</h3><p class="t-body-s mt-2">${R.empty}</p></section>`;
    const dims = ["relevance", "connection", "hypothesis", "intervention"];
    const rows = dims.map((d) => `
      <div class="dim dim--${ev[d]}">
        <div class="dim__head">
          <span class="dim__name">${E.dims[d]}</span>
          <span class="evtag evtag--${ev[d]}"><span class="evtag__sym" aria-hidden="true">${R.tags[ev[d]]}</span><span class="evtag__txt">${E.levels[ev[d]]}</span></span>
        </div>
        <p class="t-body-s mt-2">${E.reasons[d][ev[d]]}</p>
      </div>`).join("");

    const panel = DQ_UI.panel({
      tone: "parchment",
      brackets: true,
      inner: `
        ${stageHead(t, E.stage, E.title, E.lede, "eval-h")}
        <div class="dimgrid">${rows}</div>
        <div class="overall ${ev.overall === "weak" ? "overall--weak" : ""}">
          <div class="t-mono-label" style="color:#8A4A10">${E.overallLabel}</div>
          <p class="t-body-m mt-2">${E.overall[ev.overall]}</p>
        </div>
        ${reviewHTML}
        <div class="dossier__cta">
          <a class="btn" href="#/case-001/feedback"><span>${E.toFeedback}</span><span class="btn__arrow">→</span></a>
          <a class="btn btn--ghost" href="#/case-001/intervention"><span>${E.back}</span></a>
        </div>`
    });

    const wrap = el(`<section class="screen-case" aria-labelledby="eval-h"></section>`);
    wrap.insertAdjacentHTML("afterbegin", caseHeader(t, "#/case-001/intervention", E.back));
    wrap.appendChild(panel);
    return wrap;
  };

  /* ================= FEEDBACK ================= */
  window.DQ_SCREENS.caseFeedback = function () {
    const A = window.DQ_STATE;
    const t = DQ_I18N[A.lang];
    const F = t.case001.feedback;
    const C = t.case001;
    const s = A.state;

    if (!s.interventionSubmitted) {
      const wrap = el(`<section class="screen-case"></section>`);
      wrap.insertAdjacentHTML("afterbegin", caseHeader(t, "#/case-001/evaluation", F.back));
      wrap.appendChild(DQ_UI.panel({
        tone: "slate",
        brackets: true,
        inner: `${stageHead(t, F.stage, F.title, F.lede, "fb-h")}
          <p class="t-body-m mt-6">${t.case001.evaluation.incomplete}</p>
          <div class="dossier__cta"><a class="btn" href="#/case-001/intervention"><span>${F.back}</span></a></div>`
      }));
      return wrap;
    }

    const ev = evalLevels();
    let decisionFeedback = F.other;
    if (s.intervention === "typography") decisionFeedback = F.typography;
    else if (s.intervention === "earlier-total") decisionFeedback = (ev.relevance === "weak" || ev.hypothesis === "weak") ? F.earlierThin : F.earlier;
    else if (s.intervention === "trust") decisionFeedback = F.trust;
    else if (s.intervention === "simplify") decisionFeedback = F.simplify;

    const gaps = s.collected.indexOf("ev-summary") === -1 || s.collected.indexOf("ev-analytics") === -1;
    const overall = F[ev.overall];

    const panel = DQ_UI.panel({
      tone: "parchment",
      brackets: true,
      inner: `
        ${stageHead(t, F.stage, F.title, F.lede, "fb-h")}
        <div class="decisionbox">
          <div class="t-mono-label" style="color:#8A4A10">${t.case001.ui.yourDecision}</div>
          <p class="t-body-m mt-2"><strong>${t.case001.evaluation.dims.intervention}:</strong> ${interventionLabel(t, s.intervention)}</p>
          <p class="t-body-s mt-2"><strong>${t.case001.ui.answerLabel}:</strong> ${optionText(t, "check", s.checkAnswer) || t.case001.ui.noAnswer}</p>
          <p class="t-body-s mt-1"><strong>${t.case001.hypothesis.nowLabel}:</strong> ${hypoText(t, s.hypothesis)}</p>
        </div>
        <div class="feedback feedback--${ev.intervention === "strong" ? "strong" : "weak"}">
          <div class="t-mono-label">${F.stage}</div>
          <p class="t-body-m mt-2">${decisionFeedback}</p>
        </div>
        <div class="feedback feedback--${ev.overall === "weak" ? "weak" : "strong"}">
          <div class="t-mono-label">${t.case001.evaluation.overallLabel}</div>
          <p class="t-body-m mt-2">${overall}</p>
        </div>
        ${gaps ? `<p class="t-body-s mt-4" style="color:rgba(42,38,33,.7)">${F.gaps}</p>` : ""}
        ${s.connections.length ? "" : `<p class="t-body-s mt-2" style="color:#7E1D1D">${F.noConn}</p>`}
        <div class="dossier__cta">
          <a class="btn" href="#/case-001/transfer"><span>${F.toTransfer}</span><span class="btn__arrow">→</span></a>
          <a class="btn btn--ghost" href="#/case-001/evaluation"><span>${F.back}</span></a>
        </div>`
    });

    const wrap = el(`<section class="screen-case" aria-labelledby="fb-h"></section>`);
    wrap.insertAdjacentHTML("afterbegin", caseHeader(t, "#/case-001/evaluation", F.back));
    wrap.appendChild(panel);
    return wrap;
  };

  /* ================= TRANSFER ================= */
  window.DQ_SCREENS.caseTransfer = function () {
    const A = window.DQ_STATE;
    const t = DQ_I18N[A.lang];
    const X = t.case001.transfer;
    const C = t.case001;
    const s = A.state;

    if (!s.interventionSubmitted) {
      const wrap = el(`<section class="screen-case"></section>`);
      wrap.insertAdjacentHTML("afterbegin", caseHeader(t, "#/case-001/feedback", X.back));
      wrap.appendChild(DQ_UI.panel({
        tone: "slate",
        brackets: true,
        inner: `${stageHead(t, X.stage, X.title, X.lede, "tr-h")}
          <p class="t-body-m mt-6">${t.case001.ui.incomplete}</p>
          <div class="dossier__cta"><a class="btn" href="#/case-001/intervention"><span>${t.case001.feedback.back}</span></a></div>`
      }));
      return wrap;
    }

    const approaches = X.approaches.map((a) => `
      <button type="button" class="opt" data-approach="${a.id}" aria-pressed="${s.transferApproach === a.id}">
        <span class="opt__mark" aria-hidden="true"></span>
        <span class="opt__text"><strong>${a.label}</strong><span class="opt__note">${a.note}</span></span>
      </button>`).join("");

    const evOpts = X.evidenceOptions.map((o) => `
      <button type="button" class="sitem" data-tev="${o.id}" aria-pressed="${s.transferEvidence.indexOf(o.id) !== -1}">
        <span class="sitem__check" aria-hidden="true">✓</span>
        <span class="sitem__body"><span class="sitem__title">${o.label}</span></span>
      </button>`).join("");

    /* ---- live booking (simulation fixture) ------------------------------ */
    const HT = { nightly: 120, nights: 2 };
    HT.room = HT.nightly * HT.nights;
    HT.fee = 18 * HT.nights;
    HT.total = HT.room + HT.fee;
    const hKeys = ["browse", "dates", "room", "pay"];
    const hName = { browse: X.stepBrowse, dates: X.stepDates, room: X.stepRoom, pay: X.stepPay };
    const applied = () => s.transferApplied === true;
    const hRow = (label, value, cls) =>
      `<div class="labrow${cls ? " " + cls : ""}"><span>${label}</span><span class="labrow__v">${value}</span></div>`;
    const hTotal = () => `<div class="labtot"><span>${X.total}<em>${X.feeNote}</em></span><strong>${money(HT.total)}</strong></div>`;

    const bookingHTML = (key) => {
      if (key === "browse") {
        return `<div class="labhotel">
            <div class="labhotel__photo" aria-hidden="true"></div>
            <div class="labhotel__meta">
              <strong>${X.hotel}</strong>
              <span>${X.roomName}</span>
              <span class="labhotel__rate">${money(HT.nightly)} <em>${X.nightly}</em></span>
            </div>
            <span class="labprod__add" aria-hidden="true">${X.check}</span>
          </div>
          ${applied() ? hTotal() : `<p class="labnote">${X.feeLate}</p>`}`;
      }
      if (key === "dates") {
        return `<div class="labrows">
            ${hRow(X.roomName, X.nights)}
            ${hRow(X.nightly, money(HT.nightly) + " × " + HT.nights)}
            ${hRow(X.total, money(HT.room), "is-total")}
            ${applied() ? hRow(X.fee, money(HT.fee)) + hRow(X.total, money(HT.total), "is-total") : ""}
          </div>${applied() ? "" : `<p class="labnote">${X.feeLate}</p>`}`;
      }
      if (key === "room") {
        return `<div class="labhotel">
            <div class="labhotel__photo" aria-hidden="true"></div>
            <div class="labhotel__meta">
              <strong>${X.roomName}</strong>
              <span>${X.nights}</span>
              <span class="labhotel__rate">${money(HT.room)} <em>${X.total}</em></span>
            </div>
          </div>
          ${applied() ? hTotal() : `<p class="labnote">${X.feeLate}</p>`}`;
      }
      return `<div class="labrows">
          ${hRow(X.roomLine || X.roomName, money(HT.room))}
          ${hRow(X.fee, money(HT.fee))}
          ${hRow(X.total, money(HT.total), "is-total")}
        </div>
        <div class="lab__payrow"><span class="labtrust"><span aria-hidden="true">✓</span>${X.payBtn}</span><span class="labnote">${applied() ? X.feeEarly : X.feeLate}</span></div>`;
    };

    let feedback = "";
    if (s.transferDone) {
      let level = "weak";
      if (s.transferApproach === "investigate") {
        if (s.transferEvidence.indexOf("timing") !== -1 && s.transferEvidence.indexOf("abandon") !== -1) level = "strong";
        else if (s.transferEvidence.indexOf("none") === -1) level = "moderate";
      }
      feedback = `
        <div class="feedback feedback--${level === "weak" ? "weak" : "strong"}">
          <div class="t-mono-label">${X.feedbackTitle}</div>
          <p class="t-body-m mt-2">${X[level]}</p>
          <p class="t-body-s mt-3" style="color:rgba(42,38,33,.7)">${X.note}</p>
        </div>`;
    }

    const panel = DQ_UI.panel({
      tone: "parchment",
      brackets: true,
      inner: `
        ${stageHead(t, X.stage, X.title, X.lede, "tr-h")}
        <div class="trlab">
          <div class="scenario">
            <span class="badge badge--teal badge--onlight">${X.badge}</span>
            <div class="t-mono-label mt-4" style="color:#8A4A10">${X.scenarioLabel}</div>
            <p class="t-body-m mt-2">${X.scenario}</p>
            <p class="t-body-s mt-3" style="color:rgba(42,38,33,.65)">${X.scenarioNote}</p>
          </div>
        <div class="lab" id="tr-lab">
          <div class="lab__head">
            <span class="lab__kicker">${X.labTitle}</span>
            <span class="lab__hint">${X.labHint}</span>
          </div>
          <div class="lab__toolbar">
            <p class="lab__applied" id="tr-applied"></p>
            <button type="button" class="lab__toggle" id="tr-toggle" aria-pressed="${applied()}"></button>
          </div>
          <div class="lab__device">
            <div class="lab__bar"><i aria-hidden="true"></i><i aria-hidden="true"></i><i aria-hidden="true"></i><span class="lab__url ltr">harbourlight.example</span></div>
            <div class="lab__path" id="tr-path" aria-label="${X.labTitle}"></div>
            <div class="lab__view" id="tr-view"></div>
            <div class="lab__readout" id="tr-readout"></div>
            <div class="lab__foot">
              <button type="button" class="lab__ghost" id="tr-restart">${X.restart}</button>
              <span class="lab__stepof" id="tr-stepof"></span>
              <button type="button" class="lab__next" id="tr-next">${X.next}</button>
            </div>
          </div>
          <span class="fixture-tag">${t.case001.simulationTag || "SIMULATION FIXTURE"}</span>
        </div>
        </div>
        <div class="mt-5">
          <div class="t-mono-label" style="color:#8A4A10">${X.approachLabel}</div>
          <div class="optgrid">${approaches}</div>
        </div>
        <div class="mt-5">
          <div class="t-mono-label" style="color:#8A4A10">${X.evidenceLabel}</div>
          <p class="t-body-s mt-2" style="color:rgba(42,38,33,.65)">${X.evidenceHint}</p>
          <div class="supportgrid">${evOpts}</div>
          <div class="tr-probes" id="tr-probes" aria-live="polite"></div>
        </div>
        <div class="mt-5">
          <label class="t-mono-label" style="color:#8A4A10" for="transfer-note">${X.rationaleLabel}</label>
          <textarea id="transfer-note" class="thought mt-2" style="min-height:80px" placeholder="${X.rationalePh}">${esc(s.transferNote)}</textarea>
        </div>
        ${feedback}
        <p class="stage-err" id="tr-msg" role="alert" hidden></p>
        <div class="dossier__cta" id="tr-cta"></div>`
    });

    const wrap = el(`<section class="screen-case" aria-labelledby="tr-h"></section>`);
    wrap.insertAdjacentHTML("afterbegin", caseHeader(t, "#/case-001/feedback", X.back));
    wrap.appendChild(panel);

    /* ---- live booking lab ---------------------------------------------- */
    const hPath = wrap.querySelector("#tr-path");
    const hView = wrap.querySelector("#tr-view");
    const hNext = wrap.querySelector("#tr-next");
    const hRestart = wrap.querySelector("#tr-restart");
    const hRead = wrap.querySelector("#tr-readout");
    const hApplied = wrap.querySelector("#tr-applied");
    const hStepOf = wrap.querySelector("#tr-stepof");
    const hToggle = wrap.querySelector("#tr-toggle");

    function renderBooking() {
      const max = hKeys.length - 1;
      let cur = Number(s.transferLabStep) || 0;
      if (cur < 0 || cur > max) cur = 0;
      s.transferLabStep = cur;

      /* baseline credit: every step of the CURRENT (unchanged) flow must be viewed */
      if (!applied()) {
        if (!Array.isArray(s.transferVisited)) s.transferVisited = [];
        if (s.transferVisited.indexOf(hKeys[cur]) === -1) s.transferVisited.push(hKeys[cur]);
        if (!s.transferTested && hKeys.every((k) => s.transferVisited.indexOf(k) !== -1)) s.transferTested = true;
        save();
      }

      hPath.innerHTML = hKeys.map((k, i) => `
        <button type="button" class="lab__step${i === cur ? " is-current" : ""}${i < cur ? " is-done" : ""}" data-lab-step="${i}" aria-current="${i === cur ? "step" : "false"}">
          <em>${i + 1}</em><span>${hName[k]}</span>
        </button>`).join("");

      hView.innerHTML = bookingHTML(hKeys[cur]);

      hRead.innerHTML = `<span class="lab__count">${fill(X.firstVisible, { step: applied() ? hName.browse : hName.pay })}</span><span class="lab__verdict${applied() && s.transferDone ? " is-good" : ""}">${applied() ? X.feeEarly : X.feeLate}</span>`;

      hStepOf.textContent = fill(X.stepOf, { n: cur + 1, total: hKeys.length });
      hNext.textContent = cur === max ? X.done : X.next;
      hNext.disabled = cur === max;
      hToggle.textContent = applied() ? X.remove : X.apply;
      hToggle.setAttribute("aria-pressed", applied() ? "true" : "false");
      hApplied.textContent = applied() ? X.applied : X.baseline;
      updateGate();
    }

    /* the player must inspect evidence in this context before the earlier fix can be tried */
    function gateOpen() {
      return (s.transferEvidence || []).some((id) => id !== "none");
    }
    function updateGate() {
      const open = gateOpen() || applied();
      hToggle.disabled = !open;
      hToggle.title = open ? "" : X.gateHint;
      let hint = wrap.querySelector("#tr-gate");
      if (!hint) {
        hint = document.createElement("p");
        hint.id = "tr-gate";
        hint.className = "labnote";
        hToggle.parentNode.appendChild(hint);
      }
      hint.textContent = open ? "" : X.gateHint;
      hint.hidden = open;
    }
    function renderProbes() {
      const box = wrap.querySelector("#tr-probes");
      if (!box) return;
      const ids = s.transferEvidence || [];
      const vals = { step: hName.pay, room: money(HT.room), fee: money(HT.fee), total: money(HT.total) };
      box.innerHTML = ids.length ? `<div class="t-mono-label">${X.probeTitle}</div>` + ids.map((id) =>
        `<p class="tr-probe" data-probe="${id}">${fill((X.probes || {})[id] || "", vals)}</p>`).join("") : "";
    }

    hToggle.addEventListener("click", () => {
      if (!gateOpen() && !applied()) return;
      s.transferApplied = !s.transferApplied;
      s.transferLabStep = 0;
      save();
      renderBooking();
    });
    hPath.addEventListener("click", (e) => {
      const b = e.target.closest("[data-lab-step]");
      if (!b) return;
      s.transferLabStep = Number(b.dataset.labStep) || 0;
      save();
      renderBooking();
    });
    hNext.addEventListener("click", () => {
      const max = hKeys.length - 1;
      if (s.transferLabStep >= max) return;
      s.transferLabStep += 1;
      save();
      renderBooking();
    });
    hRestart.addEventListener("click", () => {
      s.transferLabStep = 0;
      save();
      renderBooking();
    });
    renderBooking();
    renderProbes();

    wrap.addEventListener("click", (e) => {
      const a = e.target.closest("[data-approach]");
      if (a) {
        wrap.querySelectorAll("[data-approach]").forEach((x) => x.setAttribute("aria-pressed", "false"));
        a.setAttribute("aria-pressed", "true");
        s.transferApproach = a.dataset.approach;
        save();
        return;
      }
      const ev = e.target.closest("[data-tev]");
      if (ev) {
        const on = ev.getAttribute("aria-pressed") === "true";
        ev.setAttribute("aria-pressed", on ? "false" : "true");
        s.transferEvidence = Array.from(wrap.querySelectorAll('[data-tev][aria-pressed="true"]')).map((x) => x.dataset.tev);
        save();
        renderProbes();
        updateGate();
      }
    });
    wrap.querySelector("#transfer-note").addEventListener("input", (e) => {
      s.transferNote = e.target.value;
      save();
    });

    const cta = btn({ label: X.submit, arrow: false });
    cta.addEventListener("click", () => {
      const m = wrap.querySelector("#tr-msg");
      if (!s.transferTested) { m.textContent = X.errTest; m.hidden = false; return; }
      if (!s.transferApproach) { m.textContent = X.errApproach; m.hidden = false; return; }
      if (!s.transferEvidence.length) { m.textContent = X.errEvidence; m.hidden = false; return; }
      if ((s.transferNote || "").trim().length < 10) { m.textContent = X.errNote; m.hidden = false; return; }
      s.transferDone = true;
      save();
      A.render();
    });
    if (!s.transferDone) {
      wrap.querySelector("#tr-cta").appendChild(cta);
    } else {
      wrap.querySelector("#tr-cta").appendChild(btn({ href: "#/case-001/reflection", label: X.toReflection }));
    }
    wrap.querySelector("#tr-cta").appendChild(btn({ href: "#/case-001/feedback", label: X.back, variant: "btn--ghost" }));
    return wrap;
  };

  /* ================= REFLECTION ================= */
  window.DQ_SCREENS.caseReflection = function () {
    const A = window.DQ_STATE;
    const t = DQ_I18N[A.lang];
    const R = t.case001.reflection;
    const C = t.case001;
    const s = A.state;

    if (!s.transferDone) {
      const wrap = el(`<section class="screen-case"></section>`);
      wrap.insertAdjacentHTML("afterbegin", caseHeader(t, "#/case-001/transfer", R.back));
      wrap.appendChild(DQ_UI.panel({
        tone: "slate",
        brackets: true,
        inner: `${stageHead(t, R.stage, R.title, R.lede, "ref-h")}
          <p class="t-body-m mt-6">${t.case001.ui.incomplete}</p>
          <div class="dossier__cta"><a class="btn" href="#/case-001/transfer"><span>${R.back}</span></a></div>`
      }));
      return wrap;
    }

    const questions = R.questions.map((q, i) => {
      const key = "q" + (i + 1);
      return `
        <div class="reflq">
          <label class="reflq__label" for="refl-${key}"><span class="reflq__n ltr">${i + 1}</span> ${q}</label>
          <textarea id="refl-${key}" class="thought mt-2" style="min-height:74px" data-refl="${key}"
            placeholder="${R.placeholders[i]}">${esc(s.reflection[key] || "")}</textarea>
        </div>`;
    }).join("");

    const baseline = s.baselineNote
      ? `<p class="t-body-m mt-2">${esc(s.baselineNote)}</p>`
      : `<p class="t-body-m mt-2">${R.baselineNone}</p>`;

    const sup = s.support.map((id) => t.case001.items[id] ? `<li>${evTitle(t, id)}</li>` : "").join("");

    const panel = DQ_UI.panel({
      tone: "parchment",
      brackets: true,
      inner: `
        ${stageHead(t, R.stage, R.title, R.lede, "ref-h")}
        <div class="reflgrid">
          <div class="reflbox">
            <div class="t-mono-label" style="color:#8A4A10">${R.baseline}</div>
            ${baseline}
            <div class="t-mono-label mt-3" style="color:#8A4A10">${R.baselineHypo}</div>
            <p class="t-body-m mt-2">${s.initialHypo ? hypoText(t, s.initialHypo) : t.case001.baseline.initialHypoNone}</p>
          </div>
          <div class="reflbox">
            <div class="t-mono-label" style="color:#8A4A10">${R.final}</div>
            <div class="t-mono-label mt-3" style="color:#8A4A10">${R.finalHypo}</div>
            <p class="t-body-m mt-2">${s.hypothesis ? hypoText(t, s.hypothesis) : t.case001.ui.noAnswer}</p>
            <div class="t-mono-label mt-3" style="color:#8A4A10">${R.finalEvidence}</div>
            <ul class="checklist mt-2">${sup || `<li>${t.case001.summary.noEvidence}</li>`}</ul>
            <div class="t-mono-label mt-3" style="color:#8A4A10">${R.intervention}</div>
            <p class="t-body-m mt-2">${s.intervention ? interventionLabel(t, s.intervention) : t.case001.ui.noAnswer}</p>
          </div>
        </div>
        <div class="mt-6">
          <div class="t-mono-label" style="color:#8A4A10">${R.questionsTitle}</div>
          <p class="t-body-s mt-2" style="color:rgba(42,38,33,.65)">${t.case001.ui.reflectionOptional}</p>
          <div class="reflqs">${questions}</div>
        </div>
        <p class="t-caption mt-3" id="refl-saved" style="color:rgba(42,38,33,.5)" aria-live="polite">${R.saved}</p>
        <div class="dossier__cta">
          <a class="btn" href="#/case-001/summary"><span>${R.toSummary}</span><span class="btn__arrow">→</span></a>
          <a class="btn btn--ghost" href="#/case-001/transfer"><span>${R.back}</span></a>
        </div>`
    });

    const wrap = el(`<section class="screen-case" aria-labelledby="ref-h"></section>`);
    wrap.insertAdjacentHTML("afterbegin", caseHeader(t, "#/case-001/transfer", R.back));
    wrap.appendChild(panel);

    wrap.addEventListener("input", (e) => {
      const ta = e.target.closest("[data-refl]");
      if (!ta) return;
      s.reflection[ta.dataset.refl] = ta.value;
      s.reflectionSeen = true;
      save();
    });
    return wrap;
  };

  /* ================= SUMMARY ================= */
  window.DQ_SCREENS.caseSummary = function () {
    const A = window.DQ_STATE;
    const t = DQ_I18N[A.lang];
    const S = t.case001.summary;
    const C = t.case001;
    const W = t.case001.workspace;
    const s = A.state;
    const ev = evalLevels();

    if (!s.transferDone) {
      const wrap = el(`<section class="screen-case"></section>`);
      wrap.insertAdjacentHTML("afterbegin", caseHeader(t, "#/case-001/transfer", t.case001.reflection.back));
      wrap.appendChild(DQ_UI.panel({
        tone: "slate",
        brackets: true,
        inner: `${stageHead(t, S.stage, S.title, S.lede, "sum-h")}
          <p class="t-body-m mt-6">${t.case001.ui.incomplete}</p>
          <div class="dossier__cta"><a class="btn" href="#/case-001/transfer"><span>${t.case001.feedback.toTransfer}</span><span class="btn__arrow">→</span></a></div>`
      }));
      return wrap;
    }

    const inspected = W.locations.filter((l) => s.discovered[l.id]).map((l) => `<li>${l.name}</li>`).join("");
    const found = s.collected.map((id) => t.case001.items[id] ? `<li>${evTitle(t, id)}</li>` : "").join("");
    const conns = s.connections.length
      ? s.connections.map((c) => {
        const a = t.case001.items[c.a];
        const b = t.case001.items[c.b];
        return a && b ? `<li>${evTitle(t, c.a)} ↔ ${evTitle(t, c.b)}${c.note ? ` — ${esc(c.note)}` : ""}</li>` : "";
      }).join("")
      : `<li>${S.noConnections}</li>`;
    const chain = S.chain.map((c, i) => `
      <span class="chainstep"><span class="chainstep__n ltr">${String(i + 1).padStart(2, "0")}</span><span>${c}</span></span>`).join("");

    const dims = ["relevance", "connection", "hypothesis", "intervention"].map((d) => `
      <li class="sumdim"><span>${t.case001.evaluation.dims[d]}</span><span class="badge badge--${ev[d] === "strong" ? "amber" : ev[d] === "moderate" ? "teal" : "crimson"}">${t.case001.evaluation.levels[ev[d]]}</span></li>`
    ).join("");

    const panel = DQ_UI.panel({
      tone: "parchment",
      brackets: true,
      inner: `
        ${stageHead(t, S.stage, S.title, S.lede, "sum-h")}
        <p class="t-body-m mt-3" style="font-weight:600">${S.question}</p>
        <div class="chain mt-5">
          <div class="t-mono-label" style="color:#8A4A10">${S.chainLabel}</div>
          <div class="chain__grid">${chain}</div>
        </div>
        <div class="sumgrid mt-5">
          <div class="reflbox">
            <div class="t-mono-label" style="color:#8A4A10">${S.investigated}</div>
            <ul class="checklist mt-2">${inspected || `<li>${S.noEvidence}</li>`}</ul>
            <div class="t-mono-label mt-4" style="color:#8A4A10">${S.found}</div>
            <ul class="checklist mt-2">${found || `<li>${S.noEvidence}</li>`}</ul>
          </div>
          <div class="reflbox">
            <div class="t-mono-label" style="color:#8A4A10">${S.reasoning}</div>
            <p class="t-body-m mt-2"><strong>${t.case001.hypothesis.nowLabel}:</strong> ${s.hypothesis ? hypoText(t, s.hypothesis) : t.case001.ui.noAnswer}</p>
            <p class="t-body-s mt-2"><strong>${t.case001.ui.answerLabel}:</strong> ${optionText(t, "check", s.checkAnswer) || t.case001.ui.noAnswer}</p>
            <ul class="checklist mt-2">${conns}</ul>
            <div class="t-mono-label mt-4" style="color:#8A4A10">${S.evaluation}</div>
            <ul class="sumdims">${dims}</ul>
            <div class="t-mono-label mt-4" style="color:#8A4A10">${S.transfer}</div>
            <p class="t-body-m mt-2">${s.transferApproach ? approachText(t, s.transferApproach) : t.case001.ui.noAnswer}</p>
          </div>
        </div>
        <div class="takeaway mt-5">
          <div class="t-mono-label" style="color:#8A4A10">${S.takeawayLabel}</div>
          <p class="t-body-m mt-2">${S.takeaway}</p>
          <p class="t-caption mt-3" style="color:rgba(42,38,33,.6)">${S.sourceNote}</p>
        </div>
        <p class="stage-err" id="sum-msg" role="alert" hidden></p>
        <div class="dossier__cta" id="sum-cta"></div>`
    });

    const wrap = el(`<section class="screen-case" aria-labelledby="sum-h"></section>`);
    wrap.insertAdjacentHTML("afterbegin", caseHeader(t, "#/case-001/reflection", S.back));
    wrap.appendChild(panel);

    const cta = btn({ label: S.toComplete, arrow: true });
    cta.addEventListener("click", () => {
      if (!s.completedAt) {
        s.completedAt = new Date().toISOString();
        save();
      }
      location.hash = "#/case-001/complete";
    });
    wrap.querySelector("#sum-cta").appendChild(cta);
    wrap.querySelector("#sum-cta").appendChild(btn({ href: "#/case-001/reflection", label: S.back, variant: "btn--ghost" }));
    wrap.querySelector("#sum-cta").appendChild(el(`<button type="button" class="btn btn--ghost" data-action="reset-case"><span>${t.case001.reset.label}</span></button>`));
    return wrap;
  };

  /* ================= CASE COMPLETE ================= */
  window.DQ_SCREENS.caseComplete = function () {
    const A = window.DQ_STATE;
    const t = DQ_I18N[A.lang];
    const K = t.case001.complete;
    const C = t.case001;
    const s = A.state;
    const ev = evalLevels();

    if (!s.completedAt) {
      const wrap = el(`<section class="screen-case"></section>`);
      wrap.insertAdjacentHTML("afterbegin", caseHeader(t, "#/case-001/summary", K.back));
      wrap.appendChild(DQ_UI.panel({
        tone: "slate",
        brackets: true,
        inner: `${stageHead(t, K.stage, K.title, t.case001.summary.sourceNote, "done-h")}
          <p class="t-body-m mt-6">${t.case001.ui.incomplete}</p>
          <div class="dossier__cta"><a class="btn" href="#/case-001/summary"><span>${K.back}</span></a></div>`
      }));
      return wrap;
    }

    const date = new Date(s.completedAt);
    const dateStr = isNaN(date.getTime()) ? s.completedAt : date.toISOString().slice(0, 10);
    const dims = ["relevance", "connection", "hypothesis", "intervention"].map((d) => `
      <li class="sumdim"><span>${t.case001.evaluation.dims[d]}</span><span class="badge badge--${ev[d] === "strong" ? "amber" : ev[d] === "moderate" ? "teal" : "crimson"}">${t.case001.evaluation.levels[ev[d]]}</span></li>`
    ).join("");

    const panel = DQ_UI.panel({
      tone: "parchment",
      brackets: true,
      inner: `
        <div class="donehead">
          <span class="badge badge--amber"><span class="badge__dot"></span><span>${K.status}</span></span>
          <span class="t-caption" style="color:rgba(42,38,33,.55)">${fill(K.completedOn, { date: dateStr })}</span>
        </div>
        <h2 class="t-heading-l mt-3" id="done-h">${K.title}</h2>
        <div class="reward">
          <div class="t-mono-label" style="color:#8A4A10">${K.rewardLabel}</div>
          <div class="reward__name">${K.reward}</div>
          <p class="t-body-m mt-2">${K.reason}</p>
        </div>
        <dl class="prog__rows donemeta">
          <div class="prog__row"><dt>${K.metaCollected}</dt><dd class="ltr">${s.collected.length}</dd></div>
          <div class="prog__row"><dt>${K.metaConnections}</dt><dd class="ltr">${s.connections.length}</dd></div>
          <div class="prog__row"><dt>${K.metaOverall}</dt><dd>${t.case001.evaluation.levels[ev.overall]}</dd></div>
        </dl>
        <div class="t-mono-label mt-4" style="color:#8A4A10">${t.case001.summary.chainLabel}</div>
        <div class="chain__grid chain__grid--tight">
          ${t.case001.summary.chain.map((c, i) => `<span class="chainstep"><span class="chainstep__n ltr">${String(i + 1).padStart(2, "0")}</span><span>${c}</span></span>`).join("")}
        </div>
        <div class="dossier__cta">
          <a class="btn" href="#/case-001/summary"><span>${K.reviewSummary}</span><span class="btn__arrow">→</span></a>
          <a class="btn btn--ghost" href="#/case-001/board"><span>${K.reviewBoard}</span></a>
          <a class="btn btn--ghost" href="#/cases"><span>${K.backLibrary}</span></a>
        </div>
        <div class="nextcase">
          <div class="t-mono-label" style="color:#8A4A10">${K.nextLabel}</div>
          <p class="t-body-m mt-2"><strong>${K.nextTitle}</strong></p>
          <p class="t-caption" style="color:rgba(42,38,33,.55)">${K.nextNote}</p>
        </div>
        <div class="t-mono-label mt-5" style="color:#8A4A10">${t.case001.evaluation.overallLabel} · ${t.case001.evaluation.dims.relevance} / ${t.case001.evaluation.dims.connection} / ${t.case001.evaluation.dims.hypothesis} / ${t.case001.evaluation.dims.intervention}</div>
        <ul class="sumdims mt-2">${dims}</ul>
        <a class="casehead__back mt-5" href="#/case-001/summary"><span class="arr">→</span><span>${K.back}</span></a>`
    });

    const wrap = el(`<section class="screen-case" aria-labelledby="done-h"></section>`);
    wrap.appendChild(panel);
    return wrap;
  };
  /* ============================================================
     RECOVERY LAYER — Phase 1 + Phase 2
     Replaces caseWorkspace / caseLocation / caseBoard with an
     inspectable investigation environment, a persistent evidence
     inventory, and a real spatial board (drag, SVG connectors,
     click-to-connect fallback, grouping, persistence).
     Existing shell, routes, state, i18n and design tokens remain.
     ============================================================ */

  const REC_LOC_IDS = ["cart", "checkout", "summary", "analytics", "feedback"];

  /* artifact -> evidence item mapping. Cart, Checkout and Order Summary
     are one source world; Analytics and Feedback are the other two. */
  const ARTIFACTS = {
    cart: [{ id: "art-cart", item: "ev-cart" }],
    checkout: [{ id: "art-checkout-final", item: "ev-checkout" }, { id: "art-checkout-ui", item: "rh-ui" }],
    summary: [{ id: "art-summary-total", item: "ev-summary" }],
    analytics: [{ id: "art-analytics-drop", item: "ev-analytics" }],
    feedback: [
      { id: "art-feedback-price", item: "ev-feedback" },
      { id: "art-feedback-type", item: "rh-typography" },
      { id: "art-feedback-visual", item: "rh-visual" }
    ]
  };
  /* source id -> every artifact inside that source world */
  const SOURCE_ARTIFACTS = {
    summary: ["art-cart", "art-checkout-final", "art-checkout-ui", "art-summary-total"],
    analytics: ["art-analytics-drop"],
    feedback: ["art-feedback-price", "art-feedback-type", "art-feedback-visual"]
  };
  const ART_INDEX = {};
  Object.keys(ARTIFACTS).forEach((loc) => {
    ARTIFACTS[loc].forEach((a) => { ART_INDEX[a.id] = { id: a.id, item: a.item, loc }; });
  });

  function ensureRecoveryState() {
    const s = state();
    const cfg = window.DQ_STATE.crdConfig || { start: 3 };
    if (!s.discovered || typeof s.discovered !== "object" || Array.isArray(s.discovered)) s.discovered = {};
    if (!s.placed) s.placed = [];
    if (!s.dismissed) s.dismissed = [];
    if (!s.inspectedSources || typeof s.inspectedSources !== "object" || Array.isArray(s.inspectedSources)) s.inspectedSources = {};
    if (!s.inspectedArtifacts || typeof s.inspectedArtifacts !== "object") s.inspectedArtifacts = {};
    if (!Array.isArray(s.placedOnBoard)) s.placedOnBoard = [];
    if (!s.boardPositions || typeof s.boardPositions !== "object") s.boardPositions = {};
    if (!s.sceneState || typeof s.sceneState !== "object") s.sceneState = {};
    if (!s.sceneState.cartQty || typeof s.sceneState.cartQty !== "object") s.sceneState.cartQty = { a: 1, b: 1 };
    if (!s.sceneState.cartQty.a) s.sceneState.cartQty.a = 1;
    if (!s.sceneState.cartQty.b) s.sceneState.cartQty.b = 1;
    if (!Array.isArray(s.connections)) s.connections = [];
    if (!Array.isArray(s.groups)) s.groups = [];
    if (!Array.isArray(s.collected)) s.collected = [];
    if (!Array.isArray(s.left)) s.left = [];
    if (typeof s.crd !== "number" || !Number.isFinite(s.crd)) s.crd = cfg.start;

    /* transitional mirrors -> canonical */
    s.collected.forEach((id) => { if (!s.discovered[id]) s.discovered[id] = true; });
    s.placedOnBoard.forEach((id) => { if (s.placed.indexOf(id) === -1) s.placed.push(id); });
    s.left.forEach((id) => { if (s.dismissed.indexOf(id) === -1) s.dismissed.push(id); });
    s.placed = s.placed.filter((id) => s.discovered[id] && s.dismissed.indexOf(id) === -1);
    s.dismissed = s.dismissed.filter((id) => s.placed.indexOf(id) === -1);

    /* canonical -> transitional mirrors */
    s.collected = Object.keys(s.discovered);
    s.placedOnBoard = s.placed.slice();
    s.left = s.dismissed.slice();
  }

  /* location id -> one of the three Phase 3 sources */
  const SOURCE_OF_LOCATION = {
    store: "summary", cart: "summary", checkout: "summary", summary: "summary",
    pricing: "summary", analytics: "analytics", feedback: "feedback"
  };
  function sourceOfLocation(id) { return SOURCE_OF_LOCATION[id] || null; }
  function markSourceInspected(id) {
    const src = sourceOfLocation(id);
    if (!src) return;
    const s = state();
    if (s.inspectedSources[src]) return; /* re-inspection is free */
    s.inspectedSources[src] = true;
    const cfg = window.DQ_STATE.crdConfig || { start: 3, costPerSource: 1 };
    s.crd = Math.max(0, (Number(s.crd) || 0) - (Number(cfg.costPerSource) || 1));
    if (typeof window.DQ_STATE.logEvent === "function") {
      window.DQ_STATE.logEvent("inspect-source", src, { crd: s.crd });
    }
    save();
  }
  function pruneGroups(s, id) {
    s.groups = (s.groups || [])
      .map((g) => ({ ...g, items: (g.items || []).filter((x) => x !== id) }))
      .filter((g) => (g.items || []).length > 1);
  }
  function recLoc(id) {
    const t = DQ_I18N[DQ_STATE.lang];
    return t.case001.workspace.locations.find((l) => l.id === id) || null;
  }
  function itemLocation(itemId) {
    const t = DQ_I18N[DQ_STATE.lang];
    const loc = t.case001.workspace.locations.find((l) => l.items.indexOf(itemId) !== -1);
    return loc ? loc.id : null;
  }
  function itemArtifact(itemId) {
    const hit = Object.keys(ART_INDEX).find((id) => ART_INDEX[id].item === itemId);
    return hit || null;
  }
  function syncMirrors() {
    const s = state();
    s.collected = Object.keys(s.discovered || {});
    s.placedOnBoard = (s.placed || []).slice();
    s.left = (s.dismissed || []).slice();
  }
  function collectItem(id) {
    const s = state();
    s.discovered[id] = true;
    s.dismissed = (s.dismissed || []).filter((x) => x !== id);
    syncMirrors();
    save();
  }
  function leaveItem(id) {
    const s = state();
    if ((s.dismissed || []).indexOf(id) === -1) s.dismissed.push(id);
    s.placed = (s.placed || []).filter((x) => x !== id);
    s.placedOnBoard = (s.placedOnBoard || []).filter((x) => x !== id);
    if (s.boardPositions) delete s.boardPositions[id];
    s.connections = (s.connections || []).filter((c) => c.a !== id && c.b !== id);
    pruneGroups(s, id);
    syncMirrors();
    save();
  }
  function dropItem(id, asLeft) {
    const s = state();
    if (asLeft) {
      if ((s.dismissed || []).indexOf(id) === -1) s.dismissed.push(id);
    } else {
      delete s.discovered[id];
      s.dismissed = (s.dismissed || []).filter((x) => x !== id);
    }
    s.placed = (s.placed || []).filter((x) => x !== id);
    s.placedOnBoard = (s.placedOnBoard || []).filter((x) => x !== id);
    if (s.boardPositions) delete s.boardPositions[id];
    s.connections = (s.connections || []).filter((c) => c.a !== id && c.b !== id);
    pruneGroups(s, id);
    syncMirrors();
    save();
  }
  function isPlaced(id) { return (state().placed || []).indexOf(id) !== -1; }
  function placedIds() {
    const s = state();
    return (s.placed || []).filter((id) => s.discovered[id]);
  }
  function hasSeenArtifact(id) { return !!(state().inspectedArtifacts || {})[id]; }

  /* ---------- shared inventory tray ---------- */
  function itemProvenance(id, t) {
    const it = t.case001.items[id];
    const src = t.case001.source;
    if (!it) return src.unverified;
    if (it.provenance === "simulation") return src.simulation;
    if (it.provenance === "verified") return src.verified;
    return src.unverified;
  }
  function trayItemHTML(id, t, boardMode) {
    const it = t.case001.items[id];
    if (!it) return "";
    const T = t.case001.workspace.tray;
    const loc = itemLocation(id);
    const locObj = loc ? recLoc(loc) : null;
    const art = itemArtifact(id);
    const artObj = art ? ART_INDEX[art] : null;
    const placed = isPlaced(id);
    const href = artObj ? `#/case-001/location/${artObj.loc}/a/${artObj.id}` : "#/case-001/investigation";
    const revisit = boardMode
      ? `<a class="trayitem__revisit" href="${href}">${T.revisit} →</a>`
      : "";
    return `
      <div class="trayitem ${placed ? "is-placed" : ""}" data-tray="${id}" ${boardMode ? `data-drag-source="${id}"` : ""}>
        <div class="trayitem__top">
          ${evBadge(t, id)}
          <span class="trayitem__state">${placed ? T.onBoard : T.notOnBoard}</span>
        </div>
        <a class="trayitem__title" href="${href}">${evTitle(t, id)}</a>
        <div class="trayitem__meta">${T.source}: ${locObj ? locObj.name : "—"}</div>
        <div class="trayitem__prov">${itemProvenance(id, t)}</div>
        ${boardMode
          ? `<div class="trayitem__foot">${placed
              ? `<span class="trayitem__placed">✓ ${T.onBoard}</span>${revisit}`
              : `<button type="button" class="btn btn--sm" data-place="${id}">${T.place}</button>${revisit}`}</div>`
          : `<div class="trayitem__foot"><a class="trayitem__revisit" href="${href}">${T.revisit} →</a></div>`}
      </div>`;
  }
  function trayBodyHTML(t, boardMode) {
    const T = t.case001.workspace.tray;
    const s = state();
    const items = s.collected.map((id) => t.case001.items[id]).filter(Boolean);
    if (!items.length) return `<p class="trayempty">${T.empty}</p>`;
    return `
      <div class="traycount">${fill(T.count, { n: items.length })}</div>
      <div class="traylist">${s.collected.map((id) => trayItemHTML(id, t, boardMode)).join("")}</div>`;
  }
  function trayPanel(t, boardMode) {
    const T = t.case001.workspace.tray;
    return DQ_UI.panel({
      tone: "slate",
      cls: "traypanel",
      brackets: true,
      inner: `
        ${marker(T.title, "teal")}
        <p class="t-caption trayhint">${T.hint}</p>
        <div class="traybody" data-tray-body>${trayBodyHTML(t, boardMode)}</div>`
    });
  }

  /* ---------- workspace mini surfaces ---------- */
  function miniScene(id, S) {
    if (id === "cart") {
      return `<span class="mini mini--cart">
        <span class="mini__row"><i class="mini__thumb"></i><i class="mini__line"></i><b class="mini__qty">1</b></span>
        <span class="mini__row"><i class="mini__thumb"></i><i class="mini__line"></i><b class="mini__qty">1</b></span>
        <span class="mini__total"><i></i><b>—</b></span>
      </span>`;
    }
    if (id === "checkout") {
      return `<span class="mini mini--steps">${S.checkout.steps.map((st, i) =>
        `<span class="mini__step ${i === 3 ? "is-now" : i < 3 ? "is-done" : ""}"><b>${i + 1}</b><i></i></span>`).join("")}</span>`;
    }
    if (id === "summary") {
      return `<span class="mini mini--receipt"><i></i><i></i><i class="is-flag"></i><span class="mini__total"><i></i><b>—</b></span></span>`;
    }
    if (id === "analytics") {
      return `<span class="mini mini--funnel">${S.analytics.stages.map((st, i) =>
        `<span class="mini__fstage ${i === 4 ? "is-last" : ""}"><i></i></span>`).join("")}<b class="mini__drop">!</b></span>`;
    }
    return `<span class="mini mini--tickets">${["01", "02", "03"].map((n) =>
      `<span class="mini__ticket"><b>T-${n}</b><i></i><em></em></span>`).join("")}</span>`;
  }

  function spaceWindow(loc, t) {
    const W = t.case001.workspace;
    const S = W.scene;
    const s = state();
    const artIds = SOURCE_ARTIFACTS[loc.id] || [];
    const seenCount = artIds.filter((a) => hasSeenArtifact(a)).length;
    const primary = artIds.find((a) => ART_INDEX[a] && ART_INDEX[a].loc === loc.id) || artIds[0];
    const primaryArt = primary ? ART_INDEX[primary] : null;
    const seenLoc = !!s.inspectedSources[sourceOfLocation(loc.id)];
    const entryId = loc.id === "summary" ? "store" : loc.id;
    const crdLeft = Number(s.crd) || 0;
    const canOpen = seenLoc || crdLeft > 0;
    return `
      <article class="spacewin spacewin--${loc.id} ${seenLoc ? "is-seen" : ""}">
        <div class="spacewin__bar" aria-hidden="true">
          <span class="spacewin__dots"><i></i><i></i><i></i></span>
          <span class="spacewin__url ltr">${S[loc.id].url}</span>
          <span class="spacewin__sim">${S.simulation}</span>
        </div>
        <a class="spacewin__open" href="#/case-001/location/${entryId}">
          <span class="spacewin__head">
            <span class="spacewin__icon">${DQ_ICONS[loc.icon] || DQ_ICONS.doc}</span>
            <span class="spacewin__names"><strong>${loc.name}</strong><em>${loc.type}</em></span>
          </span>
          <span class="spacewin__screen">${miniScene(loc.id, S)}</span>
        </a>
        <div class="spacewin__foot">
          <span class="spacewin__status">${seenLoc ? W.inspected : W.notInspected}${artIds.length ? ` · ${seenCount}/${artIds.length}` : ""}</span>
          ${!canOpen
            ? `<span class="spacewin__cue spacewin__cue--off" title="${W.crdEmpty}">${W.crdEmptyTitle}</span>`
            : primaryArt ? `<a class="spacewin__cue" href="#/case-001/location/${primaryArt.loc}/a/${primaryArt.id}">${S.inspect} <span aria-hidden="true">→</span></a>` : ""}
        </div>
      </article>`;
  }

  window.DQ_SCREENS.caseWorkspace = function () {
    ensureRecoveryState();
    const A = window.DQ_STATE;
    const t = DQ_I18N[A.lang];
    const W = t.case001.workspace;
    const S = W.scene;
    const s = A.state;
    const inspectedCount = W.locations.filter((l) => s.inspectedSources[sourceOfLocation(l.id)]).length;

    const panel = DQ_UI.panel({
      tone: "slate",
      brackets: true,
      inner: `
        ${stageHead(t, W.stage, W.title, W.lede, "ws-h")}
        <div class="wsmeta">
          <span class="badge badge--teal">${fill(W.progress, { n: inspectedCount })}</span>
          ${crdChip(t)}
          <span class="t-caption">${W.locationsHint}</span>
        </div>
        <div class="marker marker--teal spacelabel"><span>${W.locationsLabel}</span></div>
        <div class="spacemap">${W.locations.map((l) => spaceWindow(l, t)).join("")}</div>
        <div class="dossier__cta">
          ${s.collected.length
            ? `<a class="btn" href="#/case-001/board"><span>${W.boardCta}</span><span class="btn__arrow">→</span></a>`
            : `<button type="button" class="btn" disabled><span>${W.boardCta}</span><span class="btn__arrow">→</span></button>`}
        </div>
        ${s.collected.length ? "" : `<p class="t-body-s lede mt-3">${W.needOne}</p>`}`
    });

    const wrap = el(`<section class="screen-case" aria-labelledby="ws-h"></section>`);
    wrap.insertAdjacentHTML("afterbegin", caseHeader(t, "#/cases", t.case001.backLibrary));
    const grid = el(`<div class="wsgrid mt-5"></div>`);
    grid.appendChild(panel);
    grid.appendChild(trayPanel(t, false));
    wrap.appendChild(grid);
    return wrap;
  };

  /* ---------- approved Phase 3 fixtures ---------- */
  /* Simple, consistent, illustrative amounts. Every surface that shows
     them is tagged SIMULATION FIXTURE. The late fee is a plain row. */
  const FIX = { itemA: 48, itemB: 22, shipping: 6, fee: 9 };
  const money = (n) => "$" + Number(n || 0).toFixed(2);
  const cartSubtotal = () => {
    const q = state().sceneState.cartQty;
    return (Number(q.a) || 1) * FIX.itemA + (Number(q.b) || 1) * FIX.itemB;
  };

  /* purchase-path steps share the Order Summary source definition */
  function stepLocation(id, W, S) {
    const base = W.locations.find((l) => l.id === "summary");
    if (!base) return null;
    if (id === "store") {
      return Object.assign({}, base, { id: "store", name: S.store.name, type: S.store.type, icon: "store", intro: S.store.intro });
    }
    if (id === "cart") {
      return Object.assign({}, base, { id: "cart", name: S.cart.title, type: S.cart.type, icon: "cart", intro: S.cart.intro });
    }
    if (id === "checkout") {
      return Object.assign({}, base, { id: "checkout", name: S.checkout.title, type: S.checkout.type, icon: "checkout", intro: S.checkout.intro });
    }
    return null;
  }

  /* ---------- inspection cue ---------- */
  function crdChip(t) {
    const s = state();
    const cfg = window.DQ_STATE.crdConfig || { start: 3 };
    const left = Math.max(0, Math.min(cfg.start, Number(s.crd) || 0));
    const W = t.case001.workspace;
    const dots = Array.from({ length: cfg.start }, (_, i) => `<i class="${i < left ? "" : "is-spent"}"></i>`).join("");
    return `<span class="crdchip ${left === 0 ? "is-empty" : ""}" title="${W.crdHint}" aria-label="${fill(W.crdLabel, { n: left, total: cfg.start })}">
      <span class="crdchip__dots" aria-hidden="true">${dots}</span>
      <span aria-hidden="true">${fill(W.crd, { n: left, total: cfg.start })}</span>
    </span>`;
  }

  function cue(S, artId) {
    return `<span class="hotspot__cue"><span class="hotspot__lens">${DQ_ICONS.lens}</span><span>${hasSeenArtifact(artId) ? S.inspected : S.inspect}</span></span>`;
  }

  /* ---------- the six product surfaces ---------- */
  function sceneBody(id, t) {
    const S = t.case001.workspace.scene;
    const s = state();

    if (id === "store") {
      const C = S.store;
      const q = s.sceneState.cartQty;
      const count = (Number(q.a) || 1) + (Number(q.b) || 1);
      const seen = (sid) => !!s.inspectedSources[sourceOfLocation(sid)];
      const product = (key, name, alt) => `
        <div class="product">
          ${DQ_UI.asset({ id: "store-product-" + key, file: "store-product-" + key + ".jpg", alt, cls: "product__img" })}
          <span class="product__name">${name}</span>
          <span class="product__meta">${C.productMeta}</span>
          <div class="product__row">
            <span class="product__price iso-ltr">${money(key === "a" ? FIX.itemA : FIX.itemB)}</span>
            <button type="button" class="product__add" data-store-add="${key}" aria-pressed="${q[key] > 1 ? "true" : "false"}"><span>${q[key] > 1 ? C.added : C.add}</span></button>
          </div>
        </div>`;
      return `
        <div class="surface surface--store">
          <div class="surface__head"><h3 class="surface__title">${C.name}</h3><span class="surface__tag">${S.simulation}</span></div>
          <div class="storefront">
            <div class="storefront__top">
              <span class="storefront__brand">${DQ_ICONS.store}<span>${C.brand}</span></span>
              <a class="storefront__cart" href="#/case-001/location/cart">${DQ_ICONS.cart}<span>${fill(C.cartLabel, { n: count })}</span></a>
            </div>
            <div class="storefront__grid">
              ${product("a", C.productA, C.productAltA)}
              ${product("b", C.productB, C.productAltB)}
            </div>
            <div class="pathrail" aria-label="${C.pathTitle}">
              <a class="pathrail__step ${seen("cart") ? "is-seen" : ""}" href="#/case-001/location/cart">
                <em>01 · ${C.stepOpen}</em><strong>${C.stepCart}</strong>
              </a>
              <a class="pathrail__step ${seen("checkout") ? "is-seen" : ""}" href="#/case-001/location/checkout">
                <em>02 · ${C.stepOpen}</em><strong>${C.stepCheckout}</strong>
              </a>
              <a class="pathrail__step ${seen("summary") ? "is-seen" : ""}" href="#/case-001/location/summary">
                <em>03 · ${C.stepOpen}</em><strong>${C.stepSummary}</strong>
              </a>
            </div>
          </div>
          <p class="surface__note">${S.demoNote}</p>
        </div>`;
    }

    if (id === "cart") {
      const C = S.cart;
      const q = s.sceneState.cartQty;
      const stepper = (k) => `
        <span class="stepper" data-qty="${k}">
          <button type="button" data-qty-step="-1" aria-label="−">−</button>
          <span class="stepper__val" data-qty-val="${k}">${q[k]}</span>
          <button type="button" data-qty-step="1" aria-label="+">+</button>
        </span>`;
      return `
        <div class="surface surface--cart">
          <div class="surface__head"><h3 class="surface__title">${C.title}</h3><span class="surface__tag">${S.simulation}</span></div>
          <div class="cartline">
            <span class="cartthumb" aria-hidden="true"></span>
            <span class="cartline__body"><strong>${C.itemA}</strong><em>${C.variant}</em></span>
            <span class="cartline__qty"><span class="t-mono-label">${C.qty}</span>${stepper("a")}</span>
          </div>
          <div class="cartline">
            <span class="cartthumb cartthumb--b" aria-hidden="true"></span>
            <span class="cartline__body"><strong>${C.itemB}</strong><em>${C.variant}</em></span>
            <span class="cartline__qty"><span class="t-mono-label">${C.qty}</span>${stepper("b")}</span>
          </div>
          <div class="totals">
            <button type="button" class="hotspot hotspot--row" data-artifact="art-cart">
              <span class="totals__label">${C.subtotal}</span><span class="money" data-money="cart-subtotal">${money(cartSubtotal())}</span>${cue(S, "art-cart")}
            </button>
            <div class="totals__row"><span>${C.shipping}</span><span class="totals__note">${C.shippingNote}</span></div>
            <div class="totals__row totals__row--grand"><span>${S.total}</span><span class="money" data-money="cart-total">${money(cartSubtotal())}</span></div>
          </div>
          <p class="surface__note"><span class="fixture-tag">${S.fixtureTag}</span> ${S.fixtureNote}</p>
          <div class="surface__actions">
            <span class="fakebtn">${C.checkout}</span>
            <span class="surface__demo">${S.demoNote}</span>
          </div>
          <p class="surface__foot">${C.qtyNote}</p>
        </div>`;
    }

    if (id === "checkout") {
      const C = S.checkout;
      return `
        <div class="surface surface--checkout">
          <div class="surface__head"><h3 class="surface__title">${C.title}</h3><span class="surface__tag">${S.simulation}</span></div>
          <ol class="costeps">
            ${C.steps.map((st, i) => `<li class="costeps__item ${i < 3 ? "is-done" : "is-now"}">
              <span class="costeps__n">${i < 3 ? "✓" : "04"}</span><span class="costeps__name">${st}</span>
            </li>`).join("")}
          </ol>
          <div class="cogrid">
            <div class="coform">
              <label class="t-mono-label">${C.email}</label>
              <div class="fakefield">${C.emailValue}</div>
              <label class="t-mono-label">${C.card}</label>
              <div class="fakefield">${C.cardValue}</div>
              <button type="button" class="hotspot hotspot--note" data-artifact="art-checkout-ui">
                <span class="hotspot__warn" aria-hidden="true">!</span>
                <span>${C.uiNote}</span>
                ${cue(S, "art-checkout-ui")}
              </button>
            </div>
            <div class="coreview">
              <span class="coreview__tag">${C.finalLabel}</span>
              <h4 class="coreview__title">${C.finalTitle}</h4>
              <p class="coreview__body">${C.finalBody}</p>
              <button type="button" class="hotspot hotspot--block" data-artifact="art-checkout-final">
                ${cue(S, "art-checkout-final")}
                <span class="fakebtn fakebtn--primary">${C.placeOrder}</span>
              </button>
              <span class="surface__demo">${S.demoNote}</span>
            </div>
          </div>
          <div class="coprice">
            <h4>${C.priceTitle}</h4>
            <div class="coprice__row"><span>${C.itemTotal}</span><span class="money">${money(cartSubtotal())}</span></div>
            <div class="coprice__row"><span>${C.shipping}</span><span class="money">${money(FIX.shipping)}</span></div>
            <div class="coprice__row coprice__row--grand"><span>${S.total}</span><span class="money">${money(cartSubtotal() + FIX.shipping)}</span></div>
          </div>
          <p class="surface__note"><span class="fixture-tag">${S.fixtureTag}</span> ${S.fixtureNote}</p>
        </div>`;
    }

    if (id === "summary") {
      const C = S.summary;
      return `
        <div class="surface surface--summary">
          <div class="surface__head"><h3 class="surface__title">${C.title}</h3><span class="surface__tag">${S.simulation}</span></div>
          <div class="summarygrid">
            <div class="receipt">
              <div class="receipt__head"><span>${C.receipt}</span><span class="ltr">#—</span></div>
              <div class="receipt__row"><span>${C.item}</span><span class="money">${money(cartSubtotal())}</span></div>
              <div class="receipt__row"><span>${C.shipping}</span><span class="money">${money(FIX.shipping)}</span></div>
              <div class="receipt__row"><span>${C.fees}</span><span class="money">${money(FIX.fee)}</span></div>
              <button type="button" class="hotspot hotspot--row receipt__total" data-artifact="art-summary-total">
                <span class="receipt__total-label">${C.totalDue}</span>
                <span class="receipt__total-right"><span class="money">${money(cartSubtotal() + FIX.shipping + FIX.fee)}</span>${cue(S, "art-summary-total")}</span>
              </button>
            </div>
            <aside class="summaryside">
              <div class="summaryside__col"><h4>${C.earlier}</h4><p>${C.earlierBody}</p></div>
              <span class="flowarrow" aria-hidden="true">→</span>
              <div class="summaryside__col is-now"><h4>${C.title}</h4><p>${money(cartSubtotal() + FIX.shipping + FIX.fee)}</p></div>
            </aside>
          </div>
          <p class="surface__note"><span class="fixture-tag">${S.fixtureTag}</span> ${S.fixtureNote}</p>
        </div>`;
    }

    if (id === "analytics") {
      const C = S.analytics;
      const stages = C.stages;
      return `
        <div class="surface surface--analytics">
          <div class="surface__head"><h3 class="surface__title">${C.title}</h3><span class="surface__tag">${S.simulation}</span></div>
          <div class="funnel">
            ${stages.slice(0, 4).map((st, i) => `
              <div class="funnel__stage"><span class="funnel__idx ltr">0${i + 1}</span><span class="funnel__name">${st}</span></div>
              <span class="funnel__conn" aria-hidden="true"></span>`).join("")}
            <button type="button" class="hotspot funnel__drop" data-artifact="art-analytics-drop">
              <span class="funnel__dropmark" aria-hidden="true">!</span>
              <span class="funnel__droptext"><em>${C.dropLabel}</em><strong>${C.dropTitle}</strong></span>
              ${cue(S, "art-analytics-drop")}
            </button>
            <span class="funnel__conn" aria-hidden="true"></span>
            <div class="funnel__stage funnel__stage--last"><span class="funnel__idx ltr">05</span><span class="funnel__name">${stages[4]}</span></div>
          </div>
          <p class="surface__note">${C.structureOnly}</p>
          <p class="surface__foot">${C.dropBody}</p>
        </div>`;
    }

    const C = S.feedback;
    const tickets = [
      { id: "art-feedback-price", no: "T-01", subject: C.priceSubject },
      { id: "art-feedback-type", no: "T-02", subject: C.typeSubject },
      { id: "art-feedback-visual", no: "T-03", subject: C.visualSubject }
    ];
    return `
      <div class="surface surface--support">
        <div class="surface__head"><h3 class="surface__title">${C.title}</h3><span class="surface__tag">${S.simulation}</span></div>
        <div class="support">
          <div class="support__head"><span class="t-mono-label">${C.queue}</span><span class="ltr">03</span></div>
          ${tickets.map((tk) => `<button type="button" class="hotspot ticket" data-artifact="${tk.id}">
            <span class="ticket__id ltr">${tk.no}</span>
            <span class="ticket__body"><strong>${tk.subject}</strong><em>${C.ticket} ${tk.no}</em></span>
            ${cue(S, tk.id)}
          </button>`).join("")}
        </div>
        <p class="surface__foot">${C.meta}</p>
      </div>`;
  }

  /* ---------- artifact previews inside the inspection panel ---------- */
  function artifactPreview(artId, t) {
    const S = t.case001.workspace.scene;
    if (artId === "art-cart") {
      const q = state().sceneState.cartQty;
      return `<div class="preview preview--receipt">
        <div class="preview__row"><span>${S.cart.itemA} · ×${q.a}</span><span>${money((Number(q.a) || 1) * FIX.itemA)}</span></div>
        <div class="preview__row"><span>${S.cart.itemB} · ×${q.b}</span><span>${money((Number(q.b) || 1) * FIX.itemB)}</span></div>
        <div class="preview__row preview__row--strong"><span>${S.cart.subtotal}</span><span>${money(cartSubtotal())}</span></div>
        <p class="preview__note">${S.cart.shippingNote}</p>
      </div>`;
    }
    if (artId === "art-checkout-final") {
      return `<div class="preview preview--checkout">
        <span class="preview__tag">${S.checkout.finalLabel}</span>
        <strong class="preview__title">${S.checkout.finalTitle}</strong>
        <p>${S.checkout.finalBody}</p>
        <div class="fakebtn fakebtn--primary">${S.checkout.placeOrder}</div>
        <p class="preview__note">${S.demoNote}</p>
      </div>`;
    }
    if (artId === "art-checkout-ui") {
      return `<div class="preview preview--field">
        <div class="fakefield">${S.checkout.email}</div>
        <div class="fakefield fakefield--shift">${S.checkout.card}</div>
        <p class="preview__note">${S.checkout.uiNote}</p>
      </div>`;
    }
    if (artId === "art-summary-total") {
      return `<div class="preview preview--receipt">
        <div class="preview__row"><span>${S.summary.item}</span><span>${money(cartSubtotal())}</span></div>
        <div class="preview__row"><span>${S.summary.shipping}</span><span>${money(FIX.shipping)}</span></div>
        <div class="preview__row"><span>${S.summary.fees}</span><span>${money(FIX.fee)}</span></div>
        <div class="preview__row preview__row--strong"><span>${S.summary.totalDue}</span><span>${money(cartSubtotal() + FIX.shipping + FIX.fee)}</span></div>
        <p class="preview__note">${S.summary.earlierBody}</p>
      </div>`;
    }
    if (artId === "art-analytics-drop") {
      return `<div class="preview preview--funnel">
        ${S.analytics.stages.map((st, i) => `<div class="preview__stage ${i === 4 ? "is-last" : ""}"><span class="ltr">0${i + 1}</span>${st}</div>`).join("")}
        <p class="preview__note">${S.analytics.dropBody}</p>
        <p class="preview__note">${S.analytics.structureOnly}</p>
      </div>`;
    }
    if (artId === "art-feedback-price" || artId === "art-feedback-type" || artId === "art-feedback-visual") {
      const itemId = ART_INDEX[artId].item;
      const it = t.case001.items[itemId];
      const no = artId === "art-feedback-price" ? "T-01" : artId === "art-feedback-type" ? "T-02" : "T-03";
      const subject = artId === "art-feedback-price" ? S.feedback.priceSubject
        : artId === "art-feedback-type" ? S.feedback.typeSubject : S.feedback.visualSubject;
      return `<div class="preview preview--ticket">
        <div class="preview__tickethead"><span class="ltr">${no}</span></div>
        <strong class="preview__title">${subject}</strong>
        <div class="t-mono-label">${S.feedback.record}</div>
        <p>${it ? it.finding : S.noFinding}</p>
        <p class="preview__note">${S.feedback.meta}</p>
      </div>`;
    }
    return "";
  }

  /* ---------- inspection panel ---------- */
  function inspectHTML(artId, t) {
    const W = t.case001.workspace;
    const S = W.scene;
    const art = ART_INDEX[artId];
    if (!art) return "";
    const s = state();
    const label = art.item ? (W.artifacts[art.item] || t.case001.items[art.item].title) : S.gapArtifact;
    const it = art.item ? t.case001.items[art.item] : null;
    const collected = art.item ? hasItem(art.item) : false;
    const left = art.item ? s.left.indexOf(art.item) !== -1 : false;
    const placed = art.item ? isPlaced(art.item) : false;
    const prov = it && it.provenance === "simulation" ? t.case001.source.simulation : t.case001.source.unverified;
    return `
      <div class="inspect__top">
        <span class="t-mono-label">${S.panelTitle}</span>
        <button type="button" class="inspect__x" data-close-inspect aria-label="${S.close}" title="${S.close}">×</button>
      </div>
      <h3 class="t-heading-m inspect__title">${label}</h3>
      <div class="inspect__artifact">${artifactPreview(artId, t)}</div>
      ${it ? `
        <div class="inspect__sec">
          <div class="t-mono-label">${S.observation}</div>
          <p class="t-body-m">${it.finding}</p>
        </div>
        ${s.interventionSubmitted ? `<div class="inspect__sec inspect__sec--limit">
          <div class="t-mono-label">${S.limit}</div>
          <p class="t-body-s">${it.limit}</p>
        </div>` : ""}
        ${collected ? `<div class="inspect__sec"><div class="t-mono-label">${S.why}</div><p class="t-body-s">${it.why}</p></div>` : ""}
        <div class="inspect__prov">
          <span class="t-mono-label">${S.provenance}</span>
          <span class="badge badge--crimson">${prov}</span>
          <p class="t-body-s">${it.sourceType === "red" ? t.case001.source.redRecord : t.case001.source.scriptRecord}</p>
        </div>
        <div class="inspect__actions">
          ${collected
            ? `<span class="inspect__done">${S.collected}</span>
               <span class="inspect__where">${placed ? S.onBoard : S.notOnBoard}</span>
               <a class="btn btn--sm btn--ghost" href="#/case-001/board"><span>${S.openBoard}</span></a>
               <button type="button" class="btn btn--sm btn--ghost" data-act="remove" data-item="${art.item}"><span>${S.remove}</span></button>`
            : left
              ? `<span class="inspect__left">${S.left}</span>
                 <button type="button" class="btn btn--sm btn--secondary" data-act="collect" data-item="${art.item}"><span>${S.reconsider}</span></button>`
              : `<button type="button" class="btn btn--sm btn--secondary" data-act="collect" data-item="${art.item}"><span>${S.collect}</span></button>
                 <button type="button" class="btn btn--sm btn--ghost" data-act="leave" data-item="${art.item}"><span>${S.leave}</span></button>`}
        </div>` : `
        <div class="inspect__sec">
          <div class="t-mono-label">${S.observation}</div>
          <p class="t-body-m">${W.detail.gapText}</p>
        </div>
        <div class="inspect__prov">
          <span class="t-mono-label">${S.provenance}</span>
          <span class="badge badge--crimson">${t.case001.source.unverified}</span>
          <p class="t-body-s">${t.case001.source.gapRecord}</p>
        </div>
        <p class="inspect__left">${S.noCollect}</p>`}
    `;
  }

  window.DQ_SCREENS.caseLocation = function (id, initialArtifact) {
    ensureRecoveryState();
    const A = window.DQ_STATE;
    const t = DQ_I18N[A.lang];
    const W = t.case001.workspace;
    const S = W.scene;
    const s = A.state;
    const isStore = id === "store";
    const loc = W.locations.find((l) => l.id === id) || stepLocation(id, W, S);

    if (!loc) {
      const wrap = el(`<section class="screen-case"></section>`);
      wrap.appendChild(el(`<p class="t-body-m">${W.notInspected}</p>`));
      return wrap;
    }

    /* 0 CRD blocks only a *new* source inspection, with a visible reason. */
    const srcId = sourceOfLocation(id);
    const alreadyInspected = !!s.inspectedSources[srcId];
    if (!alreadyInspected && (Number(s.crd) || 0) <= 0) {
      const blocked = DQ_UI.panel({
        tone: "slate",
        brackets: true,
        inner: `
          ${marker(W.stage, "teal")}
          <div class="lochead">
            <span class="lochead__icon">${DQ_ICONS[loc.icon] || DQ_ICONS.doc}</span>
            <div class="lochead__names">
              <h2 class="t-heading-l" id="loc-h">${loc.name}</h2>
              <p class="t-body-s text-linen-dim">${loc.type}</p>
            </div>
            ${crdChip(t)}
          </div>
          <div class="crdblock mt-4">
            <div class="t-mono-label">${W.crdEmptyTitle}</div>
            <p class="t-body-m">${W.crdEmpty}</p>
          </div>
          <div class="dossier__cta">
            <a class="btn" href="#/case-001/investigation"><span>${W.back}</span></a>
            <button type="button" class="btn btn--secondary" data-action="reset-case"><span>${t.case001.reset.label}</span></button>
          </div>`
      });
      const wrapBlocked = el(`<section class="screen-case" aria-labelledby="loc-h"></section>`);
      wrapBlocked.insertAdjacentHTML("afterbegin", caseHeader(t, "#/case-001/investigation", W.back));
      wrapBlocked.appendChild(blocked);
      return wrapBlocked;
    }

    if (!alreadyInspected) markSourceInspected(id);

    const badgeArts = isStore ? (SOURCE_ARTIFACTS.summary || []) : (ARTIFACTS[id] || []);

    const panel = DQ_UI.panel({
      tone: "slate",
      brackets: true,
      inner: `
        ${marker(W.stage, "teal")}
        <div class="lochead">
          <span class="lochead__icon">${DQ_ICONS[loc.icon] || DQ_ICONS.doc}</span>
          <div class="lochead__names">
            <h2 class="t-heading-l" id="loc-h">${loc.name}</h2>
            <p class="t-body-s text-linen-dim">${loc.type}</p>
          </div>
          <span class="lochead__badge badge badge--teal">${fill(W.detail.itemsBadge, { n: badgeArts.length })}</span>
          ${crdChip(t)}
        </div>
        <p class="t-body-m lede mt-3">${loc.intro}</p>
        <div class="scene" data-scene="${id}">
          <div class="scene__chrome" aria-hidden="true">
            <span class="scene__dots"><i></i><i></i><i></i></span>
            <span class="scene__url ltr">${S[id].url}</span>
            <span class="scene__sim">${S.surface} · ${S.simulation}</span>
          </div>
          <div class="scene__body">${sceneBody(id, t)}</div>
          <div class="scene__scrim" data-close-inspect hidden></div>
          <aside class="inspect" id="inspect" role="dialog" aria-modal="true" tabindex="-1" aria-label="${S.panelTitle}" hidden></aside>
        </div>
        <p class="scenehint">${S.hints[id]}</p>
        <div class="dossier__cta">
          <a class="btn btn--ghost" href="#/case-001/investigation"><span>${W.back}</span></a>
          ${s.collected.length ? `<a class="btn" href="#/case-001/board"><span>${W.boardCta}</span><span class="btn__arrow">→</span></a>` : ""}
        </div>`
    });

    const wrap = el(`<section class="screen-case" aria-labelledby="loc-h"></section>`);
    wrap.insertAdjacentHTML("afterbegin", caseHeader(t, "#/case-001/investigation", W.back));
    const grid = el(`<div class="wsgrid mt-5 loclayout"></div>`);
    grid.appendChild(panel);
    grid.appendChild(trayPanel(t, false));
    wrap.appendChild(grid);

    const scene = wrap.querySelector(".scene");
    const drawer = wrap.querySelector("#inspect");
    const scrim = wrap.querySelector(".scene__scrim");

    /* true modal: the page behind the drawer becomes inert, focus stays inside. */
    let lastTrigger = null;
    const focusables = () => Array.prototype.slice.call(
      drawer.querySelectorAll('a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])')
    ).filter((n) => n.offsetParent !== null || n === document.activeElement);
    const setBackgroundInert = (on) => {
      let n = drawer;
      while (n && n !== document.body) {
        const p = n.parentElement;
        if (!p) break;
        Array.prototype.forEach.call(p.children, (c) => {
          if (c === n || c.tagName === "SCRIPT" || c.tagName === "STYLE") return;
          if (c.classList && c.classList.contains("scene__scrim")) return;
          if (on) {
            if (!c.hasAttribute("data-inert-by")) c.setAttribute("data-inert-by", c.inert ? "1" : "0");
            c.inert = true;
          } else if (c.getAttribute("data-inert-by") === "0") {
            c.inert = false;
            c.removeAttribute("data-inert-by");
          } else {
            c.removeAttribute("data-inert-by");
          }
        });
        n = p;
      }
    };

    const paintSeen = () => {
      wrap.querySelectorAll("[data-artifact]").forEach((b) => {
        if (hasSeenArtifact(b.dataset.artifact)) b.classList.add("is-seen");
      });
    };
    const refreshTray = () => {
      const body = wrap.querySelector("[data-tray-body]");
      if (body) body.innerHTML = trayBodyHTML(t, false);
    };

    const closeInspect = (updateHash) => {
      if (!drawer) return;
      drawer.hidden = true;
      if (scrim) scrim.hidden = true;
      setBackgroundInert(false);
      if (lastTrigger && typeof lastTrigger.focus === "function") {
        lastTrigger.focus({ preventScroll: true });
      }
      if (updateHash) {
        try { history.replaceState(null, "", "#/case-001/location/" + id); } catch (e) { /* file: URL */ }
      }
    };

    const openInspect = (artId, updateHash) => {
      const art = ART_INDEX[artId];
      if (!art || art.loc !== id || !drawer) return;
      if (drawer.hidden) {
        const ae = document.activeElement;
        lastTrigger = ae && ae !== document.body ? ae : scene.querySelector('[data-artifact="' + artId + '"]');
      }
      s.inspectedArtifacts[artId] = true;
      save();
      drawer.innerHTML = inspectHTML(artId, t);
      drawer.hidden = false;
      if (scrim) scrim.hidden = false;
      paintSeen();
      if (updateHash) {
        try { history.replaceState(null, "", "#/case-001/location/" + id + "/a/" + artId); } catch (e) { /* ignore */ }
      }
      /* the screen may not be mounted yet (deep link); activate after mount */
      const activate = () => {
        if (!drawer.isConnected) return;
        setBackgroundInert(true);
        const f = focusables();
        if (f.length) f[0].focus({ preventScroll: true });
        else drawer.focus({ preventScroll: true });
      };
      if (drawer.isConnected) activate();
      else setTimeout(activate, 0);
    };

    if (drawer) {
      drawer.addEventListener("keydown", (e) => {
        if (e.key === "Escape") {
          e.preventDefault();
          closeInspect(true);
          return;
        }
        if (e.key !== "Tab") return;
        const f = focusables();
        if (!f.length) return;
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      });
    }

    scene.addEventListener("click", (e) => {
      if (e.target.closest("[data-close-inspect]") || e.target === scrim) {
        closeInspect(true);
        return;
      }
      const qbtn = e.target.closest("[data-qty-step]");
      if (qbtn) {
        const holder = qbtn.closest("[data-qty]");
        const key = holder ? holder.dataset.qty : null;
        if (!key) return;
        const step = Number(qbtn.dataset.qtyStep);
        const cur = Number(s.sceneState.cartQty[key] || 1);
        const next = Math.max(1, Math.min(9, cur + step));
        s.sceneState.cartQty[key] = next;
        save();
        const val = holder.querySelector('[data-qty-val="' + key + '"]');
        if (val) val.textContent = next;
        const sub = scene.querySelector('[data-money="cart-subtotal"]');
        const tot = scene.querySelector('[data-money="cart-total"]');
        if (sub) sub.textContent = money(cartSubtotal());
        if (tot) tot.textContent = money(cartSubtotal());
        return;
      }
      const add = e.target.closest("[data-store-add]");
      if (add) {
        const key = add.dataset.storeAdd;
        if (!key) return;
        const cur = Number(s.sceneState.cartQty[key] || 1);
        s.sceneState.cartQty[key] = Math.min(9, cur + 1);
        save();
        add.setAttribute("aria-pressed", "true");
        const label = add.querySelector("span");
        if (label) label.textContent = S.store.added;
        const cart = wrap.querySelector(".storefront__cart span:last-child");
        if (cart) cart.textContent = fill(S.store.cartLabel, {
          n: (Number(s.sceneState.cartQty.a) || 1) + (Number(s.sceneState.cartQty.b) || 1)
        });
        return;
      }
      const art = e.target.closest("[data-artifact]");
      if (art && !e.target.closest(".inspect")) {
        openInspect(art.dataset.artifact, true);
        return;
      }
      const act = e.target.closest("[data-act]");
      if (act && drawer.contains(act)) {
        const itemId = act.dataset.item;
        if (act.dataset.act === "collect") collectItem(itemId);
        if (act.dataset.act === "leave") leaveItem(itemId);
        if (act.dataset.act === "remove") dropItem(itemId, false);
        const current = drawer.querySelector(".inspect__title");
        const artId = current ? Object.keys(ART_INDEX).find((k) => ART_INDEX[k].item === itemId) : null;
        refreshTray();
        if (artId) openInspect(artId, false);
        return;
      }
    });

    paintSeen();
    if (initialArtifact && ART_INDEX[initialArtifact] && ART_INDEX[initialArtifact].loc === id) {
      openInspect(initialArtifact, false);
    }
    return wrap;
  };

  /* ---------- spatial board ---------- */
  function defaultNodePos(i) {
    /* node width is 210px (max 58% of canvas): keep columns wide enough that default nodes never overlap */
    const narrow = (typeof window !== "undefined" && window.innerWidth < 760);
    const cols = narrow ? 2 : 3;
    const col = i % cols;
    const row = Math.floor(i / cols);
    return narrow
      ? { x: 4 + col * 48, y: 3 + row * 23 }
      : { x: 4 + col * 32, y: 8 + row * 30 };
  }
  function boardNodePos(id, i) {
    const s = state();
    const p = (s.boardPositions || {})[id];
    if (p && typeof p.x === "number" && typeof p.y === "number") return p;
    return defaultNodePos(i);
  }
  function boardNodeHTML(id, t, pos, i) {
    const it = t.case001.items[id];
    if (!it) return "";
    const B = t.case001.board;
    const loc = itemLocation(id);
    const locObj = loc ? recLoc(loc) : null;
    return `
      <div class="bnode" data-node="${id}" style="left:${pos.x}%;top:${pos.y}%"
        tabindex="0" role="group" aria-label="${esc(evTitle(t, id))}">
        <div class="bnode__body" data-node-body="${id}">
          <div class="bnode__title">${evTitle(t, id)}</div>
          <div class="bnode__meta">${t.case001.workspace.tray.source}: ${locObj ? locObj.name : "—"}</div>
          <div class="bnode__prov">${itemProvenance(id, t)}</div>
        </div>
        <button type="button" class="bnode__port" data-port="${id}" aria-label="${B.port}" title="${B.port}"></button>
        <button type="button" class="bnode__x" data-node-remove="${id}" aria-label="${B.removeNode}" title="${B.removeNode}">×</button>
      </div>`;
  }
  function boardConnectionsHTML(t) {
    const B = t.case001.board;
    const s = state();
    if (!s.connections.length) return `<p class="t-body-s lede">${B.noConnections}</p>`;
    return s.connections.map((c, i) => {
      const a = t.case001.items[c.a];
      const b = t.case001.items[c.b];
      if (!a || !b) return "";
      return `
        <div class="bconn" data-conn-row="${i}">
          <div class="bconn__pair"><span>${evTitle(t, c.a)}</span><span class="bconn__arrow" aria-hidden="true">↔</span><span>${evTitle(t, c.b)}</span></div>
          <input class="field__input bconn__note" data-conn-note="${i}" type="text" value="${esc(c.note || "")}" placeholder="${B.notePh}" aria-label="${B.notePh}" />
          <button type="button" class="btn btn--sm btn--ghost" data-remove-conn="${i}"><span>${B.remove}</span></button>
        </div>`;
    }).join("");
  }
  function boardGroupsHTML(t) {
    const B = t.case001.board;
    const s = state();
    if (!s.groups.length) return `<p class="t-body-s lede">${B.noGroups}</p>`;
    return s.groups.map((g, i) => {
      const members = (g.items || []).filter((id) => t.case001.items[id]);
      return `
        <div class="bgroup">
          <div class="bgroup__head">
            <span class="t-mono-label text-brass">${esc(g.name)}</span>
            <button type="button" class="btn btn--sm btn--ghost" data-remove-group="${i}"><span>${B.remove}</span></button>
          </div>
          <div class="bgroup__items">${members.map((id) => `<span class="gchip">${evTitle(t, id)}</span>`).join("")}</div>
        </div>`;
    }).join("");
  }

  window.DQ_SCREENS.caseBoard = function () {
    ensureRecoveryState();
    const A = window.DQ_STATE;
    const t = DQ_I18N[A.lang];
    const B = t.case001.board;
    const s = A.state;
    const placed = placedIds();
    const nodes = placed.map((id, i) => boardNodeHTML(id, t, boardNodePos(id, i), i)).join("");

    const panel = DQ_UI.panel({
      tone: "slate",
      brackets: true,
      inner: `
                ${stageHead(t, B.kicker, B.title, B.lede, "board-h")}
        <div class="boardtoolbar">
          <div class="boardmodes" role="group" aria-label="${B.modeHint}">
            <button type="button" class="boardmode is-on" data-mode="move" aria-pressed="true"><span>${B.modeMove}</span></button>
            <button type="button" class="boardmode" data-mode="connect" aria-pressed="false"><span>${B.modeConnect}</span></button>
            <button type="button" class="boardmode" data-mode="group" aria-pressed="false"><span>${B.modeGroup}</span></button>
          </div>
          <span class="boardcount" id="board-count">${fill(B.selectCount, { n: 0 })}</span>
          <button type="button" class="btn btn--sm btn--ghost" data-board="clear"><span>${B.clear}</span></button>
        </div>
        <p class="boardhint">${B.modeHint}</p>
        <div class="boardcanvas" id="board-canvas" data-board-mode="move" aria-label="${B.canvasHint}">
          <svg class="boardlines" aria-hidden="true"></svg>
          <div class="boardnodes">${nodes}</div>
          <div class="boardempty" ${placed.length ? "hidden" : ""}>
            <span class="boardempty__mark" aria-hidden="true">+</span>
            <p>${B.emptyCanvas}</p>
            <p class="t-caption">${B.dropHere}</p>
          </div>
        </div>
        <p class="stage-err mt-2" id="board-msg" role="alert" hidden></p>
        <p class="t-caption boardlinehint">${B.lineHint}</p>
        <div class="dossier__cta">
          <button type="button" class="btn" data-board-next ${placed.length ? "" : "disabled"}><span>${B.toHypothesis}</span><span class="btn__arrow">→</span></button>
          <a class="btn btn--ghost" href="#/case-001/investigation"><span>${B.backInvestigation}</span></a>
        </div>
        <p class="t-body-s boardreq mt-3" id="board-req" aria-live="polite">${boardReady() ? B.connReqMet : B.connReq}</p>
        ${placed.length && placed.length < 3 ? `<p class="t-body-s stage-warn mt-3">${B.thinWarning}</p>` : ""}`
    });

    const wrap = el(`<section class="screen-case" aria-labelledby="board-h"></section>`);
    wrap.insertAdjacentHTML("afterbegin", caseHeader(t, "#/case-001/investigation", B.backInvestigation));

    const layout = el(`<div class="boardlayout mt-5"></div>`);
    layout.appendChild(panel);

    const side = el(`<aside class="boardside"></aside>`);
    side.appendChild(trayPanel(t, true));
    const connPanel = DQ_UI.panel({
      tone: "slate",
      brackets: true,
      inner: `${marker(B.connections, "teal")}<div id="conn-list">${boardConnectionsHTML(t)}</div>`
    });
    const groupPanel = DQ_UI.panel({
      tone: "slate",
      inner: `${marker(B.groups, "teal")}
        <div id="group-list">${boardGroupsHTML(t)}</div>
        <div class="bgroupform" id="group-form" hidden>
          <label class="t-mono-label" for="group-name">${B.nameGroup}</label>
          <div class="bgroupform__row">
            <input class="field__input" id="group-name" type="text" placeholder="${B.groupNamePh}" />
            <button type="button" class="btn btn--sm" data-board="add-group"><span>${B.createGroup}</span></button>
          </div>
          <p class="t-caption">${B.groupHint2}</p>
        </div>`
    });
    side.appendChild(connPanel);
    side.appendChild(groupPanel);
    layout.appendChild(side);
    wrap.appendChild(layout);

    const canvas = wrap.querySelector("#board-canvas");
    const svg = wrap.querySelector(".boardlines");
    const nodesHolder = wrap.querySelector(".boardnodes");
    const msgEl = wrap.querySelector("#board-msg");
    const countEl = wrap.querySelector("#board-count");
    const groupForm = wrap.querySelector("#group-form");
    let boardMode = "move";
    let connectSel = null;
    let groupSel = [];
    let drag = null;

    const showMsg = (text, tone) => {
      if (!msgEl) return;
      msgEl.textContent = text;
      msgEl.hidden = false;
      msgEl.dataset.tone = tone || "";
    };
    const clearMsg = () => { if (msgEl) msgEl.hidden = true; };

    const refreshTray = () => {
      const body = wrap.querySelector("[data-tray-body]");
      if (body) body.innerHTML = trayBodyHTML(t, true);
    };
    const refreshGate = () => {
      const req = wrap.querySelector("#board-req");
      if (!req) return;
      const ok = boardReady();
      req.textContent = ok ? B.connReqMet : B.connReq;
      req.classList.toggle("is-met", ok);
    };
    const refreshConnections = () => {
      const elList = wrap.querySelector("#conn-list");
      if (elList) elList.innerHTML = boardConnectionsHTML(t);
      refreshGate();
    };
    const refreshGroups = () => {
      const elList = wrap.querySelector("#group-list");
      if (elList) elList.innerHTML = boardGroupsHTML(t);
    };
    const refreshEmpty = () => {
      const empty = wrap.querySelector(".boardempty");
      if (empty) empty.hidden = placedIds().length > 0;
      const next = wrap.querySelector("[data-board-next]");
      if (next) next.disabled = placedIds().length === 0;
    };
    const refreshCount = () => {
      if (countEl) countEl.textContent = fill(B.selectCount, { n: groupSel.length || (connectSel ? 1 : 0) });
    };
    const updateNodeStates = () => {
      wrap.querySelectorAll("[data-node]").forEach((n) => {
        n.classList.toggle("is-src", boardMode === "connect" && connectSel === n.dataset.node);
        n.classList.toggle("is-grp", boardMode === "group" && groupSel.indexOf(n.dataset.node) !== -1);
      });
      refreshCount();
    };

    const drawLines = () => {
      if (!svg || !canvas) return;
      const cr = canvas.getBoundingClientRect();
      if (!cr.width || !cr.height) return;
      svg.setAttribute("viewBox", `0 0 ${cr.width} ${cr.height}`);
      svg.innerHTML = "";
      const sNow = state();
      (sNow.connections || []).forEach((c) => {
        const na = canvas.querySelector('[data-node="' + c.a + '"]');
        const nb = canvas.querySelector('[data-node="' + c.b + '"]');
        if (!na || !nb) return;
        const ra = na.getBoundingClientRect();
        const rb = nb.getBoundingClientRect();
        const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
        line.setAttribute("x1", String(ra.left - cr.left + ra.width / 2));
        line.setAttribute("y1", String(ra.top - cr.top + ra.height / 2));
        line.setAttribute("x2", String(rb.left - cr.left + rb.width / 2));
        line.setAttribute("y2", String(rb.top - cr.top + rb.height / 2));
        line.setAttribute("class", "boardline");
        svg.appendChild(line);
      });
    };

    const connectNodes = (a, b) => {
      if (!a || !b || a === b) { showMsg(B.connectSame, "warn"); return false; }
      const exists = state().connections.some((c) =>
        (c.a === a && c.b === b) || (c.a === b && c.b === a));
      if (exists) { showMsg(B.connectExists, "warn"); return false; }
      state().connections.push({ a, b, note: "" });
      save();
      refreshConnections();
      drawLines();
      showMsg(B.connectDone, "ok");
      return true;
    };

    const setMode = (mode) => {
      boardMode = mode;
      connectSel = null;
      groupSel = [];
      canvas.dataset.boardMode = mode;
      wrap.querySelectorAll(".boardmode[data-mode]").forEach((b) => {
        const on = b.dataset.mode === mode;
        b.classList.toggle("is-on", on);
        b.setAttribute("aria-pressed", on ? "true" : "false");
      });
      if (groupForm) groupForm.hidden = mode !== "group";
      clearMsg();
      updateNodeStates();
      drawLines();
    };

    const setPos = (id, x, y) => {
      state().boardPositions[id] = { x: Math.round(x * 100) / 100, y: Math.round(y * 100) / 100 };
    };
    const clampPos = (x, y, node) => {
      const cr = canvas.getBoundingClientRect();
      const nw = node ? node.getBoundingClientRect().width : 200;
      const nh = node ? node.getBoundingClientRect().height : 100;
      const pad = 12;
      const maxX = Math.max(1, 99 - ((nw + pad) / Math.max(cr.width, 1)) * 100);
      const maxY = Math.max(1, 99 - ((nh + pad) / Math.max(cr.height, 1)) * 100);
      return { x: Math.max(1, Math.min(maxX, x)), y: Math.max(1, Math.min(maxY, y)) };
    };
    const pointToPos = (clientX, clientY) => {
      const cr = canvas.getBoundingClientRect();
      const nw = 200;
      const maxX = Math.max(1, 99 - (nw / Math.max(cr.width, 1)) * 100);
      const x = ((clientX - cr.left) / Math.max(cr.width, 1)) * 100 - 8;
      const y = ((clientY - cr.top) / Math.max(cr.height, 1)) * 100 - 6;
      return { x: Math.max(1, Math.min(maxX, x)), y: Math.max(1, Math.min(92, y)) };
    };

    const fitNodes = () => {
      const cr = canvas.getBoundingClientRect();
      if (!cr.width || !cr.height) return;
      let changed = false;
      canvas.querySelectorAll("[data-node]").forEach((node) => {
        const x = parseFloat(node.style.left);
        const y = parseFloat(node.style.top);
        const p = clampPos(x, y, node);
        if (Math.abs(p.x - x) > 0.05 || Math.abs(p.y - y) > 0.05) {
          node.style.left = p.x + "%";
          node.style.top = p.y + "%";
          setPos(node.dataset.node, p.x, p.y);
          changed = true;
        }
      });
      if (changed) save();
      drawLines();
    };

    const placeItem = (id, point) => {
      if (!id || !hasItem(id) || isPlaced(id)) return;
      const pos = point ? pointToPos(point.x, point.y) : defaultNodePos(placedIds().length);
      if (state().placed.indexOf(id) === -1) state().placed.push(id);
      state().placedOnBoard = state().placed.slice();
      setPos(id, pos.x, pos.y);
      save();
      if (nodesHolder) {
        nodesHolder.insertAdjacentHTML("beforeend", boardNodeHTML(id, t, pos, placedIds().length - 1));
      }
      refreshTray();
      refreshEmpty();
      fitNodes();
      showMsg(B.placedMsg, "ok");
    };

    const removeNode = (id) => {
      const sNow = state();
      sNow.placed = (sNow.placed || []).filter((x) => x !== id);
      sNow.placedOnBoard = sNow.placed.slice();
      if (sNow.boardPositions) delete sNow.boardPositions[id];
      sNow.connections = (sNow.connections || []).filter((c) => c.a !== id && c.b !== id);
      sNow.groups = (sNow.groups || []).map((g) => ({ ...g, items: (g.items || []).filter((x) => x !== id) })).filter((g) => (g.items || []).length > 1);
      save();
      const node = canvas.querySelector('[data-node="' + id + '"]');
      if (node) node.remove();
      refreshTray();
      refreshConnections();
      refreshGroups();
      refreshEmpty();
      drawLines();
      showMsg(B.nodeRemoved, "ok");
    };

    const handleNodeClick = (id) => {
      if (boardMode === "connect") {
        if (!connectSel) { connectSel = id; showMsg(B.connectStart, ""); }
        else if (connectSel === id) { connectSel = null; }
        else { const ok = connectNodes(connectSel, id); connectSel = null; }
        updateNodeStates();
      } else if (boardMode === "group") {
        const at = groupSel.indexOf(id);
        if (at === -1) groupSel.push(id); else groupSel.splice(at, 1);
        updateNodeStates();
      }
    };

    const canvasClick = (e) => {
      const next = e.target.closest("[data-board-next]");
      if (next) {
        if (!placedIds().length) showMsg(B.emptyCanvas, "warn");
        else if (!boardReady()) { showMsg(B.connReq, "warn"); refreshGate(); }
        else location.hash = "#/case-001/hypothesis";
        return;
      }
      const mode = e.target.closest(".boardmode[data-mode]");
      if (mode) { setMode(mode.dataset.mode); return; }
      const place = e.target.closest("[data-place]");
      if (place) { placeItem(place.dataset.place, null); return; }
      const remNode = e.target.closest("[data-node-remove]");
      if (remNode) { removeNode(remNode.dataset.nodeRemove); return; }
      const remConn = e.target.closest("[data-remove-conn]");
      if (remConn) {
        state().connections.splice(Number(remConn.dataset.removeConn), 1);
        save(); refreshConnections(); drawLines(); return;
      }
      const remGroup = e.target.closest("[data-remove-group]");
      if (remGroup) {
        state().groups.splice(Number(remGroup.dataset.removeGroup), 1);
        save(); refreshGroups(); return;
      }
      const clear = e.target.closest('[data-board="clear"]');
      if (clear) { connectSel = null; groupSel = []; updateNodeStates(); return; }
      const addGroup = e.target.closest('[data-board="add-group"]');
      if (addGroup) {
        if (groupSel.length < 2) { showMsg(B.groupNeed, "warn"); return; }
        const input = wrap.querySelector("#group-name");
        const name = input ? input.value.trim() : "";
        if (!name) { showMsg(t.case001.ui.addGroupFirst, "warn"); if (input) input.focus(); return; }
        state().groups.push({ name, items: groupSel.slice() });
        save();
        refreshGroups();
        groupSel = [];
        updateNodeStates();
        if (input) input.value = "";
        showMsg(B.groupCreated, "ok");
        return;
      }
      const node = e.target.closest("[data-node]");
      if (node && !e.target.closest("button")) {
        if (boardMode === "move") { node.focus({ preventScroll: true }); return; }
        handleNodeClick(node.dataset.node);
      }
    };
    wrap.addEventListener("click", canvasClick);

    wrap.addEventListener("input", (e) => {
      const note = e.target.closest("[data-conn-note]");
      if (!note) return;
      const i = Number(note.dataset.connNote);
      if (state().connections[i]) {
        state().connections[i].note = note.value;
        save();
        refreshGate();
      }
    });

    wrap.addEventListener("keydown", (e) => {
      const node = e.target.closest("[data-node]");
      if (!node) return;
      const id = node.dataset.node;
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        handleNodeClick(id);
        return;
      }
      if (e.key === "Escape") {
        connectSel = null; groupSel = []; updateNodeStates(); return;
      }
      if (boardMode === "move" && ["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].indexOf(e.key) !== -1) {
        e.preventDefault();
        const p = boardNodePos(id, 0);
        const step = e.shiftKey ? 5 : 1.5;
        let nx = p.x;
        let ny = p.y;
        if (e.key === "ArrowLeft") nx -= step;
        if (e.key === "ArrowRight") nx += step;
        if (e.key === "ArrowUp") ny -= step;
        if (e.key === "ArrowDown") ny += step;
        const c = clampPos(nx, ny, node);
        node.style.left = c.x + "%";
        node.style.top = c.y + "%";
        setPos(id, c.x, c.y);
        save();
        drawLines();
      }
    });

    /* pointer: tray drag, node drag, port connection */
    const ghostFor = (item) => {
      const g = document.createElement("div");
      g.className = "dragghost";
      g.textContent = item;
      document.body.appendChild(g);
      return g;
    };
    const endDrag = () => {
      if (drag && drag.ghost) drag.ghost.remove();
      if (drag && drag.temp) drag.temp.remove();
      if (drag && drag.node) drag.node.classList.remove("is-dragging");
      canvas.classList.remove("is-dragover");
      drag = null;
    };

    wrap.addEventListener("pointerdown", (e) => {
      const port = e.target.closest("[data-port]");
      if (port && boardMode !== "group") {
        e.preventDefault();
        const node = port.closest("[data-node]");
        const from = port.dataset.port;
        const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
        line.setAttribute("class", "boardline boardline--temp");
        svg.appendChild(line);
        drag = { kind: "connect", from, temp: line, node: null, ghost: null };
        return;
      }
      const source = e.target.closest("[data-drag-source]");
      if (source && !e.target.closest("a,button")) {
        e.preventDefault();
        drag = { kind: "tray", id: source.dataset.dragSource, startX: e.clientX, startY: e.clientY, active: false, ghost: null };
        return;
      }
      const body = e.target.closest("[data-node-body]");
      if (body && boardMode === "move" && !e.target.closest("button")) {
        const node = body.closest("[data-node]");
        const r = node.getBoundingClientRect();
        drag = {
          kind: "node", id: node.dataset.node, node,
          offsetX: e.clientX - r.left, offsetY: e.clientY - r.top,
          nodeW: r.width, nodeH: r.height
        };
        node.classList.add("is-dragging");
        e.preventDefault();
      }
    });

    document.addEventListener("pointermove", (e) => {
      if (!canvas.isConnected) return;
      if (!drag) return;
      if (drag.kind === "tray") {
        const dist = Math.abs(e.clientX - drag.startX) + Math.abs(e.clientY - drag.startY);
        if (!drag.active && dist > 8) {
          drag.active = true;
          const it = t.case001.items[drag.id];
          drag.ghost = ghostFor(it ? evTitle(t, drag.id) : drag.id);
        }
        if (drag.ghost) {
          drag.ghost.style.left = e.clientX + "px";
          drag.ghost.style.top = e.clientY + "px";
        }
        const cr = canvas.getBoundingClientRect();
        const over = e.clientX >= cr.left && e.clientX <= cr.right && e.clientY >= cr.top && e.clientY <= cr.bottom;
        canvas.classList.toggle("is-dragover", over);
        if (drag.active) e.preventDefault();
        return;
      }
      if (drag.kind === "node") {
        const cr = canvas.getBoundingClientRect();
        const p = clampPos(
          ((e.clientX - cr.left - drag.offsetX) / Math.max(cr.width, 1)) * 100,
          ((e.clientY - cr.top - drag.offsetY) / Math.max(cr.height, 1)) * 100,
          drag.node
        );
        drag.node.style.left = p.x + "%";
        drag.node.style.top = p.y + "%";
        drawLines();
        e.preventDefault();
        return;
      }
      if (drag.kind === "connect") {
        const cr = canvas.getBoundingClientRect();
        const from = canvas.querySelector('[data-node="' + drag.from + '"]');
        if (from && drag.temp) {
          const fr = from.getBoundingClientRect();
          drag.temp.setAttribute("x1", String(fr.left - cr.left + fr.width / 2));
          drag.temp.setAttribute("y1", String(fr.top - cr.top + fr.height / 2));
          drag.temp.setAttribute("x2", String(e.clientX - cr.left));
          drag.temp.setAttribute("y2", String(e.clientY - cr.top));
        }
        e.preventDefault();
      }
    }, { passive: false });

    document.addEventListener("pointerup", (e) => {
      if (!canvas.isConnected) return;
      if (!drag) return;
      if (drag.kind === "tray") {
        const cr = canvas.getBoundingClientRect();
        const over = e.clientX >= cr.left && e.clientX <= cr.right && e.clientY >= cr.top && e.clientY <= cr.bottom;
        if (drag.active && over) placeItem(drag.id, { x: e.clientX, y: e.clientY });
        endDrag();
        return;
      }
      if (drag.kind === "node") {
        const node = drag.node;
        const p = { x: parseFloat(node.style.left), y: parseFloat(node.style.top) };
        setPos(drag.id, p.x, p.y);
        save();
        endDrag();
        drawLines();
        return;
      }
      if (drag.kind === "connect") {
        const target = document.elementFromPoint(e.clientX, e.clientY);
        const node = target ? target.closest("[data-node]") : null;
        if (node && node.dataset.node !== drag.from) {
          connectNodes(drag.from, node.dataset.node);
        } else {
          showMsg(B.connectSame, "warn");
        }
        endDrag();
      }
    });

    document.addEventListener("keydown", (e) => {
      if (!canvas.isConnected) return;
      if (e.key === "Escape") {
        connectSel = null; groupSel = []; updateNodeStates();
      }
    });
    window.addEventListener("resize", () => { if (canvas.isConnected) fitNodes(); });

    refreshTray();
    refreshEmpty();
    updateNodeStates();
    requestAnimationFrame(() => { fitNodes(); drawLines(); });
    setTimeout(fitNodes, 80);
    if (typeof ResizeObserver !== "undefined") {
      const ro = new ResizeObserver(() => {
        if (!canvas.isConnected) { ro.disconnect(); return; }
        fitNodes();
      });
      ro.observe(canvas);
    }
    return wrap;
  };

})();
