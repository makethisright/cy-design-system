Grid of resource or category tiles with a top code bar, centered content, bottom label/count, and empty `+` crosshair placeholders.

**Consumer provides:**
- `SlotGrid`: optional `columns`, `minWidth` (default `128`), `empty` (number of trailing `+` crosshair placeholders), and `label`.
- `Slot`: optional `label`, `code`, `count`, `tone`, `selected`, `empty`, `onClick`, and `children`.

- Empty slots render bare `+` crosshairs in `line-strong` rather than empty boxes, keeping sparse inventories calm.
- Passing `onClick` turns a slot into a `<button aria-pressed>` tile.

Don't: mix more than one signal tone per panel unless each tile represents a distinct categorical item code.
