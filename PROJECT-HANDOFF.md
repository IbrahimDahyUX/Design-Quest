# PROJECT-HANDOFF — Design Quest

_Single persistent handoff file. Update after every session. Last updated: 2026-12-04 (session close; PR #2 review + LIMIT clarification)._

## 1. Current project status
- Static vanilla-JS app (no build), Arabic-first, EN/AR with real RTL/LTR. **Only Case 001 is implemented.** Cases 002–009 exist only as scripts in `docs/FINAL CASE SCRIPT.docx`; no production work on them.
- Entry: `app/index.html` → `js/main.js` (hash routes, state in `localStorage`). Run: `cd app && python3 -m http.server 4173` (never `file://`).
- **Case 001 is NOT visually or experientially complete and is not user-approved.** The P0-1 bug fixes below are only the immediate task.

## 2. Last completed milestone
- Repository organization: merged to `main` via PR #1 (merge commit `6f71256`; `app/` unchanged).
- P0-1 defect fixes: implemented on branch `fix/case001-p01-defects`, reviewed by the owner (diff + report). **PR #2 is OPEN and UNMERGED; no merge approval has been given.**

## 3. GitHub state
- `main` = `6f7125663524fa3d0492166c06b480344eebbb08` (verified on GitHub at session close).
- PR #2 (https://github.com/IbrahimDahyUX/Design-Quest/pull/2) from `fix/case001-p01-defects` into `main`: **open, unmerged**. The reviewed application commit is `4b0f6f401fe181aa51b7269fbabfde3e4246d90c`; this handoff update was added afterwards as a documentation-only commit on the same branch (tip = `git log -1`). The `app/` tree is identical in both.

## 4. Work completed and files changed (P0-1 fixes, owner-approved proposal)
- `app/js/screens-case.js` only (11 insertions, 9 deletions):
  1. Inspection-drawer LIMIT section renders only when `interventionSubmitted` is true (Evaluation reachable). Evidence Review at Evaluation unchanged.
  2. OPEN/CLOSED removed from the 3 feedback tickets (list line + drawer preview badge). Translation keys left in place.
  3. Changing the hypothesis, or the supporting evidence, to a different value sets `interventionSubmitted = false` (collected evidence untouched; re-selecting the same hypothesis does not invalidate).
- Cart drawer finding wording left unchanged (owner decision).
- Docs/evidence: `docs/KNOWN-ISSUES.md` §A heading and `docs/TEST-REPORT.md` header note updated; results added under `evidence/test-results/post-fix-2026-12-04/`; `FILE-MANIFEST.md` reconciled.

## 5. Tests executed and actual results — **reported by Claude** (Chromium 158, 2026-12-04, EN+AR desktop/mobile as each suite defines; not independently re-run by the owner)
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
- Documented coverage limits (unchanged): not tested — AR-mobile drawers (extra check covered only AR-desktop and EN-mobile), existing saved games from before the fix, other browsers, screen readers, visual fidelity vs Figma, and whether re-submitting after invalidation is smooth for a real player (only the invalidation is tested; `interventionTested`/visited steps are not reset, so re-submission is quick). The 4 suites other than suite3_p01 were not re-run on `main`; their pre-fix numbers come from the earlier report (226 pass / 8 fail). Tests used a temp copy of `dq.py` with different launch flags; the repo copy is unmodified.
- Dead code left by fix 2: unused `statusOpen`/`statusClosed` translation keys and `.ticket__status` CSS.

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

## 8. Decisions
- **Decided (2026-12-04): LIMIT gating keeps Option A.** The drawer LIMIT section stays tied to `interventionSubmitted` as the existing proxy for "Evaluation reached". Clarification findings: no persisted signal for entering Evaluation exists (`canReveal()` is URL-hash based; the Evaluation screen sets no state; the event log records only `inspect-source`/`reset`); the proxy is effectively equivalent today because the only path that sets `interventionSubmitted = true` navigates straight to Evaluation (gap: reload between click and first render). **Do not add `evaluationReached`, do not change the implementation, do not bump `CASE_SCHEMA_VERSION`** (a bump would reset `crd` and add a "migrated" event). No files were modified as part of that clarification.

## 8b. Decisions requiring user approval
1. **Merge approval for PR #2 — NOT given.**
2. Supply image assets (or confirm reserved placeholders).
3. Direction of the UI audit findings (after the audit is delivered).

## 9. Exact next approved action
1. **Wait for the owner's explicit decision on PR #2.** Do not merge without it.
2. If approved: merge PR #2 and verify the resulting `main` commit on GitHub (hash, `app/` tree, diff = approved files only).
3. Only after that, begin the **Figma UI audit of Case 001 as a separate, audit-only task** (Figma file `kf2SdoX3QZUoHc3uWFXpsn`, "Design Quest (Copy)"): screen hierarchy/IA; frames, dimensions, layout, alignment, spacing, responsive behavior; design system (type, color, spacing, cards, borders, icons, components); buttons and all states; drawers, evidence presentation, feedback tickets, investigation interactions; image/visual assets with intended position, size, aspect ratio and reserved placeholders. Classify each significant difference: **Keep / Improve (justified) / Rework (defect) / Add (missing)**. Screenshots app vs Figma. Preserve the identity: an interactive UX investigation, not a course or form/Next sequence. **Do not implement any audit finding without explicit approval.** Case 001 stays the only production priority.

## 10. Starting point for next Claude session
Read this file, then `docs/KNOWN-ISSUES.md`. Check PR #2 (`gh pr view 2`) and `origin/main` first. **The UI audit has NOT started.** Do not merge, audit, implement, or touch Cases 002–009 without the owner's explicit instruction.

## 11. Known record inconsistency
`FILE-MANIFEST.md` row for `PROJECT-HANDOFF.md` is stale after this documentation-only update (the owner restricted this session to modifying only this file). Reconcile that one row in the next commit that is allowed to touch the manifest.
