Chat input: an auto-growing textarea with a bottom bar for tools, a key hint and Send.

**Consumer provides:** `onSubmit`, optional controlled `value`/`onChange`, `placeholder`, `tools` (left side of the bar), `busy` + `onStop`, `maxLength`.

- Enter sends; Shift+Enter adds a line; IME composition is respected.
- Grows from 2 lines to about 10, then scrolls.
- The whole frame takes the `focus` border when the textarea is focused.
- `tools` is where attach buttons and a model or mode `Menu` go; open those menus with `placement="top"`.
- While `busy`, Send becomes Stop. Send is disabled when empty or over `maxLength`.
- Send is the one primary button on a chat screen; don't add another primary nearby.

Don't: put the key hint and the counter side by side (the counter replaces the hint), or use Composer for form fields (use `Field multiline`).
