# Testing — Snowflake Drawing

Existing [browser suite](../tools/test-components.cjs) uses 930/390/320 CSS pixels, narrowest reduced-motion, real standalone pages, image decoding, overflow and page error checks. With the existing configured browser runtime, the exact chapter command from repository root is:

```sh
TEST_ONLY=snowflake-drawing node tools/test-components.cjs
```

The documentation task did not execute hosted browser checks. Record exact source commit, environment, browser results and limitations. The [fixture](tests/fixtures/scenario.json) is a source-derived native action/check specification.

## Specific coverage

Baseline eight groups and summary. Add min/max, repeated redraw count, transform and path data at known parameters.

Set8 spokes and branch30; verify eight SVG groups and exact text.

## Model invariants to inspect

Ranges spokes3–12 default6, branch10–38 default22. Replace SVG with circle centered120,120 radius110 and n g/path groups rotated i*360/n about 120,120. Each path central stroke and branches offset ±b,-b from 120,70; b is coordinate parameter not physical measured branch length. Text n SPOKES · b BRANCH. No export or weather inference.

Test actual rendered text, native event and state, not decorative image. Keep source archive install, code-only archive verification and current Pages results separate. No audio generation/playback, real-world data or external actions required.
