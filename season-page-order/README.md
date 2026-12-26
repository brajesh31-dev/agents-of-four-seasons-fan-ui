# Season Page Order

![Original fan-inspired chapter scene](assets/season-page-order.webp)

This chapter is an actual local fictional model in the existing Agents of the Four Seasons: Dance of Spring unofficial fan UI.

[Standalone](index.html) · [API](API.md) · [Usage](USAGE.md) · [Accessibility](ACCESSIBILITY.md) · [Testing](TESTING.md) · [Integration](INTEGRATION.md)

## Model and interactions

Initial [Summer, Spring, Winter, Autumn], target [Spring, Summer, Autumn, Winter]. Up swaps with previous; first disabled. Redraw tries focus at moved index; if first now disabled focus may fail. Check explicitly compares exact array and sets MATCHED CYCLE or TRY AGAIN; moving after check does not clear previous summary. Reset restores initial and clears summary. No drag/drop or undo.

## Worked practice

Check initial TRY AGAIN; Up Spring, Up Autumn, Check MATCHED CYCLE; restore.

The exact [fixture](tests/fixtures/scenario.json) is a source-derived specification, not a hosted success record. Reload the standalone page to restore initial state. No component runtime export, custom element, custom events or network API.

## Source and software distribution

```sh
npm pack ./season-page-order --offline --ignore-scripts
```

Run from repository root only for the local illustrated source archive; it contains HTML and existing fan-inspired artwork and is not a code-only release. Install exact authorized tarball offline with lifecycle scripts disabled.

The planned software-only coordinate `@brajesh31-dev/fourseasons-season-page-order@0.1.0` is conditional on eligibility and actual GitHub Packages publication. Original JS/CSS/declaration and notices only; no chapter HTML, image or generated art. Compatible authorized markup is required. After verified availability and registry authentication:

```sh
npm install @brajesh31-dev/fourseasons-season-page-order@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

No public npm submission or registry availability claim.

## Rights and use boundary

Fictional sequence puzzle only, no actual ceremony, weather or external action.

Named native Up buttons, first disabled, text order. Redraw focus attempt may target newly disabled first. Check keyboard and focus; #summary not live status.

Original fan-inspired scene stays in the source. MIT covers original software only, not anime IP or fan artwork. No official asset claim or endorsement.
