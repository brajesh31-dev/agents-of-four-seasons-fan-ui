# Integrating Month Page

Serve the complete illustrated source with HTTP and embed one independently titled chapter document, or link to [standalone](index.html):

```html
<iframe title="Month Page fictional local model" src="month-page/index.html"></iframe>
```

This example is relative to repository root. The [script](month-page.js) expects its own named DOM; don't inject duplicate IDs into one document, or assume framework imports, lifecycle hooks, custom-element constructors or custom events. Each iframe reloads its own document state.

Native month 2028-02 defaults; Date.UTC(y,m,0) yields days and Date.UTC(y,m-1,1) first weekday. Render leading blank spans and valid day buttons. Choose day sets selected YYYY-MM-DD and redraws pressed state. Previous/next moves UTC month and clears selection; native month change also clears. Empty malformed input returns early, potentially leaving earlier grid. Date.UTC year 0–99 behavior means it is not an unlimited historical calendar.

Inspect [API](API.md), [DOM types](types/component.d.ts), and [contract](contracts/component.json) for compatible markup.

## Archive boundaries

```sh
npm pack ./month-page --offline --ignore-scripts
```

Run from repository root only for the local illustrated source archive; it contains HTML and existing fan-inspired artwork and is not a code-only release. Install exact authorized tarball offline with lifecycle scripts disabled.

The planned software-only coordinate `@brajesh31-dev/fourseasons-month-page@0.1.0` is conditional on eligibility and actual GitHub Packages publication. Original JS/CSS/declaration and notices only; no chapter HTML, image or generated art. Compatible authorized markup is required. After verified availability and registry authentication:

```sh
npm install @brajesh31-dev/fourseasons-month-page@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

No public npm submission or registry availability claim.

Local calendar example; no real scheduling, bookings or stored dates.

Preserve original source/art and rights notices. Local fixture [scenario](tests/fixtures/scenario.json) checks actual native state, not a distribution claim.
