# Design Quest — Implementation Report
**Model:** GLM-5.3-Flash · **Workspace:** `model-tests/GLM-5.3-Flash/project/` · **Port:** 4173
**Deliverables:** Test intro 1 (Introduction to the Field) · Test intro 2 (Case 001: Surprise Cost — opening)
**Date:** November 18, 2026

---

## 1. What I implemented

### Test intro 1 — Introduction to the Field
A polished 4-step briefing sequence (one cognitive job per view), reachable as a continuous flow:

| Step | Route | Job |
|---|---|---|
| 1 — The Field | `#/intro/1` | What the field is: "Learn through Investigation." hero + a CSS/DOM recreation of the approved Welcome clue-board motif (pinned cards, lens, red threads, "UX FLAW DETECTED" flag) |
| 2 — The Method | `#/intro/2` | How Design Quest teaches: the 7-node LEARN BY INVESTIGATING chain + STRONG / MODERATE / WEAK evaluation explanation (never CORRECT/WRONG) |
| 3 — Evidence | `#/intro/3` | Why UX investigation matters: 4 principle cards (start from the anomaly; don't choose the solution first; credits constrain discovery, not reasoning; not every clue is evidence) |
| 4 — The Mindset | `#/intro/4` | The encouraged mindset: 4 investigator habits + slate bridge panel "ENTER THE FIELD" with **Open Case 001** CTA that hands off to Deliverable 02 |

Content uses only approved product philosophy (IA v1.1, Foundations, Case Script grammar). No invented statistics, quotes, or research findings.

### Test intro 2 — Case 001: Surprise Cost (opening only)
| Screen | Route | Content |
|---|---|---|
| Case Entry | `#/case-001` | Case identity (CASE #001 chip, difficulty/type badges), verbatim case text from the Final Case Script Bible, case question, investigator role, mission, case rule ("Do not choose the solution first"), 6 available resources (Cart, Checkout, Order Summary, Pricing, Analytics, Customer Feedback — exactly the script's locations), "Begin Investigation". Pixel-art style dossier illustration (CSS/SVG, no invented data). No spoilers anywhere. |
| Baseline | `#/case-001/baseline` | Journey: Product → Cart → Checkout → Final Step with crimson alert on the final step; approved anomaly ("completion drops unexpectedly" — no invented percentages); optional non-judgmental initial-thought textarea; 3 initial-signal chips; live "Saved locally" state. "Enter Investigation" CTA — no correct answer required. |
| Initial Hypotheses | `#/case-001/hypotheses` | The approved hypotheses **A–E, verbatim**, as toggleable cards; baseline-note recall; optional custom-hypothesis field. Nothing is scored; the supported hypothesis is never revealed. |
| Workspace transition | `#/case-001/workspace` | Honest scope-boundary screen: investigation workspace preview (6 sources listed as locked modules), explicit "Scope of this build" note listing what is intentionally not implemented, **disabled** "Enter Workspace" button (no fake buttons). |

Bilingual **EN/AR** with Arabic-first default (`localStorage.dq.lang`), real `dir="rtl"` switching, and language-independent persistence of player inputs.

---

## 2. Files created or modified

All inside `model-tests/GLM-5.3-Flash/project/`:

```
app/index.html            — entry point (fonts, skip-link, shell)
app/css/quest.css         — full locked design system → component stylesheet (~38 KB)
app/js/i18n.js            — ALL EN/AR content (verbatim Case Script text)
app/js/ui.js              — icons (inline SVG), buttons, badges, markers, panels, stagebar, topbar
app/js/screens-intro.js   — Test intro 1 (4 steps + clue board)
app/js/screens-case.js    — Test intro 2 (entry / baseline / hypotheses / workspace)
app/js/main.js            — app state, localStorage persistence, hash router, render/mount
serve.ps1                 — zero-dependency static server (PowerShell HttpListener, port 4173)
screenshots/              — 18 verified screenshots (desktop EN/AR + mobile)
reports/IMPLEMENTATION-REPORT.md — this file
```

No files outside my workspace were modified. Approved documents, Figma, Foundations, and IA were not changed. Figma was used **read-only**.

---

## 3. Figma frames inspected

Figma session: `0c96e8ad-09be-412e-84f9-af6a8b49c92a`, file `kf2SdoX3QZUoHc3uWFXpsn` (read-only).

| Node | Frame | What I took from it |
|---|---|---|
| 2261:3484 | Welcome EN | Slate environment, brass corner brackets, clue-board motif, parchment auth card, EN/عربي toggle, mono display type |
| 2261:4233 | Welcome AR | True RTL composition (brand right, card left) — confirmed RTL is a real mirror, not a flip |
| 2261:4776 | The Field EN | Section markers (amber dash + mono label), hub layout language. **Conflict noted:** serif display headings |
| 2261:3987 | The Field AR | Cairo headings, RTL mirror |
| 2261:5561 | Cases EN | Case-card anatomy: mono case-ID chips, status badges, focus-field tags, amber "Start Investigation →" |
| 2261:5073 | Cases AR | RTL mirror of case cards |

Frames were screenshot-rendered and downloaded for pixel-level comparison; the welcome/cases visual language directly informed my topbar, badges, markers, and case-header design.

---

## 4. Inspiration references used and why

| Reference | Used for |
|---|---|
| `Design Quest_ Mystery in Every Pixel.png` (intro) | Clue-board composition, investigation-tool mood, "mystery" framing for intro step 1 |
| `Cases/1/2- Case entry.png` | Dossier layout concept (art panel + body), case header anatomy |
| `Cases/1/3- Baseline.png` | Journey stepper concept, "Your Initial Read" panel, signal chips, Enter Investigation CTA position |
| First Prototype (`case001_v3` React source) | Interaction *patterns* only: directional-shadow press states, cost-of-action affordances, bilingual span handling. Its palette/emerald theme was **not** reused (predates the Foundations lock) and its invented "42%" metric was **rejected** |

Extraction over copying: every borrowed idea was re-expressed in the locked Tactile Neo-Grid Noir tokens.

---

## 5. Design decisions made

1. **Stack: vanilla HTML/CSS/JS, zero dependencies.** Documented technical reason: no Node.js/npm/Python runtime exists on this machine (verified all standard install paths), so the project's React/Vite prototype cannot run locally. A dependency-free implementation also satisfies "no unnecessary dependencies." Served by a small PowerShell `HttpListener` server (`serve.ps1`) on the assigned port 4173.
2. **Hash-based SPA router** (`#/intro/1..4`, `#/case-001`, `#/case-001/baseline`, `#/case-001/hypotheses`, `#/case-001/workspace`) — consistent with the IA's screen model without introducing any build tooling.
3. **Documents over Figma where they conflict** (per the priority order): IBM Plex Mono for display instead of the serif headings seen in Field/Cases frames; script's 6 resources instead of the inspiration image's Interview/Support list; "completion drops unexpectedly" instead of any invented metric.
4. **Arabic-first**: default language `ar`, real `dir="rtl"`, Cairo for Arabic UI, technical items (case IDs, letters A–E, numerals) kept LTR-isolated inside RTL text.
5. **State**: player inputs persist in `localStorage` (`dq.case001`) only; no persistence promises beyond the session's browser storage (per IA v1.1 §02.2). Signal selections are stored as **language-independent indices** so they survive EN↔AR switching.
6. **Honest scope boundary**: the workspace screen disables the final CTA and states exactly what is not implemented — no fake buttons, no invented "coming soon" gameplay.
7. **Focus & a11y**: mandatory visible focus ring (slate + amber, Foundations §25), skip-link that becomes visible on focus, `aria-pressed` on toggles, `aria-current` on steppers/stagebar, `role="img"` labels on decorative scenes, `prefers-reduced-motion` support.

---

## 6. Assumptions

- "Test intro 1" is interpreted as an introduction to UX/product design + Design Quest's investigation-based approach (per the brief), implemented as the 4-step briefing above.
- The approved Figma has no dedicated 4-step intro screens (only Welcome/Field/Cases), so step structure and copy were authored from the approved IA v1.1 mental model and Case Script grammar — no invented claims.
- Case 001 difficulty labels ("difficulty 2 · calibration") come from the approved Case Script metadata.
- Arabic copy for the Case Script sections is used verbatim from the bilingual script; short UI labels (e.g., "COMPLETION DROP", stage names) are interface labels, not case facts.

---

## 7. Unresolved conflicts and limitations

1. **Figma serif display headings vs. locked 4-font Foundations.** The locked Foundations (Inter / IBM Plex Mono / Cairo / Courier Prime) take precedence; I used IBM Plex Mono. Documented, not silently resolved.
2. **Inspiration resource list vs. Case Script locations.** Script wins; the 6 script locations are shown.
3. **Prototype's "42%" abandonment metric** does not exist in the approved script — excluded.
4. **No full Investigation Workspace** — intentionally out of scope per the brief; the transition screen makes this explicit to the player.
5. **Fonts load from Google Fonts CDN** (Inter, IBM Plex Mono, Cairo, Courier Prime). If the machine is offline, the system fallbacks render — layout remains usable.
6. **`browser.server` fullPage screenshots** show `position: sticky` topbars floating mid-page — a screenshot-stitching artifact, not a layout bug (confirmed by viewport screenshots).

---

## 8. Browser tests actually performed

Environment: OpenCode in-app Chromium, server `http://localhost:4173/` (background PowerShell process, kept running).

**Rendered & visually inspected (screenshots):**
- `#/intro/1` EN ✓ AR ✓ (RTL mirror verified: brand right, Cairo headings, ← arrows)
- `#/intro/2` EN ✓ AR ✓ (chain renders RTL-ordered; STRONG/MODERATE/WEAK trio)
- `#/intro/3` EN ✓ (rule cards contrast fixed and verified via computed style `rgba(42,38,33,0.78)`)
- `#/intro/4` EN ✓ (bridge panel readable after nested-panel contrast fix)
- `#/case-001` EN ✓ AR ✓ (verbatim script text; resources grid; no spoilers)
- `#/case-001/baseline` EN ✓ AR ✓ (journey + alert card + anomaly note + form)
- `#/case-001/hypotheses` EN ✓ AR ✓ (A–E verbatim; selections restored)
- `#/case-001/workspace` EN ✓ AR ✓ (6 locked modules; disabled CTA; scope note)

**Interactions actually tested (DOM/keyboard-driven, results read back):**
- Baseline textarea input → saved to `localStorage` → **page reload → value restored into UI** ✓
- Signal chips toggle (`aria-pressed`) → persisted as indices → **survive language switch EN↔AR** ✓
- Hypotheses A/B/E toggling → persisted → **restored after reload** ✓
- Custom-hypothesis textarea → persisted ✓
- Baseline-note recall appears on the hypotheses screen ✓
- Language toggle re-renders in place (tested both directions, including via real UI clicks) ✓
- Brand link returns to intro (`#/` redirect) ✓
- Stagebar highlights current stage and marks completed stages ✓
- Workspace CTA is genuinely `disabled` ✓
- Keyboard: 2× Tab from page load → `topbar__brand` focused; `:focus-visible` matched and computed ring = 2px slate + 4px amber ✓
- Language state persists across reloads ✓

**Console:** checked after every screen and after every fix — **zero errors** in the final state. (Bugs found and fixed during testing are listed in §9.)

**Mobile (390px):** true 390px viewport via a same-origin test iframe (desktop app normalizes popup window sizes, and the browse extension was offline):
- `matchMedia('(max-width:480px)')` active, all **8 routes checked: zero horizontal overflow** (`scrollWidth == clientWidth == 390`)
- Visual screenshots captured: intro EN, case entry AR, baseline EN, hypotheses AR — single-column stacking, wrapped badges, no clipping
- **Lighthouse audit (mobile emulation): Accessibility 100, Best Practices 100, SEO 80**

**Viewport screenshots** at ~912px verified desktop composition for all screens.

---

## 9. Known bugs — found and fixed during verification

1. **Load-order crash**: screen files captured `window.DQ_STATE` before `main.js` created it → lazy resolution inside each screen function.
2. **`clueBoard` param bug** (`s.board` vs. full tree) → fixed; zero errors after.
3. **Clue board layout**: absolutely-positioned cards with explicit coordinates; SVG threads with `vector-effect="non-scaling-stroke"`.
4. **Parchment contrast**: slate-tuned helper colors (`.lede`, `.text-linen-dim`, `.rule-card p`) were unreadable on parchment → surface-scoped overrides; verified via computed style.
5. **Nested slate panel inherited parchment overrides** (step-4 fieldcard unreadable) → re-override block for `.panel--parchment .panel--slate` descendants.
6. **Stale CSS cache** masked the overrides → cache-busting link + `Cache-Control: no-cache` on the dev server.
7. **Journey card headings** inherited charcoal on dark slate → explicit linen color.
8. **Signal selections lost on language switch** (label-keyed storage) → index-keyed storage with legacy-save migration.
9. **`caseWS` missing lazy `A`** → workspace screen crashed with `ReferenceError` → fixed, re-verified.
10. **Stagebar hidden below 1024px** → breakpoint moved to 720px.
11. **In-card anomaly badge cramped** → short label ("COMPLETION DROP" / "انخفاض الإكمال") with the full verbatim sentence kept in the anomaly note.
12. **Skip-link not visible on focus** → `:focus` style added.

## Known remaining issues (honest)
- In-card anomaly badge wraps to 3–4 short lines at ~360px content width; readable but not elegant.
- Lighthouse SEO = 80 (meta/description heuristics); non-blocking.
- Google Fonts dependency (see §7.5).
- The desktop app's tab system normalizes popup windows to ~912px, so the mobile *visual* screenshots were taken via a same-origin 390px iframe harness rather than a device emulator; programmatic overflow checks cover all 8 routes at 390px, and Lighthouse's mobile emulation passed.
- The user's shared Review-pane tab was occasionally navigated/toggled during testing (observed as unexpected intro/AR resets); all such interactions behaved correctly.

---

## 10. Requirements I could not satisfy

- **Pixel-perfect parity with Figma serif display headings** — deliberately not satisfied; the locked Design System Foundations override Figma's serif typography (documented conflict, §7.1).
- **Native device-emulated mobile screenshots** — the browse extension (user's Chrome) was offline and the desktop app resizes popups; covered instead by a real 390px iframe viewport + Lighthouse mobile emulation + programmatic overflow checks on all routes.
- **Everything else in scope** (both deliverables, local execution on port 4173, browser verification, Arabic RTL, keyboard accessibility, screenshots, honest reporting) was implemented and verified.

---

## Routes / entry points (running server)

```
http://localhost:4173/                    → redirects to #/intro/1
http://localhost:4173/#/intro/1..4        → Test intro 1 (4-step briefing)
http://localhost:4173/#/case-001          → Test intro 2 — Case Entry
http://localhost:4173/#/case-001/baseline → Test intro 2 — Baseline
http://localhost:4173/#/case-001/hypotheses → Test intro 2 — Initial Hypotheses
http://localhost:4173/#/case-001/workspace → Transition (scope boundary)
```

Restart server: `powershell -ExecutionPolicy Bypass -File serve.ps1` (from `project/`).
