# Integrating Autumn Leaf Sort

Serve the complete illustrated source with HTTP and embed one independently titled chapter document, or link to [standalone](index.html):

```html
<iframe title="Autumn Leaf Sort fictional local model" src="autumn-leaf-sort/index.html"></iframe>
```

This example is relative to repository root. The [script](autumn-leaf-sort.js) expects its own named DOM; don't inject duplicate IDs into one document, or assume framework imports, lifecycle hooks, custom-element constructors or custom events. Each iframe reloads its own document state.

Static records Maple print Red4, Oval print Amber2, Star print Gold7, Round print Red1. Color All/Amber/Red/Gold filters exactly; Name localeCompare, Number asc. Filter creates new array before sorting; source records unchanged. Render joined name · color · number. Summary visible count, no edit/storage.

Inspect [API](API.md), [DOM types](types/component.d.ts), and [contract](contracts/component.json) for compatible markup.

## Archive boundaries

```sh
npm pack ./autumn-leaf-sort --offline --ignore-scripts
```

Run from repository root only for the local illustrated source archive; it contains HTML and existing fan-inspired artwork and is not a code-only release. Install exact authorized tarball offline with lifecycle scripts disabled.

The planned software-only coordinate `@brajesh31-dev/fourseasons-autumn-leaf-sort@0.1.0` is conditional on eligibility and actual GitHub Packages publication. Original JS/CSS/declaration and notices only; no chapter HTML, image or generated art. Compatible authorized markup is required. After verified availability and registry authentication:

```sh
npm install @brajesh31-dev/fourseasons-autumn-leaf-sort@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

No public npm submission or registry availability claim.

Fictional decorative sample cards, no real leaf collection, taxonomy or data.

Preserve original source/art and rights notices. Local fixture [scenario](tests/fixtures/scenario.json) checks actual native state, not a distribution claim.
