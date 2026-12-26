# Festival Program

![Original fan-inspired decorative chapter illustration](assets/festival-program.webp)

[Usage](USAGE.md) · [Native DOM API](API.md) · [Accessibility](ACCESSIBILITY.md) · [Testing](TESTING.md) · [Integration and distribution](INTEGRATION.md) · [Contract](contracts/component.json) · [Scenario fixtures](tests/fixtures/scenario.json)

## Local model

Local event array of {n:trimmed/activity name, t:native time string} starts empty. Add checks nonempty both, appends object; otherwise draw unchanged, no explicit error. Render sorts copy by time string localeCompare for native same-day HH:MM values; equal times retain insertion order in stable browser sort. Original array insertion order retained, duplicate names/times allowed. Remove uses object identity; if same name appears twice, removal affects exact clicked row. Input remains unchanged after Add. No title editing, duration, date, timezone, conflict checking, reminders or actual festival event booking. Export available even empty; serializes sorted array of {n,t} as pretty JSON with trailing newline to filename festival-program.json and local object URL revoked after one second. No status message after export. Existing action only described, no actual download triggered in current audit.

## Worked practice

Add fictional Paper craft at15:00. Add a second fictional Garden cards at09:30; verify list sorted 09:30 then15:00 and summary2. Remove first row by specific button. Blank activity/time attempts leave count unchanged, no error text. Identical names/times allowed.

This is an independent, unofficial fan-themed demonstration. Artwork frames the code's local interaction and is not part of any MIT license grant for original software. No official artwork, endorsement, real services or scientific prediction is implied. The educational model is fictional; no real gardening, weather or physical craft safety guidance.

## Developer integration

Open the complete [standalone page](index.html) and keep its [stylesheet](festival-program.css), [runtime](festival-program.js) and original source asset paths. The script runs in its own browser document and its selectors are document-wide; it is not a custom element or importable class. Use iframe isolation for multiple components. Its real inputs and outputs are described in [API](API.md); no synthetic custom event or public constructor is supplied.

Reserved package identity: `@brajesh31-dev/fourseasons-festival-program@0.1.0` ([manifest](package.json)). Existing illustrated source uses art-inclusive files; [integration guidance](INTEGRATION.md) distinguishes a future code-only package, not a published registry version. Public npm remains deferred. MIT applies to original code only ([license](LICENSE)).

## Verification

Assert chronological ordering, duplicate and removal, incomplete add unchanged. Existing export source reviewed but byte test not run; when authorized use fictional rows and inspect sorted JSON.

The documentation audit verified JavaScript syntax without executing it, relative links and the source-derived fixture schema. The scenario data are proposed native interaction checks, not a report that a browser ran them. No new source, artwork, music/audio, export file or public artifact was produced.
