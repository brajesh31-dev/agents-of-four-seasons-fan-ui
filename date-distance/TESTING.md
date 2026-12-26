# Testing — Date Distance

Existing [browser suite](../tools/test-components.cjs) uses 930/390/320 CSS pixels, narrowest reduced-motion, real standalone pages, image decoding, overflow and page error checks. With the existing configured browser runtime, the exact chapter command from repository root is:

```sh
TEST_ONLY=date-distance node tools/test-components.cjs
```

The documentation task did not execute hosted browser checks. Record exact source commit, environment, browser results and limitations. The [fixture](tests/fixtures/scenario.json) is a source-derived native action/check specification.

## Specific coverage

Existing test checks default20 and reversed date; add equal dates, leap-day interval, empty field.

Set end equal to start then earlier; verify 0 days and invalid prompt.

## Model invariants to inspect

Parse native start and end at UTC midnight by appending T00:00Z, subtract milliseconds /86400000 only when finite and end>=start. Equal dates 0 days, reversed/invalid/empty same Choose end on or after start message. Native input redraws; no submit/reset, status update or download. #summary remains empty. This is interval length, not inclusive date count.

Test actual rendered text, native event and state, not decorative image. Keep source archive install, code-only archive verification and current Pages results separate. No audio generation/playback, real-world data or external actions required.
