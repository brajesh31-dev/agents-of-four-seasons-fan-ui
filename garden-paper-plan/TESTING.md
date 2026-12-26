# Testing — Garden Paper Plan

Existing [browser suite](../tools/test-components.cjs) uses 930/390/320 CSS pixels, narrowest reduced-motion, real standalone pages, image decoding, overflow and page error checks. With the existing configured browser runtime, the exact chapter command from repository root is:

```sh
TEST_ONLY=garden-paper-plan node tools/test-components.cjs
```

The documentation task did not execute hosted browser checks. Record exact source commit, environment, browser results and limitations. The [fixture](tests/fixtures/scenario.json) is a source-derived native action/check specification.

## Specific coverage

Baseline two filled then clear. Add same plot overwrite, individual Empty, duplicates and focused button label.

Fill plot1 Cherry and plot3 Maple; overwrite plot1 Maple still two; set Empty then clear all.

## Model invariants to inspect

Six Empty cells. Native select Cherry/Hydrangea/Maple/Snow/Empty. Plot click replaces motif (not swap/drag), redraw all six named buttons color/text, focus clicked index. Count nonempty /6. Empty clears single; Clear empties all. Duplicates allowed, no undo/export/storage.

Test actual rendered text, native event and state, not decorative image. Keep source archive install, code-only archive verification and current Pages results separate. No audio generation/playback, real-world data or external actions required.
