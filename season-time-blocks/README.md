# Season Time Blocks

![Original fan-inspired chapter scene](assets/season-time-blocks.webp)

This chapter is an actual local fictional model in the existing Agents of the Four Seasons: Dance of Spring unofficial fan UI.

[Standalone](index.html) · [API](API.md) · [Usage](USAGE.md) · [Accessibility](ACCESSIBILITY.md) · [Testing](TESTING.md) · [Integration](INTEGRATION.md)

## Model and interactions

Four native ranges 0–90 step15 default 30,30,15,15. Read all on input, create Decorate/Craft/Tea/Letters cards with minutes; sum <=120 gives remaining MIN LEFT, else excess MIN OVER. Exact full 0 MIN LEFT. Independent sliders allow over-allocation instead of clamping or rejection. No commit, actual schedule or timer.

## Worked practice

Decorate60 exactly fills budget, Decorate90 gives 30 MIN OVER.

The exact [fixture](tests/fixtures/scenario.json) is a source-derived specification, not a hosted success record. Reload the standalone page to restore initial state. No component runtime export, custom element, custom events or network API.

## Source and software distribution

```sh
npm pack ./season-time-blocks --offline --ignore-scripts
```

Run from repository root only for the local illustrated source archive; it contains HTML and existing fan-inspired artwork and is not a code-only release. Install exact authorized tarball offline with lifecycle scripts disabled.

The planned software-only coordinate `@brajesh31-dev/fourseasons-season-time-blocks@0.1.0` is conditional on eligibility and actual GitHub Packages publication. Original JS/CSS/declaration and notices only; no chapter HTML, image or generated art. Compatible authorized markup is required. After verified availability and registry authentication:

```sh
npm install @brajesh31-dev/fourseasons-season-time-blocks@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

No public npm submission or registry availability claim.

## Rights and use boundary

Illustrative minute budget only, no operational event timing or time management commitment.

Native labelled range keyboard steps. Text indicates each minutes and budget result; do not rely on colors. Summary not live status.

Original fan-inspired scene stays in the source. MIT covers original software only, not anime IP or fan artwork. No official asset claim or endorsement.
