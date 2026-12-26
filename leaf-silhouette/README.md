# Leaf Silhouette

![Original fan-inspired chapter scene](assets/leaf-silhouette.webp)

This chapter is an actual local fictional model in the existing Agents of the Four Seasons: Dance of Spring unofficial fan UI.

[Standalone](index.html) · [API](API.md) · [Usage](USAGE.md) · [Accessibility](ACCESSIBILITY.md) · [Testing](TESTING.md) · [Integration](INTEGRATION.md)

## Model and interactions

Width parameter25–100 default55 and height30–90 default70. Redraw replaces SVG children with symmetric quadratic path M130 (100-h) Q(130+w)100 ... and vertical line from 100-h to100+h. Summary 2w × 2h MOCK UNITS is a parameter label, not actual quadratic bounding width. No export or physical measurement.

## Worked practice

Set width80 and height60, summary160 × 120 MOCK UNITS.

The exact [fixture](tests/fixtures/scenario.json) is a source-derived specification, not a hosted success record. Reload the standalone page to restore initial state. No component runtime export, custom element, custom events or network API.

## Source and software distribution

```sh
npm pack ./leaf-silhouette --offline --ignore-scripts
```

Run from repository root only for the local illustrated source archive; it contains HTML and existing fan-inspired artwork and is not a code-only release. Install exact authorized tarball offline with lifecycle scripts disabled.

The planned software-only coordinate `@brajesh31-dev/fourseasons-leaf-silhouette@0.1.0` is conditional on eligibility and actual GitHub Packages publication. Original JS/CSS/declaration and notices only; no chapter HTML, image or generated art. Compatible authorized markup is required. After verified availability and registry authentication:

```sh
npm install @brajesh31-dev/fourseasons-leaf-silhouette@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

No public npm submission or registry availability claim.

## Rights and use boundary

Decorative geometry, not actual plant identification, biology or measurement.

Labelled range keyboard keys; SVG aria-label and numeric summary. Check text independent of green color and bounds; no live region promise.

Original fan-inspired scene stays in the source. MIT covers original software only, not anime IP or fan artwork. No official asset claim or endorsement.
