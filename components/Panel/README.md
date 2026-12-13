Content container on `surface`: ModeNine title, mono marking code, Inter body.

**Consumer provides:** `title`, optional `code`, `children`; flags `bracketed` and `active`.

- Every panel should carry a `code` marking (an ID, sector or revision). "Label everything."
- `bracketed` swaps the hairline box for corner crop brackets in `line-strong`. Use it for hero or framing panels, not for every card in a grid.
- `active` adds a 4px acid leading edge for the one selected panel in a set.
- Separation is by `hairline` and `surface` steps only: no shadows, no rounded corners.

Don't: nest panels more than one level, or set panel body copy in mono.
