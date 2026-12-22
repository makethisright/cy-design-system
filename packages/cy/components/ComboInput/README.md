One labelled control made of a scope `Select`, a text input, an optional `Checkbox` flag and an optional action button, joined edge to edge.

**Consumer provides:** `options` (for the select), `value` `{option, text, checked}` + `onChange(next)` or `defaultValue`, optional `label`, `code`, `placeholder`, `checkbox` (label text; omit for no checkbox), `actionLabel` + `onSubmit(value)`, `hint`, `error`, `selectLabel` (accessible name for the select, default "Scope").

- Typical uses: search with scope and an "Exact" flag; amount with currency and "Recurring"; command with target and "Dry run".
- The checkbox label is a mono caps marking (`EXACT`, `DRY RUN`): one or two words.
- Enter in the input calls `onSubmit` with the whole value.
- Errors and hints work like `Field`.

Don't: add a second checkbox (move options into a panel), or use a primary action unless it is the screen's main action.
