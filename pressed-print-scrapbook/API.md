# Pressed Print Scrapbook — actual native contract

Read [markup](index.html), [script](pressed-print-scrapbook.js) and [CSS](pressed-print-scrapbook.css). The script is an immediately invoked closure bound to a compatible document, not an importable class or custom element.

| Native selector | DOM type | Actual trigger | Meaning |
| --- | --- | --- | --- |
| `#title` | `HTMLInputElement` | read on Add | maxlength40 default Spring walk |
| `#motif` | `HTMLSelectElement` | read on Add | Cherry print/Fern print/Maple print/Snow print |
| `#add` | `HTMLButtonElement` | click | Append trimmed nonempty title |
| `#pages` | `HTMLDivElement` | generated click | Remove current row |

| Output | Type | Actual observation |
| --- | --- | --- |
| `#pages` | `HTMLDivElement` | Literal title/motif cards with named Remove |
| `#summary` | `HTMLSpanElement` | n PAGES |

## State transitions

Closure empty array. Title default Spring walk native maxlength40, selected Cherry print/Fern print/Maple print/Snow print. Add trims nonempty title then appends {n,m}; duplicates allowed, field not cleared, no cap on record count. Draw cards literal title/motif and named Remove title; remove splices captured current index and redraws. Duplicate labels can be ambiguous; each button removes its own row. Summary n PAGES. Blank ignored without status; no undo/export/persistence.

Use actual native input/change/click (or read fields on the action button where specified). Setting a DOM property without the matching native event does not itself run the handler. No emitted custom events, exported runtime class, persistence, networking or form association. [DOM declarations](types/component.d.ts) are consumer/testing types, not runtime exports. [Contract inventory](contracts/component.json) and [fixture](tests/fixtures/scenario.json) describe existing state.

Fictional stationery only, no private journal, protected text, plant collection, specimen handling or gardening advice.
