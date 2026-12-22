Reference table: hairline rows, mono column labels, no zebra stripes.

**Consumer provides:** `columns` (`{key, label, width?, code?}`), `rows` (objects by column key; values may be nodes) and `label`, the accessible name.

- The first column is the row header.
- `code` sets a column in mono and stops it wrapping. Use it for identifiers and values.
- Wide tables scroll sideways in their own box.
- A bare `<table>` in `Prose` gets the same look.

Don't: use it for parameters with sentence-long descriptions. That is `ParamList`.
