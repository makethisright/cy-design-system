Single-choice radio group in a square-box list or compact tile bank.

**Consumer provides:** `options` (`{ value, label, code?, hint?, disabled? }[]`); optional `value` / `defaultValue`, `onChange`, `label`, `code`, `hint`, `error`, `variant` (`list` or `tiles`), `name`, and `disabled`.

- Uses native `<input type="radio">` inside `<fieldset role="radiogroup">` for keyboard arrow navigation and form semantics.
- Use `list` (default) when options need descriptions or exceed four items.
- Use `tiles` for short, mutually exclusive mode switches (2–4 words each).

Don't: pre-select a destructive option, or use `RadioGroup` for more than one choice (use `Checkbox`).
