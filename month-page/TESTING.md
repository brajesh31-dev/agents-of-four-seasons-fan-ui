# Testing — Month Page

Existing [browser suite](../tools/test-components.cjs) uses 930/390/320 CSS pixels, narrowest reduced-motion, real standalone pages, image decoding, overflow and page error checks. With the existing configured browser runtime, the exact chapter command from repository root is:

```sh
TEST_ONLY=month-page node tools/test-components.cjs
```

The documentation task did not execute hosted browser checks. Record exact source commit, environment, browser results and limitations. The [fixture](tests/fixtures/scenario.json) is a source-derived native action/check specification.

## Specific coverage

Existing test verifies leap 29, selects day, next month 31. Add February 2026, December/January rollover, selection clearing and actual pressed state.

Select Day 29 in February 2028; Next displays March with 31 days and no selected day.

## Model invariants to inspect

Native month 2028-02 defaults; Date.UTC(y,m,0) yields days and Date.UTC(y,m-1,1) first weekday. Render leading blank spans and valid day buttons. Choose day sets selected YYYY-MM-DD and redraws pressed state. Previous/next moves UTC month and clears selection; native month change also clears. Empty malformed input returns early, potentially leaving earlier grid. Date.UTC year 0–99 behavior means it is not an unlimited historical calendar.

Test actual rendered text, native event and state, not decorative image. Keep source archive install, code-only archive verification and current Pages results separate. No audio generation/playback, real-world data or external actions required.
