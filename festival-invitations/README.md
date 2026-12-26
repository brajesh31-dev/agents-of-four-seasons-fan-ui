# Festival Invitations

![Original fan-inspired chapter scene](assets/festival-invitations.webp)

This chapter is an actual local fictional model in the existing Agents of the Four Seasons: Dance of Spring unofficial fan UI.

[Standalone](index.html) · [API](API.md) · [Usage](USAGE.md) · [Accessibility](ACCESSIBILITY.md) · [Testing](TESTING.md) · [Integration](INTEGRATION.md)

## Model and interactions

Empty local array. Save trims name, ignores blank, removes exact case-sensitive name+season duplicates and appends current name, season, reply; same name another season separate. Accepted/Pending only. View change filters All or selected season. Summary accepted/visible, not global when filtered. Blank still redraws. No actual invitation, deletion, reset, export or storage.

## Worked practice

Save Paper club as accepted; change reply pending and save replaces pair; same name Summer is separate; filter Summer.

The exact [fixture](tests/fixtures/scenario.json) is a source-derived specification, not a hosted success record. Reload the standalone page to restore initial state. No component runtime export, custom element, custom events or network API.

## Source and software distribution

```sh
npm pack ./festival-invitations --offline --ignore-scripts
```

Run from repository root only for the local illustrated source archive; it contains HTML and existing fan-inspired artwork and is not a code-only release. Install exact authorized tarball offline with lifecycle scripts disabled.

The planned software-only coordinate `@brajesh31-dev/fourseasons-festival-invitations@0.1.0` is conditional on eligibility and actual GitHub Packages publication. Original JS/CSS/declaration and notices only; no chapter HTML, image or generated art. Compatible authorized markup is required. After verified availability and registry authentication:

```sh
npm install @brajesh31-dev/fourseasons-festival-invitations@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

No public npm submission or registry availability claim.

## Rights and use boundary

Fictional names only; no actual RSVP, contact record, invitation, bookings or network.

Labelled native controls and textual reply/count; safe textContent not HTML. No blank error announcement or live count; inspect keyboard and long fictional label wrapping.

Original fan-inspired scene stays in the source. MIT covers original software only, not anime IP or fan artwork. No official asset claim or endorsement.
