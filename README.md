# Design Quest — Phase 1 (merged build)

Static vanilla-JS app (no build step, no dependencies). Arabic-first, EN/AR with real RTL/LTR. Only Case 001 is implemented.

## Run
```bash
cd app
python3 -m http.server 4173      # then open http://localhost:4173/index.html
```
Windows: `powershell -NoProfile -ExecutionPolicy Bypass -File .\serve.ps1` from this folder (serves `./app` on 4173).
Do not open `index.html` via `file://`.

## Quick start
Default language is Arabic. The app asks for a local sign-in first. For testing, set in the browser console before loading:
`localStorage.setItem('dq.session', JSON.stringify({mode:'local',name:'Tester',email:'t@example.com'}))`
Case 001 route: `#/case-001`.

## Layout
- `app/` runnable application · `docs/` approved documents + MERGE-REPORT, TEST-REPORT, KNOWN-ISSUES, CHANGELOG
- `evidence/` test scripts/results/screenshots, inventory, diffs, Account 1 and Account 2 source reports
- `FILE-MANIFEST.md` every file with SHA-256. Note: the manifest also lists `reference/` (Research, backups, opencode.json) and `docs/FINAL CASE SCRIPT f.pdf`; those 8 files are NOT in this repository (see PROJECT-HANDOFF.md)
- `PROJECT-HANDOFF.md` the single persistent session handoff (read first)

## Re-run the tests
`pip install playwright && playwright install chromium`, then from a scratch folder: `cp evidence/test-scripts/*.py . && mkdir shots && DQ_APP=/absolute/path/to/app python3 suite1_journey.py` (also `suite2_board.py`, `suite3_*.py`; each suite takes 2–5 minutes). `diag_*.py` are the diagnostic scripts used for the RTL drag finding.

## Status
Merge complete and tested as reported in `docs/TEST-REPORT.md` (226 pass / 8 fail; the 8 are known unimplemented P0-1 items). **Not approved — approval is the owner's decision.** Read `docs/KNOWN-ISSUES.md` first.
