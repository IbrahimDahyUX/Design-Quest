# CHANGELOG

## Phase 1 consolidated build (merge of Account 1 baseline + Account 2 handoff)
Cache-bust: `case001-phase3.css?v=8`, `i18n.js?v=12`, `screens-case.js?v=17` (others unchanged).

### Added in this merge
- Board requires ≥1 connection between two placed evidence items with an explanatory note (≥3 non-space chars) before Hypothesis; live status line under the Continue button; reason shown on blocked click; direct URL to Hypothesis shows a gate screen. EN + AR strings.

### Carried from Account 2 (final = P0-1 + closure delta)
- P0-1: neutral evidence observations before Evaluation; weight/judgment badges removed from evidence cards; Evidence Review with text+symbol tags at Evaluation; neutral Customer Feedback wording.
- Board: non-overlapping default node placement (desktop/phone); tray no longer sticky.
- Intervention Lab: test requires viewing all steps; changing the option clears tested/visited/submitted.
- Transfer: evidence probes, fix toggle gated on inspected evidence, no early verdict, booking walk required.

### Unchanged from Account 1
`main.js`, `ui.js`, `screens-intro.js`, `screens-product.js`, `quest.css`, `case001.css`, `case001-recovery.css`, approved documents, research, backups.

### Not changed (see KNOWN-ISSUES)
Drawer LIMIT text, OPEN/CLOSED badges, downstream invalidation on hypothesis change, `.bnode--red` dead rule, missing assets.
