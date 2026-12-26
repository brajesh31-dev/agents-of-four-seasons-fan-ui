# Accessibility — Blossom Color Cards

Labelled shade select, Add/Undo native, each glyph aria-label. White contrast needs review; visual color not sole indication. Summary visible but not live region.

## Review in the actual document

- Keyboard-only: reach native inputs/actions with Tab/Shift+Tab and operate via the appropriate keys. Observe focus after redraw and disabled states.
- Actual model: Stamp Pink then White; Undo removes White, count One and Pink remains.
- Narrow/zoomed layout: compare scroll width and text at 930, 390 and 320 CSS pixels; preserve labels, actual text states and visible focus rather than relying on illustration or color.
- Reduce motion: source CSS disables transitions under preference. Verify interaction state and calculations unchanged, not merely visual screenshot.
- Screen reader: inspect named controls and text; do not claim a status announcement if the source only updates a visual span.

Specific regression concerns: Existing two stamps then undo. Add cap40 plus ignored 41, LIFO labels, disabled zero.

No universal accessibility certification is claimed. Use synthetic inputs only. [Native contract](API.md) · [test plan](TESTING.md).
