# Gift Ribbon Wrap: actual native interface

There is no exported JS API, custom element, CustomEvent, or event.detail state object. Runtime uses fixed document-wide selectors and a private IIFE. Native input/change/click notifications are the real interaction paths, and visible DOM contains the observed state.

| Native selector / dynamic output | Actual behavior |
| --- | --- |
| `#paper` | Native select fixed 4 hex values, input event. |
| `#color` | Native select 4 fixed ribbon hex values, input event. |
| `#width` | Range5–35 default15 input. |
| `#wrap`, `#ribbon` | Inline background and ribbon width CSS; #summary width text; #status empty. |

## State and model invariants

A simple digital paper rectangle with centered ribbon, no physical craft dimensions. Default paper Cherry #efd1da, ribbon Rose #ad506e, width15%. Paper options #efd1da/#cce0bc/#f1d1a1/#dcd9f1. Ribbon #ad506e/#587c4e/#b18848/#717aa1. Width native range5–35 percent of wrap box; no cm/measure. CSS #wrap position relative and 170px tall; span centered left50% transform translateX(-50%), top/bottom0 and inline borders. Changing paper/ribbon independently sets inline backgrounds, width updates summary. No actual wrapping, export, image rendering, cutting measurements or material procurement.

## Export boundary

None.

A host should not interpret visual changes as a remote action or modify generated markup to mutate private state. Do not log/send user-provided strings or fictional record details beyond intended local use. See [static source contract](contracts/component.json) and [runtime](gift-ribbon-wrap.js).
