# Date Distance — actual native contract

Read [markup](index.html), [script](date-distance.js) and [CSS](date-distance.css). The script is an immediately invoked closure bound to a compatible document, not an importable class or custom element.

| Native selector | DOM type | Actual trigger | Meaning |
| --- | --- | --- | --- |
| `#start` | `HTMLInputElement` | input | Date default 2026-06-01 |
| `#end` | `HTMLInputElement` | input | Date default 2026-06-21 |

| Output | Type | Actual observation |
| --- | --- | --- |
| `#distance` | `HTMLParagraphElement` | Actual n days or invalid prompt |

## State transitions

Parse native start and end at UTC midnight by appending T00:00Z, subtract milliseconds /86400000 only when finite and end>=start. Equal dates 0 days, reversed/invalid/empty same Choose end on or after start message. Native input redraws; no submit/reset, status update or download. #summary remains empty. This is interval length, not inclusive date count.

Use actual native input/change/click (or read fields on the action button where specified). Setting a DOM property without the matching native event does not itself run the handler. No emitted custom events, exported runtime class, persistence, networking or form association. [DOM declarations](types/component.d.ts) are consumer/testing types, not runtime exports. [Contract inventory](contracts/component.json) and [fixture](tests/fixtures/scenario.json) describe existing state.

Fictional UTC arithmetic; no real booking, legal calendar or timezone scheduling.
