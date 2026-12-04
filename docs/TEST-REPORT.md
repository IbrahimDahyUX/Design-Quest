# TEST-REPORT — Design Quest Phase 1 (merged build)

> **Update 2026-12-04:** this report describes the pre-fix build (226 pass / 8 fail). After the three P0-1 fixes, all six suites were re-run in Chromium 158 (puppeteer-core/@sparticuz bundle, Playwright 1.63 driver): **234 pass / 0 fail**; results in `evidence/test-results/post-fix-2026-12-04/`. The tables below are the original pre-fix record and are kept unchanged.

## Environment (actual)
- Headless **Chromium 157** via **Playwright 1.63** (Python), app served by `python3 -m http.server` from `app/`.
- Viewports: desktop 1280×900, mobile 390×844 (touch emulation). Languages: English (LTR) and Arabic (RTL).
- **Network disabled**: Google Fonts never loaded, so all screenshots use fallback fonts.
- Every test below was executed against the packaged `app/` folder (hash-identical to the merged tree). Scripts: `evidence/test-scripts/`; raw results: `evidence/test-results/*.json`; screenshots: `evidence/merge-run-screenshots/`.
- Static check also run: `node --check` on all 6 JS files (all OK). This is NOT counted as a runtime test.
- Console errors exclude Google Fonts and the two known missing images `assets/case001/store-product-{a,b}.jpg` (404, pre-existing; shown in-app as "ASSET MISSING").

**Exact steps:** each test's steps are the Playwright code in `evidence/test-scripts/` (test ID → script: S/W → `suite1_journey.py`, G/B/M → `suite2_board.py`, R → `suite3_resources.py`, L → `suite3_lab.py`, T → `suite3_transfer.py`, P → `suite3_p01.py`). Screenshots exist only for the files listed in `evidence/merge-run-screenshots/`.

## Summary
| Category | Result |
|---|---|
| Assertions executed | **234** (6 suites/sections) |
| PASS | **226** |
| FAIL | **8** (all in the P0-1 check; see below) |
| Not tested | see section "Not tested" |

| Suite | PASS | FAIL |
|---|---|---|

| suite1 | 28 | 0 |
| suite2 | 60 | 0 |
| suite3_resources | 32 | 0 |
| suite3_lab | 52 | 0 |
| suite3_transfer | 48 | 0 |
| suite3_p01 | 6 | 8 |

## Implemented vs. tested vs. passed
| Area | Implemented in code | Runtime tested | Outcome |
|---|---|---|---|
| Investigation Resources (inspect/collect/leave/remove, CRD, 0-CRD, persistence, AR, keyboard) | Yes | Desktop EN+AR, mobile EN+AR (core), keyboard (desktop) | PASS (0-CRD case uses SEEDED state) |
| Evidence Board (place, drag mouse/touch, keyboard move, connect, notes, group, persistence, duplicate/self prevention) | Yes | Desktop EN+AR, mobile EN+AR | PASS |
| **Board gate: ≥1 explained connection before Hypothesis** | Yes — **added during this merge** (not in Account 2) | Desktop EN+AR, mobile AR | PASS |
| Intervention Lab (per-option simulation, all steps required, invalidation, stale-result block, 'Other') | Yes | Desktop+mobile, EN+AR | PASS |
| Transfer (probes, inspect-before-apply, no early verdict, booking walk, no invented analytics) | Yes | Desktop+mobile, EN+AR | PASS |
| P0-1: neutral cards before Evaluation, Evidence Review at Evaluation | Yes | Desktop EN+AR | PASS (P1, P1b, P4) |
| P0-1: drawer free of premature judgments | **No** | Tested | **FAIL (P2a, P2)** |
| P0-1: OPEN/CLOSED ticket badges removed | **No** | Tested | **FAIL (P3)** |
| P0-1: hypothesis/support change invalidates downstream state | **No** | Tested | **FAIL (P5)** |
| Full journey Entry → Complete | Yes | 4 environments, real clicks | PASS |

## Failed tests (all genuine; none were fixed — see KNOWN-ISSUES.md)
| ID | What failed | Detail |
|---|---|---|
| P2a | Weight-style wording in a pre-Evaluation drawer | Cart drawer LIMIT text: "A weak clue is still evidence…" (AR equivalent likewise) |
| P2 | LIMIT section visible in all 8 drawers before Evaluation | Account 2 did not implement the drawer change |
| P3 | OPEN/CLOSED status still shown on the 3 ticket drawers | Account 2 did not remove it |
| P5 | Changing hypothesis A→B leaves `interventionSubmitted=true` | Downstream state not invalidated (Evaluation recomputes live from the new hypothesis, but the submission flag persists) |

## Test-design corrections made during this run (transparency)
- Account 2's "M5 mobile-AR touch drag FAIL" was reproduced and traced to the grab point: in RTL the node's × button is top-left, and Account 2 pressed it. Pressing the node title drags correctly (desktop + mobile, AR). Not an app defect.
- My first CRD assertion and one regex (transfer text) were wrong and were corrected before the final run; the corrected assertions are the ones recorded here.

## Not tested (no evidence either way)
- Firefox, Safari/WebKit, real iOS/Android devices, real touch hardware.
- Screen readers, a formal contrast audit, keyboard navigation of the Evidence Review.
- Viewports other than 1280×900 and 390×844 (no 360, 430, tablet).
- Resources on mobile: Leave/Remove/keyboard/0-CRD (those ran on desktop only).
- Keyboard-only operation of Lab and Transfer; Group/Remove on mobile.
- Reset-case flow; loading old saved state (schema migration) with the new gate; reviewing an already-completed case after the gate was added.
- Behaviour with web fonts loaded; the Windows `serve.ps1`; importing into Google AI Studio itself.
- Cases 002–009 (not built, by instruction).

## Full results
| Suite | Test ID | Environment | Test | Result | Actual / detail |
|---|---|---|---|---|---|

| suite1 | S1 | desktop-EN | index.html loads all 4 CSS + 6 JS with HTTP 200 (excluding Google Fonts) | PASS | missing=[]; failed_requests=[] |
| suite1 | S2 | desktop-EN | No console/page errors on first load | PASS | [] |
| suite1 | S3 | desktop-EN | Cache-bust query strings present for modified files (css v8, i18n v12, screens-case v17) | PASS |  |
| suite1 | S4 | page-eval | i18n key parity EN vs AR | PASS | EN=1031 AR=1031 missingInAr=[] missingInEn=[] |
| suite1 | S5 | desktop-EN | Route smoke: 28 routes load without console/page errors | PASS | [] |
| suite1 | S6 | desktop-EN | No horizontal page overflow on any route | PASS | [] |
| suite1 | S7 | desktop-EN | document lang/dir matches language | PASS | ['en', 'ltr'] |
| suite1 | S5 | desktop-AR | Route smoke: 28 routes load without console/page errors | PASS | [] |
| suite1 | S6 | desktop-AR | No horizontal page overflow on any route | PASS | [] |
| suite1 | S7 | desktop-AR | document lang/dir matches language | PASS | ['ar', 'rtl'] |
| suite1 | S5 | mobile-EN | Route smoke: 28 routes load without console/page errors | PASS | [] |
| suite1 | S6 | mobile-EN | No horizontal page overflow on any route | PASS | [] |
| suite1 | S7 | mobile-EN | document lang/dir matches language | PASS | ['en', 'ltr'] |
| suite1 | S5 | mobile-AR | Route smoke: 28 routes load without console/page errors | PASS | [] |
| suite1 | S6 | mobile-AR | No horizontal page overflow on any route | PASS | [] |
| suite1 | S7 | mobile-AR | document lang/dir matches language | PASS | ['ar', 'rtl'] |
| suite1 | W1 | desktop-EN | Full journey Entry→Complete by real clicks reaches every stage in order | PASS | path=['#/case-001', '#/case-001/baseline', '#/case-001/investigation', '#/case-001/hypothesis', '#/case-001/check', '#/case-001/intervention', '#/case-001/evaluation', '#/case-001/feedback', '#/case-001/transfer', '#/case-001/refl |
| suite1 | W2 | desktop-EN | No console/page errors during full journey | PASS | [] |
| suite1 | W3 | desktop-EN | Completion state recorded (transferDone, interventionSubmitted, 8 collected, ≥1 connection) | PASS | collected=8 conns=1 |
| suite1 | W1 | desktop-AR | Full journey Entry→Complete by real clicks reaches every stage in order | PASS | path=['#/case-001', '#/case-001/baseline', '#/case-001/investigation', '#/case-001/hypothesis', '#/case-001/check', '#/case-001/intervention', '#/case-001/evaluation', '#/case-001/feedback', '#/case-001/transfer', '#/case-001/refl |
| suite1 | W2 | desktop-AR | No console/page errors during full journey | PASS | [] |
| suite1 | W3 | desktop-AR | Completion state recorded (transferDone, interventionSubmitted, 8 collected, ≥1 connection) | PASS | collected=8 conns=1 |
| suite1 | W1 | mobile-EN | Full journey Entry→Complete by real clicks reaches every stage in order | PASS | path=['#/case-001', '#/case-001/baseline', '#/case-001/investigation', '#/case-001/hypothesis', '#/case-001/check', '#/case-001/intervention', '#/case-001/evaluation', '#/case-001/feedback', '#/case-001/transfer', '#/case-001/refl |
| suite1 | W2 | mobile-EN | No console/page errors during full journey | PASS | [] |
| suite1 | W3 | mobile-EN | Completion state recorded (transferDone, interventionSubmitted, 8 collected, ≥1 connection) | PASS | collected=8 conns=1 |
| suite1 | W1 | mobile-AR | Full journey Entry→Complete by real clicks reaches every stage in order | PASS | path=['#/case-001', '#/case-001/baseline', '#/case-001/investigation', '#/case-001/hypothesis', '#/case-001/check', '#/case-001/intervention', '#/case-001/evaluation', '#/case-001/feedback', '#/case-001/transfer', '#/case-001/refl |
| suite1 | W2 | mobile-AR | No console/page errors during full journey | PASS | [] |
| suite1 | W3 | mobile-AR | Completion state recorded (transferDone, interventionSubmitted, 8 collected, ≥1 connection) | PASS | collected=8 conns=1 |
| suite2 | G1 | desktop-EN | Board 'Continue to Hypothesis' with 8 placed and 0 connections is blocked (stays on board, reason shown) | PASS | To continue: connect at least two pieces of evidence and write a note explaining why they belong together. |
| suite2 | G1b | desktop-EN | Status line shows the unmet requirement before any connection | PASS | To continue: connect at least two pieces of evidence and write a note explaining why they belong together. |
| suite2 | G2 | desktop-EN | A connection with an EMPTY note does not satisfy the requirement | PASS | [{'a': 'ev-summary', 'b': 'ev-analytics', 'note': ''}] |
| suite2 | G3a | desktop-EN | Whitespace-only note does not satisfy | PASS |  |
| suite2 | G3b | desktop-EN | 2-character note does not satisfy (MIN_CONN_NOTE=3) | PASS |  |
| suite2 | G4a | desktop-EN | Status line updates live (no reload) when a valid note is typed | PASS | Requirement met: at least one connection with an explanatory note. |
| suite2 | G8 | desktop-EN | Requirement stays met after reload (persistence) | PASS |  |
| suite2 | G4 | desktop-EN | Explained connection satisfies: Continue reaches Hypothesis | PASS |  |
| suite2 | G6 | desktop-EN | Removing a node of the connection removes the link and un-satisfies the requirement | PASS |  |
| suite2 | G5 | desktop-EN | Direct URL to Hypothesis without an explained connection shows a gate (no hypothesis picker) | PASS |  evaluates alignment — not whether you guessed a hidden answer.  Back to the board first: connect two pieces of evidence and explain the connection before forming a hypothesis.  BACK TO EVIDENCE BOARD |
| suite2 | G7a | desktop-EN | Requirement met again after re-adding | PASS |  |
| suite2 | G7 | desktop-EN | Clearing the note un-satisfies the requirement immediately | PASS |  |
| suite2 | G10 | desktop-EN | Connect and explain using keyboard only satisfies the requirement | PASS | [{'a': 'ev-cart', 'b': 'ev-checkout', 'note': 'keyboard note'}] |
| suite2 | G11 | desktop-EN | No console errors in gate tests | PASS | [] |
| suite2 | G1-AR | desktop-AR | Blocked with 0 connections; reason shown in Arabic | PASS | للمتابعة: اربط بين دليلين على الأقل، واكتب ملاحظة تشرح سبب ارتباطهما. |
| suite2 | G4-AR | desktop-AR | Arabic-language note satisfies requirement; status line in Arabic | PASS | تم استيفاء الشرط: لديك رابط واحد على الأقل مع ملاحظة تفسيرية. |
| suite2 | G4b-AR | desktop-AR | Continue reaches Hypothesis | PASS |  |
| suite2 | G5-AR | desktop-AR | Direct URL gate shown in Arabic | PASS |  |
| suite2 | G11 | desktop-AR | No console errors in gate tests | PASS | [] |
| suite2 | G1-AR | mobile-AR | Blocked with 0 connections; reason shown in Arabic | PASS | للمتابعة: اربط بين دليلين على الأقل، واكتب ملاحظة تشرح سبب ارتباطهما. |
| suite2 | G4-AR | mobile-AR | Arabic-language note satisfies requirement; status line in Arabic | PASS | تم استيفاء الشرط: لديك رابط واحد على الأقل مع ملاحظة تفسيرية. |
| suite2 | G4b-AR | mobile-AR | Continue reaches Hypothesis | PASS |  |
| suite2 | G5-AR | mobile-AR | Direct URL gate shown in Arabic | PASS |  |
| suite2 | G11 | mobile-AR | No console errors in gate tests | PASS | [] |
| suite2 | B1 | desktop-EN | Place 8 evidence items on the board via button | PASS |  |
| suite2 | B2 | desktop-EN | Mouse drag moves a node and persists the position | PASS | {'x': 4, 'y': 8}->{'x': 18.7, 'y': 33.3} |
| suite2 | B3 | desktop-EN | Keyboard arrows move a focused node | PASS |  |
| suite2 | B4 | desktop-EN | Connect two nodes (mouse) creates one connection | PASS |  |
| suite2 | B5 | desktop-EN | Connection note is saved | PASS |  |
| suite2 | B6 | desktop-EN | Self-link and duplicate (either direction) links are prevented | PASS | 1 |
| suite2 | B7 | desktop-EN | Create a named group of two nodes | PASS | [{'name': 'Late cost', 'items': ['ev-analytics', 'ev-feedback']}] |
| suite2 | B8 | desktop-EN | Positions, connection, note, group and placement persist after reload | PASS |  |
| suite2 | B9 | desktop-EN | Removing a node removes its connection and dissolves a 2-item group | PASS | conns=0 groups=[] |
| suite2 | B10 | desktop-EN | No console errors on desktop board | PASS | [] |
| suite2 | B1 | desktop-AR | Place 8 evidence items on the board via button | PASS |  |
| suite2 | B2 | desktop-AR | Mouse drag moves a node and persists the position | PASS | {'x': 4, 'y': 8}->{'x': 18.7, 'y': 33.3} |
| suite2 | B3 | desktop-AR | Keyboard arrows move a focused node | PASS |  |
| suite2 | B4 | desktop-AR | Connect two nodes (mouse) creates one connection | PASS |  |
| suite2 | B5 | desktop-AR | Connection note is saved | PASS |  |
| suite2 | B6 | desktop-AR | Self-link and duplicate (either direction) links are prevented | PASS | 1 |
| suite2 | B7 | desktop-AR | Create a named group of two nodes | PASS | [{'name': 'Late cost', 'items': ['ev-analytics', 'ev-feedback']}] |
| suite2 | B8 | desktop-AR | Positions, connection, note, group and placement persist after reload | PASS |  |
| suite2 | B9 | desktop-AR | Removing a node removes its connection and dissolves a 2-item group | PASS | conns=0 groups=[] |
| suite2 | B10 | desktop-AR | No console errors on desktop board | PASS | [] |
| suite2 | M1 | mobile-EN | Place 8 by tap | PASS |  |
| suite2 | M2 | mobile-EN | Default node positions do not overlap | PASS | overlaps=0 |
| suite2 | M3 | mobile-EN | Nodes stay inside the canvas horizontally | PASS | outside=0 |
| suite2 | M4 | mobile-EN | No horizontal page overflow | PASS |  |
| suite2 | M5 | mobile-EN | Touch drag moves a node | PASS | {'x': 4, 'y': 3}->{'x': 4.59, 'y': 9.54} |
| suite2 | M6 | mobile-EN | Connect two nodes by tap | PASS |  |
| suite2 | M7 | mobile-EN | Gate status satisfied after note typed on mobile | PASS | Requirement met: at least one connection with an explanatory note. |
| suite2 | M8 | mobile-EN | No console errors on mobile board | PASS | [] |
| suite2 | M1 | mobile-AR | Place 8 by tap | PASS |  |
| suite2 | M2 | mobile-AR | Default node positions do not overlap | PASS | overlaps=0 |
| suite2 | M3 | mobile-AR | Nodes stay inside the canvas horizontally | PASS | outside=0 |
| suite2 | M4 | mobile-AR | No horizontal page overflow | PASS |  |
| suite2 | M5 | mobile-AR | Touch drag moves a node | PASS | {'x': 4, 'y': 3}->{'x': 4.59, 'y': 9.54} |
| suite2 | M6 | mobile-AR | Connect two nodes by tap | PASS |  |
| suite2 | M7 | mobile-AR | Gate status satisfied after note typed on mobile | PASS | تم استيفاء الشرط: لديك رابط واحد على الأقل مع ملاحظة تفسيرية. |
| suite2 | M8 | mobile-AR | No console errors on mobile board | PASS | [] |
| suite3_resources | R1 | desktop-EN | Inspect + collect all 8 artifacts across 5 locations | PASS | ['ev-cart', 'rh-ui', 'ev-checkout', 'ev-summary', 'ev-analytics', 'ev-feedback', 'rh-typography', 'rh-visual'] |
| suite3_resources | R2 | desktop-EN | CRD 3→0: 3 sources (purchase path, analytics, feedback) each charged exactly once; revisiting cart/checkout/summary is free | PASS | CRD read after opening each location=[('cart', 2), ('checkout', 2), ('summary', 2), ('analytics', 1), ('feedback', 0)]; the purchase path (cart/checkout/summary) is ONE source charged once; final=0 |
| suite3_resources | R2b | desktop-EN | Re-inspecting an already-opened source is free | PASS |  |
| suite3_resources | R6 | desktop-EN | Collected items, CRD and inspected sources persist after reload | PASS |  |
| suite3_resources | R7 | desktop-EN | Drawer content localised (AR contains Arabic; EN has no Arabic) and no 'undefined' | PASS | INSPECTION × Ticket — final price T-01 OPEN Final price was  |
| suite3_resources | R9 | desktop-EN | No console errors in resources flow | PASS | [] |
| suite3_resources | R1 | desktop-AR | Inspect + collect all 8 artifacts across 5 locations | PASS | ['ev-cart', 'rh-ui', 'ev-checkout', 'ev-summary', 'ev-analytics', 'ev-feedback', 'rh-typography', 'rh-visual'] |
| suite3_resources | R2 | desktop-AR | CRD 3→0: 3 sources (purchase path, analytics, feedback) each charged exactly once; revisiting cart/checkout/summary is free | PASS | CRD read after opening each location=[('cart', 2), ('checkout', 2), ('summary', 2), ('analytics', 1), ('feedback', 0)]; the purchase path (cart/checkout/summary) is ONE source charged once; final=0 |
| suite3_resources | R2b | desktop-AR | Re-inspecting an already-opened source is free | PASS |  |
| suite3_resources | R6 | desktop-AR | Collected items, CRD and inspected sources persist after reload | PASS |  |
| suite3_resources | R7 | desktop-AR | Drawer content localised (AR contains Arabic; EN has no Arabic) and no 'undefined' | PASS | لوحة الفحص × تذكرة — السعر النهائي T-01 مفتوحة السعر النهائي |
| suite3_resources | R9 | desktop-AR | No console errors in resources flow | PASS | [] |
| suite3_resources | R1 | mobile-EN | Inspect + collect all 8 artifacts across 5 locations | PASS | ['ev-cart', 'rh-ui', 'ev-checkout', 'ev-summary', 'ev-analytics', 'ev-feedback', 'rh-typography', 'rh-visual'] |
| suite3_resources | R2 | mobile-EN | CRD 3→0: 3 sources (purchase path, analytics, feedback) each charged exactly once; revisiting cart/checkout/summary is free | PASS | CRD read after opening each location=[('cart', 2), ('checkout', 2), ('summary', 2), ('analytics', 1), ('feedback', 0)]; the purchase path (cart/checkout/summary) is ONE source charged once; final=0 |
| suite3_resources | R2b | mobile-EN | Re-inspecting an already-opened source is free | PASS |  |
| suite3_resources | R6 | mobile-EN | Collected items, CRD and inspected sources persist after reload | PASS |  |
| suite3_resources | R7 | mobile-EN | Drawer content localised (AR contains Arabic; EN has no Arabic) and no 'undefined' | PASS | INSPECTION × Ticket — final price T-01 OPEN Final price was  |
| suite3_resources | R9 | mobile-EN | No console errors in resources flow | PASS | [] |
| suite3_resources | R1 | mobile-AR | Inspect + collect all 8 artifacts across 5 locations | PASS | ['ev-cart', 'rh-ui', 'ev-checkout', 'ev-summary', 'ev-analytics', 'ev-feedback', 'rh-typography', 'rh-visual'] |
| suite3_resources | R2 | mobile-AR | CRD 3→0: 3 sources (purchase path, analytics, feedback) each charged exactly once; revisiting cart/checkout/summary is free | PASS | CRD read after opening each location=[('cart', 2), ('checkout', 2), ('summary', 2), ('analytics', 1), ('feedback', 0)]; the purchase path (cart/checkout/summary) is ONE source charged once; final=0 |
| suite3_resources | R2b | mobile-AR | Re-inspecting an already-opened source is free | PASS |  |
| suite3_resources | R6 | mobile-AR | Collected items, CRD and inspected sources persist after reload | PASS |  |
| suite3_resources | R7 | mobile-AR | Drawer content localised (AR contains Arabic; EN has no Arabic) and no 'undefined' | PASS | لوحة الفحص × تذكرة — السعر النهائي T-01 مفتوحة السعر النهائي |
| suite3_resources | R9 | mobile-AR | No console errors in resources flow | PASS | [] |
| suite3_resources | R4 | desktop-EN | Leave: item recorded as dismissed and not collected | PASS | dismissed=['rh-typography'] |
| suite3_resources | R5 | desktop-EN | Remove from inventory deletes item, its board placement and its connections | PASS | collected=[] placed=[] |
| suite3_resources | R8 | desktop-EN | Keyboard-only: open artifact (Enter), collect (Enter), close (Esc) | PASS |  |
| suite3_resources | R3 | desktop-EN | 0 CRD (SEEDED state): uninspected paid source is not opened/charged; Board and Hypothesis routes remain reachable ('credits constrain discovery, not reasoning') | PASS | inspectedSources={} crd=0 |
| suite3_resources | R4 | desktop-AR | Leave: item recorded as dismissed and not collected | PASS | dismissed=['rh-typography'] |
| suite3_resources | R5 | desktop-AR | Remove from inventory deletes item, its board placement and its connections | PASS | collected=[] placed=[] |
| suite3_resources | R8 | desktop-AR | Keyboard-only: open artifact (Enter), collect (Enter), close (Esc) | PASS |  |
| suite3_resources | R3 | desktop-AR | 0 CRD (SEEDED state): uninspected paid source is not opened/charged; Board and Hypothesis routes remain reachable ('credits constrain discovery, not reasoning') | PASS | inspectedSources={} crd=0 |
| suite3_lab | L1 | desktop-EN | Submit with no selection is blocked | PASS |  |
| suite3_lab | L8 | desktop-EN | Simulation output differs per selected intervention (4 variants → 4 distinct views) | PASS | distinct=4 |
| suite3_lab | L2 | desktop-EN | Jumping straight to the last step does not count as tested | PASS | ['store', 'summary'] |
| suite3_lab | L3 | desktop-EN | Submit is blocked until every step of the variant is inspected | PASS |  |
| suite3_lab | L4 | desktop-EN | Tested only after every step viewed | PASS |  |
| suite3_lab | L5 | desktop-EN | Submit accepted after full inspection → Evaluation | PASS | #/case-001/evaluation |
| suite3_lab | L6 | desktop-EN | Changing the intervention invalidates tested, visited steps and submission | PASS | (only the newly rendered first step may be marked visited) submitted=False tested=False visited=['store'] |
| suite3_lab | L7 | desktop-EN | Stale result cannot reach Evaluation after the change (gate shown, no Evidence Review/dimensions) | PASS |  |
| suite3_lab | L7-Feedback | desktop-EN | Feedback does not present a stale evaluation after the change | PASS | → back to evaluation  case #001 surprise cost real evidence case difficulty 2 ·  |
| suite3_lab | L7-Summary | desktop-EN | Summary does not present a stale evaluation after the change | PASS | → back to transfer  case #001 surprise cost real evidence case difficulty 2 · ca |
| suite3_lab | L7-Complete | desktop-EN | Complete does not present a stale evaluation after the change | PASS | → back to summary  case #001 surprise cost real evidence case difficulty 2 · cal |
| suite3_lab | L9 | desktop-EN | 'Other' option behaviour unchanged: selectable, shows the existing note, adds no new simulation mechanic (same step count as baseline) | PASS |  |
| suite3_lab | L10 | desktop-EN | No console errors in Lab flow | PASS | [] |
| suite3_lab | L1 | desktop-AR | Submit with no selection is blocked | PASS |  |
| suite3_lab | L8 | desktop-AR | Simulation output differs per selected intervention (4 variants → 4 distinct views) | PASS | distinct=4 |
| suite3_lab | L2 | desktop-AR | Jumping straight to the last step does not count as tested | PASS | ['store', 'summary'] |
| suite3_lab | L3 | desktop-AR | Submit is blocked until every step of the variant is inspected | PASS |  |
| suite3_lab | L4 | desktop-AR | Tested only after every step viewed | PASS |  |
| suite3_lab | L5 | desktop-AR | Submit accepted after full inspection → Evaluation | PASS | #/case-001/evaluation |
| suite3_lab | L6 | desktop-AR | Changing the intervention invalidates tested, visited steps and submission | PASS | (only the newly rendered first step may be marked visited) submitted=False tested=False visited=['store'] |
| suite3_lab | L7 | desktop-AR | Stale result cannot reach Evaluation after the change (gate shown, no Evidence Review/dimensions) | PASS |  |
| suite3_lab | L7-Feedback | desktop-AR | Feedback does not present a stale evaluation after the change | PASS | → عودة إلى التقييم  القضية #001 التكلفة المفاجئة قضية أدلة حقيقية الصعوبة 2 · تأ |
| suite3_lab | L7-Summary | desktop-AR | Summary does not present a stale evaluation after the change | PASS | → عودة إلى النقل  القضية #001 التكلفة المفاجئة قضية أدلة حقيقية الصعوبة 2 · تأسي |
| suite3_lab | L7-Complete | desktop-AR | Complete does not present a stale evaluation after the change | PASS | → عودة إلى الملخص  القضية #001 التكلفة المفاجئة قضية أدلة حقيقية الصعوبة 2 · تأس |
| suite3_lab | L9 | desktop-AR | 'Other' option behaviour unchanged: selectable, shows the existing note, adds no new simulation mechanic (same step count as baseline) | PASS |  |
| suite3_lab | L10 | desktop-AR | No console errors in Lab flow | PASS | [] |
| suite3_lab | L1 | mobile-EN | Submit with no selection is blocked | PASS |  |
| suite3_lab | L8 | mobile-EN | Simulation output differs per selected intervention (4 variants → 4 distinct views) | PASS | distinct=4 |
| suite3_lab | L2 | mobile-EN | Jumping straight to the last step does not count as tested | PASS | ['store', 'summary'] |
| suite3_lab | L3 | mobile-EN | Submit is blocked until every step of the variant is inspected | PASS |  |
| suite3_lab | L4 | mobile-EN | Tested only after every step viewed | PASS |  |
| suite3_lab | L5 | mobile-EN | Submit accepted after full inspection → Evaluation | PASS | #/case-001/evaluation |
| suite3_lab | L6 | mobile-EN | Changing the intervention invalidates tested, visited steps and submission | PASS | (only the newly rendered first step may be marked visited) submitted=False tested=False visited=['store'] |
| suite3_lab | L7 | mobile-EN | Stale result cannot reach Evaluation after the change (gate shown, no Evidence Review/dimensions) | PASS |  |
| suite3_lab | L7-Feedback | mobile-EN | Feedback does not present a stale evaluation after the change | PASS | → back to evaluation  case #001 surprise cost real evidence case difficulty 2 ·  |
| suite3_lab | L7-Summary | mobile-EN | Summary does not present a stale evaluation after the change | PASS | → back to transfer  case #001 surprise cost real evidence case difficulty 2 · ca |
| suite3_lab | L7-Complete | mobile-EN | Complete does not present a stale evaluation after the change | PASS | → back to summary  case #001 surprise cost real evidence case difficulty 2 · cal |
| suite3_lab | L9 | mobile-EN | 'Other' option behaviour unchanged: selectable, shows the existing note, adds no new simulation mechanic (same step count as baseline) | PASS |  |
| suite3_lab | L10 | mobile-EN | No console errors in Lab flow | PASS | [] |
| suite3_lab | L1 | mobile-AR | Submit with no selection is blocked | PASS |  |
| suite3_lab | L8 | mobile-AR | Simulation output differs per selected intervention (4 variants → 4 distinct views) | PASS | distinct=4 |
| suite3_lab | L2 | mobile-AR | Jumping straight to the last step does not count as tested | PASS | ['store', 'summary'] |
| suite3_lab | L3 | mobile-AR | Submit is blocked until every step of the variant is inspected | PASS |  |
| suite3_lab | L4 | mobile-AR | Tested only after every step viewed | PASS |  |
| suite3_lab | L5 | mobile-AR | Submit accepted after full inspection → Evaluation | PASS | #/case-001/evaluation |
| suite3_lab | L6 | mobile-AR | Changing the intervention invalidates tested, visited steps and submission | PASS | (only the newly rendered first step may be marked visited) submitted=False tested=False visited=['store'] |
| suite3_lab | L7 | mobile-AR | Stale result cannot reach Evaluation after the change (gate shown, no Evidence Review/dimensions) | PASS |  |
| suite3_lab | L7-Feedback | mobile-AR | Feedback does not present a stale evaluation after the change | PASS | → عودة إلى التقييم  القضية #001 التكلفة المفاجئة قضية أدلة حقيقية الصعوبة 2 · تأ |
| suite3_lab | L7-Summary | mobile-AR | Summary does not present a stale evaluation after the change | PASS | → عودة إلى النقل  القضية #001 التكلفة المفاجئة قضية أدلة حقيقية الصعوبة 2 · تأسي |
| suite3_lab | L7-Complete | mobile-AR | Complete does not present a stale evaluation after the change | PASS | → عودة إلى الملخص  القضية #001 التكلفة المفاجئة قضية أدلة حقيقية الصعوبة 2 · تأس |
| suite3_lab | L9 | mobile-AR | 'Other' option behaviour unchanged: selectable, shows the existing note, adds no new simulation mechanic (same step count as baseline) | PASS |  |
| suite3_lab | L10 | mobile-AR | No console errors in Lab flow | PASS | [] |
| suite3_transfer | T1 | desktop-EN | Applying the earlier fix is locked before any evidence is inspected | PASS |  |
| suite3_transfer | T2 | desktop-EN | Gate hint is shown | PASS |  |
| suite3_transfer | T3 | desktop-EN | 'Nothing — apply the previous solution' does not unlock | PASS |  |
| suite3_transfer | T4 | desktop-EN | Selecting evidence creates inspectable probe cards | PASS | WHAT THE SIMULATION SHOWS  The scenario states that booking completion drops at the payment step. No rate, sample size,  |
| suite3_transfer | T5 | desktop-EN | Fix toggle unlocks after inspecting real evidence | PASS |  |
| suite3_transfer | T6 | desktop-EN | Breakdown probe uses only fixture figures ($240/$36/$276) | PASS | At payment: room $240.00 + resort fee $36.00 = $276.00 due. |
| suite3_transfer | T7 | desktop-EN | No green 'success' verdict before submission | PASS |  |
| suite3_transfer | T8 | desktop-EN | Submit blocked until the booking flow is fully inspected | PASS |  |
| suite3_transfer | T9 | desktop-EN | Submit accepted after evidence inspection + full booking walk | PASS |  |
| suite3_transfer | T10 | desktop-EN | Probes persist after reload | PASS |  |
| suite3_transfer | T11 | desktop-EN | No invented analytics: transfer text contains no invented percentage or n= figures (disclaimers such as 'no sample size is supplied' are allowed) | PASS |  |
| suite3_transfer | T12 | desktop-EN | No console errors in Transfer flow | PASS | [] |
| suite3_transfer | T1 | desktop-AR | Applying the earlier fix is locked before any evidence is inspected | PASS |  |
| suite3_transfer | T2 | desktop-AR | Gate hint is shown | PASS |  |
| suite3_transfer | T3 | desktop-AR | 'Nothing — apply the previous solution' does not unlock | PASS |  |
| suite3_transfer | T4 | desktop-AR | Selecting evidence creates inspectable probe cards | PASS | ما تعرضه المحاكاة  ينص السيناريو على أن إكمال الحجز ينخفض عند خطوة الدفع. لا يوجد معدل ولا حجم عينة ولا بيانات.  لا توجد |
| suite3_transfer | T5 | desktop-AR | Fix toggle unlocks after inspecting real evidence | PASS |  |
| suite3_transfer | T6 | desktop-AR | Breakdown probe uses only fixture figures ($240/$36/$276) | PASS | عند الدفع: الغرفة $240.00 + رسوم المنتجع $36.00 = $276.00 مستحق. |
| suite3_transfer | T7 | desktop-AR | No green 'success' verdict before submission | PASS |  |
| suite3_transfer | T8 | desktop-AR | Submit blocked until the booking flow is fully inspected | PASS |  |
| suite3_transfer | T9 | desktop-AR | Submit accepted after evidence inspection + full booking walk | PASS |  |
| suite3_transfer | T10 | desktop-AR | Probes persist after reload | PASS |  |
| suite3_transfer | T11 | desktop-AR | No invented analytics: transfer text contains no invented percentage or n= figures (disclaimers such as 'no sample size is supplied' are allowed) | PASS |  |
| suite3_transfer | T12 | desktop-AR | No console errors in Transfer flow | PASS | [] |
| suite3_transfer | T1 | mobile-EN | Applying the earlier fix is locked before any evidence is inspected | PASS |  |
| suite3_transfer | T2 | mobile-EN | Gate hint is shown | PASS |  |
| suite3_transfer | T3 | mobile-EN | 'Nothing — apply the previous solution' does not unlock | PASS |  |
| suite3_transfer | T4 | mobile-EN | Selecting evidence creates inspectable probe cards | PASS | WHAT THE SIMULATION SHOWS  The scenario states that booking completion drops at the payment step. No rate, sample size,  |
| suite3_transfer | T5 | mobile-EN | Fix toggle unlocks after inspecting real evidence | PASS |  |
| suite3_transfer | T6 | mobile-EN | Breakdown probe uses only fixture figures ($240/$36/$276) | PASS | At payment: room $240.00 + resort fee $36.00 = $276.00 due. |
| suite3_transfer | T7 | mobile-EN | No green 'success' verdict before submission | PASS |  |
| suite3_transfer | T8 | mobile-EN | Submit blocked until the booking flow is fully inspected | PASS |  |
| suite3_transfer | T9 | mobile-EN | Submit accepted after evidence inspection + full booking walk | PASS |  |
| suite3_transfer | T10 | mobile-EN | Probes persist after reload | PASS |  |
| suite3_transfer | T11 | mobile-EN | No invented analytics: transfer text contains no invented percentage or n= figures (disclaimers such as 'no sample size is supplied' are allowed) | PASS |  |
| suite3_transfer | T12 | mobile-EN | No console errors in Transfer flow | PASS | [] |
| suite3_transfer | T1 | mobile-AR | Applying the earlier fix is locked before any evidence is inspected | PASS |  |
| suite3_transfer | T2 | mobile-AR | Gate hint is shown | PASS |  |
| suite3_transfer | T3 | mobile-AR | 'Nothing — apply the previous solution' does not unlock | PASS |  |
| suite3_transfer | T4 | mobile-AR | Selecting evidence creates inspectable probe cards | PASS | ما تعرضه المحاكاة  ينص السيناريو على أن إكمال الحجز ينخفض عند خطوة الدفع. لا يوجد معدل ولا حجم عينة ولا بيانات.  لا توجد |
| suite3_transfer | T5 | mobile-AR | Fix toggle unlocks after inspecting real evidence | PASS |  |
| suite3_transfer | T6 | mobile-AR | Breakdown probe uses only fixture figures ($240/$36/$276) | PASS | عند الدفع: الغرفة $240.00 + رسوم المنتجع $36.00 = $276.00 مستحق. |
| suite3_transfer | T7 | mobile-AR | No green 'success' verdict before submission | PASS |  |
| suite3_transfer | T8 | mobile-AR | Submit blocked until the booking flow is fully inspected | PASS |  |
| suite3_transfer | T9 | mobile-AR | Submit accepted after evidence inspection + full booking walk | PASS |  |
| suite3_transfer | T10 | mobile-AR | Probes persist after reload | PASS |  |
| suite3_transfer | T11 | mobile-AR | No invented analytics: transfer text contains no invented percentage or n= figures (disclaimers such as 'no sample size is supplied' are allowed) | PASS |  |
| suite3_transfer | T12 | mobile-AR | No console errors in Transfer flow | PASS | [] |
| suite3_p01 | P1 | desktop-EN | No STRONG/MODERATE/WEAK/NOT-RELEVANT wording on pre-Evaluation screens (page body, drawer closed) | PASS | [] |
| suite3_p01 | P1b | desktop-EN | No weight badges on tray items or board nodes before Evaluation | PASS | 0 |
| suite3_p01 | P2a | desktop-EN | Drawer contains no weight words (STRONG/MODERATE/WEAK/NOT RELEVANT) before Evaluation | FAIL | ['art-cart'] |
| suite3_p01 | P2 | desktop-EN | Drawer shows no relevance-judging LIMIT / investigator-note section before Evaluation | FAIL | drawers still showing a LIMIT section: ['art-cart', 'art-checkout-ui', 'art-checkout-final', 'art-summary-total', 'art-analytics-drop', 'art-feedback-price', 'art-feedback-type', 'art-feedback-visual'] |
| suite3_p01 | P3 | desktop-EN | OPEN/CLOSED ticket status badges absent | FAIL | drawers still showing status: ['art-feedback-price', 'art-feedback-type', 'art-feedback-visual'] |
| suite3_p01 | P4 | desktop-EN | Evidence Review appears only at Evaluation and lists 8 reviewed items with text+symbol tags | PASS | cards=8 |
| suite3_p01 | P5 | desktop-EN | Changing the hypothesis invalidates dependent downstream submission/evaluation state | FAIL | after hypothesis A→B: interventionSubmitted=True; evaluation still shown=True |
| suite3_p01 | P1 | desktop-AR | No STRONG/MODERATE/WEAK/NOT-RELEVANT wording on pre-Evaluation screens (page body, drawer closed) | PASS | [] |
| suite3_p01 | P1b | desktop-AR | No weight badges on tray items or board nodes before Evaluation | PASS | 0 |
| suite3_p01 | P2a | desktop-AR | Drawer contains no weight words (STRONG/MODERATE/WEAK/NOT RELEVANT) before Evaluation | FAIL | ['art-cart'] |
| suite3_p01 | P2 | desktop-AR | Drawer shows no relevance-judging LIMIT / investigator-note section before Evaluation | FAIL | drawers still showing a LIMIT section: ['art-cart', 'art-checkout-ui', 'art-checkout-final', 'art-summary-total', 'art-analytics-drop', 'art-feedback-price', 'art-feedback-type', 'art-feedback-visual'] |
| suite3_p01 | P3 | desktop-AR | OPEN/CLOSED ticket status badges absent | FAIL | drawers still showing status: ['art-feedback-price', 'art-feedback-type', 'art-feedback-visual'] |
| suite3_p01 | P4 | desktop-AR | Evidence Review appears only at Evaluation and lists 8 reviewed items with text+symbol tags | PASS | cards=8 |
| suite3_p01 | P5 | desktop-AR | Changing the hypothesis invalidates dependent downstream submission/evaluation state | FAIL | after hypothesis A→B: interventionSubmitted=True; evaluation still shown=False |
