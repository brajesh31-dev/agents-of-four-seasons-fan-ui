# Testing — Season Time Blocks

Existing [browser suite](../tools/test-components.cjs) uses 930/390/320 CSS pixels, narrowest reduced-motion, real standalone pages, image decoding, overflow and page error checks. With the existing configured browser runtime, the exact chapter command from repository root is:

```sh
TEST_ONLY=season-time-blocks node tools/test-components.cjs
```

The documentation task did not execute hosted browser checks. Record exact source commit, environment, browser results and limitations. The [fixture](tests/fixtures/scenario.json) is a source-derived native action/check specification.

## Specific coverage

Existing default 30 MIN LEFT to 30 MIN OVER. Add exactly120, all zero, max360, back from over to under and matching card texts.

Decorate60 exactly fills budget, Decorate90 gives 30 MIN OVER.

## Model invariants to inspect

Four native ranges 0–90 step15 default 30,30,15,15. Read all on input, create Decorate/Craft/Tea/Letters cards with minutes; sum <=120 gives remaining MIN LEFT, else excess MIN OVER. Exact full 0 MIN LEFT. Independent sliders allow over-allocation instead of clamping or rejection. No commit, actual schedule or timer.

Test actual rendered text, native event and state, not decorative image. Keep source archive install, code-only archive verification and current Pages results separate. No audio generation/playback, real-world data or external actions required.
