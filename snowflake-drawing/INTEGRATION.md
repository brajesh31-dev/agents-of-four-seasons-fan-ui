# Integrating Snowflake Drawing

Serve the complete illustrated source with HTTP and embed one independently titled chapter document, or link to [standalone](index.html):

```html
<iframe title="Snowflake Drawing fictional local model" src="snowflake-drawing/index.html"></iframe>
```

This example is relative to repository root. The [script](snowflake-drawing.js) expects its own named DOM; don't inject duplicate IDs into one document, or assume framework imports, lifecycle hooks, custom-element constructors or custom events. Each iframe reloads its own document state.

Ranges spokes3–12 default6, branch10–38 default22. Replace SVG with circle centered120,120 radius110 and n g/path groups rotated i*360/n about 120,120. Each path central stroke and branches offset ±b,-b from 120,70; b is coordinate parameter not physical measured branch length. Text n SPOKES · b BRANCH. No export or weather inference.

Inspect [API](API.md), [DOM types](types/component.d.ts), and [contract](contracts/component.json) for compatible markup.

## Archive boundaries

```sh
npm pack ./snowflake-drawing --offline --ignore-scripts
```

Run from repository root only for the local illustrated source archive; it contains HTML and existing fan-inspired artwork and is not a code-only release. Install exact authorized tarball offline with lifecycle scripts disabled.

The planned software-only coordinate `@brajesh31-dev/fourseasons-snowflake-drawing@0.1.0` is conditional on eligibility and actual GitHub Packages publication. Original JS/CSS/declaration and notices only; no chapter HTML, image or generated art. Compatible authorized markup is required. After verified availability and registry authentication:

```sh
npm install @brajesh31-dev/fourseasons-snowflake-drawing@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

No public npm submission or registry availability claim.

Original decorative radial paper design, no actual weather, crystals or physical measurement.

Preserve original source/art and rights notices. Local fixture [scenario](tests/fixtures/scenario.json) checks actual native state, not a distribution claim.
