# Washi Swatches: actual native interface

There is no exported JS API, custom element, CustomEvent, or event.detail state object. Runtime uses fixed document-wide selectors and a private IIFE. Native input/change/click notifications are the real interaction paths, and visible DOM contains the observed state.

| Native selector / dynamic output | Actual behavior |
| --- | --- |
| `#a,#b,#c` | Native color inputs, input. |
| `#palette > .card` | Always three recreated cards, span uppercase hex, inline border-left. |
| `#summary` | Number of distinct string values + DISTINCT INKS; #status empty. |

## State and model invariants

Three native color inputs A/B/C default #ad506e, #587c4e, #b18848. Render reads current strings, creates three card divs with text uppercase hex and 30px left border solid chosen color. Summary new Set(values).size counts unique exact native strings, not number of displayed swatches; duplicates remain as three cards in input order. No RGB blending, color contrast computation, ink formulation, material calibration or export. If all equal, 1 DISTINCT INKS (actual plural string). No stored palettes or reordering; reload restores defaults.

## Export boundary

None.

A host should not interpret visual changes as a remote action or modify generated markup to mutate private state. Do not log/send user-provided strings or fictional record details beyond intended local use. See [static source contract](contracts/component.json) and [runtime](washi-swatches.js).
