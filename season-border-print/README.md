# Season Border Print

![Original fan-inspired decorative chapter illustration](assets/season-border-print.webp)

[Usage](USAGE.md) · [Native DOM API](API.md) · [Accessibility](ACCESSIBILITY.md) · [Testing](TESTING.md) · [Integration and distribution](INTEGRATION.md) · [Contract](contracts/component.json) · [Scenario fixtures](tests/fixtures/scenario.json)

## Local model

Three fixed predefined CSS background-image strings: Dots radial-gradient with magenta and fixed 2/3px dot stops; Stripes repeating-linear-gradient45deg fixed3/9px color stops; Checks conic-gradient with quarter turns. Native scale8–30 default16 changes backgroundSize to equal square s px s px, not gradient stop sizes, border thickness or actual print dimensions. Frame has decorative 20px padding and paper child. Motif default Dots. Scale retained when motif changes. No SVG export, raster generation, arbitrary gradient text, physical print preparation or color calibration. Motif drawn by existing CSS and local JS inline background only.

## Worked practice

Choose Stripes and scale24 ->STRIPES · 24 PX. Switch Checks with same scale ->CHECKS · 24 PX. Set8 and30; check summary and CSS background-size. No actual material printing.

This is an independent, unofficial fan-themed demonstration. Artwork frames the code's local interaction and is not part of any MIT license grant for original software. No official artwork, endorsement, real services or scientific prediction is implied. The educational model is fictional; no real gardening, weather or physical craft safety guidance.

## Developer integration

Open the complete [standalone page](index.html) and keep its [stylesheet](season-border-print.css), [runtime](season-border-print.js) and original source asset paths. The script runs in its own browser document and its selectors are document-wide; it is not a custom element or importable class. Use iframe isolation for multiple components. Its real inputs and outputs are described in [API](API.md); no synthetic custom event or public constructor is supplied.

Reserved package identity: `@brajesh31-dev/fourseasons-season-border-print@0.1.0` ([manifest](package.json)). Existing illustrated source uses art-inclusive files; [integration guidance](INTEGRATION.md) distinguishes a future code-only package, not a published registry version. Public npm remains deferred. MIT applies to original code only ([license](LICENSE)).

## Verification

Check chosen type and size, changing motif preserves scale, native field inputs. Existing CSS gradient property may normalize text differently between browsers; prefer semantic output and property family rather than exact serialization.

The documentation audit verified JavaScript syntax without executing it, relative links and the source-derived fixture schema. The scenario data are proposed native interaction checks, not a report that a browser ran them. No new source, artwork, music/audio, export file or public artifact was produced.
