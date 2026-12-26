# Accessibility — Greeting Slip

Native labels, text and count remain legible independent of color. Check markup-like literals and wrapping, native max length and keyboard download. Summary not live region.

## Review in the actual document

- Keyboard-only: reach native inputs/actions with Tab/Shift+Tab and operate via the appropriate keys. Observe focus after redraw and disabled states.
- Actual model: Select Spring and type Hello blooms; heading Spring greeting, 12 CHARS.
- Narrow/zoomed layout: compare scroll width and text at 930, 390 and 320 CSS pixels; preserve labels, actual text states and visible focus rather than relying on illustration or color.
- Reduce motion: source CSS disables transitions under preference. Verify interaction state and calculations unchanged, not merely visual screenshot.
- Screen reader: inspect named controls and text; do not claim a status announcement if the source only updates a visual span.

Specific regression concerns: Existing baseline checks Spring heading and 12 chars. Additional checks blank, literal text, native max length, actual file contents and name; pre-existing test does not read download.

No universal accessibility certification is claimed. Use synthetic inputs only. [Native contract](API.md) · [test plan](TESTING.md).
