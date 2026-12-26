# Paper Lantern Row: actual native interface

There is no exported JS API, custom element, CustomEvent, or event.detail state object. Runtime uses fixed document-wide selectors and a private IIFE. Native input/change/click notifications are the real interaction paths, and visible DOM contains the observed state.

| Native selector / dynamic output | Actual behavior |
| --- | --- |
| `#pattern` | Native select Spring/Summer/Autumn/Winter, input event; source does not register change. |
| `#count` | Native range2–12 default6, input. |
| `#lanterns > span` | Rebuilt each render, inline background alternating palette, aria-label season + position. |
| `#summary` | Count + uppercase season + MOTIFS; #status not updated. |

## State and model invariants

A row of 2–12 purely decorative lantern motifs is regenerated whenever count or seasonal pattern changes. Default6 Spring. The four palette pairs are Spring #e9a5bb/#f9eee2, Summer #8faf77/#dce9c1, Autumn #d99652/#f6dfac, Winter #9b9bc7/#e6e2f4. Index0 uses first color, index1 second; each following alternates. For an odd count the first color has one more instance. No independent lantern editing, lighting, illumination intensity or physical installation. State is current native fields only; no persistence. CSS flex-wrap and rounded spans draw graphical paper row; count is total motifs not distinct hues.

## Export boundary

None.

A host should not interpret visual changes as a remote action or modify generated markup to mutate private state. Do not log/send user-provided strings or fictional record details beyond intended local use. See [static source contract](contracts/component.json) and [runtime](paper-lantern-row.js).
