# Using Greeting Slip

Open the [standalone page](index.html) on local static HTTP. Identify each labelled native input and actual model output. Original illustrated context is separate from functional state.

## Worked practice

Select Spring and type Hello blooms; heading Spring greeting, 12 CHARS.

Fresh document expectations:
- `#heading`: text = `Winter greeting`.
- `#message`: text = `Warm wishes`.
- `#summary`: text = `11 CHARS`.

The [fixture sequence](tests/fixtures/scenario.json) gives exact action/check pairs. Operate each actual control and compare output before advancing. Reload restores initial closure and input markup; do not infer persistent save.

## Correcting state

Native season default Winter, textarea Warm wishes with maxlength200. Input on either updates seasonal background, heading season + greeting, literal message via textContent and JS string.length (UTF-16 code units, not grapheme count). Download makes greeting.txt with heading followed by newline and actual message, text/plain Blob. String branch adds no extra trailing newline. Revokes object URL after 1s. Empty allowed, no submission or save.

Only original fictional wording; no sending, recipient, personal data, protected quotes or external services. Local file can remain in downloads.

See [API](API.md), [accessibility](ACCESSIBILITY.md), [tests](TESTING.md).
