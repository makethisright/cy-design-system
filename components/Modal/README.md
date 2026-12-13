Blocking dialog over a `scrim`: ModeNine title with an optional mono code, Inter body, actions in a footer, crop marks at two corners.

**Consumer provides:** `open`, `onClose`, `title`, `children` (body), optional `code` (marking above the title), `footer` (buttons, primary last), `size` (`s` 400 / `m` 560 / `l` 760), `tone="danger"`, `dismissible` (default true), `marks` (default true).

- Focus moves into the dialog (to an element with `data-autofocus` if present; put it on the safe action, e.g. Cancel, in confirmations), Tab is trapped inside, Esc and scrim click close it, and focus returns to the trigger. Body scroll is locked while open.
- Footer order: secondary actions, then the primary last (rightmost). One primary at most; for destructive confirmations the primary is `danger`.
- `tone="danger"` adds a 4px pulse top edge and uses `role="alertdialog"`; set `dismissible={false}` only when the user must choose.
- Rendered in a portal on `document.body`.

Don't: stack modals, put long forms or tables in one (use a page), or open one without a user action.
