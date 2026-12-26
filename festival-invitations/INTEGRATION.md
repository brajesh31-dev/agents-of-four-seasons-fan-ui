# Integrating Festival Invitations

Serve the complete illustrated source with HTTP and embed one independently titled chapter document, or link to [standalone](index.html):

```html
<iframe title="Festival Invitations fictional local model" src="festival-invitations/index.html"></iframe>
```

This example is relative to repository root. The [script](festival-invitations.js) expects its own named DOM; don't inject duplicate IDs into one document, or assume framework imports, lifecycle hooks, custom-element constructors or custom events. Each iframe reloads its own document state.

Empty local array. Save trims name, ignores blank, removes exact case-sensitive name+season duplicates and appends current name, season, reply; same name another season separate. Accepted/Pending only. View change filters All or selected season. Summary accepted/visible, not global when filtered. Blank still redraws. No actual invitation, deletion, reset, export or storage.

Inspect [API](API.md), [DOM types](types/component.d.ts), and [contract](contracts/component.json) for compatible markup.

## Archive boundaries

```sh
npm pack ./festival-invitations --offline --ignore-scripts
```

Run from repository root only for the local illustrated source archive; it contains HTML and existing fan-inspired artwork and is not a code-only release. Install exact authorized tarball offline with lifecycle scripts disabled.

The planned software-only coordinate `@brajesh31-dev/fourseasons-festival-invitations@0.1.0` is conditional on eligibility and actual GitHub Packages publication. Original JS/CSS/declaration and notices only; no chapter HTML, image or generated art. Compatible authorized markup is required. After verified availability and registry authentication:

```sh
npm install @brajesh31-dev/fourseasons-festival-invitations@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

No public npm submission or registry availability claim.

Fictional names only; no actual RSVP, contact record, invitation, bookings or network.

Preserve original source/art and rights notices. Local fixture [scenario](tests/fixtures/scenario.json) checks actual native state, not a distribution claim.
