# Autumn Leaf Sort — actual native contract

Read [markup](index.html), [script](autumn-leaf-sort.js) and [CSS](autumn-leaf-sort.css). The script is an immediately invoked closure bound to a compatible document, not an importable class or custom element.

| Native selector | DOM type | Actual trigger | Meaning |
| --- | --- | --- | --- |
| `#color` | `HTMLSelectElement` | change | All/Amber/Red/Gold |
| `#sort` | `HTMLSelectElement` | change | Name/Number |

| Output | Type | Actual observation |
| --- | --- | --- |
| `#leaves` | `HTMLDivElement` | Filtered sorted literal cards |
| `#summary` | `HTMLSpanElement` | n PRINTS |

## State transitions

Static records Maple print Red4, Oval print Amber2, Star print Gold7, Round print Red1. Color All/Amber/Red/Gold filters exactly; Name localeCompare, Number asc. Filter creates new array before sorting; source records unchanged. Render joined name · color · number. Summary visible count, no edit/storage.

Use actual native input/change/click (or read fields on the action button where specified). Setting a DOM property without the matching native event does not itself run the handler. No emitted custom events, exported runtime class, persistence, networking or form association. [DOM declarations](types/component.d.ts) are consumer/testing types, not runtime exports. [Contract inventory](contracts/component.json) and [fixture](tests/fixtures/scenario.json) describe existing state.

Fictional decorative sample cards, no real leaf collection, taxonomy or data.
