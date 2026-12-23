Quantitative meter bar (`role="meter"`) supporting single horizontal bars, 4-series segmented chart bars, and vertical columns.

**Consumer provides:** optional `label`, `value`, `max` (default `100`), `display`, `tone`, `threshold`, `segments` (`{ label, value, series?: 1|2|3|4 }[]`), `orientation` (`horizontal` or `vertical`), and `height` (default `120`).

- Segmented bars map series 1–4 to `chart-1`–`chart-4` separated by 2px gaps and render a mono legend row below.
- `threshold` draws a 2px vertical (or horizontal, when vertical) marker line inside the track.
- Always pair non-neutral tones with a clear label and numeric value.

Don't: use `Meter` for indeterminate loading (use `Loader`, `GridLoader`, or `GlyphLoader`).
