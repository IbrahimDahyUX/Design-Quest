# Handoff to Claude — Case 001 Recovery (Design Quest)

**Written:** 2026-11-29
**Project root:** `C:\Users\ibrah\OneDrive\Desktop\Test\model-tests\GLM-5.3-Flash\project`
**Docs root:** `C:\Users\ibrah\OneDrive\Desktop\Test\docs`
**App served from:** `project\app` at `http://localhost:4173/`
**Status:** Phase 1–2 accepted. Phase 3 implementation is **functionally working but visually unverified** (0 of 66 acceptance captures). Gate D is blocked on image assets.

## How to read this document

Every factual claim is tagged:

- **VERIFIED** — re-checked on 2026-11-29 against the running app (headless Chrome 158, CDP) or read directly from the named file. The method is named in brackets.
- **ASSUMED** — a reasonable inference, a design intent, or a claim inherited from an earlier report that I did not re-test today.

No app file was modified while producing this handoff. Only this document and the project zip were created.

A short legend for the file:line references: `main.js` = `app/js/main.js`, `screens-case.js` = `app/js/screens-case.js`, `i18n.js` = `app/js/i18n.js`, `phase3.css` = `app/css/case001-phase3.css`, `recovery.css` = `app/css/case001-recovery.css`.

---

## 1. Current state in one page

**What this product is.** Design Quest is a vanilla-JS learning app (no framework, no build step, no package manager) where the learner investigates a simulated product failure. Case 001 ("Surprise Cost") is the only fully implemented case. The learner inspects three simulated sources, collects evidence onto a spatial board, forms a hypothesis, tests an intervention in a live purchase simulation, evaluates the reasoning, transfers the pattern to a hotel booking, reflects, and reads a summary.

**What is done.**

- Shell, intro, auth, The Field, Case Library, Progress, Profile, Sources — all render. **VERIFIED** [route sweep, 0 console errors].
- Case 001 entry → baseline → investigation → board → hypothesis → check → intervention → evaluation → feedback → transfer → reflection → summary → complete — all render. **VERIFIED** [route sweep].
- Three-source investigation model (Order Summary, Analytics, Customer Feedback), with Cart and Checkout as steps inside the Order Summary world. **VERIFIED** [workspace renders 3 cards with names `Order Summary`, `Analytics`, `Customer Feedback`].
- CRD economy: start 3, 1 per newly inspected source, re-inspection free, config in one object. **VERIFIED** [store load changed `crd` 3 → 2; chip read `3/3 CRD` before, and `DQ_STATE.crdConfig = {start:3,costPerSource:1,freeReinspect:true}`].
- True modal inspection drawer: `role="dialog"`, `aria-modal="true"`, scrim shown, background `inert`, focus moved inside. **VERIFIED** [clicked a hotspot on Cart; `hidden=false`, `inertCount=1`, `focusIn=true`].
- Intervention Lab: 4-step live purchase path, fixture-tagged, live readout "1 of 4 steps show the full total". **VERIFIED** [seeded `checkSubmitted:true`].
- Transfer Lab: 4-step hotel booking, resort fee at payment, toggle "Show the full cost earlier", fixture-tagged. **VERIFIED** [seeded `interventionSubmitted:true`].
- State schema v3 with migration from legacy location-keyed state; corrupt state recovers. **VERIFIED** [normalize path read; prior Gate B CDP run].
- EN/AR copy parity: 799 leaf keys each, 0 missing, 0 type mismatches. **VERIFIED** [flattened key diff in the live page].
- One-Primary guard active on every route: `main.dataset.primaryViolation` was `null` on all 31 routes. **VERIFIED** [route sweep].

**What is not done.**

- **No image assets exist.** `app/assets/` does not exist. The store shows two `ASSET MISSING: store-product-a` / `store-product-b` markers instead of photos. **VERIFIED** [store DOM + `Test-Path`].
- **Visual acceptance is 0 of 66.** No Phase 3 screenshot has been reviewed against the design. Every visual claim in this document is a DOM/geometry claim, not a pixel claim. **VERIFIED** [audit §10.1].
- **The approved learning principle is not in the app.** The string "Reveal the full cost before commitment" appears nowhere in `app/`. The Summary still renders the earlier `takeaway` copy. **VERIFIED** [live page `indexOf` = false; `i18n.js:829`, `screens-case.js:1715-1718`].
- **Mobile/tablet visual quality is unassessed.** Tablet 834 px has no horizontal overflow, but that is geometry only. **VERIFIED** [docW 819 ≤ 834].
- Gate D (final visual/asset acceptance) cannot start until 11 raster assets, `manifest.json`, and `LICENSES.md` are supplied.

**The single most important thing to know:** this build is *behaviourally* ahead of its *visual* evidence. It passes scripted functional checks and looks like an app in the DOM, but nobody has confirmed it looks right. Treat every "it works" below as "it responds correctly", not "it looks finished".

---

## 2. How to run and verify

### 2.1 Run it

There is **no Node.js and no Python** on this machine. **VERIFIED** [no runtime present; `serve.ps1` exists precisely because of this].

```powershell
cd "C:\Users\ibrah\OneDrive\Desktop\Test\model-tests\GLM-5.3-Flash\project"
powershell -NoProfile -ExecutionPolicy Bypass -File .\serve.ps1
# http://localhost:4173/
```

`serve.ps1` is a zero-dependency `System.Net.HttpListener` static server:

- Port 4173, root `.\app`.
- MIME map: `.html .css .js .json .png .jpg .svg .gif .ico .woff2`. **No `.webp`, no `.avif`.** **VERIFIED** [read of `serve.ps1`].
- **SPA fallback:** any unknown path returns `index.html` with `200 text/html`. **VERIFIED** [`/nope-xyz` → 200 `text/html`, 1953 bytes].

That fallback matters twice:

1. A missing deep link still returns 200 — check `Content-Type`, not just status.
2. A missing image path also returns HTML. An `<img>` pointed at it fires `error`, which is exactly how the `ASSET MISSING` marker is triggered (`main.js:381-395`). So the markers are correct, not a bug.

### 2.2 Verify it (the only working method here)

Headless Chrome + CDP over a PowerShell WebSocket. Pattern used today:

```powershell
$chrome = "C:\Program Files\Google\Chrome\Application\chrome.exe"
Start-Process $chrome -ArgumentList @(
  "--headless=new","--remote-debugging-port=9254",
  "--user-data-dir=C:\Users\ibrah\AppData\Local\Temp\opencode\chrome-x",
  "--disable-gpu","--no-first-run","--window-size=1280,900","about:blank")
# then PUT http://127.0.0.1:9254/json/new?about:blank and drive Runtime.evaluate
```

Working scripts from this session (outside the project, safe to reuse):

- `C:\Users\ibrah\AppData\Local\Temp\opencode\handoff-verify.ps1` — boot, i18n parity, 31-route sweep, AR check.
- `C:\Users\ibrah\AppData\Local\Temp\opencode\probe-facts2.ps1` — workspace, store, drawer, tablet.
- `C:\Users\ibrah\AppData\Local\Temp\opencode\probe-final.ps1` — lab gates, drawer modal proof.
- `C:\Users\ibrah\AppData\Local\Temp\opencode\gatec-check.ps1`, `lab-check.ps1` — earlier gate runs + screenshots into `dq-shots\`.

**Gotchas that cost time:**

- **Seed the session before navigating.** Default language is Arabic. `localStorage.setItem('dq.lang','en')` and `localStorage.setItem('dq.session', JSON.stringify({mode:'local',name:'T',email:'t@example.com'}))`.
- **A hash-only navigation does not reload the page.** After seeding `localStorage`, navigating from `#/x` to `#/y` keeps the old in-memory `DQ_STATE`. Add a query string (`?q=1#/y`) to force a real document load. This produced a false "lab missing" reading until corrected.
- **Memory is tight on this machine.** `System.OutOfMemoryException` can hit an 8 MB receive buffer; use 1 MB and one tab. Chrome can take 5–10 s to open the debug port.
- **Both server and Chrome have died mid-session before.** Restart server, then Chrome, then run.
- **PowerShell quoting:** use backticks, and prefer `a[href$=reflection]` over quoted attribute selectors inside `Runtime.evaluate`.

### 2.3 The current preview error

At the start of this work the in-app preview pane reported an error loading the app. **The original error text was never captured to a file, so its cause is UNVERIFIED.** What is known:

- Root load is clean: `http://localhost:4173/index.html` → `200`, `text/html`, 1953 bytes, 0 console errors. **VERIFIED** [HTTP + CDP].
- Every route loads clean from a fresh document. **VERIFIED** [31-route sweep].
- The likely explanation is a stale preview URL or a preview pane pointed at a port/profile that was no longer running, because the same build loads without error in headless Chrome. **ASSUMED.**

Do not spend time chasing this until it reproduces with the error text visible.

---

## 3. Route-by-route status

All 31 routes below were loaded as fresh documents on 2026-11-29 at 1280×900, EN, with a valid local session. Every route returned **0 console errors, 0 warnings, and `primaryViolation = null`**. **VERIFIED** [route sweep].

`Primary` = count of `main .btn:not(.btn--ghost):not(.btn--secondary):not(.btn--sm)`.

| # | Route | Screen fn | Renders | Primary | Notes |
|---|---|---|---|---|---|
| 1 | `#/intro/1` | `introStep(1)` | Yes | 1 | "Learn through Investigation." |
| 2 | `#/intro/2` | `introStep(2)` | Yes | 1 | "One path: learn by investigating." |
| 3 | `#/intro/3` | `introStep(3)` | Yes | 1 | "Opinions are cheap. Evidence decides." |
| 4 | `#/intro/4` | `introStep(4)` | Yes | 1 | "Think like an investigator." |
| 5 | `#/create-account` | `createAccount()` | Yes | 1 | Local account, identity only; no password stored/verified. |
| 6 | `#/login` | `logIn()` | Yes | 1 | Local session only. |
| 7 | `#/reset-password` | `resetPassword()` | Yes | 1 | Honest local-only copy. |
| 8 | `#/field` | `field()` | Yes | 1 | Product home. |
| 9 | `#/cases` | `caseLibrary()` | Yes | 1 | "Nine investigations"; only 001 is real. |
| 10 | `#/progress` | `progress()` | Yes | 1 | Reports real local state. |
| 11 | `#/profile` | `profile()` | Yes | 0 | No CTA by design. |
| 12 | `#/sources` | `sources()` | Yes | 0 | No CTA by design. |
| 13 | `#/case-001` | `caseEntry()` | Yes | 1 | Entry. |
| 14 | `#/case-001/baseline` | `caseBaseline()` | Yes | 1 | Signals + initial hypothesis. |
| 15 | `#/case-001/investigation` | `caseWorkspace()` (override) | Yes | 1 | 3 source windows + inventory tray + CRD chip. |
| 16 | `#/case-001/board` | `caseBoard()` (override) | Yes | 1 | Drag/connect/group canvas. |
| 17 | `#/case-001/hypothesis` | `caseHypothesis()` | Yes | 1 | H1 "Surprise Cost", H2 "Which hypothesis is best supported…". **VERIFIED** [direct probe; the sweep's `h=null` was a timing artifact]. |
| 18 | `#/case-001/check` | `caseCheck()` | Yes | 1 | Connection check. |
| 19 | `#/case-001/intervention` | `caseIntervention()` | Yes | 1 | **Gated:** if `!checkSubmitted`, renders an "incomplete" panel and returns early (`screens-case.js:934-945`). With the gate passed, the 4-step lab renders. **VERIFIED** [both states]. |
| 20 | `#/case-001/evaluation` | `caseEvaluation()` | Yes | 1 | Reasoning levels. |
| 21 | `#/case-001/feedback` | `caseFeedback()` | Yes | 1 | Decision feedback. |
| 22 | `#/case-001/transfer` | `caseTransfer()` | Yes | 1 | **Gated:** if `!interventionSubmitted`, early return (`screens-case.js:1306`). With gate passed, the 4-step booking renders. **VERIFIED** [both states]. |
| 23 | `#/case-001/reflection` | `caseReflection()` | Yes | 1 | Four prompts. |
| 24 | `#/case-001/summary` | `caseSummary()` | Yes | 1 | Reasoning chain + takeaway. **Principle line missing — see §9.1.** |
| 25 | `#/case-001/complete` | `caseComplete()` | Yes | 1 | Completion record. |
| 26 | `#/case-001/location/store` | `caseLocation("store")` | Yes | 0 | Storefront: 2 products, 3-step rail. |
| 27 | `#/case-001/location/cart` | `caseLocation("cart")` | Yes | 0 | Cart surface + steppers. |
| 28 | `#/case-001/location/checkout` | `caseLocation("checkout")` | Yes | 0 | Checkout surface. |
| 29 | `#/case-001/location/summary` | `caseLocation("summary")` | Yes | 0 | Order summary surface. |
| 30 | `#/case-001/location/analytics` | `caseLocation("analytics")` | Yes | 0 | Funnel surface. |
| 31 | `#/case-001/location/feedback` | `caseLocation("feedback")` | Yes | 0 | Three tickets. |

**Deep link:** `#/case-001/location/<id>/a/<artifactId>` is resolved by the router regex at `main.js:305-312` and opens the drawer on mount. **VERIFIED** [prior Gate B run; route pattern read].

**Redirects still in place** (`main.js:256-293`): `#/` → `#/field` or `#/intro/1`; `#/intro` → `#/intro/1`; `#/welcome` → `#/intro/4`; `#/case-001/hypotheses` → `#/case-001/baseline`; `#/case-001/workspace` → `#/case-001/investigation`.

**Open question for the product owner:** location surfaces have **zero** primaries. The rule "one Primary action per view/state" is satisfied as "at most one", but if it means "exactly one", the six location surfaces currently fail it. The drawer actions are deliberately secondary/ghost (`btn--sm btn--secondary` / `btn--ghost`) so the drawer never adds a second Primary. **ASSUMED** that zero is acceptable.

---

## 4. Files changed since the last report

Two cutoffs, because "last report" is ambiguous.

### 4.1 Since the Phase 1–2 report (2026-11-22) — the Phase 3 work

| File | Change | Evidence |
|---|---|---|
| `app/js/main.js` | Schema v3, `CRD_CONFIG`, `normalizeCaseState()`, `logEvent()`, `resetCase()`, global reset handler, central one-Primary guard, asset-missing mount, `LOCATION_IDS` = store/cart/checkout/summary/analytics/feedback. | Read; mtime 2026-11-26 |
| `app/js/screens-case.js` | Recovery overrides for `caseWorkspace`/`caseLocation`/`caseBoard`; `ensureRecoveryState`, `markSourceInspected`, `collectItem`/`leaveItem`/`dropItem`; storefront/cart/checkout/summary/analytics/feedback scene bodies; `stepLocation`; `crdChip`; 0-CRD block; modal drawer with inert + focus trap; Intervention Lab; Transfer Lab. | Read; mtime 2026-11-27 |
| `app/js/i18n.js` | 3-source registry; source wording (location → source); `case001.reset` block; store/cart/checkout/scene/lab/CRD/transfer strings; EN + AR. | Read; mtime 2026-11-27 |
| `app/js/screens-intro.js` | Guest mode removed. | Read; mtime 2026-11-25 |
| `app/js/screens-product.js` | Guest mode removed. | Read; mtime 2026-11-25 |
| `app/js/ui.js` | `DQ_UI.asset()`; `store` icon. | Read; mtime 2026-11-25 |
| `app/css/case001-phase3.css` | **New.** Asset contract, 44 px hit-area utility, CRD chip, modal drawer, blocked panel, storefront, path rail, `.lab`/`.intlab`/`.trlab`. | Read; 586 lines |
| `app/index.html` | Asset versions: `case001-phase3.css?v=5`, `i18n.js?v=9`, `screens-case.js?v=14`, `main.js?v=3`; `case001-recovery.css?v=9`. | Read |
| `docs/refactor/PHASE-0-BASELINE-AUDIT.md` | **New.** STEP 0 audit, Figma button inventory, asset manifest, decisions, 66-cell matrix. | Read |
| `docs/model-evaluation/CASE-001-RECOVERY-STATUS.md` | §7 (STEP 0 record) and §8 (labs) appended. | Read |

`app/css/case001.css`, `app/css/quest.css`, `app/css/case001-recovery.css`, `serve.ps1`, and the backup zip were **not** changed in this pass. **VERIFIED** [mtimes: 2026-11-19, 2026-11-18, 2026-11-22, 2026-11-18 respectively].

### 4.2 Since the last update to the status doc (2026-11-27 21:33)

**No app file changed.** The newest app mtime is `app/index.html` at 2026-11-27 21:15. **VERIFIED** [mtimes]. Only this handoff and the zip are new.

---

## 5. Architecture

### 5.1 File map

| Path | Lines | Bytes | Role |
|---|---|---|---|
| `app/index.html` | 32 | 1,953 | Shell, font links, 4 CSS + 6 JS tags. |
| `app/js/i18n.js` | 2,043 | 129,194 | `DQ_I18N.en` / `.ar`. All copy. |
| `app/js/ui.js` | 165 | 9,101 | `DQ_ICONS`, `DQ_UI` (`el`, `icon`, `asset`, `btn`, `badge`, `marker`, `panel`, `stagebar`, `navbar`, `topbar`, `footer`, `field`). |
| `app/js/screens-intro.js` | 200 | 9,095 | Intro steps 1–4. |
| `app/js/screens-case.js` | 3,308 | 150,508 | Every Case 001 screen + the recovery layer + both labs. Largest and riskiest file. |
| `app/js/screens-product.js` | 388 | 17,111 | Auth, Field, Library, Progress, Profile, Sources. |
| `app/js/main.js` | 478 | 21,117 | State, persistence, hash router, guards, mount. |
| `app/css/quest.css` | 856 | 48,593 | Base design system: tokens, `.btn`, badges, panels, fields. |
| `app/css/case001.css` | 169 | 14,802 | Case-specific legacy styles (`.btn--sm` lives here, line 10). |
| `app/css/case001-recovery.css` | 385 | 31,693 | Scene, drawer, tray, board. |
| `app/css/case001-phase3.css` | 586 | 16,936 | Phase 3 additions only. |

### 5.2 Load order (matters)

```
i18n.js → ui.js → screens-intro.js → screens-case.js → screens-product.js → main.js
```

`main.js` is last because it renders on `DOMContentLoaded` and needs every `DQ_SCREENS.*` registered. **VERIFIED** [read of `index.html:25-30`].

Cache-busting is manual and inconsistent: `i18n.js?v=9`, `screens-case.js?v=14`, `main.js?v=3`, `case001-phase3.css?v=5`, `case001-recovery.css?v=9`; `ui.js`, `screens-intro.js`, `screens-product.js`, `quest.css`, `case001.css` carry no version. **VERIFIED** [read]. If you edit an unversioned file, hard-reload or bump it.

### 5.3 Globals

| Global | Owner | Notes |
|---|---|---|
| `DQ_I18N` | `i18n.js` | `{en, ar}`; both full objects. |
| `DQ_ICONS` | `ui.js` | 24 px stroke icons, `currentColor`. |
| `DQ_UI` | `ui.js` | Component factories. |
| `DQ_SCREENS` | intro/case/product | 23 screen functions. |
| `DQ_STATE` | `main.js` | `{lang, state, session, crdConfig, schemaVersion, save, logEvent, resetCase, render, setLang, …}`. |

`DQ_STATE.state` is the single case object. Every screen reads it directly (`state()` in `screens-case.js:20`) and calls `save()` after mutation.

### 5.4 Router and guards

- Hash router; `routes` map at `main.js:256`, `resolve()` at `main.js:303`.
- Route record kinds: `intro | auth | product | case`; `needsSession` on all product/case routes.
- Guard: `if (r.needsSession && !A.hasSession()) { location.hash = "#/intro/4"; return null; }` (`main.js:318-321`).
- Six location routes are generated from `LOCATION_IDS` (`main.js:295-302`) plus one regex route for the artifact deep link (`main.js:305-312`).
- **Do not restructure this.** The locked constraint is: extend additively, never rewrite shell/routes/guards.

### 5.5 State and persistence keys

| Key | Shape | Notes |
|---|---|---|
| `dq.case001` | Schema v3 object | The case. Migrated on load by `normalizeCaseState()` (`main.js:83-185`). |
| `dq.session` | `{mode:"local", name, email}` | `mode:"guest"` is no longer produced. |
| `dq.lang` | `"en"` \| `"ar"` | Default `"ar"`. |
| `dq.accounts` | Array of `{email, …}` | Identity only. No password stored or verified. |

Schema v3 (`main.js:12-81`, defaults):

```
schemaVersion, discovered{}, placed[], dismissed[],
inspectedArtifacts{}, inspectedSources{}, crd, events[],
collected[], left[], placedOnBoard[],        // transitional mirrors
connections[], groups[], boardPositions{}, sceneState{},
baselineNote, signals[], hypotheses[], hypoExtra, initialHypo,
hypothesis, support[], checkAnswer, checkNote, checkSubmitted,
intervention, interventionNote, interventionOther, interventionSubmitted,
interventionTested, interventionLabStep,
transferApproach, transferEvidence[], transferNote,
transferApplied, transferLabStep, transferTested, transferDone,
reflection{q1..q4}, reflectionSeen, summarySeen, completedAt
```

Migration rules (`main.js:83-185`):

- Legacy location-keyed `discovered` → `inspectedSources` (`cart/checkout/summary/pricing` → `summary`).
- Legacy state gets `crd = 3`; **never charged retroactively**.
- Mirrors → canonical → mirrors, so both shapes stay consistent.
- `events[]` capped at 500; a `migrated` event is appended once.
- Corrupt JSON falls back to defaults.

### 5.6 i18n parity

799 leaf keys in EN, 799 in AR, **0 missing in either direction, 0 type mismatches** (arrays compared by length). **VERIFIED** [flatten-and-diff in the live page].

This does *not* mean the copy is good — only that both languages have the same shape.

### 5.7 Evidence model

Three sources, 8 artifacts, 8 items.

| Source | Artifacts | Items |
|---|---|---|
| Order Summary (store/cart/checkout/summary) | `art-cart`, `art-checkout-final`, `art-checkout-ui`, `art-summary-total` | `ev-cart`, `ev-checkout`, `rh-ui`, `ev-summary` |
| Analytics | `art-analytics-drop` | `ev-analytics` |
| Customer Feedback | `art-feedback-price`, `art-feedback-type`, `art-feedback-visual` | `ev-feedback`, `rh-typography`, `rh-visual` |

- Evidence items: `ev-cart`, `ev-checkout`, `ev-summary`, `ev-analytics`, `ev-feedback` (5).
- Red herrings: `rh-ui`, `rh-typography`, `rh-visual` (3).
- `ARTIFACTS` (`screens-case.js:1825-1835`) maps location → artifacts; `SOURCE_ARTIFACTS` (`1837-1841`) maps source → every artifact in its world; `ART_INDEX` (`1842-1845`) is the flat lookup.
- Pricing is gone: no `art-pricing`, no `pricing` location route. **VERIFIED** [route sweep, `LOCATION_IDS`].
- `CORE = ["ev-checkout","ev-summary","ev-analytics","ev-feedback"]` (`screens-case.js:11`); connection strength requires both endpoints in CORE plus one of `ev-summary`/`ev-analytics` (`64-71`).

### 5.8 CRD economy

- Config: `const CRD_CONFIG = { start: 3, costPerSource: 1, freeReinspect: true }` (`main.js:8`). One object, as required.
- Charge point: `markSourceInspected(id)` (`screens-case.js:1886-1898`) — charges only when `inspectedSources[src]` is not already true, logs `inspect-source`, saves.
- Re-inspection and inspecting other artifacts inside an already-opened source are free because the source flag is already set.
- 0 CRD blocks only a *new* source inspection, with a visible reason panel and a reset action (`screens-case.js:2502-2532`).
- `store` and `summary` map to the same source (`summary`), so opening the storefront spends the Order Summary credit once. **VERIFIED** [store load: `crd` 3→2, `sources:["summary"]`].

---

## 6. Interaction model as built

### 6.1 Workspace

- Three `spacewin` cards, named `Order Summary`, `Analytics`, `Customer Feedback`. **VERIFIED**.
- Entry hrefs: `#/case-001/location/store`, `.../analytics`, `.../feedback`. **VERIFIED**.
- CRD chip reads `3/3 CRD` with three dots, spent dots dimmed (`.crdchip__dots i.is-spent`, `phase3.css:119-127`). **VERIFIED**.
- Inventory tray (`[data-tray-body]`) persists across routes and reloads.

### 6.2 Inspect → Discovered → Place / Dismiss

- A hotspot (`[data-artifact]`) opens the drawer, not a form.
- Drawer shows artifact preview, observation, investigator's note, limit, provenance (`inspectHTML`, `screens-case.js:2427-2485`).
- **Collect evidence** → `discovered[id]=true`, item enters the tray.
- **Leave it** → `dismissed` push; drawer offers **Reconsider**.
- **Remove from inventory** → leaves inventory and board; drawer returns to Collect/Leave.
- There is **no Collect/Leave inside a resource listing** — decisions live in the drawer. **VERIFIED** [drawer actions: `Collect evidence` (secondary) + `Leave it` (ghost); after collection: `Open evidence board` + `Remove from inventory`, both ghost].
- Dismiss is reversible until reset. **VERIFIED** [Reconsider path present].

### 6.3 Drawer as a true modal

Verified on `#/case-001/location/cart` after clicking a hotspot:

| Check | Result |
|---|---|
| `hidden` | `false` |
| `role` | `dialog` |
| `aria-modal` | `true` |
| Scrim visible | `hidden=false` |
| Background inert | 1 element with `inert` |
| Focus inside drawer | `true` |

**VERIFIED** [CDP]. Implementation: `setBackgroundInert()` walks siblings and sets `inert` (`screens-case.js:2586-2607`); Tab trap and Escape close at `2648-2680`; focus restored to `lastTrigger` on close.

### 6.4 Storefront and purchase path

- 2 products, `$48.00` and `$22.00`. **VERIFIED**.
- 3-step rail: Cart → Checkout → Order summary (`pathrail__step`, 3 links). **VERIFIED**.
- "Add to cart" and cart steppers update money live (`data-store-add`, `data-qty-step`, `screens-case.js:2686-2718`).
- Fixture numbers (`screens-case.js:2124`): item A 48, item B 22, shipping 6, fee 9 → cart subtotal 70, checkout total 76, summary total 85.
- The fee is a plain row. No `--flag`, no "appears at this step" callout, no highlight. **VERIFIED** [read of `viewHTML`/`sceneBody` summary rows].
- Every simulated surface carries `SIMULATION FIXTURE` and/or `CASE SIMULATION`.

### 6.5 Reset

- `[data-action="reset-case"]` is delegated in `main.js:436-452`.
- Copy (`i18n.js:127`): "Reset Case 001? This clears your evidence, board, CRD balance, and reasoning for this case. Your account, language, and session stay as they are."
- Clears `dq.case001`, restores `crd = 3`, logs `reset`, re-renders `#/case-001`, focuses the heading. Session/lang untouched. **VERIFIED** [prior Gate B run; handler read].

### 6.6 44 px hit areas

`phase3.css:32-81` expands small glyphs via `::after` overlays: `.hit44`, `.inspect__x`, `.stepper button`, `.bnode__port`, `.bnode__x`. Visual size is preserved; the interactive box grows. **VERIFIED** [prior Gate C measurement; CSS read]. Re-measure if you touch those controls.

---

## 7. Intervention and Transfer labs

Both are live simulated products, not forms. This was an explicit product-owner correction and should not be regressed into option cards.

### 7.1 Intervention Lab (`#/case-001/intervention`)

- **Gate:** requires `checkSubmitted`. Before that it shows an "incomplete" panel and returns (`screens-case.js:934-945`).
- 4 steps: Store → Cart → Checkout → Summary (3 if the chosen direction is "Remove checkout steps"). **VERIFIED** [4 `[data-lab-step]` buttons].
- Choosing a direction changes the simulation: `earlier-total` adds a full-total row from the store onward; `typography` changes styling only; `trust` adds a badge at checkout; `simplify` removes a step; `other` keeps current timing and asks for text.
- Live readout: **"1 of 4 steps show the full total. The full total appears only at the summary - the commitment step."** **VERIFIED** [DOM text].
- Step counter: "Step 1 of 4". **VERIFIED**.
- Fixture tag: `SIMULATION FIXTURE`. **VERIFIED**.
- Products: "Linen overshirt" $48.00, "Canvas tote" $22.00. **VERIFIED**.
- Submit is refused until the learner walks to Summary: `errTest` "Walk the purchase path to the summary before submitting." (`i18n.js:662`).

### 7.2 Transfer Lab (`#/case-001/transfer`)

- **Gate:** requires `interventionSubmitted` (`screens-case.js:1306`).
- 4 steps: Browse → Dates → Room → Payment. **VERIFIED**.
- Hotel: "Harbour Light Hotel", room "Sea-view double", `$120.00 per night`, 2 nights. **VERIFIED**.
- Resort fee appears only at Payment by default. Readout: **"Full cost first visible at: Payment. The resort fee appears only at payment."** **VERIFIED**.
- Toggle "Show the full cost earlier" (`#tr-toggle`) moves the fee to the first screen; the readout changes and a "Remove the change" action appears. **VERIFIED** [toggle present; `transferApplied` state field].
- Fixture tag present. **VERIFIED**.
- Submit is refused until the booking is walked to payment: `errTest` (`i18n.js:762`).
- The transfer scenario badge reads "TRANSFER SCENARIO — SIMULATED TEACHING EXAMPLE" (`i18n.js:728`), correctly separated from Case 001 evidence.

### 7.3 Lab state

`interventionTested`, `interventionLabStep`, `transferApplied`, `transferLabStep`, `transferTested` — all in defaults and normalized with `clampInt` (`main.js:97-110`). **VERIFIED** [read].

---

## 8. Honest interactive-quality assessment

This is the section to trust least comfortably and read most carefully.

**What is genuinely good.**

- The investigation loop is real. You can open a source, inspect a hotspot, collect or dismiss, see the tray update, place on the board, connect, group, reload, and find it all still there. That is the hardest part of this build and it works. **VERIFIED** [DOM + state; prior Gate B/C runs].
- The two labs are interactive, not decorative. Changing a direction changes what the simulation shows, and the readout is computed from the current path, not hard-coded. **VERIFIED** [readout text + `viewHTML` branches].
- The drawer is a real modal. Focus, inert, Escape, restore all behave. **VERIFIED**.
- Bilingual parity is real, including RTL direction, at the key level. **VERIFIED** [799/799; `dir=rtl`].
- The one-Primary guard is real and catches violations at mount. **VERIFIED** [0 violations on 31 routes].

**What is weaker than it looks.**

1. **Nothing has been looked at.** 0 of 66 captures. A layout can be DOM-correct and visually broken (overlap, clipped text, wrong z-order, unreadable contrast on the parchment panels). Nobody has checked. This is the dominant risk.
2. **The store is empty of imagery.** Two grey "ASSET MISSING" markers where product photos should be. The interaction works; the product does not look like a store. **VERIFIED**.
3. **The Summary does not yet say the thing the case is about.** The approved principle is absent; the learner gets a correct but flatter `takeaway`. **VERIFIED**.
4. **The labs are gated behind earlier stages.** A reviewer opening `#/case-001/intervention` cold sees an "incomplete" panel, not the lab. That is correct product logic but a poor demo path. Seed `checkSubmitted`/`interventionSubmitted` when demoing. **VERIFIED**.
5. **Copy quality is uneven.** Some strings still carry legacy wording ("Six locations" was corrected to three, but the `workspace.hints` block still has a `pricing` hint at `i18n.js:263`). The AR strings exist but their tone was not reviewed by a native reviewer in this pass. **ASSUMED**.
6. **Dead code is still present.** The legacy `caseWorkspace`/`caseLocation`/`caseBoard` (lines 343, 417, 526) are overridden later (2083, 2486, 2810). They are dead but still parsed. `REC_LOC_IDS` at 1821 includes `pricing` conceptually but no route. **VERIFIED** [read].
7. **No automated tests.** Every check is a scripted browser eval. There is no regression net. **VERIFIED**.
8. **Board collision avoidance on narrow screens is still missing.** Nodes stay in bounds but can overlap until the learner separates them. **VERIFIED** [prior status §5.4].
9. **`.btn--ondark` is used but undefined.** Two product-screen spans render with no button styling. **VERIFIED** [read].
10. **Motion, hover, and focus states were not visually reviewed.** The CSS exists; the rendered result is unknown. **ASSUMED** (unverified).

**Blunt summary:** this is a credible interactive prototype with a strong investigation core, a real modal, and two real simulations. It is not yet a visually accepted product, and the single highest-value next action is not more code — it is rendered screenshots at 1440/834/390 in EN and AR, reviewed against the design.

---

## 9. Known defects and gaps

Ordered by impact.

### 9.1 The approved learning principle is not implemented — **content gap, high**

- Required: "Reveal the full cost before commitment." labelled a learning principle, not research.
- Actual: `i18n.js:829` (`takeaway`) and `screens-case.js:1715-1718` render the older takeaway + source note. The phrase appears nowhere in `app/`. **VERIFIED** [live `indexOf` false; grep across `app/`].
- Fix: add a principle block to the Summary (and its AR counterpart), keep `sourceNote`, label it "LEARNING PRINCIPLE", and do not present it as a research finding. This is a copy + one-block change, not a redesign.

### 9.2 No image assets — **blocker for Gate D**

- `app/assets/` does not exist. `DQ_UI.asset()` points at `assets/case001/…` (`ui.js:49-55`).
- Store renders 2 `ASSET MISSING` markers. **VERIFIED**.
- Needed: 11 raster assets + icon additions + `manifest.json` + `LICENSES.md` (see §10).

### 9.3 Visual acceptance is 0/66 — **process gap, highest risk**

- Matrix in `PHASE-0-BASELINE-AUDIT.md` §10.1: 11 screens × 6 viewports.
- No Phase 3 screenshot has been reviewed. **VERIFIED**.

### 9.4 `.btn--ondark` has no CSS definition — **pre-existing, low**

- Used at `screens-product.js:183` and `:299`; defined nowhere in `quest.css`/`case001.css`/`recovery.css`/`phase3.css`. **VERIFIED** [grep].
- Effect: two product-screen CTAs render as unstyled inline spans. Deferred by decision (audit §12.2 #5). Do not fix opportunistically inside a visual pass; fix deliberately.

### 9.5 Store shows 2 products; manifest specifies 3 — **mismatch, low**

- `sceneBody("store")` renders `product("a")` and `product("b")` only (`screens-case.js:2192-2195`).
- The manifest lists `store-product-a/b/c` (`PHASE-0-BASELINE-AUDIT.md` §6.2). **VERIFIED** [both reads].
- Decide before asset delivery: ship 2 photos or add product C. Do not let the asset supplier deliver a third image the UI cannot show.

### 9.6 Stale `pricing` hint in live copy — **cosmetic, low**

- `i18n.js:263` still defines a `pricing` hint under `workspace.scene.hints`. It is unused by the 3-source workspace but remains in the object (EN and AR). **VERIFIED** [read]. Remove with the post-acceptance i18n cleanup, not now.

### 9.7 Server MIME map lacks `.webp`/`.avif` — **tooling, low**

- `serve.ps1` declares png/jpg/svg/gif/ico/woff2 only. JPG/PNG is a locked constraint, so this is consistent; only revisit if the format constraint is lifted.

### 9.8 Product naming inconsistency between store and lab — **observation**

- Storefront: "Selected item A/B". Intervention Lab: "Linen overshirt"/"Canvas tote". Both are fixtures and both are internally consistent within their surface. **VERIFIED** [read]. Not a defect unless the owner wants one naming system; flag it rather than "fix" it silently.

### 9.9 Legacy dead code still shipped — **deferred by decision**

- `caseWorkspace` 343, `caseLocation` 417, `caseBoard` 526 are overridden at 2083/2486/2810. Removing them is explicitly a post-acceptance task (audit Appendix C). Do not delete during Phase 3.

### 9.10 Accessibility is partially verified — **unknown**

- Drawer focus/inert/Escape: verified.
- Full keyboard traversal of the board, screen-reader reading order, and focus order across all 31 routes: not audited. **ASSUMED**.

---

## 10. Assets, manifest, and Gate D

**Status: nothing supplied.** `app/assets/case001/` does not exist. **VERIFIED**.

Required (from `PHASE-0-BASELINE-AUDIT.md` §6):

| ID | Spec | Used by | Status |
|---|---|---|---|
| `store-hero` | 2400×1200, 2:1 | Store landing | NOT SUPPLIED |
| `store-product-a` | 1200×1200 + 480/160 | Grid, cart, checkout, summary, lab | NOT SUPPLIED |
| `store-product-b` | 1200×1200 + 480/160 | Same | NOT SUPPLIED |
| `store-product-c` | 1200×1200 + 480/160 | Same | NOT SUPPLIED |
| `store-payment-generic` | 48×32 SVG, no brand | Checkout, hotel | NOT SUPPLIED |
| `analytics-mark` | 64×64 SVG, no brand | Dashboard header | NOT SUPPLIED |
| `support-avatar-01/02/03` | 512×512, 1:1 | Ticket list/detail | NOT SUPPLIED |
| `hotel-hero` | 2400×1200, 2:1 | Hotel landing | NOT SUPPLIED |
| `hotel-room-01/02/03` | 1600×1200, 4:3 | Room selection | NOT SUPPLIED |

Plus icon additions to `DQ_ICONS` (search, bag, user, filter, star, chevron, close, plus, minus, trash, lock, truck, return, card, funnel, sessions, desktop, tablet, mobile, direct, search, social, email, referral, calendar, download, info, up, down, mail, chat, phone, attach, sort, more, position, timing, total, disclosure, compare, reset, check, alert, undo, location, guests, bed, wifi, breakfast, pool, parking, gym, spa, cancellation, drag, connect, group, place, dismiss, inspect, eye, eye-off, clock, external).

Delivery contract:

- Folder `app/assets/case001/`.
- JPG or PNG only (locked; server has no webp/avif).
- 2× source, responsive `srcset` for 160/480/1200/2400.
- Always set `width`/`height` or `aspect-ratio`.
- Alt text in EN and AR in `i18n.js`; decorative images `alt=""` + `aria-hidden`.
- `LICENSES.md` with source, license, release proof.
- `manifest.json` with id, file, dimensions, alt EN/AR, license, fixture flag.
- Naming `case001-<world>-<slot>-<variant>.<ext>`.
- No real brands, no PII, no text baked into images.

**Do not** crop the `Design Quest/UI Concept/` PNGs into the build. They are full-screen references, not shippable product imagery. **ASSUMED** that the owner still holds this line; it is recorded as a decision.

Gate D cannot start until these exist. Gates B and C were explicitly allowed to proceed without images.

---

## 11. Figma findings and decisions in force

### 11.1 Figma findings (read-only, 2026-11-18)

Source: `docs/model-evaluation/FIGMA-INSPECTION-REPORT.md`, file `kf2SdoX3QZUoHc3uWFXpsn`, page "Final Web UI".

- **Two header implementations, not one.** Product screens share `Shared Header Navigation` (1216×72); case screens hand-build the same rail at 1364×72 inside each frame. Finding A1: building one component is a *reconciliation decision*, not a transcription. **VERIFIED** [report §A.1].
- **Brand is not wired to Field.** The brand unit has no prototype reaction on any screen; "brand returns to Field" is intent, not behaviour. **VERIFIED** [§A.3].
- **Settings gear is unwired on every screen.** `EN-08 Account Settings` exists but is unreachable from the gear. **VERIFIED** [§A.3].
- **Language toggle is the only fully interactive header element** besides the four links. **VERIFIED** [§A.3].
- **Mobile guest button `2533:3480`** exists in Figma; ignored by decision because guest mode is removed. **VERIFIED** [audit §12.2 #3].
- **Primary button contrast defect.** Figma Primary = linen `#F0E8D8` on amber `#D97724` ≈ **2.6:1**, below the 4.5:1 WCAG AA threshold for normal text. Computed from the token hex values in `PHASE-0-BASELINE-AUDIT.md` §2.5. **VERIFIED** [WCAG relative-luminance calculation]. Report it as a Figma defect; do not copy it.
- **Secondary/Utility mismatch.** Figma Secondary is steel teal; Quest `.btn--secondary` is hard-coded `#1F262E`. Figma Utility is noir slate; Quest `.btn--ghost` is transparent with a brass border. **VERIFIED** [audit §2.6].
- Present mode was never played; all interaction findings come from the prototype reaction graph. **VERIFIED** [report §0 limitation].

### 11.2 Button system as implemented (locked)

| Role | Class | Fill / text | Source |
|---|---|---|---|
| Primary | `.btn` | amber `#D97724` / mahogany `#231C16` (2 px mahogany border, 4 px shadow) | `quest.css:295-314` |
| Secondary | `.btn--secondary` | slate `#1F262E` / linen | `quest.css:316-317` |
| Utility | `.btn--ghost` | transparent / linen, brass border | `quest.css:318-324` |
| Small | `.btn--sm` | 36 px high | `case001.css:10` |

**Do not add button variants or tokens.** Use these four. Report the Figma linen-on-amber contrast as a defect; keep mahogany-on-amber locally.

### 11.3 Decisions in force

Carry these forward; they are product-owner decisions, not suggestions.

1. **Exactly three sources:** Order Summary, Analytics, Customer Feedback. Cart and Checkout live inside Order Summary. **Pricing is removed.**
2. **No guest mode.** `mode:"guest"` is not produced anywhere.
3. **Real images/icons only.** No placeholder boxes. A missing asset renders a loud `ASSET MISSING` marker.
4. **JPG/PNG only.** No webp/avif.
5. **Lifecycle:** Inspect → Discovered → Place/Dismiss. No Collect/Leave inside a resource listing.
6. **One Primary action per view/state.** Central guard, never silent.
7. **44 px minimum hit area** for every interactive control.
8. **CRD:** start 3; 1 per source, charged on first inspection only; re-inspection and artifacts inside an inspected source are free; 0 CRD disables Inspect only, with a visible reason; all values in `CRD_CONFIG`.
9. **Every fixture tagged `SIMULATION FIXTURE`.** Simple consistent numbers. Late cost is a plain line item with no highlight. No citations, no real brands.
10. **Principle:** "Reveal the full cost before commitment." — labelled a learning principle, not research. *(Not yet implemented — §9.1.)*
11. **Drawer is a true modal:** `aria-modal`, focus trap, inert background. Dismiss is reversible.
12. **Keep `collected`/`left`/`placedOnBoard` mirrors** until acceptance.
13. **Tablet acceptance viewport 834×1112.** Report after each gate. No PASS without rendered screenshots.
14. **Do not touch Figma, the backup zip, or shell/routes/guards architecture.** Extend additively. Phase 1–2 board mechanics are frozen.
15. **Intervention and Transfer are live simulated products**, not forms. Each requires walking the flow before submitting.
16. **Reset** is a utility action with explicit confirm; clears evidence/board/CRD/reasoning only, never session/language/account.
17. **Store route** `#/case-001/location/store` is an internal surface; `cart`, `checkout`, `summary` deep links are kept.

---

## 12. Unverified claims, risks, and next steps

### 12.1 Claims I could not verify today

| Claim | Why unverified | What would settle it |
|---|---|---|
| "Looks right" at 1440/834/390, EN and AR | No screenshots reviewed | Capture the 66-cell matrix and review |
| AR copy tone and length | No native review | Arabic review pass |
| Full keyboard/screen-reader traversal | Not audited | Manual a11y pass per route |
| Board node collision on narrow screens | Not re-tested today | 390 px board with 5 nodes |
| `serve.ps1` long-run stability | It has died mid-session before | Soak test, or accept restart ritual |
| Original preview error cause | Error text never captured | Reproduce with the message visible |
| Gate B/C lab screenshots still accurate | Assets and code unchanged since, but not re-shot | Re-run `lab-check.ps1` |

### 12.2 Risks, in order

1. **Visual debt is invisible.** Behaviour passes; appearance is unknown. Every additional feature increases the review surface. Freeze features and capture the matrix.
2. **Asset delivery slips.** Gate D cannot start. Nothing in the store looks like commerce without images.
3. **No regression net.** A single edit to `screens-case.js` (3,308 lines) can break a route with no test to catch it. Keep the CDP sweep script and run it after every change.
4. **The principle gap is a content failure, not a styling one.** It is the one thing the case is *for*. Fix it before any visual polish.
5. **Dead code confuses the next engineer.** Two definitions of `caseWorkspace`/`caseLocation`/`caseBoard` in one file. The second wins. Read to the end before editing.
6. **Memory pressure on this machine** can make Chrome/PowerShell fail in ways that look like app bugs. Check free memory before concluding the app is broken.

### 12.3 Recommended next actions, in order

1. **Add the principle block to the Summary** (EN + AR), labelled "LEARNING PRINCIPLE", keeping the source note. §9.1.
2. **Capture the 66-cell matrix** at 1440×900, 834×1112, 390×844, EN and AR. Review before any further code.
3. **Resolve the asset supply decision** (2 vs 3 products) and deliver `app/assets/case001/` + `manifest.json` + `LICENSES.md`.
4. **Re-run the route sweep** after each change (`handoff-verify.ps1` is a starting point).
5. **Only then** start post-acceptance cleanup: dead legacy functions, unused pricing/guest i18n, mirrors, `.btn--ondark`.

### 12.4 What not to do

- Do not rewrite the router, guards, shell, or board mechanics.
- Do not add button variants or design tokens.
- Do not copy Figma's linen-on-amber Primary.
- Do not crop the UI Concept PNGs into the app.
- Do not remove the compatibility mirrors or dead legacy functions before acceptance.
- Do not claim a PASS without rendered screenshots.

---

## Appendix A — Repository tree (3 levels, `node_modules` excluded)

```
project/
├── app/
│   ├── css/
│   │   ├── case001.css
│   │   ├── case001-phase3.css
│   │   ├── case001-recovery.css
│   │   └── quest.css
│   ├── js/
│   │   ├── i18n.js
│   │   ├── main.js
│   │   ├── screens-case.js
│   │   ├── screens-intro.js
│   │   ├── screens-product.js
│   │   └── ui.js
│   └── index.html
├── backups/
│   └── glm-design-quest-build-2026-11-18.zip
├── Content/
│   └── Documentaion/
│       ├── Design System Foundations.docx
│       ├── FINAL CASE SCRIPT f.pdf
│       ├── FINAL CASE SCRIPT.docx
│       ├── Final Product & Experience IA.docx
│       └── UX FUNDAMENTALS COVERAGE MAP v1.docx
├── Design Quest/
│   ├── Assets/
│   │   ├── Frame/
│   │   ├── Logo/
│   │   ├── Ahmed_rotations_8dir.gif
│   │   ├── pixellab-A-reusable-pixel-art-evidence--1789052035543.png
│   │   ├── pixellab-Create-a-Design-Quest-pixel-se-1789051378705.png
│   │   └── (23 ChatGPT/file_*.png references)
│   └── UI Concept/
│       ├── Cases/ (1–9)
│       └── intro/ (12 reference PNGs)
├── reports/
│   └── IMPLEMENTATION-REPORT.md
├── Research/
│   ├── First Prototype/
│   ├── For Case Study/
│   ├── Inspiration/
│   ├── UI Direction/ (1, 2, old)
│   ├── 5 ???????.txt
│   └── Deign quest info.png
├── screenshots/ (18 baseline PNGs)
├── opencode.json
└── serve.ps1
```

Docs live outside the project, at `Test\docs`:

```
docs/
├── SESSION-HANDOFF.md
├── archive/
│   └── SESSION-HANDOFF-2026-11-17-assessment.md
├── model-evaluation/
│   ├── CASE-001-EXPERIENCE-AUDIT.md
│   ├── CASE-001-RECOVERY-STATUS.md
│   ├── FIGMA-INSPECTION-REPORT.md
│   ├── IMPLEMENTATION-REPORT.md
│   └── figma-inspection/ (app/ + figma/ PNGs)
└── refactor/
    ├── PHASE-0-BASELINE-AUDIT.md
    ├── HANDOFF-TO-CLAUDE.md   ← this file
    ├── full-project-2026-11-29.zip
    └── phase-0-evidence/ (baseline captures, button audit JSON/TXT)
```

## Appendix B — Verification log (2026-11-29)

Environment: Windows, PowerShell 5.1, Chrome 158.0.8127.88 headless, CDP 9254, server `http://localhost:4173`.

| Check | Command/script | Result |
|---|---|---|
| Boot | `handoff-verify.ps1` | 23 screens, schema 3, crd 3, `crdConfig` correct, `DQ_UI.asset` function |
| i18n parity | `handoff-verify.ps1` | 799/799 leaf keys, 0 missing, 0 type mismatch |
| Route sweep (31) | `handoff-verify.ps1` | 0 errors, 0 warnings, `primaryViolation` null on all |
| AR RTL | `handoff-verify.ps1` | `dir=rtl`, `lang=ar`, docW 1265 ≤ 1280 |
| Workspace | `probe-facts2.ps1` | 3 cards, correct names/hrefs, chip `3/3 CRD` |
| Store | `probe-facts2.ps1` | 2 products, $48/$22, 0 images, 2 `ASSET MISSING`, rail 3, crd 3→2 |
| Drawer modal | `probe-final.ps1` | `aria-modal=true`, `role=dialog`, scrim shown, inert 1, focus inside |
| Intervention lab | `probe-final.ps1` | 4 steps, readout "1 of 4…", step 1 of 4, fixture tag |
| Transfer lab | `probe-final.ps1` | 4 steps, "Full cost first visible at: Payment", toggle, fixture tag |
| Summary principle | `probe-facts2.ps1` | String absent (`principleFound:false`) |
| Tablet 834 | `probe-facts2.ps1` | docW 819 ≤ 834, no overflow |
| SPA fallback | `Invoke-WebRequest` | `/nope-xyz` → 200 `text/html` 1953 B |
| Assets dir | `Test-Path` | `False` |

## Appendix C — Key line references

| Thing | Location |
|---|---|
| Schema version + CRD config | `main.js:7-8` |
| Source ids | `main.js:9` |
| Legacy location ids | `main.js:10` |
| Defaults | `main.js:12-81` |
| `normalizeCaseState` | `main.js:83-185` |
| `logEvent` / `resetCase` | `main.js:195-208` |
| Routes | `main.js:256-293` |
| `LOCATION_IDS` | `main.js:295` |
| `resolve()` + guard | `main.js:303-325` |
| One-Primary guard | `main.js:371-378` |
| Asset-missing mount | `main.js:381-395` |
| Reset handler | `main.js:436-452` |
| `DQ_UI.asset` | `ui.js:49-55` |
| `DQ_UI.btn` | `ui.js:57-67` |
| Primary/Secondary/Utility CSS | `quest.css:295-330` |
| `.btn--sm` | `case001.css:10` |
| `ARTIFACTS` / `SOURCE_ARTIFACTS` / `ART_INDEX` | `screens-case.js:1825-1845` |
| `ensureRecoveryState` | `screens-case.js:1847-1878` |
| `SOURCE_OF_LOCATION` / `markSourceInspected` | `screens-case.js:1881-1898` |
| `collectItem` / `leaveItem` / `dropItem` | `screens-case.js:1923-1956` |
| `FIX` fixture numbers | `screens-case.js:2124` |
| `stepLocation` | `screens-case.js:2132` |
| `crdChip` | `screens-case.js:2148` |
| `sceneBody` | `screens-case.js:2165` |
| `inspectHTML` | `screens-case.js:2427` |
| `caseLocation` (live override) | `screens-case.js:2486` |
| 0-CRD block | `screens-case.js:2502-2532` |
| `setBackgroundInert` | `screens-case.js:2586-2607` |
| Drawer open/close/focus trap | `screens-case.js:2618-2685` |
| Intervention lab | `screens-case.js:955-1179` |
| Transfer lab | `screens-case.js:1332-1562` |
| Summary takeaway render | `screens-case.js:1715-1718` |
| Principle copy (missing) | `i18n.js:829` |
| Reset copy | `i18n.js:125-129` |
| `serve.ps1` MIME map | `serve.ps1` |
