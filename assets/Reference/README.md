Reference masks A, B and C: the three end states of the Marathon (2026) loading indicator, traced cell by cell from a screen capture. They are here to study, not to ship. CyAc's own glyphs are the defaults in `GlyphLoader`.

- Each is a 17 × 17 grid centred on cell (8, 8), mirror-symmetric. The source plays them in order, A → B → C, one morph every ≈ 2.45 s.
- A: 40 cells, 5 × 13. B: 62 cells, 13 × 15. C: 98 cells, 17 × 17.
- The SVGs draw lit cells in `line-strong` (#70777c), 84% of the pitch, on a transparent ground.
- `masks.json` holds the same masks as strings (`#` on, `.` off). You can pass them straight to `GlyphLoader`'s `masks` prop to compare against the source.
- They are the benchmark for the negative-space rule: B has 13% and C 4% of the empty cells in their bounding box sealed off from the outside.
