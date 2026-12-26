# Craft Table Labels: actual native interface

There is no exported JS API, custom element, CustomEvent, or event.detail state object. Runtime uses fixed document-wide selectors and a private IIFE. Native input/change/click notifications are the real interaction paths, and visible DOM contains the observed state.

| Native selector / dynamic output | Actual behavior |
| --- | --- |
| `#name` | Text maxlength40, initial Maple cards; read on Add click, no update event. |
| `#motif` | Native select Amber/Cherry/Frost, read on Add. |
| `#add` | Click validation and local insertion. |
| `#labels > .card` | Each small motif, h3 name, Remove name button, rebuilt. |
| `#summary`, `#status` | Count; last add/invalid message; removal does not clear it. |

## State and model invariants

Local array starts empty. Add reads trimmed label (native max-length40), selected motif Amber/Cherry/Frost. Reject empty or case-insensitive exact duplicate among current stored labels with Enter a unique label; no add. Successful addition stores original trimmed capitalization and motif, redraws card list in insertion order and reports Label added. Input remains filled (not reset); repeated Add rejected if same name even with different motif. Remove deletes only targeted index, redraws and permits same label later. No editing existing labels, undo, printer command, download or print-specific layout, despite 'printable' marketing description.

## Export boundary

None.

A host should not interpret visual changes as a remote action or modify generated markup to mutate private state. Do not log/send user-provided strings or fictional record details beyond intended local use. See [static source contract](contracts/component.json) and [runtime](craft-table-labels.js).
