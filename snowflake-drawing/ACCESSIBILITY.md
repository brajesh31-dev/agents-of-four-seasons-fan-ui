# Accessibility — Snowflake Drawing

Labelled native sliders and descriptive SVG aria-label; summary readable without color. Geometry is static between inputs, not ongoing animation; no live summary guarantee.

## Review in the actual document

- Keyboard-only: reach native inputs/actions with Tab/Shift+Tab and operate via the appropriate keys. Observe focus after redraw and disabled states.
- Actual model: Set8 spokes and branch30; verify eight SVG groups and exact text.
- Narrow/zoomed layout: compare scroll width and text at 930, 390 and 320 CSS pixels; preserve labels, actual text states and visible focus rather than relying on illustration or color.
- Reduce motion: source CSS disables transitions under preference. Verify interaction state and calculations unchanged, not merely visual screenshot.
- Screen reader: inspect named controls and text; do not claim a status announcement if the source only updates a visual span.

Specific regression concerns: Baseline eight groups and summary. Add min/max, repeated redraw count, transform and path data at known parameters.

No universal accessibility certification is claimed. Use synthetic inputs only. [Native contract](API.md) · [test plan](TESTING.md).
