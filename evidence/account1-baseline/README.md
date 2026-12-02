# Design Quest — Account 1 baseline

Static vanilla-JS app (no build step, no package manager). Arabic-first, EN/AR with real RTL/LTR.
This package is the baseline archive **exactly as received** (see MANIFEST.md). Nothing was changed.

## Run
The app lives in `full-project/app/`. It is a static site with hash routes; any static server works.

**Windows (the project's own server, from the handoff):**
```powershell
cd full-project
powershell -NoProfile -ExecutionPolicy Bypass -File .\serve.ps1
# then open http://localhost:4173/
```

**Any machine with Python 3 (verified working in my environment):**
```bash
cd full-project/app
python3 -m http.server 4173
# then open http://localhost:4173/index.html
```
Do not open `index.html` by double-clicking (`file://`): routes and storage behave differently.

## Use
- Default language is Arabic (`localStorage.dq.lang`); the EN/AR toggle is in the top bar.
- The app asks for local sign-in first (guest mode was removed). For quick testing the harness I used sets
  `localStorage.dq.lang` and `localStorage.dq.session = {"mode":"local","name":"Tester","email":"t@example.com"}`
  before loading `#/case-001`.
- Case 001 route: `#/case-001` → `/baseline` → `/investigation` → `/board` → `/hypothesis` → `/check` → `/intervention` → `/evaluation` → `/feedback` → `/transfer` → `/reflection` → `/summary` → `/complete`.
- Progress persists in `localStorage`; the "Reset case" button asks for confirmation.

## Notes
- Fonts (Inter, IBM Plex Mono, Cairo, Courier Prime) load from Google Fonts. Offline, the browser falls back to system fonts and the layout will differ.
- There are no image assets (`app/assets/` does not exist); the store shows two "ASSET MISSING" markers by design of the current build.
- Only Case 001 is implemented.
