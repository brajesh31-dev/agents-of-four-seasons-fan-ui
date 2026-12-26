# Autumn Leaf Sort

![Original fan-inspired chapter scene](assets/autumn-leaf-sort.webp)

This chapter is an actual local fictional model in the existing Agents of the Four Seasons: Dance of Spring unofficial fan UI.

[Standalone](index.html) · [API](API.md) · [Usage](USAGE.md) · [Accessibility](ACCESSIBILITY.md) · [Testing](TESTING.md) · [Integration](INTEGRATION.md)

## Model and interactions

Static records Maple print Red4, Oval print Amber2, Star print Gold7, Round print Red1. Color All/Amber/Red/Gold filters exactly; Name localeCompare, Number asc. Filter creates new array before sorting; source records unchanged. Render joined name · color · number. Summary visible count, no edit/storage.

## Worked practice

Filter Red, choose Number, Round print · Red · 1 first; restore All.

The exact [fixture](tests/fixtures/scenario.json) is a source-derived specification, not a hosted success record. Reload the standalone page to restore initial state. No component runtime export, custom element, custom events or network API.

## Source and software distribution

```sh
npm pack ./autumn-leaf-sort --offline --ignore-scripts
```

Run from repository root only for the local illustrated source archive; it contains HTML and existing fan-inspired artwork and is not a code-only release. Install exact authorized tarball offline with lifecycle scripts disabled.

The planned software-only coordinate `@brajesh31-dev/fourseasons-autumn-leaf-sort@0.1.0` is conditional on eligibility and actual GitHub Packages publication. Original JS/CSS/declaration and notices only; no chapter HTML, image or generated art. Compatible authorized markup is required. After verified availability and registry authentication:

```sh
npm install @brajesh31-dev/fourseasons-autumn-leaf-sort@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

No public npm submission or registry availability claim.

## Rights and use boundary

Fictional decorative sample cards, no real leaf collection, taxonomy or data.

Labelled native selects, color word and name/number visible, not color-only. Keyboard order and actual wrapping; summary not live region.

Original fan-inspired scene stays in the source. MIT covers original software only, not anime IP or fan artwork. No official asset claim or endorsement.
