# Season Time Blocks — actual native contract

Read [markup](index.html), [script](season-time-blocks.js) and [CSS](season-time-blocks.css). The script is an immediately invoked closure bound to a compatible document, not an importable class or custom element.

| Native selector | DOM type | Actual trigger | Meaning |
| --- | --- | --- | --- |
| `#a` | `HTMLInputElement` | input | Decorate 0–90 step15 default30 |
| `#b` | `HTMLInputElement` | input | Craft 0–90 step15 default30 |
| `#c` | `HTMLInputElement` | input | Tea 0–90 step15 default15 |
| `#d` | `HTMLInputElement` | input | Letters 0–90 step15 default15 |

| Output | Type | Actual observation |
| --- | --- | --- |
| `#blocks` | `HTMLDivElement` | Four cards with current minutes |
| `#summary` | `HTMLSpanElement` | MIN LEFT or MIN OVER |

## State transitions

Four native ranges 0–90 step15 default 30,30,15,15. Read all on input, create Decorate/Craft/Tea/Letters cards with minutes; sum <=120 gives remaining MIN LEFT, else excess MIN OVER. Exact full 0 MIN LEFT. Independent sliders allow over-allocation instead of clamping or rejection. No commit, actual schedule or timer.

Use actual native input/change/click (or read fields on the action button where specified). Setting a DOM property without the matching native event does not itself run the handler. No emitted custom events, exported runtime class, persistence, networking or form association. [DOM declarations](types/component.d.ts) are consumer/testing types, not runtime exports. [Contract inventory](contracts/component.json) and [fixture](tests/fixtures/scenario.json) describe existing state.

Illustrative minute budget only, no operational event timing or time management commitment.
