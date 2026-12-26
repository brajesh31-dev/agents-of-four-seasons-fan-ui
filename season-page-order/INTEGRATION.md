# Integrating Season Page Order

Serve the complete illustrated source with HTTP and embed one independently titled chapter document, or link to [standalone](index.html):

```html
<iframe title="Season Page Order fictional local model" src="season-page-order/index.html"></iframe>
```

This example is relative to repository root. The [script](season-page-order.js) expects its own named DOM; don't inject duplicate IDs into one document, or assume framework imports, lifecycle hooks, custom-element constructors or custom events. Each iframe reloads its own document state.

Initial [Summer, Spring, Winter, Autumn], target [Spring, Summer, Autumn, Winter]. Up swaps with previous; first disabled. Redraw tries focus at moved index; if first now disabled focus may fail. Check explicitly compares exact array and sets MATCHED CYCLE or TRY AGAIN; moving after check does not clear previous summary. Reset restores initial and clears summary. No drag/drop or undo.

Inspect [API](API.md), [DOM types](types/component.d.ts), and [contract](contracts/component.json) for compatible markup.

## Archive boundaries

```sh
npm pack ./season-page-order --offline --ignore-scripts
```

Run from repository root only for the local illustrated source archive; it contains HTML and existing fan-inspired artwork and is not a code-only release. Install exact authorized tarball offline with lifecycle scripts disabled.

The planned software-only coordinate `@brajesh31-dev/fourseasons-season-page-order@0.1.0` is conditional on eligibility and actual GitHub Packages publication. Original JS/CSS/declaration and notices only; no chapter HTML, image or generated art. Compatible authorized markup is required. After verified availability and registry authentication:

```sh
npm install @brajesh31-dev/fourseasons-season-page-order@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

No public npm submission or registry availability claim.

Fictional sequence puzzle only, no actual ceremony, weather or external action.

Preserve original source/art and rights notices. Local fixture [scenario](tests/fixtures/scenario.json) checks actual native state, not a distribution claim.
