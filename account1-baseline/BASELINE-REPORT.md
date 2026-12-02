# Baseline report (brief)

## Which version is this?
The project archive `full-project-2026-11-29_2_1.rar` (SHA-256 `81cb8683…dc26`), dated 2026-11-29, extracted unmodified. It is the state **before** any Account 2 change.

## Is it the "latest approved" version?
I cannot confirm that. What the documents say:
- `HANDOFF-TO-CLAUDE.md` (2026-11-29): **Phase 1–2 accepted**; Phase 3 implementation is **functionally working but visually unverified** (0 of 66 acceptance captures); Gate D blocked on missing image assets.
- No document I hold records the user's approval of this exact archive. Treat "approved" as the user's call.

## Earlier modifications already merged in this archive
Per handoff §4.1 (the Phase 3 recovery work). These are claims from the handoff; I confirmed only that file sizes and line counts match it (`i18n.js` 2,043 lines, `screens-case.js` 3,308, `main.js` 478), not the content of each change:
- `main.js`: state schema v3, `CRD_CONFIG`, `normalizeCaseState()`, `resetCase()`, one-Primary guard, asset-missing mount.
- `screens-case.js`: recovery overrides for workspace/location/board, `collectItem`/`leaveItem`/`dropItem`, storefront/cart/checkout scenes, Intervention Lab and Transfer Lab.
- `i18n.js`: 3-source registry, reset block, store/lab/CRD/transfer strings (EN+AR).
- `screens-intro.js`, `screens-product.js`: guest mode removed. `ui.js`: `DQ_UI.asset()`, `store` icon.
- `case001-phase3.css`: new file. `index.html`: cache-bust versions listed in MANIFEST.

## Known gaps in this baseline (from the handoff and my own testing)
- No image assets; visual acceptance 0/66; the approved learning principle ("Reveal the full cost before commitment") is not in the app.
- Items I observed by playing it (not fixes): evidence cards show weight badges and conclusion titles before Evaluation; the drawer shows LIMIT / INVESTIGATOR'S NOTE before Evaluation; ticket queue shows OPEN/CLOSED; Evaluation's MODERATE badge has about 1.1:1 contrast. These are what Account 2's P0-1 addresses.

## Not included
Account 2's changes (P0-1 and its closure) are **not** in this ZIP. They are in `ACCOUNT-2-HANDOFF.zip`.
