# Season Leaf Almanac — native DOM contract

This is a source-specific selector contract for the companion standalone HTML, not an exported component class/interface. Script [implementation](season-leaf-almanac.js), [markup](index.html), [styles](season-leaf-almanac.css). The immediately invoked closure initializes the document once; do not assume control attributes or private state can be modified from an imported JS object.

## Actual inputs and actions

| Selector | Native DOM type | Trigger | Actual behavior |
| --- | --- | --- | --- |
| `#date` | `HTMLInputElement` | date | 2026-04-15; native date field, valid round-trip only when applied |
| `#apply` | `HTMLButtonElement` | click | Open date, validate and commit |
| `#undo` | `HTMLButtonElement` | click | Undo last successful selection, disabled without history |
| `#seasons` | `HTMLDivElement` | generated button click | Four generated buttons: Spring · Hinagiku, Summer · Ruri, Autumn · Nadeshiko, Winter · Rosei |

## Observed outputs

| Output selector | DOM type | Observed state |
| --- | --- | --- |
| `#summary` | `HTMLSpanElement` | uppercase season + PAGE |
| `#seasonName` | `HTMLHeadingElement` | season and named agent |
| `#months` | `HTMLParagraphElement` | three named months |
| `#dateReadout` | `HTMLParagraphElement` | Selected YYYY-MM-DD |
| `#scene` | `HTMLDivElement` | role img, current aria-label and sprite backgroundPosition |
| `#folio` | `HTMLElement` | current background color |
| `#status` | `HTMLParagraphElement` | Open/invalid/undo text |

## State transitions and invariants

The closure has state {i,d}: season index 0–3 and an ISO date, initially spring / 2026-04-15. Each successful selection stores a shallow copy in history. Months 3–5 map to spring, 6–8 summer, 9–11 autumn, and 12/1/2 winter; this is simply a Northern Hemisphere calendar convention. Card selection uses the current model year and that season’s first month/day; selecting winter in February therefore creates December 1 of that same year, not a prior winter. Apply accepts a date only when its YYYY-MM-DD string parses and round trips to the same calendar date at UTC midnight. Undo pops the previous state and redraws; disabled while history is empty. Repeated valid selections still create history. Scene and portrait positions select quarter-width crops in the existing original fan-inspired artwork; text and folio color update with the actual state.

The declared native triggers are actual listeners or generated button handlers. Assigning a DOM property programmatically does not itself dispatch the event: use normal native control actions or the correct native input/change/click path. There are no custom events, form-associated custom elements, exported constructors, shared persistence or network API. Some controls only read a field when action button is clicked. The [types](types/component.d.ts) describe observed DOM contracts and shapes for consumer/test authors, not runtime module exports; [contract data](contracts/component.json) and [fixture](tests/fixtures/scenario.json) provide exact inspectable evidence.

Local decorative convention only, not real weather, astrology, climate guidance or agent contact. The CSS hardcodes assets/season-leaf-almanac.webp for the portraits and scene. This dependency and associated fan-inspired names exclude this chapter from the proposed original-code-only payload unless independently reviewed and explicitly authorized; do not remove art or alter CSS here.
