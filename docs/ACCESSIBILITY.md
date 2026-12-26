# Accessibility review guide

The source uses native buttons, inputs and selects with visible result text, image alternative text, responsive layouts and reduced-motion styles. The gallery uses a labeled iframe and focuses its preview heading after selection. The first almanac has an explicit keyboard focus restoration test. These details support accessibility but do not constitute an audit or conformance certification.

## Keyboard and focus

- Navigate the gallery with Tab and Shift+Tab, operate filter buttons and open the chapter preview. Confirm that keyboard focus reaches the selected preview heading intentionally and is not trapped inside an iframe.
- In each standalone chapter, activate buttons with Enter/Space, operate range controls with arrows, and use the date/select controls with their native keyboard behavior.
- Inspect generated cards, plots, list rows and undo/remove controls after rerender. If a focused control is removed, verify the next logical focus target. Do not assume focus retention from the almanac applies to every chapter.
- Confirm disabled controls accurately reflect allowed model actions and labels remain understandable. Avoid color or position alone as the indicator of selected/occupied/matched state.

## Content and visual presentation

Use text descriptions for seasonal labels, calendar month state, calculated counts, errors and selected values. Check that decorative paper and illustrations do not obscure results. Preserve meaningful alt text, and mark purely decorative duplicates appropriately only when the same information is conveyed elsewhere.

Review contrast for cream backgrounds, seasonal accent text, selected controls, focus outline and disabled state. Check at 200% zoom, text enlargement, wide/narrow layout, high contrast and reduced-motion preference. The existing automated suite uses 930, 390 and 320 pixel viewports but does not replace these manual checks.

Where preview geometry or color changes without text updates, add appropriate accessible state as a reviewed source enhancement, not a claim about the current baseline. Any live-region changes should announce useful results without excessive repeated chatter during rapid slider changes.

## Interaction review matrix

| Family | Representative check |
|---|---|
| Calendar | Valid date, leap day, invalid reverse range; keyboard date selection and focus restoration. |
| Botanical print | Native controls modify geometry or visual cards; counts and text correspond to actual choices. |
| Festivals | Add/delete/clear sample entries; rejected duplicates and capacity boundaries are understandable. |
| Washi crafts | Keyboard selection, puzzle positions, motif labels, preview scale and result text. |
| Gallery | Search/filter, selected-state, iframe title, preview focus, standalone link and reduced-motion behavior. |

## Reporting

Include actual browser/assistive technology, input method, viewport/zoom, chapter, expected state and inability to reach or operate it. Use fictional values, not private notes or real calendars. Distinguish automated checks from manual screen reader testing. Do not claim accessibility certification without independent evidence.

See [contributing](../CONTRIBUTING.md) and [testing](TESTING.md).
