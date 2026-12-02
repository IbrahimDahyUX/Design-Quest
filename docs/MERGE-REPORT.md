# MERGE-REPORT — Design Quest Phase 1 consolidation

**Status: merge complete; project starts and runs. Phase 1 is NOT claimed approved — that decision is yours.**

## 1. Inputs, verified
| Item | Finding |
|---|---|
| Account 1 | 46 files. Static vanilla-JS app in `full-project/app/` (11 files, no build step, no package manager). Entry point `app/index.html`; hash routes; state in `localStorage`. |
| Account 2 | 81 files. `full-project/` holds the same 11 app files (reconstructed by Account 2; their RAR could not be opened). |
| Key fact | Account 1's `app/` is **byte-identical** (md5, all 11 files) to Account 2's `base-v14`. So Account 2's work sits exactly on Account 1's code and no Account 1 changes can be lost. |
| Account 2 changed | 4 files only: `index.html`, `css/case001-phase3.css`, `js/i18n.js`, `js/screens-case.js`. `main.js`, `ui.js`, `screens-intro.js`, `screens-product.js`, `quest.css`, `case001.css`, `case001-recovery.css` unchanged. |
| Inventory | `evidence/inventory-both-archives.csv` (path, bytes, SHA-256 for every file in both archives). |

## 2. Method
Account 1 copied as the base. For each of the 4 changed files, the Account 1→Account 2 diff was generated and applied as hunks with `patch` (no whole-file overwrite). All hunks applied with no rejects; the 4 results are byte-identical to Account 2's final files, as expected given the identical base. I then read the code diffs (not just the reports) and checked each requirement in your brief against the code.

## 3. Account 2 changes integrated (verified in code and at runtime)
- **P0-1 (as delivered):** `canReveal()` (unchanged, route-based gate); neutral `obs` titles on every pre-Evaluation evidence card; weight badges removed from tray/board/hypothesis lists; Evidence Review + `evtag` (text + symbol + border style) at Evaluation; neutral wording of 4 Customer Feedback strings (still flagged by Account 2 as awaiting your approval); provenance consistency.
- **Board:** default node spacing (3 cols desktop / 2 cols phone), tray no longer `position: sticky` (stops it covering Connections/Groups), phone node width 44%.
- **Intervention Lab:** a test counts only after every step of the selected variant is viewed (`interventionVisited`); changing the option resets tested, visited and `interventionSubmitted`.
- **Transfer:** inspectable evidence probes (EN+AR, text limited to the scenario sentence and fixture figures $240/$36/$276); fix toggle locked until real evidence is inspected; no green verdict before submission; submit requires walking the booking flow.
- `index.html` cache-bust bumps.

## 4. Change made in this merge that is NOT from Account 2
| Change | Reason | Where |
|---|---|---|
| Board requires ≥1 connection between two placed items with an explanatory note before Hypothesis | Your brief (Case 001-specific). Account 2 listed it as an open question and did not build it. | `screens-case.js` (`explainedConnections`, `boardReady`, `refreshGate`, click handler, Hypothesis gate screen), `i18n.js` (`board.connReq`, `board.connReqMet`, `hypothesis.needConn`, EN+AR), `case001-phase3.css` (`.boardreq`) |
| Cache-bust bump for those files | Avoid stale cache | `index.html`: css v8, i18n v12, screens-case v17 |

**Decision I made that you should confirm:** a note counts as explanatory at ≥3 non-space characters (`MIN_CONN_NOTE`, one constant). Any threshold is gameable; it only blocks empty/near-empty notes. Exact delta: `evidence/diffs/account2-final_to_merged.diff` (161 lines).

## 5. Items in your brief that are NOT in Account 2's code (not integrated; nothing invented)
| Brief item | Actual state in code | Evidence |
|---|---|---|
| Drawer shows no premature judgments | Not done: every drawer still has a LIMIT section; cart drawer says "A weak clue is still evidence…" | Tests P2a, P2 (FAIL) |
| OPEN/CLOSED ticket badges removed | Not done: still shown on the 3 ticket drawers and ticket list | Test P3 (FAIL); Account 2 KNOWN-ISSUES §3 |
| Hypothesis/support change invalidates downstream state | Not done: `interventionSubmitted` stays true after changing hypothesis | Test P5 (FAIL) |
| `canReveal()` unchanged | Confirmed unchanged | code |
| Mobile-Arabic drag fix | **No fix needed**: the reported failure was a test artifact (see KNOWN-ISSUES §1) | `diag_m5.py` |
| Dead CSS removal | Nothing was removed by Account 2; `.bnode--red` remains in `case001-recovery.css` (unreferenced by JS, harmless) | grep |

These were Account 2's pending decisions. Implementing them is new development, not integration, so I left them for you.

## 6. Conflicts
No file-level conflicts. Documented contradictions between sources:
1. Account 1's README says guest mode was removed; `main.js` still accepts `{mode:"guest"}` sessions (Account 2's tests used it). Left as is.
2. Brief says the P0-1 drawer/badge/invalidation changes are "accepted"; Account 2's own KNOWN-ISSUES says they were not implemented, and the code agrees with Account 2.
3. Account 2's P0-1 report claims a 5th changed file (`case001-recovery.css`); it is byte-identical in all trees. No change.

## 7. Files
- **Preserved unmodified from Account 1:** `css/quest.css`, `css/case001.css`, `css/case001-recovery.css`, `js/main.js`, `js/ui.js`, `js/screens-intro.js`, `js/screens-product.js`, `serve.ps1`, `opencode.json`, the 4 approved `.docx` + `FINAL CASE SCRIPT f.pdf`, `Research/`, `backups/`, Account 1 screenshots/reports.
- **Modified:** `app/index.html`, `app/css/case001-phase3.css`, `app/js/i18n.js`, `app/js/screens-case.js`.
- **Not carried into the project:** Account 2's duplicate `full-project/`, `changed-files/` and `reference-trees/` (the reference trees are kept as `evidence/account2-handoff/reference-trees.zip`); the empty folder `Design Quest/` from Account 1.
- **Layout adaptation:** Account 1's app lives in `app/` already, so the proposed structure fits as-is. `serve.ps1` (resolves `./app`) sits at the project root. Account 1's `Research/`, `backups/`, `opencode.json` are under `reference/`.

## 8. Does it start?
Yes. Served over HTTP, all 4 CSS + 6 JS load (HTTP 200), 0 console/page errors on load and across 28 routes in 4 environments, EN/AR i18n key parity 1031/1031, full journey Entry→Complete passes in desktop/mobile × EN/AR (see TEST-REPORT.md). Known non-error: 2 expected 404s for missing images.
