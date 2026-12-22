Content container on `surface`: display title, mono marking code, sans body.

**Consumer provides:** `title`, optional `code`, `children`; flags `bracketed` and `active`.

- Include a `code` marking (an ID, sector, or revision) on every panel.
- `bracketed` swaps the hairline box for corner crop brackets in `line-strong`. Use it for hero or framing panels, not for every card in a grid.
- `active` adds a 4px accent leading edge for the selected panel in a set.
- Uses `hairline` borders and `surface` levels only; no shadows or rounded corners.

Don't: nest panels more than one level, or set panel body copy in mono.
