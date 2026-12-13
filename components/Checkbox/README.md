Square checkbox with an Inter label and optional hint. Checked fills `acid` with an `on-acid` tick.

**Consumer provides:** `label` (optional when used inside a labelled control), optional `hint`, `checked` + `onChange(checked)` or `defaultChecked`, `indeterminate`, `disabled`.

- Corners use `radius-1` (2px): the one place a hard corner aliases badly at 16px.
- On Paper the checked box gets an `ink` border, because acid has no edge on off-white.
- `indeterminate` shows a bar for "some children selected" in a tree or list header.
- The label is clickable; focus draws the `focus` ring around the box only.

Don't: use a checkbox for an immediate on/off setting that applies instantly (that wants a toggle), or write labels as questions.
