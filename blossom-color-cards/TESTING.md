# Testing — Blossom Color Cards

Existing [browser suite](../tools/test-components.cjs) uses 930/390/320 CSS pixels, narrowest reduced-motion, real standalone pages, image decoding, overflow and page error checks. With the existing configured browser runtime, the exact chapter command from repository root is:

```sh
TEST_ONLY=blossom-color-cards node tools/test-components.cjs
```

The documentation task did not execute hosted browser checks. Record exact source commit, environment, browser results and limitations. The [fixture](tests/fixtures/scenario.json) is a source-derived native action/check specification.

## Specific coverage

Existing two stamps then undo. Add cap40 plus ignored 41, LIFO labels, disabled zero.

Stamp Pink then White; Undo removes White, count One and Pink remains.

## Model invariants to inspect

Array starts empty; Add appends selected Pink/White/Peach up to 40; at cap remains enabled but append ignored. Draw one labelled colored blossom span per stored value. Summary is aggregate count only, not numeric per-shade tally. Undo pops last and disables at zero. No clear/export, reload resets.

Test actual rendered text, native event and state, not decorative image. Keep source archive install, code-only archive verification and current Pages results separate. No audio generation/playback, real-world data or external actions required.
