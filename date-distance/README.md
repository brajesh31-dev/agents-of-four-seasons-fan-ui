# Date Distance

![Original fan-inspired chapter scene](assets/date-distance.webp)

This chapter is an actual local fictional model in the existing Agents of the Four Seasons: Dance of Spring unofficial fan UI.

[Standalone](index.html) · [API](API.md) · [Usage](USAGE.md) · [Accessibility](ACCESSIBILITY.md) · [Testing](TESTING.md) · [Integration](INTEGRATION.md)

## Model and interactions

Parse native start and end at UTC midnight by appending T00:00Z, subtract milliseconds /86400000 only when finite and end>=start. Equal dates 0 days, reversed/invalid/empty same Choose end on or after start message. Native input redraws; no submit/reset, status update or download. #summary remains empty. This is interval length, not inclusive date count.

## Worked practice

Set end equal to start then earlier; verify 0 days and invalid prompt.

The exact [fixture](tests/fixtures/scenario.json) is a source-derived specification, not a hosted success record. Reload the standalone page to restore initial state. No component runtime export, custom element, custom events or network API.

## Source and software distribution

```sh
npm pack ./date-distance --offline --ignore-scripts
```

Run from repository root only for the local illustrated source archive; it contains HTML and existing fan-inspired artwork and is not a code-only release. Install exact authorized tarball offline with lifecycle scripts disabled.

The planned software-only coordinate `@brajesh31-dev/fourseasons-date-distance@0.1.0` is conditional on eligibility and actual GitHub Packages publication. Original JS/CSS/declaration and notices only; no chapter HTML, image or generated art. Compatible authorized markup is required. After verified availability and registry authentication:

```sh
npm install @brajesh31-dev/fourseasons-date-distance@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

No public npm submission or registry availability claim.

## Rights and use boundary

Fictional UTC arithmetic; no real booking, legal calendar or timezone scheduling.

Native date labels; visible output #distance does not itself have role=status, so announcement not guaranteed. Verify keyboard date editing, zero and invalid states.

Original fan-inspired scene stays in the source. MIT covers original software only, not anime IP or fan artwork. No official asset claim or endorsement.
