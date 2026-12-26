# Season Leaf Almanac

![Original fan-inspired standalone chapter scene](assets/season-leaf-almanac.webp)

Select a fictional seasonal folio by its month or named seasonal card, with a real date and reversible page history.

[Standalone](index.html) · [API](API.md) · [Usage](USAGE.md) · [Accessibility](ACCESSIBILITY.md) · [Testing](TESTING.md) · [Integration](INTEGRATION.md)

## Existing model and interaction

The closure has state {i,d}: season index 0–3 and an ISO date, initially spring / 2026-04-15. Each successful selection stores a shallow copy in history. Months 3–5 map to spring, 6–8 summer, 9–11 autumn, and 12/1/2 winter; this is simply a Northern Hemisphere calendar convention. Card selection uses the current model year and that season’s first month/day; selecting winter in February therefore creates December 1 of that same year, not a prior winter. Apply accepts a date only when its YYYY-MM-DD string parses and round trips to the same calendar date at UTC midnight. Undo pops the previous state and redraws; disabled while history is empty. Repeated valid selections still create history. Scene and portrait positions select quarter-width crops in the existing original fan-inspired artwork; text and folio color update with the actual state.

## Worked example

Choose Autumn using its named button, observe September 1 and AUTUMN PAGE; apply 2027-02-14 then Undo to restore Autumn.

Use actual native interactions, inspect displayed state and reload the standalone document to restore its initial closure. These are source-derived expected results, not a new hosted test result. The [fixture](tests/fixtures/scenario.json) records the real selectors/actions and expected values.

## Local operation and distribution

Serve the complete source tree over a local HTTP server and open the chapter path. No runtime dependencies or network service. The script binds the companion document's IDs; no imported class, custom element, framework API, custom events or cross-frame bus. See [API](API.md) and [integration](INTEGRATION.md) for the exact native contract.

```sh
npm pack ./season-leaf-almanac --offline --ignore-scripts
```

This command runs from the full repository root; it produces a local illustrated source archive with HTML and existing artwork, not an eligible code-only release. Use actual archive path in an isolated offline test install with `--ignore-scripts`.

This chapter has a hardcoded CSS artwork dependency and is held source-only. Do not claim a registry installation or strip/recreate the scene to evade that boundary.

## Scope, accessibility and rights

Local decorative convention only, not real weather, astrology, climate guidance or agent contact. The CSS hardcodes assets/season-leaf-almanac.webp for the portraits and scene. This dependency and associated fan-inspired names exclude this chapter from the proposed original-code-only payload unless independently reviewed and explicitly authorized; do not remove art or alter CSS here.

Card buttons carry explicit season/agent aria-label and aria-pressed. Redraw restores focus to the clicked card by index. Date apply and undo use Native buttons; redrawn card focus is not promised for other actions. Verify focus and legibility across two-column narrow layout; images are context, not the sole way to know season. Validate errors through #status role=status.

Original illustrated source is an unofficial fan project; MIT covers original software only, not anime IP or fan-inspired images. Keep original source notices and art intact. Do not publish the artwork-bearing source archive or public npm submission.
