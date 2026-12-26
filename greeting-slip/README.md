# Greeting Slip

![Original fan-inspired chapter scene](assets/greeting-slip.webp)

This chapter is an actual local fictional model in the existing Agents of the Four Seasons: Dance of Spring unofficial fan UI.

[Standalone](index.html) · [API](API.md) · [Usage](USAGE.md) · [Accessibility](ACCESSIBILITY.md) · [Testing](TESTING.md) · [Integration](INTEGRATION.md)

## Model and interactions

Native season default Winter, textarea Warm wishes with maxlength200. Input on either updates seasonal background, heading season + greeting, literal message via textContent and JS string.length (UTF-16 code units, not grapheme count). Download makes greeting.txt with heading followed by newline and actual message, text/plain Blob. String branch adds no extra trailing newline. Revokes object URL after 1s. Empty allowed, no submission or save.

## Worked practice

Select Spring and type Hello blooms; heading Spring greeting, 12 CHARS.

The exact [fixture](tests/fixtures/scenario.json) is a source-derived specification, not a hosted success record. Reload the standalone page to restore initial state. No component runtime export, custom element, custom events or network API.

## Source and software distribution

```sh
npm pack ./greeting-slip --offline --ignore-scripts
```

Run from repository root only for the local illustrated source archive; it contains HTML and existing fan-inspired artwork and is not a code-only release. Install exact authorized tarball offline with lifecycle scripts disabled.

The planned software-only coordinate `@brajesh31-dev/fourseasons-greeting-slip@0.1.0` is conditional on eligibility and actual GitHub Packages publication. Original JS/CSS/declaration and notices only; no chapter HTML, image or generated art. Compatible authorized markup is required. After verified availability and registry authentication:

```sh
npm install @brajesh31-dev/fourseasons-greeting-slip@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

No public npm submission or registry availability claim.

## Rights and use boundary

Only original fictional wording; no sending, recipient, personal data, protected quotes or external services. Local file can remain in downloads.

Native labels, text and count remain legible independent of color. Check markup-like literals and wrapping, native max length and keyboard download. Summary not live region.

Original fan-inspired scene stays in the source. MIT covers original software only, not anime IP or fan artwork. No official asset claim or endorsement.
