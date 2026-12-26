# Accessibility — Garden Paper Plan

Native buttons with Plot N motif aria-label, text and focused index after click, clear redraw no explicit plot focus. Count not color-only. Keyboard navigation and narrow grid test.

## Review in the actual document

- Keyboard-only: reach native inputs/actions with Tab/Shift+Tab and operate via the appropriate keys. Observe focus after redraw and disabled states.
- Actual model: Fill plot1 Cherry and plot3 Maple; overwrite plot1 Maple still two; set Empty then clear all.
- Narrow/zoomed layout: compare scroll width and text at 930, 390 and 320 CSS pixels; preserve labels, actual text states and visible focus rather than relying on illustration or color.
- Reduce motion: source CSS disables transitions under preference. Verify interaction state and calculations unchanged, not merely visual screenshot.
- Screen reader: inspect named controls and text; do not claim a status announcement if the source only updates a visual span.

Specific regression concerns: Baseline two filled then clear. Add same plot overwrite, individual Empty, duplicates and focused button label.

No universal accessibility certification is claimed. Use synthetic inputs only. [Native contract](API.md) · [test plan](TESTING.md).
