# Using Date Distance

Open the [standalone page](index.html) on local static HTTP. Identify each labelled native input and actual model output. Original illustrated context is separate from functional state.

## Worked practice

Set end equal to start then earlier; verify 0 days and invalid prompt.

Fresh document expectations:
- `#distance`: text = `20 days`.
- `#start`: value = `2026-06-01`.
- `#end`: value = `2026-06-21`.

The [fixture sequence](tests/fixtures/scenario.json) gives exact action/check pairs. Operate each actual control and compare output before advancing. Reload restores initial closure and input markup; do not infer persistent save.

## Correcting state

Parse native start and end at UTC midnight by appending T00:00Z, subtract milliseconds /86400000 only when finite and end>=start. Equal dates 0 days, reversed/invalid/empty same Choose end on or after start message. Native input redraws; no submit/reset, status update or download. #summary remains empty. This is interval length, not inclusive date count.

Fictional UTC arithmetic; no real booking, legal calendar or timezone scheduling.

See [API](API.md), [accessibility](ACCESSIBILITY.md), [tests](TESTING.md).
