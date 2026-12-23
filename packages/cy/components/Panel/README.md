Content container on `surface`: display title, mono marking code, sans body.

**Consumer provides:** `title`, optional `code`, `children`; flags `bracketed`, `active`, and `bar`; optional `tone` (`neutral`, `accent`, `info`, `caution`, `alert`), `status`, `onClose`, and `footer`.

- Include a `code` marking (an ID, sector, or revision) on every panel.
- `bracketed` swaps the hairline box for corner crop brackets in `line-strong`. Use it for hero or framing panels, not for every card in a grid.
- `active` adds a 4px accent leading edge for the selected panel in a set.
- `bar` switches to a flush mono header strip with a `line-strong` frame; `tone` implies `bar`, tints the strip, and prints a status word (`OK`, `INFO`, `CAUTION`, `ALERT`, overridable via `status`) so state never depends on colour alone. `onClose` adds a `×` button in the bar and `footer` renders actions beneath the body.
- Uses `hairline` / `line-strong` borders and `surface` levels only; no shadows or rounded corners.

Don't: combine `bar`/`tone` with `bracketed`, nest panels more than one level, or set panel body copy in mono.
