# Using Festival Invitations

Open the [standalone page](index.html) on local static HTTP. Identify each labelled native input and actual model output. Original illustrated context is separate from functional state.

## Worked practice

Save Paper club as accepted; change reply pending and save replaces pair; same name Summer is separate; filter Summer.

Fresh document expectations:
- `#summary`: text = `0/0 ACCEPTED`.
- `#invites .card`: count = `0`.

The [fixture sequence](tests/fixtures/scenario.json) gives exact action/check pairs. Operate each actual control and compare output before advancing. Reload restores initial closure and input markup; do not infer persistent save.

## Correcting state

Empty local array. Save trims name, ignores blank, removes exact case-sensitive name+season duplicates and appends current name, season, reply; same name another season separate. Accepted/Pending only. View change filters All or selected season. Summary accepted/visible, not global when filtered. Blank still redraws. No actual invitation, deletion, reset, export or storage.

Fictional names only; no actual RSVP, contact record, invitation, bookings or network.

See [API](API.md), [accessibility](ACCESSIBILITY.md), [tests](TESTING.md).
