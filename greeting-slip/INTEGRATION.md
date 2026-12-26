# Integrating Greeting Slip

Serve the complete illustrated source with HTTP and embed one independently titled chapter document, or link to [standalone](index.html):

```html
<iframe title="Greeting Slip fictional local model" src="greeting-slip/index.html"></iframe>
```

This example is relative to repository root. The [script](greeting-slip.js) expects its own named DOM; don't inject duplicate IDs into one document, or assume framework imports, lifecycle hooks, custom-element constructors or custom events. Each iframe reloads its own document state.

Native season default Winter, textarea Warm wishes with maxlength200. Input on either updates seasonal background, heading season + greeting, literal message via textContent and JS string.length (UTF-16 code units, not grapheme count). Download makes greeting.txt with heading followed by newline and actual message, text/plain Blob. String branch adds no extra trailing newline. Revokes object URL after 1s. Empty allowed, no submission or save.

Inspect [API](API.md), [DOM types](types/component.d.ts), and [contract](contracts/component.json) for compatible markup.

## Archive boundaries

```sh
npm pack ./greeting-slip --offline --ignore-scripts
```

Run from repository root only for the local illustrated source archive; it contains HTML and existing fan-inspired artwork and is not a code-only release. Install exact authorized tarball offline with lifecycle scripts disabled.

The planned software-only coordinate `@brajesh31-dev/fourseasons-greeting-slip@0.1.0` is conditional on eligibility and actual GitHub Packages publication. Original JS/CSS/declaration and notices only; no chapter HTML, image or generated art. Compatible authorized markup is required. After verified availability and registry authentication:

```sh
npm install @brajesh31-dev/fourseasons-greeting-slip@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

No public npm submission or registry availability claim.

Only original fictional wording; no sending, recipient, personal data, protected quotes or external services. Local file can remain in downloads.

Preserve original source/art and rights notices. Local fixture [scenario](tests/fixtures/scenario.json) checks actual native state, not a distribution claim.
