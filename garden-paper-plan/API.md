# Garden Paper Plan — actual native contract

Read [markup](index.html), [script](garden-paper-plan.js) and [CSS](garden-paper-plan.css). The script is an immediately invoked closure bound to a compatible document, not an importable class or custom element.

| Native selector | DOM type | Actual trigger | Meaning |
| --- | --- | --- | --- |
| `#motif` | `HTMLSelectElement` | read on Plot click | Cherry/Hydrangea/Maple/Snow/Empty |
| `#plots` | `HTMLDivElement` | generated click | Six named plot buttons |
| `#clear` | `HTMLButtonElement` | click | Empty all |

| Output | Type | Actual observation |
| --- | --- | --- |
| `#plots` | `HTMLDivElement` | Six buttons with actual motif label and color |
| `#summary` | `HTMLSpanElement` | n/6 FILLED |

## State transitions

Six Empty cells. Native select Cherry/Hydrangea/Maple/Snow/Empty. Plot click replaces motif (not swap/drag), redraw all six named buttons color/text, focus clicked index. Count nonempty /6. Empty clears single; Clear empties all. Duplicates allowed, no undo/export/storage.

Use actual native input/change/click (or read fields on the action button where specified). Setting a DOM property without the matching native event does not itself run the handler. No emitted custom events, exported runtime class, persistence, networking or form association. [DOM declarations](types/component.d.ts) are consumer/testing types, not runtime exports. [Contract inventory](contracts/component.json) and [fixture](tests/fixtures/scenario.json) describe existing state.

Decorative paper plan only, not gardening plan, horticulture advice or real plants.
