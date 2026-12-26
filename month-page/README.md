# Month Page

![Original fan-inspired chapter scene](assets/month-page.webp)

This chapter is an actual local fictional model in the existing Agents of the Four Seasons: Dance of Spring unofficial fan UI.

[Standalone](index.html) · [API](API.md) · [Usage](USAGE.md) · [Accessibility](ACCESSIBILITY.md) · [Testing](TESTING.md) · [Integration](INTEGRATION.md)

## Model and interactions

Native month 2028-02 defaults; Date.UTC(y,m,0) yields days and Date.UTC(y,m-1,1) first weekday. Render leading blank spans and valid day buttons. Choose day sets selected YYYY-MM-DD and redraws pressed state. Previous/next moves UTC month and clears selection; native month change also clears. Empty malformed input returns early, potentially leaving earlier grid. Date.UTC year 0–99 behavior means it is not an unlimited historical calendar.

## Worked practice

Select Day 29 in February 2028; Next displays March with 31 days and no selected day.

The exact [fixture](tests/fixtures/scenario.json) is a source-derived specification, not a hosted success record. Reload the standalone page to restore initial state. No component runtime export, custom element, custom events or network API.

## Source and software distribution

```sh
npm pack ./month-page --offline --ignore-scripts
```

Run from repository root only for the local illustrated source archive; it contains HTML and existing fan-inspired artwork and is not a code-only release. Install exact authorized tarball offline with lifecycle scripts disabled.

The planned software-only coordinate `@brajesh31-dev/fourseasons-month-page@0.1.0` is conditional on eligibility and actual GitHub Packages publication. Original JS/CSS/declaration and notices only; no chapter HTML, image or generated art. Compatible authorized markup is required. After verified availability and registry authentication:

```sh
npm install @brajesh31-dev/fourseasons-month-page@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

No public npm submission or registry availability claim.

## Rights and use boundary

Local calendar example; no real scheduling, bookings or stored dates.

Month and navigation labels, Day n button names and aria-pressed. Selecting day rebuilds nodes without explicit focus restoration; inspect focus and accessible date summaries. Blank spans not controls.

Original fan-inspired scene stays in the source. MIT covers original software only, not anime IP or fan artwork. No official asset claim or endorsement.
