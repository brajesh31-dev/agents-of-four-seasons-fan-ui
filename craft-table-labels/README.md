# Craft Table Labels

![Original fan-inspired decorative chapter illustration](assets/craft-table-labels.webp)

[Usage](USAGE.md) · [Native DOM API](API.md) · [Accessibility](ACCESSIBILITY.md) · [Testing](TESTING.md) · [Integration and distribution](INTEGRATION.md) · [Contract](contracts/component.json) · [Scenario fixtures](tests/fixtures/scenario.json)

## Local model

Local array starts empty. Add reads trimmed label (native max-length40), selected motif Amber/Cherry/Frost. Reject empty or case-insensitive exact duplicate among current stored labels with Enter a unique label; no add. Successful addition stores original trimmed capitalization and motif, redraws card list in insertion order and reports Label added. Input remains filled (not reset); repeated Add rejected if same name even with different motif. Remove deletes only targeted index, redraws and permits same label later. No editing existing labels, undo, printer command, download or print-specific layout, despite 'printable' marketing description.

## Worked practice

Add default Maple cards with Amber. Try name '  MAPLE CARDS  ' with Cherry and confirm still one label; message Enter a unique label. Remove Maple cards, re-add with Cherry; one label and visible motif Cherry. Empty/whitespace input rejected. No external table/attendee records.

This is an independent, unofficial fan-themed demonstration. Artwork frames the code's local interaction and is not part of any MIT license grant for original software. No official artwork, endorsement, real services or scientific prediction is implied. The educational model is fictional; no real gardening, weather or physical craft safety guidance.

## Developer integration

Open the complete [standalone page](index.html) and keep its [stylesheet](craft-table-labels.css), [runtime](craft-table-labels.js) and original source asset paths. The script runs in its own browser document and its selectors are document-wide; it is not a custom element or importable class. Use iframe isolation for multiple components. Its real inputs and outputs are described in [API](API.md); no synthetic custom event or public constructor is supplied.

Reserved package identity: `@brajesh31-dev/fourseasons-craft-table-labels@0.1.0` ([manifest](package.json)). Existing illustrated source uses art-inclusive files; [integration guidance](INTEGRATION.md) distinguishes a future code-only package, not a published registry version. Public npm remains deferred. MIT applies to original code only ([license](LICENSE)).

## Verification

Check trimmed duplicate behavior even with different motif, removal/re-add and empty rejection, safe text output. Assert actual count and card, not stale status after removal.

The documentation audit verified JavaScript syntax without executing it, relative links and the source-derived fixture schema. The scenario data are proposed native interaction checks, not a report that a browser ran them. No new source, artwork, music/audio, export file or public artifact was produced.
