# Agents of the Four Seasons: Dance of Spring – Unofficial Fan UI

25 independent, functional calendar, decorative botanical print, festival and washi craft controls. Inspired by [Agents of the Four Seasons: Dance of Spring](https://4seasons-anime.com/), #10 in [Anime Corner Spring 2026 Anime of the Season](https://animecorner.me/spring-2026-anime-of-the-season-rankings/). Unofficial non-endorsed fan project. MIT covers original source code only, not anime IP or original fan-inspired artwork. No official assets, frames or copied manga. Local fictional examples, no practical plant or weather advice and no external actions.

Open index.html in a browser using a local static server. Each component folder works independently without dependencies.

## Components

- [Season Leaf Almanac](season-leaf-almanac/): Choose a month or illustrated seasonal agent card. The selected scenic folio displays its matching date range and month list; verify the mock date and undo changes.
- [Month Page](month-page/): Navigate an actual month calendar and select a date from valid days, including leap-year February.
- [Date Distance](date-distance/): Calculate the number of calendar days between two sample dates using UTC arithmetic.
- [Season Page Order](season-page-order/): Rearrange four printed season pages into a chosen almanac sequence and validate the traditional cycle.
- [Greeting Slip](greeting-slip/): Compose a seasonal fictional greeting with live paper theme and local text download.
- [Season Time Blocks](season-time-blocks/): Assign fictional festival hours to four activities within a shared daily time budget.
- [Festival Invitations](festival-invitations/): Record sample festival invitations by fictional season, count accepted and filter selected season.
- [Blossom Color Cards](blossom-color-cards/): Arrange fictional blossom print colors and count each selected shade; undo stamps.
- [Leaf Silhouette](leaf-silhouette/): Adjust a fictional decorative paper leaf outline, varying width and height, not plant identification.
- [Autumn Leaf Sort](autumn-leaf-sort/): Sort fictional illustrated leaf cards by printed color or number; filter the catalog.
- [Snowflake Drawing](snowflake-drawing/): Create a decorative symmetric paper snowflake by changing spoke count and branch length; no weather inference.
- [Garden Paper Plan](garden-paper-plan/): Assign decorative fictional flower motifs to square paper garden plots; move motifs and clear.
- [Pressed Print Scrapbook](pressed-print-scrapbook/): Create a fictional botanical print scrapbook with title, motif and removable entries; no real plant collection advice.
- [Paper Lantern Row](paper-lantern-row/): Arrange decorative paper lantern motifs by season and count repeating patterns; graphic only.
- [Tea Table Map](tea-table-map/): Select fictional tea gathering places at a shared table and count open seats.
- [Craft Table Labels](craft-table-labels/): Create printable fictional festival craft table labels, prevent duplicate names and remove labels.
- [Seasonal Market Cards](seasonal-market-cards/): Filter a fictional decorative market stationery catalog by season and count selected quantities.
- [Festival Program](festival-program/): Create a fictional schedule program with named activities and start times, sorted chronologically and exportable.
- [Gift Ribbon Wrap](gift-ribbon-wrap/): Preview a decorative washi gift-wrap layout by changing paper and ribbon season colors.
- [Petal Medallion](petal-medallion/): Design a decorative radial petal medallion with adjustable petal count and color.
- [Washi Swatches](washi-swatches/): Arrange three seasonal ink swatches in a paper palette and compute their hexadecimal labels.
- [Maple Tile Puzzle](maple-tile-puzzle/): Arrange a decorative four-tile maple print puzzle by swapping positions and checking the order.
- [Winter Paper Fold](winter-paper-fold/): Preview a decorative folded paper card with adjustable flap angle using simple SVG geometry.
- [Season Border Print](season-border-print/): Adjust decorative washi paper border motif and scale, preview actual CSS pattern.
- [Almanac Bookmarks](almanac-bookmarks/): Add named almanac bookmarks by seasonal section and page number, sort and remove them.

## Verification

Run `node tools/verify-all.cjs` with Playwright and `bash tools/verify-pack.sh` for clean offline local archives. No registry publication.
