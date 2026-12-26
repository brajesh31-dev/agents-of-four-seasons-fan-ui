# Pressed Print Scrapbook

![Original fan-inspired chapter scene](assets/pressed-print-scrapbook.webp)

This chapter is an actual local fictional model in the existing Agents of the Four Seasons: Dance of Spring unofficial fan UI.

[Standalone](index.html) · [API](API.md) · [Usage](USAGE.md) · [Accessibility](ACCESSIBILITY.md) · [Testing](TESTING.md) · [Integration](INTEGRATION.md)

## Model and interactions

Closure empty array. Title default Spring walk native maxlength40, selected Cherry print/Fern print/Maple print/Snow print. Add trims nonempty title then appends {n,m}; duplicates allowed, field not cleared, no cap on record count. Draw cards literal title/motif and named Remove title; remove splices captured current index and redraws. Duplicate labels can be ambiguous; each button removes its own row. Summary n PAGES. Blank ignored without status; no undo/export/persistence.

## Worked practice

Add default then trimmed Paper study with Maple print; remove default and blank title ignored.

The exact [fixture](tests/fixtures/scenario.json) is a source-derived specification, not a hosted success record. Reload the standalone page to restore initial state. No component runtime export, custom element, custom events or network API.

## Source and software distribution

```sh
npm pack ./pressed-print-scrapbook --offline --ignore-scripts
```

Run from repository root only for the local illustrated source archive; it contains HTML and existing fan-inspired artwork and is not a code-only release. Install exact authorized tarball offline with lifecycle scripts disabled.

The planned software-only coordinate `@brajesh31-dev/fourseasons-pressed-print-scrapbook@0.1.0` is conditional on eligibility and actual GitHub Packages publication. Original JS/CSS/declaration and notices only; no chapter HTML, image or generated art. Compatible authorized markup is required. After verified availability and registry authentication:

```sh
npm install @brajesh31-dev/fourseasons-pressed-print-scrapbook@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

No public npm submission or registry availability claim.

## Rights and use boundary

Fictional stationery only, no private journal, protected text, plant collection, specimen handling or gardening advice.

Labelled native input/select and named buttons; duplicate names may produce identical accessible names. Rerender can replace focused remove node without restoration. Inspect actual focus, wrapping and count independently of artwork.

Original fan-inspired scene stays in the source. MIT covers original software only, not anime IP or fan artwork. No official asset claim or endorsement.
