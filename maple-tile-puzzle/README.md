# Maple Tile Puzzle

![Original fan-inspired decorative chapter illustration](assets/maple-tile-puzzle.webp)

[Usage](USAGE.md) · [Native DOM API](API.md) · [Accessibility](ACCESSIBILITY.md) · [Testing](TESTING.md) · [Integration and distribution](INTEGRATION.md) · [Contract](contracts/component.json) · [Scenario fixtures](tests/fixtures/scenario.json)

## Local model

Four fixed numbers start [2,1,4,3] in row order, selected index -1. First click chooses position; second click swaps two positions and clears selection. Selecting same position twice is harmless self-swap and clears. Any pair can swap; no adjacency restrictions, shuffling, time score or moves count. Check compares joined order against 1,2,3,4; writes SOLVED or TRY AGAIN independently of selected flag. Draw doesn't update summary, so after check a later swap can leave stale displayed verdict until Check again; reset explicitly clears summary and restores initial permutation. This is a number-order puzzle, not image matching based on copyrighted artwork.

## Worked practice

Initial positions show2,1,4,3. Click positions1 and2, then positions3 and4. Check print ->SOLVED. Swap first two again and note old SOLVED stays until Check, then TRY AGAIN. Reset restores shuffled order and empty summary. Selecting same position twice clears pressed status.

This is an independent, unofficial fan-themed demonstration. Artwork frames the code's local interaction and is not part of any MIT license grant for original software. No official artwork, endorsement, real services or scientific prediction is implied. The educational model is fictional; no real gardening, weather or physical craft safety guidance.

## Developer integration

Open the complete [standalone page](index.html) and keep its [stylesheet](maple-tile-puzzle.css), [runtime](maple-tile-puzzle.js) and original source asset paths. The script runs in its own browser document and its selectors are document-wide; it is not a custom element or importable class. Use iframe isolation for multiple components. Its real inputs and outputs are described in [API](API.md); no synthetic custom event or public constructor is supplied.

Reserved package identity: `@brajesh31-dev/fourseasons-maple-tile-puzzle@0.1.0` ([manifest](package.json)). Existing illustrated source uses art-inclusive files; [integration guidance](INTEGRATION.md) distinguishes a future code-only package, not a published registry version. Public npm remains deferred. MIT applies to original code only ([license](LICENSE)).

## Verification

Check initial order, swap pair twice to solve, verify all labels/count plus explicit check; stale verdict after changing arrangement is expected source behavior, not automatic solve watcher.

The documentation audit verified JavaScript syntax without executing it, relative links and the source-derived fixture schema. The scenario data are proposed native interaction checks, not a report that a browser ran them. No new source, artwork, music/audio, export file or public artifact was produced.
