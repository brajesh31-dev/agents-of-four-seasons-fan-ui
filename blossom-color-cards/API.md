# Blossom Color Cards — actual native contract

Read [markup](index.html), [script](blossom-color-cards.js) and [CSS](blossom-color-cards.css). The script is an immediately invoked closure bound to a compatible document, not an importable class or custom element.

| Native selector | DOM type | Actual trigger | Meaning |
| --- | --- | --- | --- |
| `#shade` | `HTMLSelectElement` | read on Add | Pink/White/Peach |
| `#stamp` | `HTMLButtonElement` | click | Add unless cap40 |
| `#undo` | `HTMLButtonElement` | click | Pop last disabled empty |

| Output | Type | Actual observation |
| --- | --- | --- |
| `#flowers` | `HTMLDivElement` | Labelled spans per stamp |
| `#summary` | `HTMLSpanElement` | n BLOSSOMS |

## State transitions

Array starts empty; Add appends selected Pink/White/Peach up to 40; at cap remains enabled but append ignored. Draw one labelled colored blossom span per stored value. Summary is aggregate count only, not numeric per-shade tally. Undo pops last and disables at zero. No clear/export, reload resets.

Use actual native input/change/click (or read fields on the action button where specified). Setting a DOM property without the matching native event does not itself run the handler. No emitted custom events, exported runtime class, persistence, networking or form association. [DOM declarations](types/component.d.ts) are consumer/testing types, not runtime exports. [Contract inventory](contracts/component.json) and [fixture](tests/fixtures/scenario.json) describe existing state.

Decorative botanical glyphs, no identification, cultivation or real dataset.
