# Washi Swatches: keyboard and accessible state

Labels Ink one/two/three attached to native color pickers; exact keyboard mechanics platform-dependent. Each card prints uppercase hex so not color-only. Summary plain text and role=status empty; read count. Generated cards are static, not draggable or keyboard controls. Distinct count uses actual values, not color appearance.

## Review procedure

Use keyboard only to follow [worked interaction](USAGE.md), then read actual text/label outputs described in the [native DOM API](API.md). Inspect focus after controls that rebuild descendant nodes rather than assuming it is preserved. At narrow width verify no horizontal overflow, no clipped actual controls, sufficient focus visibility and readable labels. Review motion preferences independently; a static source inspection cannot establish assistive technology behavior, target size, contrast compliance or WCAG certification.

The existing illustration has alternative text describing its fan-inspired scene; it is not the control. Preserve labels and native semantics while separating decorative art from original-code-only packages.
