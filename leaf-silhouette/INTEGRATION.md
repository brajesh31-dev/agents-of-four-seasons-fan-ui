# Integrating Leaf Silhouette

Serve the complete illustrated source with HTTP and embed one independently titled chapter document, or link to [standalone](index.html):

```html
<iframe title="Leaf Silhouette fictional local model" src="leaf-silhouette/index.html"></iframe>
```

This example is relative to repository root. The [script](leaf-silhouette.js) expects its own named DOM; don't inject duplicate IDs into one document, or assume framework imports, lifecycle hooks, custom-element constructors or custom events. Each iframe reloads its own document state.

Width parameter25–100 default55 and height30–90 default70. Redraw replaces SVG children with symmetric quadratic path M130 (100-h) Q(130+w)100 ... and vertical line from 100-h to100+h. Summary 2w × 2h MOCK UNITS is a parameter label, not actual quadratic bounding width. No export or physical measurement.

Inspect [API](API.md), [DOM types](types/component.d.ts), and [contract](contracts/component.json) for compatible markup.

## Archive boundaries

```sh
npm pack ./leaf-silhouette --offline --ignore-scripts
```

Run from repository root only for the local illustrated source archive; it contains HTML and existing fan-inspired artwork and is not a code-only release. Install exact authorized tarball offline with lifecycle scripts disabled.

The planned software-only coordinate `@brajesh31-dev/fourseasons-leaf-silhouette@0.1.0` is conditional on eligibility and actual GitHub Packages publication. Original JS/CSS/declaration and notices only; no chapter HTML, image or generated art. Compatible authorized markup is required. After verified availability and registry authentication:

```sh
npm install @brajesh31-dev/fourseasons-leaf-silhouette@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

No public npm submission or registry availability claim.

Decorative geometry, not actual plant identification, biology or measurement.

Preserve original source/art and rights notices. Local fixture [scenario](tests/fixtures/scenario.json) checks actual native state, not a distribution claim.
