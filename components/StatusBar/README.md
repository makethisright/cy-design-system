Thin bar of hairline-separated segments, left and right, for live metrics and quick controls. Also exports `Metric`.

**Consumer provides:** `left` and `right` arrays of nodes; each node becomes one segment. Use `CyAc.Metric` for readings, `Button size="xs"` for actions, and `Menu size="xs" placement="top"` for pickers.

- **Metric**: `label`, `value`, optional `percent` (draws a 48px meter) and `tone` (`accent`, `caution`, `alert`). Tone only when the reading needs attention; normal readings stay in `ink`.
- Everything in the bar is mono caps 11px. Values use tabular numbers so they don't jitter while updating.
- **Overflow:** the bar never wraps or scrolls. Left segments that don't fit drop off from the end into a `+N` button, which opens a popover listing them. Order `left` by priority, most important first. Right-side controls never collapse, so keep them to two or three.
- `overflowPlacement="bottom"` when the bar sits at the top of a view (the popover opens upward by default).
- Sits at the very top or bottom of a view, full width, with `surface` ground.

Don't: put primary (acid) buttons in a status bar, or use colour without the label beside it.
