Ruler-style tick strip: minor ticks every step, a longer tick every fifth, optional heavy full-height blocks. A footer edge or measurement motif.

**Consumer provides:** optional `count` (ticks, default 60), `height` (px, default 24), `heavy` (tick indexes drawn as full-height 4px blocks).

- Runs along the bottom or top edge of a composition, full width.
- Use `heavy` sparingly (a few clusters) to mark specific positions.
- Decorative only (`aria-hidden`).

Don't: make the ticks too dense to distinguish individually, or use it as a progress indicator (use `Metric` with `percent`).
