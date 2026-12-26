# Seasonal Market Cards: actual native interface

There is no exported JS API, custom element, CustomEvent, or event.detail state object. Runtime uses fixed document-wide selectors and a private IIFE. Native input/change/click notifications are the real interaction paths, and visible DOM contains the observed state.

| Native selector / dynamic output | Actual behavior |
| --- | --- |
| `#season` | Native select All/Spring/Summer/Autumn/Winter, change event. |
| `#cards > .card` | Rebuilt visible rows, strong name/count, Add and Remove buttons. |
| `#clear` | Native click zeroes all counts while retaining filter. |
| `#summary` | Aggregate count across entire catalog; #status unused. |

## State and model invariants

Four fixed fictional items Cherry card (Spring), Fern bookplate (Summer), Maple print (Autumn), Frost envelope (Winter). Counts initially0 all. Add increments one selected item without upper cap; Remove clamps at0 (button still enabled at zero). Filter All/Spring/Summer/Autumn/Winter changes which rows appear, not stored quantities. Summary always aggregate across all seasons, including hidden rows. Clear quantities sets all counts to0 and leaves filter selected. No costs, available stock, real cart checkout, money, actual product records or inventory export. Reload returns All/default0. Draw rebuilds rows; no persistent identifiers exposed except fixed names/order.

## Export boundary

None.

A host should not interpret visual changes as a remote action or modify generated markup to mutate private state. Do not log/send user-provided strings or fictional record details beyond intended local use. See [static source contract](contracts/component.json) and [runtime](seasonal-market-cards.js).
