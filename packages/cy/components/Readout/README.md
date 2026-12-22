Labelled number in tabular mono (`data`): counters, timers, prices, stats.

**Consumer provides:** `label`, a pre-formatted `value`, optional `unit` and signed `delta`.

- Zero-pad values to a fixed width (`0412.88`, `00:14:32`) so they don't jitter when they update.
- `delta` shows ▲ in `accent-text` for positive and ▼ in `alert-text` for negative; the arrow carries the meaning, colour backs it up.
- Group readouts in a row with `space-8` between them; label all of them.

Don't: put readouts in display type (that's for one hero numeral per screen), or format numbers inconsistently within a row.
