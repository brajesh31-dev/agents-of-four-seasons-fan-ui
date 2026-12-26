# Season Page Order — actual native contract

Read [markup](index.html), [script](season-page-order.js) and [CSS](season-page-order.css). The script is an immediately invoked closure bound to a compatible document, not an importable class or custom element.

| Native selector | DOM type | Actual trigger | Meaning |
| --- | --- | --- | --- |
| `#pages` | `HTMLDivElement` | generated click | Up season buttons |
| `#check` | `HTMLButtonElement` | click | Check exact order |
| `#reset` | `HTMLButtonElement` | click | Restore initial and clear summary |

| Output | Type | Actual observation |
| --- | --- | --- |
| `#pages` | `HTMLDivElement` | Four ordered .row items |
| `#summary` | `HTMLSpanElement` | Empty, TRY AGAIN or MATCHED CYCLE |

## State transitions

Initial [Summer, Spring, Winter, Autumn], target [Spring, Summer, Autumn, Winter]. Up swaps with previous; first disabled. Redraw tries focus at moved index; if first now disabled focus may fail. Check explicitly compares exact array and sets MATCHED CYCLE or TRY AGAIN; moving after check does not clear previous summary. Reset restores initial and clears summary. No drag/drop or undo.

Use actual native input/change/click (or read fields on the action button where specified). Setting a DOM property without the matching native event does not itself run the handler. No emitted custom events, exported runtime class, persistence, networking or form association. [DOM declarations](types/component.d.ts) are consumer/testing types, not runtime exports. [Contract inventory](contracts/component.json) and [fixture](tests/fixtures/scenario.json) describe existing state.

Fictional sequence puzzle only, no actual ceremony, weather or external action.
