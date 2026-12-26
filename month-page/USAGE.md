# Using Month Page

Open the [standalone page](index.html) on local static HTTP. Identify each labelled native input and actual model output. Original illustrated context is separate from functional state.

## Worked practice

Select Day 29 in February 2028; Next displays March with 31 days and no selected day.

Fresh document expectations:
- `#summary`: text = `29 DAYS`.
- `#month`: value = `2028-02`.
- `#selected`: text = `Choose a day`.
- `#calendar button`: count = `29`.

The [fixture sequence](tests/fixtures/scenario.json) gives exact action/check pairs. Operate each actual control and compare output before advancing. Reload restores initial closure and input markup; do not infer persistent save.

## Correcting state

Native month 2028-02 defaults; Date.UTC(y,m,0) yields days and Date.UTC(y,m-1,1) first weekday. Render leading blank spans and valid day buttons. Choose day sets selected YYYY-MM-DD and redraws pressed state. Previous/next moves UTC month and clears selection; native month change also clears. Empty malformed input returns early, potentially leaving earlier grid. Date.UTC year 0–99 behavior means it is not an unlimited historical calendar.

Local calendar example; no real scheduling, bookings or stored dates.

See [API](API.md), [accessibility](ACCESSIBILITY.md), [tests](TESTING.md).
