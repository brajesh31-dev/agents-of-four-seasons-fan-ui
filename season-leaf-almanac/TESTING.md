# Testing — Season Leaf Almanac

The baseline [browser suite](../tools/test-components.cjs) covers all 25 chapters at 930/390/320 CSS pixels; the narrowest uses reduced motion. It verifies image decode, overflow, actual native interactions and page errors. From the repository root use the configured existing Playwright runtime and target this chapter:

```sh
TEST_ONLY=season-leaf-almanac node tools/test-components.cjs
```

The presence of this test does not imply it ran successfully in this documentation task. Record actual environment, command, commit, browser width, output, failure/skipped limitations, and hosted results separately.

## Existing and proposed regression evidence

The existing baseline browser case presses Autumn via keyboard, checks focused aria-label and September date, applies a February date, verifies Winter/Rosei and undo. Additional cases: invalid/empty date leaves previous summary and history unchanged; click a different card after a different year; undo through repeated selections; verify exact pressed button and correct sprite positioning only in illustrated source.

The [source-derived fixture](tests/fixtures/scenario.json) defines independent initial assertions plus sequential actions/expectations. For each step use the actual native control/event and compare output text, attribute, count, value or disabled state. The fixture is a reviewable test specification; executable hosted integration is separate. Start from a fresh document; don't alter production runtime for test output.

## Model guarantee and boundary

The closure has state {i,d}: season index 0–3 and an ISO date, initially spring / 2026-04-15. Each successful selection stores a shallow copy in history. Months 3–5 map to spring, 6–8 summer, 9–11 autumn, and 12/1/2 winter; this is simply a Northern Hemisphere calendar convention. Card selection uses the current model year and that season’s first month/day; selecting winter in February therefore creates December 1 of that same year, not a prior winter. Apply accepts a date only when its YYYY-MM-DD string parses and round trips to the same calendar date at UTC midnight. Undo pops the previous state and redraws; disabled while history is empty. Repeated valid selections still create history. Scene and portrait positions select quarter-width crops in the existing original fan-inspired artwork; text and folio color update with the actual state.

Check that user-supplied or generated state stays local and text is rendered safely. The illustrative source pack check and distinct original-code-only archive verification are independent gates; proof of a local pack is not a public registry or deployment result. No audio or external services are required.
