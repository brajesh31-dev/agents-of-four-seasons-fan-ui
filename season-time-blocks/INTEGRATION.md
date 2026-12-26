# Integrating Season Time Blocks

Serve the complete illustrated source with HTTP and embed one independently titled chapter document, or link to [standalone](index.html):

```html
<iframe title="Season Time Blocks fictional local model" src="season-time-blocks/index.html"></iframe>
```

This example is relative to repository root. The [script](season-time-blocks.js) expects its own named DOM; don't inject duplicate IDs into one document, or assume framework imports, lifecycle hooks, custom-element constructors or custom events. Each iframe reloads its own document state.

Four native ranges 0–90 step15 default 30,30,15,15. Read all on input, create Decorate/Craft/Tea/Letters cards with minutes; sum <=120 gives remaining MIN LEFT, else excess MIN OVER. Exact full 0 MIN LEFT. Independent sliders allow over-allocation instead of clamping or rejection. No commit, actual schedule or timer.

Inspect [API](API.md), [DOM types](types/component.d.ts), and [contract](contracts/component.json) for compatible markup.

## Archive boundaries

```sh
npm pack ./season-time-blocks --offline --ignore-scripts
```

Run from repository root only for the local illustrated source archive; it contains HTML and existing fan-inspired artwork and is not a code-only release. Install exact authorized tarball offline with lifecycle scripts disabled.

The planned software-only coordinate `@brajesh31-dev/fourseasons-season-time-blocks@0.1.0` is conditional on eligibility and actual GitHub Packages publication. Original JS/CSS/declaration and notices only; no chapter HTML, image or generated art. Compatible authorized markup is required. After verified availability and registry authentication:

```sh
npm install @brajesh31-dev/fourseasons-season-time-blocks@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

No public npm submission or registry availability claim.

Illustrative minute budget only, no operational event timing or time management commitment.

Preserve original source/art and rights notices. Local fixture [scenario](tests/fixtures/scenario.json) checks actual native state, not a distribution claim.
