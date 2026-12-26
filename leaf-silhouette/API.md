# Leaf Silhouette — actual native contract

Read [markup](index.html), [script](leaf-silhouette.js) and [CSS](leaf-silhouette.css). The script is an immediately invoked closure bound to a compatible document, not an importable class or custom element.

| Native selector | DOM type | Actual trigger | Meaning |
| --- | --- | --- | --- |
| `#width` | `HTMLInputElement` | input | 25–100 default55 |
| `#height` | `HTMLInputElement` | input | 30–90 default70 |

| Output | Type | Actual observation |
| --- | --- | --- |
| `#leaf` | `SVGSVGElement` | SVG one path and one line |
| `#summary` | `HTMLSpanElement` | 2w × 2h MOCK UNITS |

## State transitions

Width parameter25–100 default55 and height30–90 default70. Redraw replaces SVG children with symmetric quadratic path M130 (100-h) Q(130+w)100 ... and vertical line from 100-h to100+h. Summary 2w × 2h MOCK UNITS is a parameter label, not actual quadratic bounding width. No export or physical measurement.

Use actual native input/change/click (or read fields on the action button where specified). Setting a DOM property without the matching native event does not itself run the handler. No emitted custom events, exported runtime class, persistence, networking or form association. [DOM declarations](types/component.d.ts) are consumer/testing types, not runtime exports. [Contract inventory](contracts/component.json) and [fixture](tests/fixtures/scenario.json) describe existing state.

Decorative geometry, not actual plant identification, biology or measurement.
