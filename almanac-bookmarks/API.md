# Almanac Bookmarks: actual native interface

There is no exported JS API, custom element, CustomEvent, or event.detail state object. Runtime uses fixed document-wide selectors and a private IIFE. Native input/change/click notifications are the real interaction paths, and visible DOM contains the observed state.

| Native selector / dynamic output | Actual behavior |
| --- | --- |
| `#title` | Text maxlength40 default Cherry garden; read on click. |
| `#season` | Select Spring/Summer/Autumn/Winter; read on click. |
| `#page` | Number1–200 default12; runtime integer guard. |
| `#add` | Native click, valid item insertion then redraw. |
| `#bookmarks > .card` | Sorted strong title · season · p. N and Remove title. |
| `#summary` | Entry count; #status unused. |

## State and model invariants

Local empty array of {n:title trimmed,s:season,p:numeric page}. Native title maxlength40, page integer1–200 and default12. Add accepts nonempty title and valid page, appends item; invalid attempt redraws unchanged, no explicit status message. Sorted view by page ascending; independent season label, duplicate titles/pages allowed, same-page entries maintain insertion order under stable sort. Remove exact object identity using clicked row; no edit, undo, saved link, actual reading data or export. Inputs retained after add. No persistent store; reload empty. Section values Spring/Summer/Autumn/Winter labels only, not actual calendar dates.

## Export boundary

None.

A host should not interpret visual changes as a remote action or modify generated markup to mutate private state. Do not log/send user-provided strings or fictional record details beyond intended local use. See [static source contract](contracts/component.json) and [runtime](almanac-bookmarks.js).
