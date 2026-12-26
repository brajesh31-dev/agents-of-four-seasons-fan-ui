# Accessibility — Autumn Leaf Sort

Labelled native selects, color word and name/number visible, not color-only. Keyboard order and actual wrapping; summary not live region.

## Review in the actual document

- Keyboard-only: reach native inputs/actions with Tab/Shift+Tab and operate via the appropriate keys. Observe focus after redraw and disabled states.
- Actual model: Filter Red, choose Number, Round print · Red · 1 first; restore All.
- Narrow/zoomed layout: compare scroll width and text at 930, 390 and 320 CSS pixels; preserve labels, actual text states and visible focus rather than relying on illustration or color.
- Reduce motion: source CSS disables transitions under preference. Verify interaction state and calculations unchanged, not merely visual screenshot.
- Screen reader: inspect named controls and text; do not claim a status announcement if the source only updates a visual span.

Specific regression concerns: Existing Red count2 Round first. Add single Gold/Amber, all numerical order, Name restore, no zero filter with existing dataset.

No universal accessibility certification is claimed. Use synthetic inputs only. [Native contract](API.md) · [test plan](TESTING.md).
