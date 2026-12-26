# Month Page — actual native contract

Read [markup](index.html), [script](month-page.js) and [CSS](month-page.css). The script is an immediately invoked closure bound to a compatible document, not an importable class or custom element.

| Native selector | DOM type | Actual trigger | Meaning |
| --- | --- | --- | --- |
| `#month` | `HTMLInputElement` | change | Native month default 2028-02 |
| `#prev` | `HTMLButtonElement` | click | Previous month |
| `#next` | `HTMLButtonElement` | click | Next month |
| `#calendar` | `HTMLDivElement` | generated click | Day buttons choose actual selected date |

| Output | Type | Actual observation |
| --- | --- | --- |
| `#summary` | `HTMLSpanElement` | Number of days + DAYS |
| `#calendar` | `HTMLDivElement` | Leading blank spans, actual day buttons |
| `#selected` | `HTMLParagraphElement` | Choose a day or ISO date |

## State transitions

Native month 2028-02 defaults; Date.UTC(y,m,0) yields days and Date.UTC(y,m-1,1) first weekday. Render leading blank spans and valid day buttons. Choose day sets selected YYYY-MM-DD and redraws pressed state. Previous/next moves UTC month and clears selection; native month change also clears. Empty malformed input returns early, potentially leaving earlier grid. Date.UTC year 0–99 behavior means it is not an unlimited historical calendar.

Use actual native input/change/click (or read fields on the action button where specified). Setting a DOM property without the matching native event does not itself run the handler. No emitted custom events, exported runtime class, persistence, networking or form association. [DOM declarations](types/component.d.ts) are consumer/testing types, not runtime exports. [Contract inventory](contracts/component.json) and [fixture](tests/fixtures/scenario.json) describe existing state.

Local calendar example; no real scheduling, bookings or stored dates.
