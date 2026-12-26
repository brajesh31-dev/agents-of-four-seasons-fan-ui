# Washi Swatches

![Original fan-inspired decorative chapter illustration](assets/washi-swatches.webp)

[Usage](USAGE.md) · [Native DOM API](API.md) · [Accessibility](ACCESSIBILITY.md) · [Testing](TESTING.md) · [Integration and distribution](INTEGRATION.md) · [Contract](contracts/component.json) · [Scenario fixtures](tests/fixtures/scenario.json)

## Local model

Three native color inputs A/B/C default #ad506e, #587c4e, #b18848. Render reads current strings, creates three card divs with text uppercase hex and 30px left border solid chosen color. Summary new Set(values).size counts unique exact native strings, not number of displayed swatches; duplicates remain as three cards in input order. No RGB blending, color contrast computation, ink formulation, material calibration or export. If all equal, 1 DISTINCT INKS (actual plural string). No stored palettes or reordering; reload restores defaults.

## Worked practice

Set B to #ad506e (same as A) ->2 DISTINCT INKS, three cards. Set C same ->1 DISTINCT INKS. Set A to #000000 ->2, text first #000000. Validate literal native color values; no physical ink mixing.

This is an independent, unofficial fan-themed demonstration. Artwork frames the code's local interaction and is not part of any MIT license grant for original software. No official artwork, endorsement, real services or scientific prediction is implied. The educational model is fictional; no real gardening, weather or physical craft safety guidance.

## Developer integration

Open the complete [standalone page](index.html) and keep its [stylesheet](washi-swatches.css), [runtime](washi-swatches.js) and original source asset paths. The script runs in its own browser document and its selectors are document-wide; it is not a custom element or importable class. Use iframe isolation for multiple components. Its real inputs and outputs are described in [API](API.md); no synthetic custom event or public constructor is supplied.

Reserved package identity: `@brajesh31-dev/fourseasons-washi-swatches@0.1.0` ([manifest](package.json)). Existing illustrated source uses art-inclusive files; [integration guidance](INTEGRATION.md) distinguishes a future code-only package, not a published registry version. Public npm remains deferred. MIT applies to original code only ([license](LICENSE)).

## Verification

Assert three cards baseline, duplicate values reduce distinct count but not cards, exact uppercase text, all equal1 and changing one restores2.

The documentation audit verified JavaScript syntax without executing it, relative links and the source-derived fixture schema. The scenario data are proposed native interaction checks, not a report that a browser ran them. No new source, artwork, music/audio, export file or public artifact was produced.
