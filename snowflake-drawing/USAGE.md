# Using Snowflake Drawing

Open the [standalone page](index.html) on local static HTTP. Identify each labelled native input and actual model output. Original illustrated context is separate from functional state.

## Worked practice

Set8 spokes and branch30; verify eight SVG groups and exact text.

Fresh document expectations:
- `#summary`: text = `6 SPOKES · 22 BRANCH`.
- `#flake g`: count = `6`.
- `#flake circle`: count = `1`.

The [fixture sequence](tests/fixtures/scenario.json) gives exact action/check pairs. Operate each actual control and compare output before advancing. Reload restores initial closure and input markup; do not infer persistent save.

## Correcting state

Ranges spokes3–12 default6, branch10–38 default22. Replace SVG with circle centered120,120 radius110 and n g/path groups rotated i*360/n about 120,120. Each path central stroke and branches offset ±b,-b from 120,70; b is coordinate parameter not physical measured branch length. Text n SPOKES · b BRANCH. No export or weather inference.

Original decorative radial paper design, no actual weather, crystals or physical measurement.

See [API](API.md), [accessibility](ACCESSIBILITY.md), [tests](TESTING.md).
