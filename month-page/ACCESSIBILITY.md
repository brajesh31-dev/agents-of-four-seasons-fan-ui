# Accessibility — Month Page

Month and navigation labels, Day n button names and aria-pressed. Selecting day rebuilds nodes without explicit focus restoration; inspect focus and accessible date summaries. Blank spans not controls.

## Review in the actual document

- Keyboard-only: reach native inputs/actions with Tab/Shift+Tab and operate via the appropriate keys. Observe focus after redraw and disabled states.
- Actual model: Select Day 29 in February 2028; Next displays March with 31 days and no selected day.
- Narrow/zoomed layout: compare scroll width and text at 930, 390 and 320 CSS pixels; preserve labels, actual text states and visible focus rather than relying on illustration or color.
- Reduce motion: source CSS disables transitions under preference. Verify interaction state and calculations unchanged, not merely visual screenshot.
- Screen reader: inspect named controls and text; do not claim a status announcement if the source only updates a visual span.

Specific regression concerns: Existing test verifies leap 29, selects day, next month 31. Add February 2026, December/January rollover, selection clearing and actual pressed state.

No universal accessibility certification is claimed. Use synthetic inputs only. [Native contract](API.md) · [test plan](TESTING.md).
