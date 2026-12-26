# Testing — Pressed Print Scrapbook

Existing [browser suite](../tools/test-components.cjs) uses 930/390/320 CSS pixels, narrowest reduced-motion, real standalone pages, image decoding, overflow and page error checks. With the existing configured browser runtime, the exact chapter command from repository root is:

```sh
TEST_ONLY=pressed-print-scrapbook node tools/test-components.cjs
```

The documentation task did not execute hosted browser checks. Record exact source commit, environment, browser results and limitations. The [fixture](tests/fixtures/scenario.json) is a source-derived native action/check specification.

## Specific coverage

Existing adds default/removes. Add whitespace ignore, duplicate titles, exact row removal, literal markup-like sample and long text focus.

Add default then trimmed Paper study with Maple print; remove default and blank title ignored.

## Model invariants to inspect

Closure empty array. Title default Spring walk native maxlength40, selected Cherry print/Fern print/Maple print/Snow print. Add trims nonempty title then appends {n,m}; duplicates allowed, field not cleared, no cap on record count. Draw cards literal title/motif and named Remove title; remove splices captured current index and redraws. Duplicate labels can be ambiguous; each button removes its own row. Summary n PAGES. Blank ignored without status; no undo/export/persistence.

Test actual rendered text, native event and state, not decorative image. Keep source archive install, code-only archive verification and current Pages results separate. No audio generation/playback, real-world data or external actions required.
