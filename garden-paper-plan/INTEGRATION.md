# Integrating Garden Paper Plan

Serve the complete illustrated source with HTTP and embed one independently titled chapter document, or link to [standalone](index.html):

```html
<iframe title="Garden Paper Plan fictional local model" src="garden-paper-plan/index.html"></iframe>
```

This example is relative to repository root. The [script](garden-paper-plan.js) expects its own named DOM; don't inject duplicate IDs into one document, or assume framework imports, lifecycle hooks, custom-element constructors or custom events. Each iframe reloads its own document state.

Six Empty cells. Native select Cherry/Hydrangea/Maple/Snow/Empty. Plot click replaces motif (not swap/drag), redraw all six named buttons color/text, focus clicked index. Count nonempty /6. Empty clears single; Clear empties all. Duplicates allowed, no undo/export/storage.

Inspect [API](API.md), [DOM types](types/component.d.ts), and [contract](contracts/component.json) for compatible markup.

## Archive boundaries

```sh
npm pack ./garden-paper-plan --offline --ignore-scripts
```

Run from repository root only for the local illustrated source archive; it contains HTML and existing fan-inspired artwork and is not a code-only release. Install exact authorized tarball offline with lifecycle scripts disabled.

The planned software-only coordinate `@brajesh31-dev/fourseasons-garden-paper-plan@0.1.0` is conditional on eligibility and actual GitHub Packages publication. Original JS/CSS/declaration and notices only; no chapter HTML, image or generated art. Compatible authorized markup is required. After verified availability and registry authentication:

```sh
npm install @brajesh31-dev/fourseasons-garden-paper-plan@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

No public npm submission or registry availability claim.

Decorative paper plan only, not gardening plan, horticulture advice or real plants.

Preserve original source/art and rights notices. Local fixture [scenario](tests/fixtures/scenario.json) checks actual native state, not a distribution claim.
