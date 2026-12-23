A picture, diagram or live example in a bracketed frame, with a caption.

**Consumer provides:** `children`; optional `caption`, `code` (a marking such as `FIG-01`), and `treatment` (`duotone` or `dither`).

- Keep captions to one sentence describing what the figure shows.
- Give images an `alt`. A drawing made of elements gets `role="img"` and an `aria-label`.
- `treatment="duotone"` converts media to monochrome and multiplies the theme's `brand` (or `accent`) hue. `treatment="dither"` adds a 3px ordered dot-matrix overlay on top of the duotone pass.
- In an article it runs wider than the text, to 888px.

Don't: wrap a `CodeBlock` or `Table` in a Figure; they already have borders.
