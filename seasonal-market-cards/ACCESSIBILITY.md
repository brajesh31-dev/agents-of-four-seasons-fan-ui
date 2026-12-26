# Seasonal Market Cards: keyboard and accessible state

Native season select and Add/Remove named buttons allow keyboard activation; each row displays item and count, total text independent of artwork. Buttons rebuilt on clicks and focus not explicitly restored. Remove at zero remains enabled, so count is authoritative. No live #status updates or total live region; read summary on demand.

## Review procedure

Use keyboard only to follow [worked interaction](USAGE.md), then read actual text/label outputs described in the [native DOM API](API.md). Inspect focus after controls that rebuild descendant nodes rather than assuming it is preserved. At narrow width verify no horizontal overflow, no clipped actual controls, sufficient focus visibility and readable labels. Review motion preferences independently; a static source inspection cannot establish assistive technology behavior, target size, contrast compliance or WCAG certification.

The existing illustration has alternative text describing its fan-inspired scene; it is not the control. Preserve labels and native semantics while separating decorative art from original-code-only packages.
