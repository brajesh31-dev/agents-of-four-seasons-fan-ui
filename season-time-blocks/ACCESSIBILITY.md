# Accessibility — Season Time Blocks

Native labelled range keyboard steps. Text indicates each minutes and budget result; do not rely on colors. Summary not live status.

## Review in the actual document

- Keyboard-only: reach native inputs/actions with Tab/Shift+Tab and operate via the appropriate keys. Observe focus after redraw and disabled states.
- Actual model: Decorate60 exactly fills budget, Decorate90 gives 30 MIN OVER.
- Narrow/zoomed layout: compare scroll width and text at 930, 390 and 320 CSS pixels; preserve labels, actual text states and visible focus rather than relying on illustration or color.
- Reduce motion: source CSS disables transitions under preference. Verify interaction state and calculations unchanged, not merely visual screenshot.
- Screen reader: inspect named controls and text; do not claim a status announcement if the source only updates a visual span.

Specific regression concerns: Existing default 30 MIN LEFT to 30 MIN OVER. Add exactly120, all zero, max360, back from over to under and matching card texts.

No universal accessibility certification is claimed. Use synthetic inputs only. [Native contract](API.md) · [test plan](TESTING.md).
