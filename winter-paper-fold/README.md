# Winter Paper Fold

![Original fan-inspired decorative chapter illustration](assets/winter-paper-fold.webp)

[Usage](USAGE.md) · [Native DOM API](API.md) · [Accessibility](ACCESSIBILITY.md) · [Testing](TESTING.md) · [Integration and distribution](INTEGRATION.md) · [Contract](contracts/component.json) · [Scenario fixtures](tests/fixtures/scenario.json)

## Local model

Despite original brief saying angle, implemented input is vertical flap height 20–100 in model SVG units, default55, not degrees. SVG viewBox240×200 draws rectangle x30 y40 width180 height125 with selected paper shade, then white filled triangular flap path M30 40 L120 (40+h) L210 40 Z. For h55 apex y95; h80 apex120; h100 apex140. No 3D hinge, actual material fold geometry, physical crease allowance or angle calculation. Shades Frost #dcd9f1, Cherry #f2d9e0, Green #e4e9d6 update rectangle fill only. Both inputs rebuild two shapes, no export or reset button except reload. Decorative diagram not repair or folding directions.

## Worked practice

Set Flap height80 and paper shade Green. Expect FLAP 80 UNITS, path M30 40 L120 120 L210 40 Z, green rectangle fill. Set20 and100 for apex60/140. Shade changes only paper rectangle, not white triangle. Reload defaults55 Frost.

This is an independent, unofficial fan-themed demonstration. Artwork frames the code's local interaction and is not part of any MIT license grant for original software. No official artwork, endorsement, real services or scientific prediction is implied. The educational model is fictional; no real gardening, weather or physical craft safety guidance.

## Developer integration

Open the complete [standalone page](index.html) and keep its [stylesheet](winter-paper-fold.css), [runtime](winter-paper-fold.js) and original source asset paths. The script runs in its own browser document and its selectors are document-wide; it is not a custom element or importable class. Use iframe isolation for multiple components. Its real inputs and outputs are described in [API](API.md); no synthetic custom event or public constructor is supplied.

Reserved package identity: `@brajesh31-dev/fourseasons-winter-paper-fold@0.1.0` ([manifest](package.json)). Existing illustrated source uses art-inclusive files; [integration guidance](INTEGRATION.md) distinguishes a future code-only package, not a published registry version. Public npm remains deferred. MIT applies to original code only ([license](LICENSE)).

## Verification

Assert geometry path exact apex, rectangle fill, count of two elements, boundary height values, no claim of real angle or physical folding.

The documentation audit verified JavaScript syntax without executing it, relative links and the source-derived fixture schema. The scenario data are proposed native interaction checks, not a report that a browser ran them. No new source, artwork, music/audio, export file or public artifact was produced.
