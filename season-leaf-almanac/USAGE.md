# Using Season Leaf Almanac

Open the [standalone chapter](index.html) via a static local server. Its illustration provides decorative context. Actual working native controls and text give the model state.

## Start and perform the sample

Choose Autumn using its named button, observe September 1 and AUTUMN PAGE; apply 2027-02-14 then Undo to restore Autumn.

At initial load the model shows these values:

- `#summary`: text equals `SPRING PAGE`.
- `#date`: value equals `2026-04-15`.
- `#undo`: disabled equals `True`.
- `#seasons button`: count equals `4`.

Use [fixture](tests/fixtures/scenario.json) for a reproducible sequence; it does not require a real-world record or external fetch. Compare the result after every action rather than treating a visual theme as proof of state.

## Correct and repeat

The closure has state {i,d}: season index 0–3 and an ISO date, initially spring / 2026-04-15. Each successful selection stores a shallow copy in history. Months 3–5 map to spring, 6–8 summer, 9–11 autumn, and 12/1/2 winter; this is simply a Northern Hemisphere calendar convention. Card selection uses the current model year and that season’s first month/day; selecting winter in February therefore creates December 1 of that same year, not a prior winter. Apply accepts a date only when its YYYY-MM-DD string parses and round trips to the same calendar date at UTC midnight. Undo pops the previous state and redraws; disabled while history is empty. Repeated valid selections still create history. Scene and portrait positions select quarter-width crops in the existing original fan-inspired artwork; text and folio color update with the actual state.

Reload resets the document’s local initial state. Where the source provides undo/reset, use its actual behavior; no host persistence or hidden history is promised. Do not inject multiple chapter scripts in a single DOM.

Local decorative convention only, not real weather, astrology, climate guidance or agent contact. The CSS hardcodes assets/season-leaf-almanac.webp for the portraits and scene. This dependency and associated fan-inspired names exclude this chapter from the proposed original-code-only payload unless independently reviewed and explicitly authorized; do not remove art or alter CSS here.

See [API](API.md), [accessibility](ACCESSIBILITY.md) and [testing](TESTING.md).
