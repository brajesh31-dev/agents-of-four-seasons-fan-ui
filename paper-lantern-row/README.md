# Paper Lantern Row

![Original fan-inspired decorative chapter illustration](assets/paper-lantern-row.webp)

[Usage](USAGE.md) · [Native DOM API](API.md) · [Accessibility](ACCESSIBILITY.md) · [Testing](TESTING.md) · [Integration and distribution](INTEGRATION.md) · [Contract](contracts/component.json) · [Scenario fixtures](tests/fixtures/scenario.json)

## Local model

A row of 2–12 purely decorative lantern motifs is regenerated whenever count or seasonal pattern changes. Default6 Spring. The four palette pairs are Spring #e9a5bb/#f9eee2, Summer #8faf77/#dce9c1, Autumn #d99652/#f6dfac, Winter #9b9bc7/#e6e2f4. Index0 uses first color, index1 second; each following alternates. For an odd count the first color has one more instance. No independent lantern editing, lighting, illumination intensity or physical installation. State is current native fields only; no persistence. CSS flex-wrap and rounded spans draw graphical paper row; count is total motifs not distinct hues.

## Worked practice

Choose Summer and adjust Motif count to9; summary becomes 9 SUMMER MOTIFS and nine spans exist, first/final green. Then choose Winter and keep9; preserves count but replaces all spans with Winter colors. Change count2 then12 to inspect bounds. Reload returns6 Spring.

This is an independent, unofficial fan-themed demonstration. Artwork frames the code's local interaction and is not part of any MIT license grant for original software. No official artwork, endorsement, real services or scientific prediction is implied. The educational model is fictional; no real gardening, weather or physical craft safety guidance.

## Developer integration

Open the complete [standalone page](index.html) and keep its [stylesheet](paper-lantern-row.css), [runtime](paper-lantern-row.js) and original source asset paths. The script runs in its own browser document and its selectors are document-wide; it is not a custom element or importable class. Use iframe isolation for multiple components. Its real inputs and outputs are described in [API](API.md); no synthetic custom event or public constructor is supplied.

Reserved package identity: `@brajesh31-dev/fourseasons-paper-lantern-row@0.1.0` ([manifest](package.json)). Existing illustrated source uses art-inclusive files; [integration guidance](INTEGRATION.md) distinguishes a future code-only package, not a published registry version. Public npm remains deferred. MIT applies to original code only ([license](LICENSE)).

## Verification

Inspect initial6 spans and labels, change pattern/count using input event, verify odd alternation, boundary2/12. Inspect style/color with browser normalization when reviewing. No real lantern control or artwork regeneration.

The documentation audit verified JavaScript syntax without executing it, relative links and the source-derived fixture schema. The scenario data are proposed native interaction checks, not a report that a browser ran them. No new source, artwork, music/audio, export file or public artifact was produced.
