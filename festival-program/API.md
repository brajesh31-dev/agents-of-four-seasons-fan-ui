# Festival Program: actual native interface

There is no exported JS API, custom element, CustomEvent, or event.detail state object. Runtime uses fixed document-wide selectors and a private IIFE. Native input/change/click notifications are the real interaction paths, and visible DOM contains the observed state.

| Native selector / dynamic output | Actual behavior |
| --- | --- |
| `#name` | Text maxlength40 default Paper craft, read on Add. |
| `#time` | Native time default15:00, read on Add. |
| `#add` | Native click; trimmed name/time truthy guard. |
| `#program > .card` | Sorted rows strong HH:MM · title, Remove label button. |
| `#export` | Native click local JSON, including empty array. |
| `#summary` | Number of events; #status unused. |

## State and model invariants

Local event array of {n:trimmed/activity name, t:native time string} starts empty. Add checks nonempty both, appends object; otherwise draw unchanged, no explicit error. Render sorts copy by time string localeCompare for native same-day HH:MM values; equal times retain insertion order in stable browser sort. Original array insertion order retained, duplicate names/times allowed. Remove uses object identity; if same name appears twice, removal affects exact clicked row. Input remains unchanged after Add. No title editing, duration, date, timezone, conflict checking, reminders or actual festival event booking. Export available even empty; serializes sorted array of {n,t} as pretty JSON with trailing newline to filename festival-program.json and local object URL revoked after one second. No status message after export. Existing action only described, no actual download triggered in current audit.

## Export boundary

Existing local JSON exporter: sorted array of {n,t}, two-space formatting plus newline, application/json, festival-program.json. Browser download request only; no export executed, no calendar or remote action.

A host should not interpret visual changes as a remote action or modify generated markup to mutate private state. Do not log/send user-provided strings or fictional record details beyond intended local use. See [static source contract](contracts/component.json) and [runtime](festival-program.js).
