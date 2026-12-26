# Almanac Bookmarks

![Original fan-inspired decorative chapter illustration](assets/almanac-bookmarks.webp)

[Usage](USAGE.md) · [Native DOM API](API.md) · [Accessibility](ACCESSIBILITY.md) · [Testing](TESTING.md) · [Integration and distribution](INTEGRATION.md) · [Contract](contracts/component.json) · [Scenario fixtures](tests/fixtures/scenario.json)

## Local model

Local empty array of {n:title trimmed,s:season,p:numeric page}. Native title maxlength40, page integer1–200 and default12. Add accepts nonempty title and valid page, appends item; invalid attempt redraws unchanged, no explicit status message. Sorted view by page ascending; independent season label, duplicate titles/pages allowed, same-page entries maintain insertion order under stable sort. Remove exact object identity using clicked row; no edit, undo, saved link, actual reading data or export. Inputs retained after add. No persistent store; reload empty. Section values Spring/Summer/Autumn/Winter labels only, not actual calendar dates.

## Worked practice

Add default Cherry garden Spring page12, then Maple paper Autumn page3. List displays page3 then12 and count2. Try page0 with title ->count stays2; no error alert. Remove Maple paper ->1. Same title can be added on multiple fictional pages. Use only invented labels.

This is an independent, unofficial fan-themed demonstration. Artwork frames the code's local interaction and is not part of any MIT license grant for original software. No official artwork, endorsement, real services or scientific prediction is implied. The educational model is fictional; no real gardening, weather or physical craft safety guidance.

## Developer integration

Open the complete [standalone page](index.html) and keep its [stylesheet](almanac-bookmarks.css), [runtime](almanac-bookmarks.js) and original source asset paths. The script runs in its own browser document and its selectors are document-wide; it is not a custom element or importable class. Use iframe isolation for multiple components. Its real inputs and outputs are described in [API](API.md); no synthetic custom event or public constructor is supplied.

Reserved package identity: `@brajesh31-dev/fourseasons-almanac-bookmarks@0.1.0` ([manifest](package.json)). Existing illustrated source uses art-inclusive files; [integration guidance](INTEGRATION.md) distinguishes a future code-only package, not a published registry version. Public npm remains deferred. MIT applies to original code only ([license](LICENSE)).

## Verification

Assert numeric rather than lexical page sorting, invalid zero/decimal/empty title no change, exact object removal. No real record storage or export.

The documentation audit verified JavaScript syntax without executing it, relative links and the source-derived fixture schema. The scenario data are proposed native interaction checks, not a report that a browser ran them. No new source, artwork, music/audio, export file or public artifact was produced.
