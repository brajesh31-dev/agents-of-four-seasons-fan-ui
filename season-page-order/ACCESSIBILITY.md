# Accessibility — Season Page Order

Named native Up buttons, first disabled, text order. Redraw focus attempt may target newly disabled first. Check keyboard and focus; #summary not live status.

## Review in the actual document

- Keyboard-only: reach native inputs/actions with Tab/Shift+Tab and operate via the appropriate keys. Observe focus after redraw and disabled states.
- Actual model: Check initial TRY AGAIN; Up Spring, Up Autumn, Check MATCHED CYCLE; restore.
- Narrow/zoomed layout: compare scroll width and text at 930, 390 and 320 CSS pixels; preserve labels, actual text states and visible focus rather than relying on illustration or color.
- Reduce motion: source CSS disables transitions under preference. Verify interaction state and calculations unchanged, not merely visual screenshot.
- Screen reader: inspect named controls and text; do not claim a status announcement if the source only updates a visual span.

Specific regression concerns: Existing browser case checks both results, two actual swaps. Add first disabled, reset and stale explicit check result after another move.

No universal accessibility certification is claimed. Use synthetic inputs only. [Native contract](API.md) · [test plan](TESTING.md).
