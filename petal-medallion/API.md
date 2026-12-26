# Petal Medallion: actual native interface

There is no exported JS API, custom element, CustomEvent, or event.detail state object. Runtime uses fixed document-wide selectors and a private IIFE. Native input/change/click notifications are the real interaction paths, and visible DOM contains the observed state.

| Native selector / dynamic output | Actual behavior |
| --- | --- |
| `#count` | Range3–14 default6, input. |
| `#color` | Color default #ad506e, input. |
| `#flower ellipse` | Rebuilt n ellipses, exact fill/transform, two circles remain. |
| `#summary` | n PETALS; #status unused. |

## State and model invariants

Fixed decorative SVG viewBox240×240. Start count6, color #ad506e. Each render replaces group with background circle center120,120 radius112 fill#fcf3e4; n ellipses with center120,74 rx19 ry45, chosen color opacity.8, rotation i×360/n about120,120; final central circle radius15 #d9b167. Native range n3–14 controls number and angular spacing; at12, 30° increments, last330°. Color affects ellipse fill only. Repaint whole SVG; no animation, image export, species recognition, real botanical advice or custom geometric editing. Source illustration outside SVG and not embedded runtime.

## Export boundary

None.

A host should not interpret visual changes as a remote action or modify generated markup to mutate private state. Do not log/send user-provided strings or fictional record details beyond intended local use. See [static source contract](contracts/component.json) and [runtime](petal-medallion.js).
