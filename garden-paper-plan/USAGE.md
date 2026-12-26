# Using Garden Paper Plan

Open the [standalone page](index.html) on local static HTTP. Identify each labelled native input and actual model output. Original illustrated context is separate from functional state.

## Worked practice

Fill plot1 Cherry and plot3 Maple; overwrite plot1 Maple still two; set Empty then clear all.

Fresh document expectations:
- `#summary`: text = `0/6 FILLED`.
- `#plots button`: count = `6`.

The [fixture sequence](tests/fixtures/scenario.json) gives exact action/check pairs. Operate each actual control and compare output before advancing. Reload restores initial closure and input markup; do not infer persistent save.

## Correcting state

Six Empty cells. Native select Cherry/Hydrangea/Maple/Snow/Empty. Plot click replaces motif (not swap/drag), redraw all six named buttons color/text, focus clicked index. Count nonempty /6. Empty clears single; Clear empties all. Duplicates allowed, no undo/export/storage.

Decorative paper plan only, not gardening plan, horticulture advice or real plants.

See [API](API.md), [accessibility](ACCESSIBILITY.md), [tests](TESTING.md).
