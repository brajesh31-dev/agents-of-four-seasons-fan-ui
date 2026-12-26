# Garden Paper Plan

![Original fan-inspired chapter scene](assets/garden-paper-plan.webp)

This chapter is an actual local fictional model in the existing Agents of the Four Seasons: Dance of Spring unofficial fan UI.

[Standalone](index.html) · [API](API.md) · [Usage](USAGE.md) · [Accessibility](ACCESSIBILITY.md) · [Testing](TESTING.md) · [Integration](INTEGRATION.md)

## Model and interactions

Six Empty cells. Native select Cherry/Hydrangea/Maple/Snow/Empty. Plot click replaces motif (not swap/drag), redraw all six named buttons color/text, focus clicked index. Count nonempty /6. Empty clears single; Clear empties all. Duplicates allowed, no undo/export/storage.

## Worked practice

Fill plot1 Cherry and plot3 Maple; overwrite plot1 Maple still two; set Empty then clear all.

The exact [fixture](tests/fixtures/scenario.json) is a source-derived specification, not a hosted success record. Reload the standalone page to restore initial state. No component runtime export, custom element, custom events or network API.

## Source and software distribution

```sh
npm pack ./garden-paper-plan --offline --ignore-scripts
```

Run from repository root only for the local illustrated source archive; it contains HTML and existing fan-inspired artwork and is not a code-only release. Install exact authorized tarball offline with lifecycle scripts disabled.

The planned software-only coordinate `@brajesh31-dev/fourseasons-garden-paper-plan@0.1.0` is conditional on eligibility and actual GitHub Packages publication. Original JS/CSS/declaration and notices only; no chapter HTML, image or generated art. Compatible authorized markup is required. After verified availability and registry authentication:

```sh
npm install @brajesh31-dev/fourseasons-garden-paper-plan@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

No public npm submission or registry availability claim.

## Rights and use boundary

Decorative paper plan only, not gardening plan, horticulture advice or real plants.

Native buttons with Plot N motif aria-label, text and focused index after click, clear redraw no explicit plot focus. Count not color-only. Keyboard navigation and narrow grid test.

Original fan-inspired scene stays in the source. MIT covers original software only, not anime IP or fan artwork. No official asset claim or endorsement.
