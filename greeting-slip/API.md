# Greeting Slip — actual native contract

Read [markup](index.html), [script](greeting-slip.js) and [CSS](greeting-slip.css). The script is an immediately invoked closure bound to a compatible document, not an importable class or custom element.

| Native selector | DOM type | Actual trigger | Meaning |
| --- | --- | --- | --- |
| `#season` | `HTMLSelectElement` | input | Winter/Spring/Summer/Autumn |
| `#text` | `HTMLTextAreaElement` | input | Warm wishes, maxlength200 |
| `#export` | `HTMLButtonElement` | click | Local greeting.txt download |

| Output | Type | Actual observation |
| --- | --- | --- |
| `#paper` | `HTMLDivElement` | Seasonal background |
| `#heading` | `HTMLHeadingElement` | Season greeting |
| `#message` | `HTMLParagraphElement` | Literal text |
| `#summary` | `HTMLSpanElement` | UTF-16 length + CHARS |

## State transitions

Native season default Winter, textarea Warm wishes with maxlength200. Input on either updates seasonal background, heading season + greeting, literal message via textContent and JS string.length (UTF-16 code units, not grapheme count). Download makes greeting.txt with heading followed by newline and actual message, text/plain Blob. String branch adds no extra trailing newline. Revokes object URL after 1s. Empty allowed, no submission or save.

Use actual native input/change/click (or read fields on the action button where specified). Setting a DOM property without the matching native event does not itself run the handler. No emitted custom events, exported runtime class, persistence, networking or form association. [DOM declarations](types/component.d.ts) are consumer/testing types, not runtime exports. [Contract inventory](contracts/component.json) and [fixture](tests/fixtures/scenario.json) describe existing state.

Only original fictional wording; no sending, recipient, personal data, protected quotes or external services. Local file can remain in downloads.
