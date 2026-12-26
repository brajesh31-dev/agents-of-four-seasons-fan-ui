# Agents of the Four Seasons: Dance of Spring — unofficial fan UI

![Existing almanac cover showing a seasonal botanical paper composition](art/diary-cover.webp)

**Twenty-five independent browser controls combining seasonal calendar interactions, fictional festival planners, botanical paper prints and washi craft geometry.** A cream-paper design with cherry, leaf-green, amber and frost-lavender accents gives the collection a coherent handmade almanac feel while each chapter has its own real native interaction.

[Open the gallery](index.html) · [Component inventory](#component-inventory) · [Local setup](#local-setup) · [Security](SECURITY.md) · [Contributing](CONTRIBUTING.md)

This is an unofficial, non-endorsed fan project inspired by *Agents of the Four Seasons: Dance of Spring*. The existing source describes its illustrations as fan-inspired. They are not included in the MIT original-code grant, and their inclusion in the source gallery does not establish a right to republish them independently. No relationship with the series, creators, publishers or production companies is claimed. The cover above refers to the artwork already present in this repository; it is not a separate downloadable artwork package.

## Contents

- [What the collection is](#what-the-collection-is)
- [Design and interaction approach](#design-and-interaction-approach)
- [Component inventory](#component-inventory)
- [Local setup](#local-setup)
- [Integrating an independent control](#integrating-an-independent-control)
- [State, input and output expectations](#state-input-and-output-expectations)
- [Technical architecture](#technical-architecture)
- [Verification and quality gates](#verification-and-quality-gates)
- [Accessibility](#accessibility)
- [Privacy and security](#privacy-and-security)
- [Code distribution and release status](#code-distribution-and-release-status)
- [Repository navigation](#repository-navigation)
- [Contributing and support](#contributing-and-support)
- [Rights and credits](#rights-and-credits)

## What the collection is

The gallery is a static browser application. Its overview contains 25 searchable chapters, with four group filters and a selected chapter displayed in an embedded preview. Each standalone chapter is a separate document with its own stylesheet and script. The code is dependency-free at runtime; a browser test tool is a development dependency only. There is no account sign-in, service database, or transaction backend.

The theme is intentionally fictional and decorative. Dates and calendar calculations use the authored rules, while illustrations, botanical motifs, stationery and festival labels are examples. Calendar season selection is a simple Northern Hemisphere month convention, not a weather forecast, local environmental model or astronomical calculation. The botanical controls do not identify living plants or recommend gardening or collection methods. No invitation is sent, seat reservation made, product purchased or event booked by these examples.

### Four chapter families

| Family | Design focus | Chapters |
|---|---|---:|
| Calendar | Dates, diary pages and sample planning | 7 |
| Botanical print | Paper motifs, print compositions and reversible arrangements | 6 |
| Festivals | Local labels, pretend schedules and illustrated stationery | 6 |
| Washi crafts | Geometry, color, patterns and small paper puzzles | 6 |


## Design and interaction approach

- **Paper as interaction context.** Bound almanac pages, printed labels and arranged motifs make state transitions understandable rather than adding purely ornamental animation.
- **Native controls first.** Date fields, select inputs, buttons, text inputs and other ordinary browser controls provide concrete input behavior. Generated lists and geometry are driven by authored state and actual values.
- **Independent chapters.** The gallery iframe displays the same standalone document that can be opened directly. It is not a separately implemented mock interface.
- **Purposeful feedback.** A changed date, calculated distance, selected seat count, pattern tally, or updated layout is visible immediately. The preview is evidence of the state, not a substitute for it.
- **Visible boundaries.** Undo and clear behavior vary by chapter. They are local operations on the current model, not account-level undo or a history service.
- **Motion with a purpose.** The source includes reduced-motion styles and the gallery selects instant rather than smooth scrolling for that preference. Motion does not define the model's reported result.

The [design brief](DESIGN.md) records the underlying visual direction. The [accessibility guide](docs/ACCESSIBILITY.md) explains what to inspect before changing the UI, including native input affordances and generated content.

## Component inventory

All 25 baseline chapters, in gallery order. Relative demo links work when served by a local static server; GitHub's repository code view shows files rather than executing them. The inventory describes existing behavior, not new features or confirmed package availability.

| # | Chapter guide | Family | Authored interaction | Standalone document |
|---:|---|---|---|---|
| 01 | [Season Leaf Almanac](season-leaf-almanac/README.md) | Calendar | Choose a month or illustrated seasonal agent card. The selected scenic folio displays its matching date range and month list; verify the mock date and undo changes. | [Open demo](season-leaf-almanac/index.html) |
| 02 | [Month Page](month-page/README.md) | Calendar | Navigate an actual month calendar and select a date from valid days, including leap-year February. | [Open demo](month-page/index.html) |
| 03 | [Date Distance](date-distance/README.md) | Calendar | Calculate the number of calendar days between two sample dates using UTC arithmetic. | [Open demo](date-distance/index.html) |
| 04 | [Season Page Order](season-page-order/README.md) | Calendar | Rearrange four printed season pages into a chosen almanac sequence and validate the traditional cycle. | [Open demo](season-page-order/index.html) |
| 05 | [Greeting Slip](greeting-slip/README.md) | Calendar | Compose a seasonal fictional greeting with live paper theme and local text download. | [Open demo](greeting-slip/index.html) |
| 06 | [Season Time Blocks](season-time-blocks/README.md) | Calendar | Assign fictional festival hours to four activities within a shared daily time budget. | [Open demo](season-time-blocks/index.html) |
| 07 | [Festival Invitations](festival-invitations/README.md) | Calendar | Record sample festival invitations by fictional season, count accepted and filter selected season. | [Open demo](festival-invitations/index.html) |
| 08 | [Blossom Color Cards](blossom-color-cards/README.md) | Botanical print | Arrange fictional blossom print colors and count each selected shade; undo stamps. | [Open demo](blossom-color-cards/index.html) |
| 09 | [Leaf Silhouette](leaf-silhouette/README.md) | Botanical print | Adjust a fictional decorative paper leaf outline, varying width and height, not plant identification. | [Open demo](leaf-silhouette/index.html) |
| 10 | [Autumn Leaf Sort](autumn-leaf-sort/README.md) | Botanical print | Sort fictional illustrated leaf cards by printed color or number; filter the catalog. | [Open demo](autumn-leaf-sort/index.html) |
| 11 | [Snowflake Drawing](snowflake-drawing/README.md) | Botanical print | Create a decorative symmetric paper snowflake by changing spoke count and branch length; no weather inference. | [Open demo](snowflake-drawing/index.html) |
| 12 | [Garden Paper Plan](garden-paper-plan/README.md) | Botanical print | Assign decorative fictional flower motifs to square paper garden plots; move motifs and clear. | [Open demo](garden-paper-plan/index.html) |
| 13 | [Pressed Print Scrapbook](pressed-print-scrapbook/README.md) | Botanical print | Create a fictional botanical print scrapbook with title, motif and removable entries; no real plant collection advice. | [Open demo](pressed-print-scrapbook/index.html) |
| 14 | [Paper Lantern Row](paper-lantern-row/README.md) | Festivals | Arrange decorative paper lantern motifs by season and count repeating patterns; graphic only. | [Open demo](paper-lantern-row/index.html) |
| 15 | [Tea Table Map](tea-table-map/README.md) | Festivals | Select fictional tea gathering places at a shared table and count open seats. | [Open demo](tea-table-map/index.html) |
| 16 | [Craft Table Labels](craft-table-labels/README.md) | Festivals | Create printable fictional festival craft table labels, prevent duplicate names and remove labels. | [Open demo](craft-table-labels/index.html) |
| 17 | [Seasonal Market Cards](seasonal-market-cards/README.md) | Festivals | Filter a fictional decorative market stationery catalog by season and count selected quantities. | [Open demo](seasonal-market-cards/index.html) |
| 18 | [Festival Program](festival-program/README.md) | Festivals | Create a fictional schedule program with named activities and start times, sorted chronologically and exportable. | [Open demo](festival-program/index.html) |
| 19 | [Gift Ribbon Wrap](gift-ribbon-wrap/README.md) | Festivals | Preview a decorative washi gift-wrap layout by changing paper and ribbon season colors. | [Open demo](gift-ribbon-wrap/index.html) |
| 20 | [Petal Medallion](petal-medallion/README.md) | Washi crafts | Design a decorative radial petal medallion with adjustable petal count and color. | [Open demo](petal-medallion/index.html) |
| 21 | [Washi Swatches](washi-swatches/README.md) | Washi crafts | Arrange three seasonal ink swatches in a paper palette and compute their hexadecimal labels. | [Open demo](washi-swatches/index.html) |
| 22 | [Maple Tile Puzzle](maple-tile-puzzle/README.md) | Washi crafts | Arrange a decorative four-tile maple print puzzle by swapping positions and checking the order. | [Open demo](maple-tile-puzzle/index.html) |
| 23 | [Winter Paper Fold](winter-paper-fold/README.md) | Washi crafts | Preview a decorative folded paper card with adjustable flap angle using simple SVG geometry. | [Open demo](winter-paper-fold/index.html) |
| 24 | [Season Border Print](season-border-print/README.md) | Washi crafts | Adjust decorative washi paper border motif and scale, preview actual CSS pattern. | [Open demo](season-border-print/index.html) |
| 25 | [Almanac Bookmarks](almanac-bookmarks/README.md) | Washi crafts | Add named almanac bookmarks by seasonal section and page number, sort and remove them. | [Open demo](almanac-bookmarks/index.html) |

## Local setup

Use the repository as a static document collection. Clone or otherwise obtain its source from an authorized location, then start a local-only HTTP server in the checkout. For example, Python 3's standard-library server is sufficient:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open `http://127.0.0.1:8000/`. The gallery will load its existing local resources. A standalone chapter can be opened using its directory path, such as `http://127.0.0.1:8000/month-page/`. Exit the server when finished. No runtime package installation, build process, API key or network connection is required for the local component itself.

For a source-only review rather than an interactive session, read each chapter's `index.html`, `<slug>.css`, `<slug>.js` and [README](month-page/README.md) in its own folder. Keep the directories intact when running the illustrated source demos; their HTML references local artwork. Do not treat direct opening of files on every browser as an equivalent origin to a local HTTP server when testing download behavior.

## Integrating an independent control

The implementation is native light-DOM JavaScript using immediately invoked scripts and selectors. It is **not** a custom-element library, React component API, ES module factory or externally mountable controller. There are no component CustomEvent contracts or exported runtime functions in the audited baseline scripts. Native browser input/change/click behavior and the documented DOM structure are the interface.

For a host application that is permitted to use the original code:

1. Read the chapter's original markup and styles. Identify the expected root, field IDs and generated output containers rather than including the JavaScript alone.
2. Preserve visible labels and required native inputs, and execute the script only after its required markup exists, following the standalone document's deferred loading pattern.
3. Keep the original ID scope isolated. The scripts use document-level selectors and do not provide an instance factory or teardown API. A standalone document or isolated iframe is the reliable baseline model; simply duplicating markup into one page can cause ID collisions.
4. Substitute original or appropriately licensed host artwork when separating code from this fan-inspired gallery. A code license is not permission to copy artwork, character identifiers, story material, franchise branding or third-party marks.
5. Verify native input and keyboard behavior, the exact rendered state, and any local download bytes required by your use case. Do not infer a reusable programmatic callback contract from a visually changing display.
6. Keep real user data out of fixture inputs. Example notes, greetings, invitations and labels are intentionally fictional and should not become production records.

For CSS-only integration, note that chapter style rules include selectors intended for their standalone layout. Importing the complete stylesheet into a larger host can affect global document styles. A host wrapper does not automatically scope selectors; test the actual surrounding page.

### Source layout

```text
index.html / gallery.js / gallery.css
    └── chapter iframe and standalone links
        └── <chapter>/
            ├── index.html       expected native markup
            ├── <chapter>.css    paper style and responsive layout
            ├── <chapter>.js     one local IIFE, DOM/model behavior
            ├── assets/          source gallery illustration; NOT code package payload
            ├── package.json     source manifest identity
            ├── README.md        chapter-specific explanation
            └── LICENSE          original-code grant with fan-art exclusion
```

This layout describes the authored source directory, not a guarantee about installed package contents. See [distribution boundaries](docs/DISTRIBUTION.md) for the distinction.

## State, input and output expectations

Date controls do not share a global clock or settings. The almanac's date and season, Month Page's calendar and Date Distance's calculation are three independent examples; changing one does not update another. The almanac validates its date against local model logic and uses a fixed month convention, while Date Distance uses UTC day arithmetic to avoid local daylight-saving offsets.

Planning and paper-list controls use local arrays, sets, numeric values or form fields. Generated buttons may be replaced during rendering, so a host should avoid holding stale element references across a mutation. The almanac deliberately restores focus across a season selection; keyboard focus behavior should be verified for other rerendered controls instead of assuming a single shared implementation.

Local export helpers build browser Blob/object URLs and trigger downloads from the current example state. A download does not upload files, send a message, or call an external service. When integrating exports, validate content and filename independently and choose whether restoration, persistence or undo belongs in the host application. Some chapters define common helper code even when the display itself has no export action; inspect the actual visible control rather than promising a universal export API.

## Technical architecture

```mermaid
flowchart LR
  A[Gallery search and group filters] --> B[Selected local iframe]
  A --> C[Standalone chapter link]
  B --> D[Native document inputs]
  C --> D
  D --> E[Local model and validation]
  E --> F[DOM state and SVG or CSS preview]
  E --> G[Local download where authored]
  H[Baseline WebP illustrations] --> B
  H --> F
```

No data service exists behind the diagram. The gallery's chapter inventory is authored directly in its script. Component documents use their own state and event listeners. The source package manifest lists all chapter directories and gallery assets, and is not currently a reviewed code-only package archive.

[Architecture and integration notes](docs/ARCHITECTURE.md) describe model and DOM boundaries, lifecycle limitations, static resource loading, and future contribution checks.

## Verification and quality gates

Existing baseline tooling includes [component browser cases](tools/test-components.cjs), [gallery verification](tools/test-gallery.cjs), [aggregate runner](tools/verify-all.cjs) and [offline full-source archive verification](tools/verify-pack.sh).

To check existing browser behavior with an already available, compatible Playwright installation and Chromium runtime:

```sh
node tools/verify-all.cjs
```

The existing runners recognize `PLAYWRIGHT_MODULE` when the Playwright module lives outside the repository. The component suite runs the 25 chapters at 930, 390 and 320 pixel viewport widths, checks authored interactions, image decoding, horizontal overflow and page errors, and records screenshot evidence in the temporary directory. The gallery suite tests the actual inventory, filters and embedded preview. A test-only package installation must not be mistaken for a runtime dependency.

The existing local archive test invokes offline npm pack/install on 26 full-source manifests and explicitly expects gallery artwork. It is **not** verification of a code-only registry archive and does not authorize distribution.

```sh
bash tools/verify-pack.sh
```

Run that legacy check only locally and for authorized source inspection; it creates temporary archives that should not be shared or uploaded. The code-only archive checks are a separate release gate, not a claim that existing full-source packages are ready. New or pending CI jobs, deployments, artifact tests and public publication are not marked successful until their exact resulting evidence has been inspected.

See [TESTING](docs/TESTING.md) for test categories, failure handling and release gates. This documentation refresh records the existing verification design; it does not assert a fresh browser run, published release, current live Pages status or registry scan.

## Accessibility

The baseline uses native controls, explicit text output, generated or fixed labels, illustrated alternative text and responsive CSS. Native focus and keyboard operation are important for interactive paper layouts. The existing component suite explicitly checks keyboard focus restoration in the almanac and three viewport widths. The gallery uses a focused preview heading on chapter selection and observes reduced-motion preferences.

These observations are not an accessibility certification. Test all visible controls with keyboard and pointer; inspect focus, zoom, contrast, validation announcements and embedded iframe names. Screen reader checks and touch target evaluation require separate manual evidence. [ACCESSIBILITY](docs/ACCESSIBILITY.md) details the checklist and known architectural limits.

## Privacy and security

The baseline component scripts do not implement network API calls, user authentication or persistent storage. Closing or reloading a standalone document can reset local state. A browser download is handled by the platform; you decide where to save it. Do not use personal calendar details, real invitations, private notes, account credentials or confidential text in examples or issue reports.

GitHub Pages, repository hosting and dependency installation may have their own request logs and terms; local browser operation is a distinct boundary. See [PRIVACY](PRIVACY.md) and [SECURITY](SECURITY.md) for responsible handling and reporting. Do not publish exploitable details or sensitive files in public issues.

## Code distribution and release status

The baseline root source manifest names `@brajesh31-dev/agents-of-four-seasons-fan-ui`; individual manifests use `@brajesh31-dev/fourseasons-<slug>`. These names identify the authored manifests, **not confirmed available packages**.

The source manifest currently lists the illustrated gallery and component assets. The intended distributable artifacts must be reviewed original-code-only archives, with provenance checks for franchise-related identifiers and content. Artwork and any unverified third-party material must be excluded. No public npm submission is authorized by this documentation or claimed here. GitHub package visibility, release and Pages deployment status must be verified independently.

Local archive installation can be described as a future consumer workflow only after an audited archive exists. An `npm install` command using a registry name must not be interpreted as proof that the package has been published. Read [DISTRIBUTION](docs/DISTRIBUTION.md) and [RELEASE](docs/RELEASE.md) for staged artifact and release checks.

## Repository navigation

| Topic | File or folder |
|---|---|
| Visual language | [DESIGN.md](DESIGN.md) |
| Implementation architecture | [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) |
| Accessibility review | [docs/ACCESSIBILITY.md](docs/ACCESSIBILITY.md) |
| Local and hosted verification | [docs/TESTING.md](docs/TESTING.md) |
| Original-code-only distribution | [docs/DISTRIBUTION.md](docs/DISTRIBUTION.md) |
| Release readiness | [docs/RELEASE.md](docs/RELEASE.md) |
| Contribution workflow | [CONTRIBUTING.md](CONTRIBUTING.md) |
| Support and reporting | [SUPPORT.md](SUPPORT.md) |
| Responsible disclosure | [SECURITY.md](SECURITY.md) |
| Data handling | [PRIVACY.md](PRIVACY.md) |
| License and fan-art boundary | [LICENSE](LICENSE), [NOTICE.md](NOTICE.md) |

## Contributing and support

Contributions should improve real behavior, accessibility, reproducible tests, clarity or source isolation. Keep sample data fictional, preserve native controls, write down verification, and do not add externally loaded fan art or music. Do not change component runtime or expand the catalog purely to count files. A meaningful enhancement should be reviewable and tested. The [contribution guide](CONTRIBUTING.md) provides acceptance criteria; [support](SUPPORT.md) explains the difference between a usage question, bug, rights issue or security report.

## Rights and credits

Original code is attributed to Brajesh Kumar under the source [MIT license with explicit scope restriction](LICENSE). The original source explicitly excludes fan illustrations and franchise rights from that grant. All underlying rights remain with their respective holders. This work is not an official companion, game adaptation, endorsement or licensed anime asset collection. See [NOTICE](NOTICE.md) for the separation of original code, existing source gallery artwork and identification references.


## Original-code archive preparation

The [reviewed distribution roster](tools/source-audit.json) contains 24 eligible original JS/CSS runtimes; the illustrated Season Leaf Almanac is retained in the source gallery only. The 25 original controls and their illustrated Pages gallery remain unchanged. Across three destinations, the original-code builder and offline verifier prepared 75 archives and independently matched 288 installed runtime files and 507 export resolutions. These are offline preparation results, not public npm submission or a public GitHub Packages claim. See [distribution](docs/DISTRIBUTION.md) and [release readiness](docs/RELEASE.md).


## Verified original-code preview distribution

25 public GitHub Packages and 25 named releases (24 eligible controls and umbrella) are available. All 75 release attachments match the expected SHA-256 digests and sizes. See the [exact archive inventory](docs/STAGING-INVENTORY.md), including 50 public npm archives prepared but not submitted. Source and installed-package tests passed, and the packaging utility security finding was fixed and re-scanned before release. The illustrated Season Leaf Almanac remains source-gallery-only.
