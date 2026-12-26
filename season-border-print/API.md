# Season Border Print: actual native interface

There is no exported JS API, custom element, CustomEvent, or event.detail state object. Runtime uses fixed document-wide selectors and a private IIFE. Native input/change/click notifications are the real interaction paths, and visible DOM contains the observed state.

| Native selector / dynamic output | Actual behavior |
| --- | --- |
| `#motif` | Select Dots/Stripes/Checks, input. |
| `#scale` | Range8–30 value16, input. |
| `#frame` | Inline backgroundImage fixed motif string, backgroundSize equal scale pair. |
| `#summary` | Motif uppercase · s PX, #status empty. |

## State and model invariants

Three fixed predefined CSS background-image strings: Dots radial-gradient with magenta and fixed 2/3px dot stops; Stripes repeating-linear-gradient45deg fixed3/9px color stops; Checks conic-gradient with quarter turns. Native scale8–30 default16 changes backgroundSize to equal square s px s px, not gradient stop sizes, border thickness or actual print dimensions. Frame has decorative 20px padding and paper child. Motif default Dots. Scale retained when motif changes. No SVG export, raster generation, arbitrary gradient text, physical print preparation or color calibration. Motif drawn by existing CSS and local JS inline background only.

## Export boundary

None.

A host should not interpret visual changes as a remote action or modify generated markup to mutate private state. Do not log/send user-provided strings or fictional record details beyond intended local use. See [static source contract](contracts/component.json) and [runtime](season-border-print.js).
