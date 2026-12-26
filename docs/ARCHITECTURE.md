# Source architecture and integration boundaries

## Application layers

The repository has two runtime layers. The root gallery creates its 25 chapter cards from a static array in gallery.js, filters by text and family, sets the active preview description and iframe URL, and updates selected states. It uses ResizeObserver to fit the embedded document, and a direct standalone link for each chapter. The underlying chapter remains the same local HTML file in both modes.

Each chapter supplies native document markup, a CSS stylesheet, an IIFE JavaScript script, local WebP gallery art and supporting manifest/documentation. There is no framework, service API, shared component state or JavaScript module export in the audited baseline. The components use document-level query selectors and event handlers; their required IDs form part of the authored markup contract. There are no CustomEvent emissions or advertised programmatic setter/getter APIs.

## State flow

```mermaid
flowchart TD
  A[Native input or button] --> B[Local chapter handler]
  B --> C[Validation or calculation]
  C --> D[Local in-memory model]
  D --> E[DOM output, labels, lists and geometry]
  D --> F[Authored local download]
  G[Local artwork in source document] --> E
```

Not every control has every layer. A direct range-to-style calculation may not have a separate persistent model; a list editor can maintain an array, while a calendar calculation can derive a value from two inputs. Do not assume that each control has undo, export or an external state signal merely because another chapter provides it.

## Date and seasonal models

Season Leaf Almanac keeps a local season/date selection, validates date text, updates its scenic folio and supports undo. Its month mapping is a fixed Northern Hemisphere convention. Month Page generates valid days and supports month navigation; its sample includes leap-year February. Date Distance uses UTC date arithmetic rather than local elapsed time. Calendar models do not access a user's actual calendar, location or weather.

Festival and market controls model fictional names, times, selections and counts. Writing an invitation or adding a program entry changes the page model; it does not schedule an external event or send a notification. Paper crafts use SVG paths, CSS geometry, colors and arrays to calculate decorative previews; they are not real plant identification, meteorology or physical craft safety tools.

## Consumer integration

Use the exact chapter's original HTML markup as a reference. Keep required field IDs, semantics and labels; load the stylesheet and deferred script in its intended document. A source page can be embedded in a local same-origin iframe with a descriptive title. Source art remains a separate rights-sensitive resource. A code-only deployment should use appropriate host assets and verify all references.

Do not execute multiple IIFEs against duplicated IDs in one document. The authored source does not expose a factory, scoped root parameter, teardown or lifecycle contract. A host that needs reusable multi-instance mounting must implement and independently test such a redesign as a separate change, not document it as current behavior.

Generated rows and buttons may be replaced on each render. Re-query controls after changes; don't retain stale references. Use the native visible outputs as the integration contract. Never inject untrusted input as HTML or assume that a visual label is a secure data channel.

## Download and network boundaries

Components use native download helpers where authored. Blob URL creation and a temporary local link create browser files; revoke the URL when no longer needed. Do not route a local export to a server without a separate design and privacy review. The source does not include account storage or a service endpoint. In a host, implement any desired save/restore explicitly and disclose it.

The root Pages workflow builds a static artifact from its source manifest after verification. Since the baseline manifest includes source gallery artwork, it is a hosting/source artifact, not a reviewed plain-code package. Code-only distribution must follow [DISTRIBUTION](DISTRIBUTION.md).

## Change review

Before modifying an input handler, identify initial state, native action, model validation, expected output and error/disabled behavior. Preserve exact native event semantics; do not invent custom API contracts. Review link and resource paths, focused elements after render, minimum layouts, reduced motion, and local export bytes. Record test evidence using [TESTING](TESTING.md).
