# Maple Tile Puzzle: actual native interface

There is no exported JS API, custom element, CustomEvent, or event.detail state object. Runtime uses fixed document-wide selectors and a private IIFE. Native input/change/click notifications are the real interaction paths, and visible DOM contains the observed state.

| Native selector / dynamic output | Actual behavior |
| --- | --- |
| `#tiles > button` | Four rebuilt buttons, native click; text tile number, aria-label Position N tile V, aria-pressed selected index. |
| `#check` | Native click compares current permutation and writes summary. |
| `#reset` | Native click restores [2,1,4,3], no selection, empty summary. |
| `#summary` | Empty initially/reset, SOLVED or TRY AGAIN only on Check. |

## State and model invariants

Four fixed numbers start [2,1,4,3] in row order, selected index -1. First click chooses position; second click swaps two positions and clears selection. Selecting same position twice is harmless self-swap and clears. Any pair can swap; no adjacency restrictions, shuffling, time score or moves count. Check compares joined order against 1,2,3,4; writes SOLVED or TRY AGAIN independently of selected flag. Draw doesn't update summary, so after check a later swap can leave stale displayed verdict until Check again; reset explicitly clears summary and restores initial permutation. This is a number-order puzzle, not image matching based on copyrighted artwork.

## Export boundary

None.

A host should not interpret visual changes as a remote action or modify generated markup to mutate private state. Do not log/send user-provided strings or fictional record details beyond intended local use. See [static source contract](contracts/component.json) and [runtime](maple-tile-puzzle.js).
