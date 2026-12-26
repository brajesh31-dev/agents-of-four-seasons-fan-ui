# Accessibility — Season Leaf Almanac

Card buttons carry explicit season/agent aria-label and aria-pressed. Redraw restores focus to the clicked card by index. Date apply and undo use Native buttons; redrawn card focus is not promised for other actions. Verify focus and legibility across two-column narrow layout; images are context, not the sole way to know season. Validate errors through #status role=status.

## Manual review

1. In the [standalone page](index.html), navigate using Tab/Shift+Tab, then operate native buttons/select/range/date/text controls with appropriate keys. Compare focus before and after dynamic redraw. Check visible focus rings and disabled state.
2. Reproduce: Choose Autumn using its named button, observe September 1 and AUTUMN PAGE; apply 2027-02-14 then Undo to restore Autumn.
3. Examine text values and state names independent of original artwork or color. At 930, 390 and 320 CSS pixels, and browser zoom, check actual scroll width, labels, touch-sized actions and generated content.
4. Verify reduced-motion preference disables source CSS transitions and does not alter calculations. Screen-reader testing should identify accessible names and actual state; a visible summary alone is not an ARIA announcement guarantee.

Specific source limitations and regression evidence: The existing baseline browser case presses Autumn via keyboard, checks focused aria-label and September date, applies a February date, verifies Winter/Rosei and undo. Additional cases: invalid/empty date leaves previous summary and history unchanged; click a different card after a different year; undo through repeated selections; verify exact pressed button and correct sprite positioning only in illustrated source.

No complete conformance certification is asserted. Use fabricated sample values and omit private data in reports. See [testing](TESTING.md) and [actual native contract](API.md).
