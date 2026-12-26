# Using Season Time Blocks

Open the [standalone page](index.html) on local static HTTP. Identify each labelled native input and actual model output. Original illustrated context is separate from functional state.

## Worked practice

Decorate60 exactly fills budget, Decorate90 gives 30 MIN OVER.

Fresh document expectations:
- `#summary`: text = `30 MIN LEFT`.
- `#blocks .card`: count = `4`.

The [fixture sequence](tests/fixtures/scenario.json) gives exact action/check pairs. Operate each actual control and compare output before advancing. Reload restores initial closure and input markup; do not infer persistent save.

## Correcting state

Four native ranges 0–90 step15 default 30,30,15,15. Read all on input, create Decorate/Craft/Tea/Letters cards with minutes; sum <=120 gives remaining MIN LEFT, else excess MIN OVER. Exact full 0 MIN LEFT. Independent sliders allow over-allocation instead of clamping or rejection. No commit, actual schedule or timer.

Illustrative minute budget only, no operational event timing or time management commitment.

See [API](API.md), [accessibility](ACCESSIBILITY.md), [tests](TESTING.md).
