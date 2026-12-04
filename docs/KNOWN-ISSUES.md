# KNOWN-ISSUES

## A. Failing checks — items 1–3 FIXED on branch `fix/case001-p01-defects` (2026-12-04; suite3_p01 14/14 pass; pending owner review/merge)
1. **Drawer shows relevance judgments before Evaluation.** All 8 drawers show a LIMIT section (e.g. cart: "A weak clue is still evidence…"). Tests P2a/P2.
2. **OPEN/CLOSED ticket badges** are still shown (3 tickets). Test P3.
3. **No downstream invalidation on hypothesis/supporting-evidence change.** After changing the hypothesis, `interventionSubmitted` stays true. Test P5. (Evaluation recomputes from live hypothesis/support, so scores update; the stale *submission flag* is the gap.)

## B. Resolved understanding
- **"Mobile Arabic drag fails" (Account 2 M5) is not an app defect.** In RTL the node's × button is top-left; their touch started at (+40,+20) from the node's top-left, which is that button (handler correctly ignores buttons). Reproduced: target `bnode__x`, no movement; grabbing the title drags on desktop and mobile AR. Minor UX note: the drag handle and × are close together in RTL.

## C. Behaviour introduced or kept that needs your approval
1. Board gate threshold (≥3 characters in the note) is my choice.
2. Existing saves: a player who already reached Hypothesis with no explained connection is sent back to the Board; a *completed* old save viewed at `#/case-001/hypothesis` would also see the gate. Not tested.
3. Account 2's unapproved choices carried in: A10 (option change clears submission); Transfer redesign; Board tray no longer sticky; the 4 neutral Customer Feedback strings.
4. Lab option "Other" does not change the simulation (no approved mechanic) — preserved as is. Transfer "Apply automatically"/"Nothing — apply the previous solution" options still reveal the intended answer.

## D. Pre-existing / environment
- `app/assets/` does not exist: 2 images 404 and show "ASSET MISSING"; visual acceptance (0/66 captures) is unverified; the "reveal the full cost before commitment" principle text is not in the app (per Account 1 BASELINE-REPORT).
- Fonts load from Google Fonts; offline the layout differs.
- Observed in a screenshot (not investigated): the Board's empty-canvas hint can still show behind placed nodes. Origin unverified; Account 1's earlier P0-1 report mentions a similar sighting.
- Provenance badges read "UNVERIFIED / SOURCE NEEDED"; Cases 006/008/009 still need their Source Audit (per the case script). Only Case 001 exists in code.
- No `package.json`/build: static site (do not open via `file://`). I did not verify Google AI Studio's import behaviour for a static site.

## E. Not tested
See TEST-REPORT.md → "Not tested" (other browsers, real devices, screen readers, contrast audit, other viewports, several mobile/keyboard paths, old-save migration).
