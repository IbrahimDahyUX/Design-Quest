# INTERACTION TEST REPORT — Case 001 (four areas)
Environment: headless Chromium 157 (Playwright 1.63), app served by `python -m http.server`, guest session, desktop 1280×900 and mobile 390×844 (touch emulation). Network disabled: Google Fonts did not load (fallback fonts in all screenshots). **Chromium only. No real devices. No other browsers.**
Code under test: the *final* tree (phase3.css v7, i18n.js v11, screens-case.js v16). Scripts: `test-scripts/`. Raw output: `test-logs/`.
Rule: PASS below means an assertion in a script executed and held. Anything else is listed as NOT RUN.

## A. Initial audit (code reading, done before any change)
- Resources: implemented (hotspot → drawer → Collect/Leave/Remove, CRD charged per source, persistence, Esc).
- Board: implemented (Move/Connect/Group, pointer + keyboard + tap-to-place, connection notes, persistence). Gap: can continue to Hypothesis with 1 piece of evidence and 0 connections.
- Lab: simulation changes per option; gaps: "other" has no simulation; clicking the last step counted as "tested"; submission never cleared (A10).
- Transfer: stated-intent quiz; scenario text already hands over the abandonment fact; fix toggle applied the fix and showed a green verdict; evidence "options" were claims, not inspections.

## B. Changes made (closure delta; see diffs/closure-delta_*.diff)
1. Board tray: `position: sticky` made the inventory slide over Connections/Groups, leaving the last items unclickable. → `.boardside .traypanel {position: static}` (phase3.css).
2. Board default placement: 27% column stride with 210px nodes overlapped. → 3 cols/32% stride (desktop), 2 cols + node width 44% + canvas min-height 640 (viewport <760px).
3. Lab: `interventionTested` only after every step of the chosen variant is viewed (`s.interventionVisited`); changing the option resets visited/tested **and** `interventionSubmitted` (A10).
4. Transfer: baseline credit only after every step of the unchanged booking is viewed (`s.transferVisited`); evidence chips now open "WHAT THE SIMULATION SHOWS" probe cards (EN+AR, text derived only from the approved scenario sentence and the fixture numbers $240/$36/$276); fix toggle disabled until ≥1 real evidence item (not "none") is selected; green verdict only after submit.

## C. Executed tests and actual results (final code)
### Resources — `T-resources-journey.log` (smoke, NO assertions)
Desktop EN: opened and collected all 8 artifacts across 5 locations; CRD went 3→0 (charged once per source: summary, analytics, feedback); 8 collected ids; 0 console errors. **This script prints state; it does not assert. I am not recording a PASS count for it.**

### Board — desktop EN — `T-board-desktop-en.log`: 9/9 PASS
B1 place 8 by button · B2 mouse drag moves + persists · B3 keyboard arrows move · B4 connect two nodes · B5 connection note saved · B6 no self/duplicate links · B7 create group · B8 persists after reload · B9 removing a node removes its connection and dissolves a 2-item group.

### Board — mobile — `T-board-mobile-en-ar.log`
EN: M1–M6 6/6 PASS (place by tap, no overlap, nodes inside canvas, no horizontal overflow, touch drag moves node, connect by tap).
AR: M1, M2, M3, M4, M6 PASS; **M5 FAIL — touch drag does not change the node position** (events fire: pointerdown, touchstart, 6× pointermove, pointerup; stored position stays {x:4,y:3}). Root cause not found.

### Intervention Lab — desktop EN — `T-lab-desktop-en.log`: 7/7 PASS
L1 submit blocked with no selection · (info) each option's readout printed · L2 jumping to the last step does not count as tested · L3 submit blocked until all steps viewed · L4 tested after all steps · L5 submit accepted → Evaluation · L6 changing the option clears submission (A10) · L7 Evaluation blocked after change.

### Transfer — desktop EN and AR — `T-transfer-desktop-en-ar.log`: 10/10 PASS in each language
T1 toggle locked · T2 hint shown · T3 "none" does not unlock · T4 probes limited to script/fixture facts · T5 unlock after inspecting · T6 fixture numbers · T7 no green verdict before submit · T8 submit blocked until booking walked · T9 submit accepted · T10 probes persist after reload.
Text of T4/T6 was read; RTL visual checked on `screenshots/tr-ar.png` only (one screenshot).

### Route smoke — `T-route-smoke-en-ar.log`
11 routes × (EN, AR) after a seeded journey: every hash loaded, 0 console/page errors. **This proves routes load without errors, not that each screen shows correct content** (reflection/summary/complete returned short text, consistent with a gate screen; not inspected).

## D. Per-area verdict
| Area | Verdict | Basis |
|---|---|---|
| Investigation Resources | **PARTIAL** (functional, under-tested) | Smoke only; Leave/Remove/reload/AR/mobile/keyboard not executed |
| Evidence Board | **PARTIAL** | Desktop EN 9/9, mobile EN 6/6; mobile AR touch-drag FAIL; AR desktop not run |
| Intervention Lab | **PARTIAL** | Desktop EN 7/7; AR and mobile not run; "other" has no simulation |
| Transfer | **PARTIAL** | Desktop EN+AR 10/10; mobile not run; design needs your approval; strawman approach options remain |
None of the four is marked PASS: the brief required EN/AR × desktop/mobile and that matrix was not completed.
