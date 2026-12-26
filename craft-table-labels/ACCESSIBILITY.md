# Craft Table Labels: keyboard and accessible state

Native labelled text and motif select, Make label button; dynamically generated Remove label-name buttons are native and visible. Error/status is role=status with exact feedback. The list is rebuilt and no explicit focus restoration after Remove; review keyboard focus. Labels/motif displayed as safe textContent, not image only. #summary count not live; status on successful add does not prove removal because remove redraw does not set status.

## Review procedure

Use keyboard only to follow [worked interaction](USAGE.md), then read actual text/label outputs described in the [native DOM API](API.md). Inspect focus after controls that rebuild descendant nodes rather than assuming it is preserved. At narrow width verify no horizontal overflow, no clipped actual controls, sufficient focus visibility and readable labels. Review motion preferences independently; a static source inspection cannot establish assistive technology behavior, target size, contrast compliance or WCAG certification.

The existing illustration has alternative text describing its fan-inspired scene; it is not the control. Preserve labels and native semantics while separating decorative art from original-code-only packages.
