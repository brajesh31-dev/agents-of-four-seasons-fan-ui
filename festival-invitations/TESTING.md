# Testing — Festival Invitations

Existing [browser suite](../tools/test-components.cjs) uses 930/390/320 CSS pixels, narrowest reduced-motion, real standalone pages, image decoding, overflow and page error checks. With the existing configured browser runtime, the exact chapter command from repository root is:

```sh
TEST_ONLY=festival-invitations node tools/test-components.cjs
```

The documentation task did not execute hosted browser checks. Record exact source commit, environment, browser results and limitations. The [fixture](tests/fixtures/scenario.json) is a source-derived native action/check specification.

## Specific coverage

Baseline adds default and summer pending, count 1/2 then filtered 0/1. Add case-sensitive duplicate update, distinct season, blank ignored and filter restores.

Save Paper club as accepted; change reply pending and save replaces pair; same name Summer is separate; filter Summer.

## Model invariants to inspect

Empty local array. Save trims name, ignores blank, removes exact case-sensitive name+season duplicates and appends current name, season, reply; same name another season separate. Accepted/Pending only. View change filters All or selected season. Summary accepted/visible, not global when filtered. Blank still redraws. No actual invitation, deletion, reset, export or storage.

Test actual rendered text, native event and state, not decorative image. Keep source archive install, code-only archive verification and current Pages results separate. No audio generation/playback, real-world data or external actions required.
