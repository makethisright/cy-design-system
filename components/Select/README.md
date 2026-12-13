Form dropdown: a trigger styled like an input (Inter value, chevron) that opens a listbox. For choosing a value; for actions use `Menu`.

**Consumer provides:** `options` (`{value, label, code?, disabled?}`), `value` + `onChange(value)` or `defaultValue`, optional `label`, `code`, `hint`, `error`, `placeholder`, `placement`, `disabled`. Without `label`, pass `aria-label`.

- With `label` it renders the same frame as `Field` (mono label, hint, `ALERT /` errors), so selects and inputs line up in forms.
- Keyboard: ↓/↑/Enter/Space open; arrows and Home/End move; type letters to jump; Enter/Space choose; Esc closes. The open option gets a `focus` leading edge; the chosen one a check square.
- `code` on an option shows a mono marking on the right (units, IDs) and repeats in the trigger.
- `placement="top"` near the bottom of the screen.

Don't: use it for fewer than 3 options (use checkboxes or tabs), or for navigation.
