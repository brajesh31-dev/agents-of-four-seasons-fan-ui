# Integrating Season Leaf Almanac

The complete illustrated source is a standalone page. Serve the repository over same-origin loopback HTTP and embed the [chapter](index.html) in an independently titled iframe or link to it. Example (path relative to repository root):

```html
<iframe title="Season Leaf Almanac fictional local demo" src="season-leaf-almanac/index.html"></iframe>
```

The existing [script](season-leaf-almanac.js) directly binds required DOM IDs in its document. Read [API](API.md) and [contract inventory](contracts/component.json) before supplying compatible authorized markup. Do not instantiate an imaginary constructor, import a made-up export, add multiple identical ID sets to one document or wait for custom events. Each iframe is a fresh local state instance.

The closure has state {i,d}: season index 0–3 and an ISO date, initially spring / 2026-04-15. Each successful selection stores a shallow copy in history. Months 3–5 map to spring, 6–8 summer, 9–11 autumn, and 12/1/2 winter; this is simply a Northern Hemisphere calendar convention. Card selection uses the current model year and that season’s first month/day; selecting winter in February therefore creates December 1 of that same year, not a prior winter. Apply accepts a date only when its YYYY-MM-DD string parses and round trips to the same calendar date at UTC midnight. Undo pops the previous state and redraws; disabled while history is empty. Repeated valid selections still create history. Scene and portrait positions select quarter-width crops in the existing original fan-inspired artwork; text and folio color update with the actual state.

## Installation boundaries

```sh
npm pack ./season-leaf-almanac --offline --ignore-scripts
```

This command runs from the full repository root; it produces a local illustrated source archive with HTML and existing artwork, not an eligible code-only release. Use actual archive path in an isolated offline test install with `--ignore-scripts`.

This chapter has a hardcoded CSS artwork dependency and is held source-only. Do not claim a registry installation or strip/recreate the scene to evade that boundary.

Local decorative convention only, not real weather, astrology, climate guidance or agent contact. The CSS hardcodes assets/season-leaf-almanac.webp for the portraits and scene. This dependency and associated fan-inspired names exclude this chapter from the proposed original-code-only payload unless independently reviewed and explicitly authorized; do not remove art or alter CSS here.

The [types](types/component.d.ts) are developer-facing structural types; they describe native DOM references or observed values but do not create runtime hooks. Follow actual archive contents and documented selectors. Use [fixture](tests/fixtures/scenario.json) for independent native interaction checks. Source illustration and existing notices stay unchanged.
