# Snowflake Drawing — actual native contract

Read [markup](index.html), [script](snowflake-drawing.js) and [CSS](snowflake-drawing.css). The script is an immediately invoked closure bound to a compatible document, not an importable class or custom element.

| Native selector | DOM type | Actual trigger | Meaning |
| --- | --- | --- | --- |
| `#spokes` | `HTMLInputElement` | input | 3–12 default6 |
| `#length` | `HTMLInputElement` | input | 10–38 default22 |

| Output | Type | Actual observation |
| --- | --- | --- |
| `#flake` | `SVGSVGElement` | SVG circle plus n rotated groups |
| `#summary` | `HTMLSpanElement` | n SPOKES · b BRANCH |

## State transitions

Ranges spokes3–12 default6, branch10–38 default22. Replace SVG with circle centered120,120 radius110 and n g/path groups rotated i*360/n about 120,120. Each path central stroke and branches offset ±b,-b from 120,70; b is coordinate parameter not physical measured branch length. Text n SPOKES · b BRANCH. No export or weather inference.

Use actual native input/change/click (or read fields on the action button where specified). Setting a DOM property without the matching native event does not itself run the handler. No emitted custom events, exported runtime class, persistence, networking or form association. [DOM declarations](types/component.d.ts) are consumer/testing types, not runtime exports. [Contract inventory](contracts/component.json) and [fixture](tests/fixtures/scenario.json) describe existing state.

Original decorative radial paper design, no actual weather, crystals or physical measurement.
