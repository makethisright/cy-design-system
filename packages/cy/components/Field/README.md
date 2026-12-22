Labelled text input: mono caps label, sans value, hint or alert line underneath.

**Consumer provides:** `label` (required), input props (`value`, `onChange`, `placeholder`, `type`…), optional `code`, `hint`, `error`, and `multiline` (+ `rows`, default 4) for a textarea.

- The label is a marking: short, caps, noun (`CALLSIGN`, `ROUTE ID`). Put units or limits in `code`, not in the label.
- `error` switches to alert state: alert border, a 4px alert leading edge, and the message prefixed `ALERT /` so it never relies on colour.
- Focus draws the border in `focus`.
- `multiline` renders a vertically resizable textarea with the same frame; use it for notes and descriptions. For chat input use `Composer`.
- Value text is sans `body`, because typing in a display face is unreadable.

Don't: hide the label in the placeholder, or use `error` for hints.
