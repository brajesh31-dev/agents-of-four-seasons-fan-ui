# Festival Invitations — actual native contract

Read [markup](index.html), [script](festival-invitations.js) and [CSS](festival-invitations.css). The script is an immediately invoked closure bound to a compatible document, not an importable class or custom element.

| Native selector | DOM type | Actual trigger | Meaning |
| --- | --- | --- | --- |
| `#name` | `HTMLInputElement` | read on Save | Name max40 trimmed, nonempty |
| `#season` | `HTMLSelectElement` | read on Save | Spring/Summer/Autumn/Winter |
| `#reply` | `HTMLSelectElement` | read on Save | Accepted/Pending |
| `#save` | `HTMLButtonElement` | click | Upsert name+season |
| `#view` | `HTMLSelectElement` | change | All or season |

| Output | Type | Actual observation |
| --- | --- | --- |
| `#invites` | `HTMLDivElement` | Visible literal name · season · reply cards |
| `#summary` | `HTMLSpanElement` | Accepted/visible ACCEPTED |

## State transitions

Empty local array. Save trims name, ignores blank, removes exact case-sensitive name+season duplicates and appends current name, season, reply; same name another season separate. Accepted/Pending only. View change filters All or selected season. Summary accepted/visible, not global when filtered. Blank still redraws. No actual invitation, deletion, reset, export or storage.

Use actual native input/change/click (or read fields on the action button where specified). Setting a DOM property without the matching native event does not itself run the handler. No emitted custom events, exported runtime class, persistence, networking or form association. [DOM declarations](types/component.d.ts) are consumer/testing types, not runtime exports. [Contract inventory](contracts/component.json) and [fixture](tests/fixtures/scenario.json) describe existing state.

Fictional names only; no actual RSVP, contact record, invitation, bookings or network.
