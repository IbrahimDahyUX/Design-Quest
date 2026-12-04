# PROJECT-HANDOFF — Design Quest

_Single persistent handoff file. Update after every session. Last updated: 2026-12-04._

## 1. Current project status
- Static vanilla-JS app (no build), Arabic-first, EN/AR with real RTL/LTR. **Only Case 001 is implemented.** Cases 002–009 exist only as scripts in `docs/FINAL CASE SCRIPT.docx`; no production work on them.
- Entry: `app/index.html` → `js/main.js` (hash routes, state in `localStorage`). Run: `cd app && python3 -m http.server 4173` (never `file://`).
- **Case 001 is NOT visually or experientially complete and is not user-approved.** The P0-1 bug fixes below are only the immediate task.

## 2. Last completed milestone
- Repository organization: merged to `main` via PR #1 (merge commit `6f71256`; `app/` unchanged).
- P0-1 defect fixes: **implemented and runtime-tested on branch `fix/case001-p01-defects`; pending owner review/merge** (PR below).

## 3. GitHub state
- `main` = `6f7125663524fa3d0492166c06b480344eebbb08`. Fix branch `fix/case001-p01-defects` is one commit on top of it (tip = `git log -1`; PR opened for review, **not merged**).

## 4. Work completed and files changed (P0-1 fixes, owner-approved proposal)
- `app/js/screens-case.js` only (11 insertions, 9 deletions):
  1. Inspection-drawer LIMIT section renders only when `interventionSubmitted` is true (Evaluation reachable). Evidence Review at Evaluation unchanged.
  2. OPEN/CLOSED removed from the 3 feedback tickets (list line + drawer preview badge). Translation keys left in place.
  3. Changing the hypothesis, or the supporting evidence, to a different value sets `interventionSubmitted = false` (collected evidence untouched; re-selecting the same hypothesis does not invalidate).
- Cart drawer finding wording left unchanged (owner decision).
- Docs/evidence: `docs/KNOWN-ISSUES.md` §A heading and `docs/TEST-REPORT.md` header note updated; results added under `evidence/test-results/post-fix-2026-12-04/`; `FILE-MANIFEST.md` reconciled.

## 5. Tests executed and actual results (Chromium 158, 2026-12-04, EN+AR desktop/mobile as each suite defines)
| Suite | Pass | Fail |
|---|---|---|
| suite3_p01 (the 3 defects + P1/P4) | 14 | 0 |
| suite1_journey | 28 | 0 |
| suite2_board | 60 | 0 |
| suite3_resources | 32 | 0 |
| suite3_lab | 52 | 0 |
| suite3_transfer | 48 | 0 |
| **Total** | **234** | **0** |
- Before the fixes (same environment, `main`): suite3_p01 EN failed P2a, P2, P3, P5 (matches KNOWN-ISSUES §A).
- Extra checks (`regress_extra_checks.log`): LIMIT visible again in drawers once submitted; same-hypothesis click keeps submission; supporting-evidence toggle invalidates; LIMIT hidden again after invalidation; drawers free of OPEN/CLOSED/LIMIT in AR-desktop and EN-mobile before Evaluation.
- Behavior note: after invalidation, `#/case-001/evaluation` keeps its URL but renders the existing locked guard screen with a back link to Intervention (not a redirect).
- Not tested: AR-mobile drawers (extra check), old-save migration, other browsers, screen readers, visual fidelity vs Figma.

## 6. Known defects and blockers
- **Assets:** `app/assets/` missing; 2 store images show "ASSET MISSING" (owner to supply real images; never substitute).
- Principle text "Reveal the full cost before commitment." (approved) not yet confirmed in app Summary; Learning Summary spec not verified.
- Guest session still accepted in `main.js` although account is mandatory for MVP.
- Fonts load from Google Fonts.
- 8 files listed in `FILE-MANIFEST.md` are not in the repo (`docs/FINAL CASE SCRIPT f.pdf`, `reference/*`).
- Cases 006/008/009 need Source Audit.
- Test environment: real Chromium is available only via the `@sparticuz/chromium` npm package + a temp copy of `evidence/test-scripts/dq.py` with launch args `--no-sandbox --disable-gpu --single-process --no-zygote`; do not run two suites at once (port 4173).

## 7. Not yet completed
- Everything visual/experiential: Figma fidelity, design system conformance, buttons/states, assets and placeholders, Intervention Lab, Transfer Lab, Evidence Board interaction quality, responsive behavior. The merge of the fix PR.

## 8. Decisions requiring user approval
1. Review/merge the P0-1 fix PR.
2. Supply image assets (or confirm reserved placeholders).
3. Direction of the UI audit findings (after the audit is delivered).

## 9. Exact next approved action
**Comprehensive Case 001 UI & implementation audit against the approved Figma reference** (Figma file `kf2SdoX3QZUoHc3uWFXpsn`, "Design Quest (Copy)"). Audit only — no redesign, no implementation. Cover: screen-level hierarchy/IA; frames, dimensions, layout, alignment, spacing, responsive behavior; Design System (type, color, spacing, cards, borders, icons, components); buttons and all states; inspection drawers, evidence presentation, feedback tickets, investigation interactions; all image/visual assets with intended position, size, aspect ratio and reserved placeholders. For each significant difference classify: **Keep / Improve (justified) / Rework (defect) / Add (missing)**. Provide screenshots (app vs Figma) and concrete comparisons. Preserve the identity: an interactive UX investigation (investigate, explore, connect evidence, evaluate hypotheses, decide), not a course or form/Next sequence. Deliver a structured audit; wait for approval of the direction before any implementation. Case 001 stays the only production priority.

## 10. Starting point for next Claude session
Read this file, then `docs/KNOWN-ISSUES.md`. Check whether the fix PR is merged (`gh pr list`). Begin the audit above; do not implement visual changes or touch Cases 002–009 without approval.
