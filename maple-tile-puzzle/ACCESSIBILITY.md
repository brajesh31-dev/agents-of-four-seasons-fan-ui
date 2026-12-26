# Maple Tile Puzzle: keyboard and accessible state

Four native buttons labelled Position N tile V, pressed state only currently selected index. Rebuild on selection/swap with no explicit focus restoration; test keyboard ability to select two positions, Check and Reset. Numeric labels/text accessible independent of maple art. Summary not live; after swap old result stale until explicit check. #status stays empty.

## Review procedure

Use keyboard only to follow [worked interaction](USAGE.md), then read actual text/label outputs described in the [native DOM API](API.md). Inspect focus after controls that rebuild descendant nodes rather than assuming it is preserved. At narrow width verify no horizontal overflow, no clipped actual controls, sufficient focus visibility and readable labels. Review motion preferences independently; a static source inspection cannot establish assistive technology behavior, target size, contrast compliance or WCAG certification.

The existing illustration has alternative text describing its fan-inspired scene; it is not the control. Preserve labels and native semantics while separating decorative art from original-code-only packages.
