# Using Season Page Order

Open the [standalone page](index.html) on local static HTTP. Identify each labelled native input and actual model output. Original illustrated context is separate from functional state.

## Worked practice

Check initial TRY AGAIN; Up Spring, Up Autumn, Check MATCHED CYCLE; restore.

Fresh document expectations:
- `#summary`: text = ``.
- `#pages .row`: count = `4`.
- `#pages .row:first-child button`: disabled = `True`.

The [fixture sequence](tests/fixtures/scenario.json) gives exact action/check pairs. Operate each actual control and compare output before advancing. Reload restores initial closure and input markup; do not infer persistent save.

## Correcting state

Initial [Summer, Spring, Winter, Autumn], target [Spring, Summer, Autumn, Winter]. Up swaps with previous; first disabled. Redraw tries focus at moved index; if first now disabled focus may fail. Check explicitly compares exact array and sets MATCHED CYCLE or TRY AGAIN; moving after check does not clear previous summary. Reset restores initial and clears summary. No drag/drop or undo.

Fictional sequence puzzle only, no actual ceremony, weather or external action.

See [API](API.md), [accessibility](ACCESSIBILITY.md), [tests](TESTING.md).
