# Paper Lantern Row: keyboard and accessible state

Both controls are wrapped in native label, standard select/range keyboard navigation; each generated span has label e.g. Summer lantern 1, not a focusable button. Summary names the season/count but is not a live region; the original #status stays empty. Read output on demand. No separate interaction for individual lanterns; do not add focus stops to decorative shapes merely because they have aria-label.

## Review procedure

Use keyboard only to follow [worked interaction](USAGE.md), then read actual text/label outputs described in the [native DOM API](API.md). Inspect focus after controls that rebuild descendant nodes rather than assuming it is preserved. At narrow width verify no horizontal overflow, no clipped actual controls, sufficient focus visibility and readable labels. Review motion preferences independently; a static source inspection cannot establish assistive technology behavior, target size, contrast compliance or WCAG certification.

The existing illustration has alternative text describing its fan-inspired scene; it is not the control. Preserve labels and native semantics while separating decorative art from original-code-only packages.
