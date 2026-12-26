# Integrating Blossom Color Cards

Serve the complete illustrated source with HTTP and embed one independently titled chapter document, or link to [standalone](index.html):

```html
<iframe title="Blossom Color Cards fictional local model" src="blossom-color-cards/index.html"></iframe>
```

This example is relative to repository root. The [script](blossom-color-cards.js) expects its own named DOM; don't inject duplicate IDs into one document, or assume framework imports, lifecycle hooks, custom-element constructors or custom events. Each iframe reloads its own document state.

Array starts empty; Add appends selected Pink/White/Peach up to 40; at cap remains enabled but append ignored. Draw one labelled colored blossom span per stored value. Summary is aggregate count only, not numeric per-shade tally. Undo pops last and disables at zero. No clear/export, reload resets.

Inspect [API](API.md), [DOM types](types/component.d.ts), and [contract](contracts/component.json) for compatible markup.

## Archive boundaries

```sh
npm pack ./blossom-color-cards --offline --ignore-scripts
```

Run from repository root only for the local illustrated source archive; it contains HTML and existing fan-inspired artwork and is not a code-only release. Install exact authorized tarball offline with lifecycle scripts disabled.

The planned software-only coordinate `@brajesh31-dev/fourseasons-blossom-color-cards@0.1.0` is conditional on eligibility and actual GitHub Packages publication. Original JS/CSS/declaration and notices only; no chapter HTML, image or generated art. Compatible authorized markup is required. After verified availability and registry authentication:

```sh
npm install @brajesh31-dev/fourseasons-blossom-color-cards@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

No public npm submission or registry availability claim.

Decorative botanical glyphs, no identification, cultivation or real dataset.

Preserve original source/art and rights notices. Local fixture [scenario](tests/fixtures/scenario.json) checks actual native state, not a distribution claim.
