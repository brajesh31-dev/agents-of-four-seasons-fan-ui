# Tea Table Map: actual native interface

There is no exported JS API, custom element, CustomEvent, or event.detail state object. Runtime uses fixed document-wide selectors and a private IIFE. Native input/change/click notifications are the real interaction paths, and visible DOM contains the observed state.

| Native selector / dynamic output | Actual behavior |
| --- | --- |
| `#table > button` | Eight dynamically rebuilt buttons, native click, aria-label Place N open/reserved and aria-pressed false/true. |
| `#clear` | Reset seats click, no undo. |
| `#summary` | Count of available boolean positions; #status not updated. |

## State and model invariants

Eight fictional seats start open (false). Each native button toggles its own boolean, and #summary counts false states. Reserving place1 and3 gives6 SEATS OPEN; clicking either again releases it. Reset fills all false. This is a simple independent-place toggle, not actual tea-house table availability, group booking or payment, no dates, party data or external service. Source retains no histories; reload starts all open. Render replaces all eight buttons and restores focus to clicked index when supplied.

## Export boundary

None.

A host should not interpret visual changes as a remote action or modify generated markup to mutate private state. Do not log/send user-provided strings or fictional record details beyond intended local use. See [static source contract](contracts/component.json) and [runtime](tea-table-map.js).
