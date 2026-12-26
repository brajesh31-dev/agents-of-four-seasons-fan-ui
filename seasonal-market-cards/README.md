# Seasonal Market Cards

![Original fan-inspired decorative chapter illustration](assets/seasonal-market-cards.webp)

[Usage](USAGE.md) · [Native DOM API](API.md) · [Accessibility](ACCESSIBILITY.md) · [Testing](TESTING.md) · [Integration and distribution](INTEGRATION.md) · [Contract](contracts/component.json) · [Scenario fixtures](tests/fixtures/scenario.json)

## Local model

Four fixed fictional items Cherry card (Spring), Fern bookplate (Summer), Maple print (Autumn), Frost envelope (Winter). Counts initially0 all. Add increments one selected item without upper cap; Remove clamps at0 (button still enabled at zero). Filter All/Spring/Summer/Autumn/Winter changes which rows appear, not stored quantities. Summary always aggregate across all seasons, including hidden rows. Clear quantities sets all counts to0 and leaves filter selected. No costs, available stock, real cart checkout, money, actual product records or inventory export. Reload returns All/default0. Draw rebuilds rows; no persistent identifiers exposed except fixed names/order.

## Worked practice

All four visible at baseline. Add Cherry card twice, choose Autumn; one visible Maple row, summary 2 ITEMS. Add Maple once ->3, click Remove ->2, click Remove at0 still2. Clear while Autumn preserves filter one visible row but total0. Switch All confirms all quantities zero.

This is an independent, unofficial fan-themed demonstration. Artwork frames the code's local interaction and is not part of any MIT license grant for original software. No official artwork, endorsement, real services or scientific prediction is implied. The educational model is fictional; no real gardening, weather or physical craft safety guidance.

## Developer integration

Open the complete [standalone page](index.html) and keep its [stylesheet](seasonal-market-cards.css), [runtime](seasonal-market-cards.js) and original source asset paths. The script runs in its own browser document and its selectors are document-wide; it is not a custom element or importable class. Use iframe isolation for multiple components. Its real inputs and outputs are described in [API](API.md); no synthetic custom event or public constructor is supplied.

Reserved package identity: `@brajesh31-dev/fourseasons-seasonal-market-cards@0.1.0` ([manifest](package.json)). Existing illustrated source uses art-inclusive files; [integration guidance](INTEGRATION.md) distinguishes a future code-only package, not a published registry version. Public npm remains deferred. MIT applies to original code only ([license](LICENSE)).

## Verification

Assert hidden quantities retained after filter and clear across filters; zero cannot go negative. Source has no stock cap, prices or export.

The documentation audit verified JavaScript syntax without executing it, relative links and the source-derived fixture schema. The scenario data are proposed native interaction checks, not a report that a browser ran them. No new source, artwork, music/audio, export file or public artifact was produced.
