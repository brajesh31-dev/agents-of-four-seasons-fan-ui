# Blossom Color Cards

![Original fan-inspired chapter scene](assets/blossom-color-cards.webp)

This chapter is an actual local fictional model in the existing Agents of the Four Seasons: Dance of Spring unofficial fan UI.

[Standalone](index.html) · [API](API.md) · [Usage](USAGE.md) · [Accessibility](ACCESSIBILITY.md) · [Testing](TESTING.md) · [Integration](INTEGRATION.md)

## Model and interactions

Array starts empty; Add appends selected Pink/White/Peach up to 40; at cap remains enabled but append ignored. Draw one labelled colored blossom span per stored value. Summary is aggregate count only, not numeric per-shade tally. Undo pops last and disables at zero. No clear/export, reload resets.

## Worked practice

Stamp Pink then White; Undo removes White, count One and Pink remains.

The exact [fixture](tests/fixtures/scenario.json) is a source-derived specification, not a hosted success record. Reload the standalone page to restore initial state. No component runtime export, custom element, custom events or network API.

## Source and software distribution

```sh
npm pack ./blossom-color-cards --offline --ignore-scripts
```

Run from repository root only for the local illustrated source archive; it contains HTML and existing fan-inspired artwork and is not a code-only release. Install exact authorized tarball offline with lifecycle scripts disabled.

The planned software-only coordinate `@brajesh31-dev/fourseasons-blossom-color-cards@0.1.0` is conditional on eligibility and actual GitHub Packages publication. Original JS/CSS/declaration and notices only; no chapter HTML, image or generated art. Compatible authorized markup is required. After verified availability and registry authentication:

```sh
npm install @brajesh31-dev/fourseasons-blossom-color-cards@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

No public npm submission or registry availability claim.

## Rights and use boundary

Decorative botanical glyphs, no identification, cultivation or real dataset.

Labelled shade select, Add/Undo native, each glyph aria-label. White contrast needs review; visual color not sole indication. Summary visible but not live region.

Original fan-inspired scene stays in the source. MIT covers original software only, not anime IP or fan artwork. No official asset claim or endorsement.
