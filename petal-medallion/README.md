# Petal Medallion

![Original fan-inspired decorative chapter illustration](assets/petal-medallion.webp)

[Usage](USAGE.md) · [Native DOM API](API.md) · [Accessibility](ACCESSIBILITY.md) · [Testing](TESTING.md) · [Integration and distribution](INTEGRATION.md) · [Contract](contracts/component.json) · [Scenario fixtures](tests/fixtures/scenario.json)

## Local model

Fixed decorative SVG viewBox240×240. Start count6, color #ad506e. Each render replaces group with background circle center120,120 radius112 fill#fcf3e4; n ellipses with center120,74 rx19 ry45, chosen color opacity.8, rotation i×360/n about120,120; final central circle radius15 #d9b167. Native range n3–14 controls number and angular spacing; at12, 30° increments, last330°. Color affects ellipse fill only. Repaint whole SVG; no animation, image export, species recognition, real botanical advice or custom geometric editing. Source illustration outside SVG and not embedded runtime.

## Worked practice

Change Petals to12 and Ink to #587c4e. Expect 12 PETALS, 12 ellipse nodes, last transform rotate(330 120 120), chosen fill. Choose3 then14 to inspect actual bounded count; background/central circles stay two. Reload defaults.

This is an independent, unofficial fan-themed demonstration. Artwork frames the code's local interaction and is not part of any MIT license grant for original software. No official artwork, endorsement, real services or scientific prediction is implied. The educational model is fictional; no real gardening, weather or physical craft safety guidance.

## Developer integration

Open the complete [standalone page](index.html) and keep its [stylesheet](petal-medallion.css), [runtime](petal-medallion.js) and original source asset paths. The script runs in its own browser document and its selectors are document-wide; it is not a custom element or importable class. Use iframe isolation for multiple components. Its real inputs and outputs are described in [API](API.md); no synthetic custom event or public constructor is supplied.

Reserved package identity: `@brajesh31-dev/fourseasons-petal-medallion@0.1.0` ([manifest](package.json)). Existing illustrated source uses art-inclusive files; [integration guidance](INTEGRATION.md) distinguishes a future code-only package, not a published registry version. Public npm remains deferred. MIT applies to original code only ([license](LICENSE)).

## Verification

Check initial6 and 2 circles; choose12, inspect ellipse count, last transform, selected fill. Reviewer can assert count bounds and color independence without measuring real flowers.

The documentation audit verified JavaScript syntax without executing it, relative links and the source-derived fixture schema. The scenario data are proposed native interaction checks, not a report that a browser ran them. No new source, artwork, music/audio, export file or public artifact was produced.
