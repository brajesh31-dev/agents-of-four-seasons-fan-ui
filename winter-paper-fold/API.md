# Winter Paper Fold: actual native interface

There is no exported JS API, custom element, CustomEvent, or event.detail state object. Runtime uses fixed document-wide selectors and a private IIFE. Native input/change/click notifications are the real interaction paths, and visible DOM contains the observed state.

| Native selector / dynamic output | Actual behavior |
| --- | --- |
| `#height` | Range20–100 default55, input. |
| `#shade` | Select fixed three hex values, input. |
| `#fold rect` | Rebuilt rectangle fixed geometry, selected fill. |
| `#fold path` | Rebuilt triangular path apex 40+height. |
| `#summary` | FLAP h UNITS; #status unused. |

## State and model invariants

Despite original brief saying angle, implemented input is vertical flap height 20–100 in model SVG units, default55, not degrees. SVG viewBox240×200 draws rectangle x30 y40 width180 height125 with selected paper shade, then white filled triangular flap path M30 40 L120 (40+h) L210 40 Z. For h55 apex y95; h80 apex120; h100 apex140. No 3D hinge, actual material fold geometry, physical crease allowance or angle calculation. Shades Frost #dcd9f1, Cherry #f2d9e0, Green #e4e9d6 update rectangle fill only. Both inputs rebuild two shapes, no export or reset button except reload. Decorative diagram not repair or folding directions.

## Export boundary

None.

A host should not interpret visual changes as a remote action or modify generated markup to mutate private state. Do not log/send user-provided strings or fictional record details beyond intended local use. See [static source contract](contracts/component.json) and [runtime](winter-paper-fold.js).
