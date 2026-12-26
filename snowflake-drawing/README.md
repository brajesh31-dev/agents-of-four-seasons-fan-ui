# Snowflake Drawing

![Original fan-inspired chapter scene](assets/snowflake-drawing.webp)

This chapter is an actual local fictional model in the existing Agents of the Four Seasons: Dance of Spring unofficial fan UI.

[Standalone](index.html) · [API](API.md) · [Usage](USAGE.md) · [Accessibility](ACCESSIBILITY.md) · [Testing](TESTING.md) · [Integration](INTEGRATION.md)

## Model and interactions

Ranges spokes3–12 default6, branch10–38 default22. Replace SVG with circle centered120,120 radius110 and n g/path groups rotated i*360/n about 120,120. Each path central stroke and branches offset ±b,-b from 120,70; b is coordinate parameter not physical measured branch length. Text n SPOKES · b BRANCH. No export or weather inference.

## Worked practice

Set8 spokes and branch30; verify eight SVG groups and exact text.

The exact [fixture](tests/fixtures/scenario.json) is a source-derived specification, not a hosted success record. Reload the standalone page to restore initial state. No component runtime export, custom element, custom events or network API.

## Source and software distribution

```sh
npm pack ./snowflake-drawing --offline --ignore-scripts
```

Run from repository root only for the local illustrated source archive; it contains HTML and existing fan-inspired artwork and is not a code-only release. Install exact authorized tarball offline with lifecycle scripts disabled.

The planned software-only coordinate `@brajesh31-dev/fourseasons-snowflake-drawing@0.1.0` is conditional on eligibility and actual GitHub Packages publication. Original JS/CSS/declaration and notices only; no chapter HTML, image or generated art. Compatible authorized markup is required. After verified availability and registry authentication:

```sh
npm install @brajesh31-dev/fourseasons-snowflake-drawing@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

No public npm submission or registry availability claim.

## Rights and use boundary

Original decorative radial paper design, no actual weather, crystals or physical measurement.

Labelled native sliders and descriptive SVG aria-label; summary readable without color. Geometry is static between inputs, not ongoing animation; no live summary guarantee.

Original fan-inspired scene stays in the source. MIT covers original software only, not anime IP or fan artwork. No official asset claim or endorsement.
