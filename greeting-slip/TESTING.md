# Testing — Greeting Slip

Existing [browser suite](../tools/test-components.cjs) uses 930/390/320 CSS pixels, narrowest reduced-motion, real standalone pages, image decoding, overflow and page error checks. With the existing configured browser runtime, the exact chapter command from repository root is:

```sh
TEST_ONLY=greeting-slip node tools/test-components.cjs
```

The documentation task did not execute hosted browser checks. Record exact source commit, environment, browser results and limitations. The [fixture](tests/fixtures/scenario.json) is a source-derived native action/check specification.

## Specific coverage

Existing baseline checks Spring heading and 12 chars. Additional checks blank, literal text, native max length, actual file contents and name; pre-existing test does not read download.

Select Spring and type Hello blooms; heading Spring greeting, 12 CHARS.

## Model invariants to inspect

Native season default Winter, textarea Warm wishes with maxlength200. Input on either updates seasonal background, heading season + greeting, literal message via textContent and JS string.length (UTF-16 code units, not grapheme count). Download makes greeting.txt with heading followed by newline and actual message, text/plain Blob. String branch adds no extra trailing newline. Revokes object URL after 1s. Empty allowed, no submission or save.

Test actual rendered text, native event and state, not decorative image. Keep source archive install, code-only archive verification and current Pages results separate. No audio generation/playback, real-world data or external actions required.
