# Accessibility — Leaf Silhouette

Labelled range keyboard keys; SVG aria-label and numeric summary. Check text independent of green color and bounds; no live region promise.

## Review in the actual document

- Keyboard-only: reach native inputs/actions with Tab/Shift+Tab and operate via the appropriate keys. Observe focus after redraw and disabled states.
- Actual model: Set width80 and height60, summary160 × 120 MOCK UNITS.
- Narrow/zoomed layout: compare scroll width and text at 930, 390 and 320 CSS pixels; preserve labels, actual text states and visible focus rather than relying on illustration or color.
- Reduce motion: source CSS disables transitions under preference. Verify interaction state and calculations unchanged, not merely visual screenshot.
- Screen reader: inspect named controls and text; do not claim a status announcement if the source only updates a visual span.

Specific regression concerns: Existing w80/h60 expected summary. Additional min/max, path coordinate and line bounds, stable one path/line per redraw.

No universal accessibility certification is claimed. Use synthetic inputs only. [Native contract](API.md) · [test plan](TESTING.md).
