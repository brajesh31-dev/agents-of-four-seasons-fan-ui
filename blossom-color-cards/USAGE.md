# Using Blossom Color Cards

Open the [standalone page](index.html) on local static HTTP. Identify each labelled native input and actual model output. Original illustrated context is separate from functional state.

## Worked practice

Stamp Pink then White; Undo removes White, count One and Pink remains.

Fresh document expectations:
- `#summary`: text = `0 BLOSSOMS`.
- `#undo`: disabled = `True`.
- `#flowers span`: count = `0`.

The [fixture sequence](tests/fixtures/scenario.json) gives exact action/check pairs. Operate each actual control and compare output before advancing. Reload restores initial closure and input markup; do not infer persistent save.

## Correcting state

Array starts empty; Add appends selected Pink/White/Peach up to 40; at cap remains enabled but append ignored. Draw one labelled colored blossom span per stored value. Summary is aggregate count only, not numeric per-shade tally. Undo pops last and disables at zero. No clear/export, reload resets.

Decorative botanical glyphs, no identification, cultivation or real dataset.

See [API](API.md), [accessibility](ACCESSIBILITY.md), [tests](TESTING.md).
