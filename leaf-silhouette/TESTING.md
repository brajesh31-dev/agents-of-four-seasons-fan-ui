# Testing — Leaf Silhouette

Existing [browser suite](../tools/test-components.cjs) uses 930/390/320 CSS pixels, narrowest reduced-motion, real standalone pages, image decoding, overflow and page error checks. With the existing configured browser runtime, the exact chapter command from repository root is:

```sh
TEST_ONLY=leaf-silhouette node tools/test-components.cjs
```

The documentation task did not execute hosted browser checks. Record exact source commit, environment, browser results and limitations. The [fixture](tests/fixtures/scenario.json) is a source-derived native action/check specification.

## Specific coverage

Existing w80/h60 expected summary. Additional min/max, path coordinate and line bounds, stable one path/line per redraw.

Set width80 and height60, summary160 × 120 MOCK UNITS.

## Model invariants to inspect

Width parameter25–100 default55 and height30–90 default70. Redraw replaces SVG children with symmetric quadratic path M130 (100-h) Q(130+w)100 ... and vertical line from 100-h to100+h. Summary 2w × 2h MOCK UNITS is a parameter label, not actual quadratic bounding width. No export or physical measurement.

Test actual rendered text, native event and state, not decorative image. Keep source archive install, code-only archive verification and current Pages results separate. No audio generation/playback, real-world data or external actions required.
