# Gift Ribbon Wrap: keyboard and accessible state

Native labeled selects and range: Tab through fields, use keyboard values, inspect selected option names and width summary. Ribbon preview span not interactive. Neither colors nor visible geometry necessary to know control values, but #summary only width, not color; read select values. #status empty, no live summary guarantee.

## Review procedure

Use keyboard only to follow [worked interaction](USAGE.md), then read actual text/label outputs described in the [native DOM API](API.md). Inspect focus after controls that rebuild descendant nodes rather than assuming it is preserved. At narrow width verify no horizontal overflow, no clipped actual controls, sufficient focus visibility and readable labels. Review motion preferences independently; a static source inspection cannot establish assistive technology behavior, target size, contrast compliance or WCAG certification.

The existing illustration has alternative text describing its fan-inspired scene; it is not the control. Preserve labels and native semantics while separating decorative art from original-code-only packages.
