Connected square-node progression track for multi-step flows and milestone sequences.

**Consumer provides:** `steps` (`{ id?, code?, label, meta?, status?: 'done' | 'active' | 'pending' }[]`); optional `active` (0-based index), `onSelect(index)`, and `label`.

- Each step displays its `code` (or zero-padded index `01`, `02`, ...) inside a 28×28 square cell joined by 2px rails.
- Completed steps take an `ink` border with an `accent-text` bottom bar; the active step fills with `accent` and sets `aria-current="step"`.
- Passing `onSelect` turns each step into a keyboard-focusable button.

Don't: wrap more than 6–7 steps in one horizontal row.
