# MANIFEST — ACCOUNT-1-BASELINE

## Reference version
| Item | Value |
|---|---|
| Source | Uploaded archive `full-project-2026-11-29_2_1.rar` (the plan documents call it `full-project-2026-11-29_2.rar`) |
| Archive SHA-256 | `81cb86831cbdeff86678aa0aa65ca462b3b58cb0f7108d8209c85fec3c65dc26` |
| Date | 2026-11-29 (from the archive name and `HANDOFF-TO-CLAUDE.md`, written 2026-11-29). File timestamps inside the archive are packaging times and were not used. |
| Content | **43 files**, extracted unmodified into `full-project/`. Nothing added, removed, or edited. |
| Modified by Account 2? | **No.** This ZIP is the pre-P0-1 state that Account 2's changes are measured against. |
| Approval status | **Not determinable from what I hold.** The handoff states "Phase 1–2 accepted; Phase 3 functionally working but visually unverified (0 of 66 acceptance captures)". I have no record that the user approved this exact state. |

## Files (43)
| # | Path (inside full-project/) | Bytes | Role | Cache-bust in index.html | Origin | SHA-256 |
|---|---|---|---|---|---|---|
| 1 | `opencode.json` | 135 | MCP config (Figma remote server) | — | Base archive, as received | `970fcafce78e8ab31be2709d5f31dd28bd33e4ffb803932782d4f657a288630f` |
| 2 | `serve.ps1` | 1,778 | PowerShell zero-dependency static server for ./app on port 4173 | — | Base archive, as received | `4e911bbeb882a0526428d47c091dfaa2e4db9efa7e4727890b976a1d49d6ac6f` |
| 3 | `Content/Documentaion/Design System Foundations.docx` | 37,893 | Approved reference document (source of truth) | — | Base archive, as received | `dcf4b60bea21c67f71fde4bb44e93b5520bff3034858d22db5fe8b04071eb1fe` |
| 4 | `Content/Documentaion/FINAL CASE SCRIPT f.pdf` | 3,123,368 | Approved reference document (source of truth) | — | Base archive, as received | `51d7a97a5791f7763213ba888edb172db00b910c997cb5e5f97798fd907db094` |
| 5 | `Content/Documentaion/FINAL CASE SCRIPT.docx` | 181,773 | Approved reference document (source of truth) | — | Base archive, as received | `dce31a72313839c785c7e7ef66f74c3004ca58c8ddfa6ffcf9d3bfd6ddb7ee15` |
| 6 | `Content/Documentaion/Final Product & Experience IA.docx` | 38,423 | Approved reference document (source of truth) | — | Base archive, as received | `1e01360add1bdcbe368cd1d47b6b3fa940dc82f38fa01298ef674679c2473dc8` |
| 7 | `Content/Documentaion/UX FUNDAMENTALS COVERAGE MAP v1.docx` | 37,951 | Approved reference document (source of truth) | — | Base archive, as received | `287268a7d8c38f2678ca2904496c2c969b962b4ae3982730a3a3b880e4ec75d7` |
| 8 | `Research/5 _______.txt` | 8,589 | Research material | — | Base archive, as received | `57b093e492cdd59481c01f6f3760aec196b5593a7584ece5b545d0f1cba7ba90` |
| 9 | `Research/Deign quest info.png` | 2,134,020 | Research material | — | Base archive, as received | `7b3667520cfff307db8dee9d2b474d9f4c9c982b55ed57a54124a85a4545d267` |
| 10 | `Research/First Prototype/design-quest-v3-final-fixed.zip` | 64,354 | Earlier prototype archive (research) | — | Base archive, as received | `938beef7c1bf0331f31c2dd68183ad2bf4b9bbb22bae73e319866100e38a4338` |
| 11 | `Research/For Case Study/1.txt` | 7,691 | Research material | — | Base archive, as received | `b2d829b319949670c84d9e88e5d38cd6cfd4e3f73ce833484e8fb6363255d062` |
| 12 | `Research/For Case Study/2.txt` | 24,056 | Research material | — | Base archive, as received | `64ce11abcc9803606185c8bc4a82dfeaa0a6fb260a067c46dc6574bbafeef9f6` |
| 13 | `app/index.html` | 1,953 | App shell: font links, 4 CSS + 6 JS tags (cache-bust query strings) | — | Base archive, as received | `20a4c461c1e02ca807edb9b5de0161a64c8355e1553a8d62b5a3ad6662f98a6f` |
| 14 | `app/css/case001-phase3.css` | 16,936 | Phase 3 additions (asset contract, CRD chip, modal drawer, storefront, labs) | ?v=5 | Base archive, as received | `53f8c19553740306bf43074f42808422f20e412910fbc53b322469b7bb9196e5` |
| 15 | `app/css/case001-recovery.css` | 31,693 | Scene, drawer, tray, board styles | ?v=9 | Base archive, as received | `722d2657a4d17cc4ecfafe6b4455635bef82dd9ad9c39e87a151fcc3021d27f5` |
| 16 | `app/css/case001.css` | 14,802 | Case-specific legacy styles | ?v=1 | Base archive, as received | `b87a1aa4a388781d01780c86265d885506cb3b9c560e8cb94c789bf8decf4b02` |
| 17 | `app/css/quest.css` | 48,593 | Base design system (tokens, buttons, badges, panels) | ?v=3 | Base archive, as received | `38b562ab93853cc5c905a2fe7d3e5925f10b0681ac3b52d5274179af198ae928` |
| 18 | `app/js/i18n.js` | 129,194 | All copy, EN+AR (DQ_I18N) | ?v=9 | Base archive, as received | `a5b0315cc8e39f5ff042cf687e2fd17611663a4f324d878d0a868de2f0c54c12` |
| 19 | `app/js/main.js` | 21,117 | State, persistence, hash router, guards, mount | ?v=3 | Base archive, as received | `64cd78790a4c8a532f9be6c2239c40f71ab84f5f3711d9d48b6d23f71a9403a9` |
| 20 | `app/js/screens-case.js` | 150,508 | Every Case 001 screen + recovery layer + labs (largest file) | ?v=14 | Base archive, as received | `aca7b8aacc6de0694961cba21a450c3ddebbf9d5951f1b26f5128bb3c0f4b2d2` |
| 21 | `app/js/screens-intro.js` | 9,095 | Intro steps 1–4 | — | Base archive, as received | `c93fe3296cf5d753fc2925cc5312dda5bc35d76a85f4751f9b0092d0de998581` |
| 22 | `app/js/screens-product.js` | 17,111 | Auth, Field, Library, Progress, Profile, Sources | — | Base archive, as received | `aeb1ce21d823bfc298e9ddbfc231fd93dc8865cc73f38e526a14ad43641f7e54` |
| 23 | `app/js/ui.js` | 9,101 | UI primitives (DQ_UI, icons) | — | Base archive, as received | `841b205b2eb9e59ee977e279a90e8bcbd5b8f41d97a78721962cc01cd9d9c9d5` |
| 24 | `backups/glm-design-quest-build-2026-11-18.zip` | 35,715 | Backup of the 2026-11-18 build | — | Base archive, as received | `0dcfea1f00d4046ce3ea089894a36ceaa973b99d55161b091aa3298d05553983` |
| 25 | `reports/IMPLEMENTATION-REPORT.md` | 15,507 | Earlier implementation report (2026-11-18) | — | Base archive, as received | `29a63fd76fa7a16b7351375f98e96534f2311d36460eae10a614a27d0716702c` |
| 26 | `screenshots/baseline-ar.png` | 249,719 | Earlier screenshot (Nov 2026 intro/case-entry stage) | — | Base archive, as received | `6e025e164e98bf2e3caf6608039f36558195665e057f4cbc919a0e83bf3b7a44` |
| 27 | `screenshots/baseline-en.png` | 276,727 | Earlier screenshot (Nov 2026 intro/case-entry stage) | — | Base archive, as received | `5af1fec1ed5eeae118b0e57efb30ca28207ab3f7e97ffcf7e88c33008d72d516` |
| 28 | `screenshots/case-entry-ar.png` | 298,760 | Earlier screenshot (Nov 2026 intro/case-entry stage) | — | Base archive, as received | `41fbfc8e8dca5c01cf572f9852238c07697df5af926126e5722183370d3e3809` |
| 29 | `screenshots/case-entry-en.png` | 389,566 | Earlier screenshot (Nov 2026 intro/case-entry stage) | — | Base archive, as received | `b9ddf463a3cc2136ce8cd15bfc10aef685273921eae4c8b9a56b63e58696005d` |
| 30 | `screenshots/hypotheses-ar.png` | 299,549 | Earlier screenshot (Nov 2026 intro/case-entry stage) | — | Base archive, as received | `9e294c667ff989b95f0d34f93d3527379b3370694d201da5a7a231184756c13d` |
| 31 | `screenshots/hypotheses-en.png` | 327,465 | Earlier screenshot (Nov 2026 intro/case-entry stage) | — | Base archive, as received | `89cfeddb7f4aff9aba3df32f065ba75110f5ed7330945a144a32b9a64b1fd4bd` |
| 32 | `screenshots/intro-1-ar.png` | 382,915 | Earlier screenshot (Nov 2026 intro/case-entry stage) | — | Base archive, as received | `d4e7ecf77f7cd97792064969feacf88fb5955b8d8036c2389a083c73c6a577ce` |
| 33 | `screenshots/intro-1-en.png` | 438,903 | Earlier screenshot (Nov 2026 intro/case-entry stage) | — | Base archive, as received | `80f10e9697955195b3185ce55a5726509304a4c94848e82a0786102acc297d05` |
| 34 | `screenshots/intro-2-ar.png` | 301,230 | Earlier screenshot (Nov 2026 intro/case-entry stage) | — | Base archive, as received | `87a8da17dfc93be2c9af6f980cc15c4656af874bf29c60b071b8cfd1a275b518` |
| 35 | `screenshots/intro-2-en.png` | 311,418 | Earlier screenshot (Nov 2026 intro/case-entry stage) | — | Base archive, as received | `e314db1e1200faabd0b85f33326707d81ae4ff0c14e222bf88f5b1125fdff8fe` |
| 36 | `screenshots/intro-3-en.png` | 411,987 | Earlier screenshot (Nov 2026 intro/case-entry stage) | — | Base archive, as received | `297d81a6b0202480f183f47bbacd5576094f2f6ea356262d61e8df65a71d574b` |
| 37 | `screenshots/intro-4-en.png` | 283,160 | Earlier screenshot (Nov 2026 intro/case-entry stage) | — | Base archive, as received | `7c5cb1e298244e9033c0d994ce38f1bf8160c316f079f50019c0c0505f7cf8c5` |
| 38 | `screenshots/mobile-baseline-en.png` | 28,874 | Earlier screenshot (Nov 2026 intro/case-entry stage) | — | Base archive, as received | `563f6b9cee2cc29422b0667891dd451800c046bc3f4ccd680d09e3a22e288555` |
| 39 | `screenshots/mobile-case-entry-ar.png` | 45,380 | Earlier screenshot (Nov 2026 intro/case-entry stage) | — | Base archive, as received | `7027b8fb00e4024a33e845e8c759973b208022c7148fe1b4129cf91a73355045` |
| 40 | `screenshots/mobile-hypotheses-ar.png` | 49,085 | Earlier screenshot (Nov 2026 intro/case-entry stage) | — | Base archive, as received | `a87cb33cf7015d4378a542911591de8afaf26e317cdf1ffc24e0d2194baee3fa` |
| 41 | `screenshots/mobile-intro-1-en.png` | 59,404 | Earlier screenshot (Nov 2026 intro/case-entry stage) | — | Base archive, as received | `4bba65fe479b2d2933e2baceb93b24dfa4ea0ae166da6d6abecf5e33f7f1cdef` |
| 42 | `screenshots/workspace-transition-ar.png` | 127,599 | Earlier screenshot (Nov 2026 intro/case-entry stage) | — | Base archive, as received | `e6fbc8a09c119ee9e7a38249cbf6bd40c56f095660462f3ffd85dcee063f4959` |
| 43 | `screenshots/workspace-transition-en.png` | 285,421 | Earlier screenshot (Nov 2026 intro/case-entry stage) | — | Base archive, as received | `76903304bd4d3e211d4d57785032555d23d2cb4d847476db14b818724625d665` |

## Missing or not available
These are referenced by the handoff or the plan documents but **are not inside the archive**:
| Item | Referenced by | Status |
|---|---|---|
| `app/assets/` (11 raster assets) | Handoff §1, §9.2 | Does not exist. Store shows `ASSET MISSING` markers. Gate D blocked. |
| `verify/manifest.json`, `verify/verify-manifest.ps1` | P0-1 plan / execution plan | **Not in the archive.** A manifest comparison against a local copy cannot be done from this ZIP. |
| `docs/refactor/PHASE-0-BASELINE-AUDIT.md`, `docs/model-evaluation/CASE-001-RECOVERY-STATUS.md` | Handoff §4.1 | Not in the archive (handoff says they live under the separate "Docs root"). |
| `HANDOFF-TO-CLAUDE.md` | — | Not inside the archive; uploaded separately. Not included here. |
| `LICENSES.md`, asset `manifest.json` | Handoff §1 | Not supplied. |
| `DESIGN_QUEST_MASTER_STATUS` | Project operating instructions | Not found in the archive or in anything uploaded to me. |
| Any Case 002–009 implementation | — | None exists in `app/` (Case 001 only). |

## Page-load order (`app/index.html`, unchanged)
`i18n.js?v=9` → `ui.js` → `screens-intro.js` → `screens-case.js?v=14` → `screens-product.js` → `main.js?v=3`. CSS: `quest.css?v=3`, `case001.css?v=1`, `case001-recovery.css?v=9`, `case001-phase3.css?v=5`.
