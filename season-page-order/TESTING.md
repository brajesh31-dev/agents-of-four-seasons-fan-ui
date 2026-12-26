# Testing — Season Page Order

Existing [browser suite](../tools/test-components.cjs) uses 930/390/320 CSS pixels, narrowest reduced-motion, real standalone pages, image decoding, overflow and page error checks. With the existing configured browser runtime, the exact chapter command from repository root is:

```sh
TEST_ONLY=season-page-order node tools/test-components.cjs
```

The documentation task did not execute hosted browser checks. Record exact source commit, environment, browser results and limitations. The [fixture](tests/fixtures/scenario.json) is a source-derived native action/check specification.

## Specific coverage

Existing browser case checks both results, two actual swaps. Add first disabled, reset and stale explicit check result after another move.

Check initial TRY AGAIN; Up Spring, Up Autumn, Check MATCHED CYCLE; restore.

## Model invariants to inspect

Initial [Summer, Spring, Winter, Autumn], target [Spring, Summer, Autumn, Winter]. Up swaps with previous; first disabled. Redraw tries focus at moved index; if first now disabled focus may fail. Check explicitly compares exact array and sets MATCHED CYCLE or TRY AGAIN; moving after check does not clear previous summary. Reset restores initial and clears summary. No drag/drop or undo.

Test actual rendered text, native event and state, not decorative image. Keep source archive install, code-only archive verification and current Pages results separate. No audio generation/playback, real-world data or external actions required.
