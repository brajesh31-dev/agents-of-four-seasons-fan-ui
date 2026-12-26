# Tea Table Map

![Original fan-inspired decorative chapter illustration](assets/tea-table-map.webp)

[Usage](USAGE.md) · [Native DOM API](API.md) · [Accessibility](ACCESSIBILITY.md) · [Testing](TESTING.md) · [Integration and distribution](INTEGRATION.md) · [Contract](contracts/component.json) · [Scenario fixtures](tests/fixtures/scenario.json)

## Local model

Eight fictional seats start open (false). Each native button toggles its own boolean, and #summary counts false states. Reserving place1 and3 gives6 SEATS OPEN; clicking either again releases it. Reset fills all false. This is a simple independent-place toggle, not actual tea-house table availability, group booking or payment, no dates, party data or external service. Source retains no histories; reload starts all open. Render replaces all eight buttons and restores focus to clicked index when supplied.

## Worked practice

Activate Place 1 open then Place 3 open; two reserved and six open. Inspect aria-pressed at both. Activate Place 1 reserved again -> seven open. Reset all -> eight. No real seats are reserved.

This is an independent, unofficial fan-themed demonstration. Artwork frames the code's local interaction and is not part of any MIT license grant for original software. No official artwork, endorsement, real services or scientific prediction is implied. The educational model is fictional; no real gardening, weather or physical craft safety guidance.

## Developer integration

Open the complete [standalone page](index.html) and keep its [stylesheet](tea-table-map.css), [runtime](tea-table-map.js) and original source asset paths. The script runs in its own browser document and its selectors are document-wide; it is not a custom element or importable class. Use iframe isolation for multiple components. Its real inputs and outputs are described in [API](API.md); no synthetic custom event or public constructor is supplied.

Reserved package identity: `@brajesh31-dev/fourseasons-tea-table-map@0.1.0` ([manifest](package.json)). Existing illustrated source uses art-inclusive files; [integration guidance](INTEGRATION.md) distinguishes a future code-only package, not a published registry version. Public npm remains deferred. MIT applies to original code only ([license](LICENSE)).

## Verification

Inspect eight buttons at baseline, reserve two then toggle release and reset. Verify pressed attributes, summary and focus restoration after child replacement. No services contacted.

The documentation audit verified JavaScript syntax without executing it, relative links and the source-derived fixture schema. The scenario data are proposed native interaction checks, not a report that a browser ran them. No new source, artwork, music/audio, export file or public artifact was produced.
