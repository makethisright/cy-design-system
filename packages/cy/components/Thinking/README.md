Collapsible reasoning trace inside an assistant turn: dashed hairline border, muted text, closed by default.

**Consumer provides:** `children` (the reasoning text), optional `streaming`, `duration`, `defaultOpen`.

- While `streaming`, the summary reads `THINKING` with stepping accent pills; when done it reads `THOUGHT` plus the duration (`12S`).
- Body text uses `font-sans` 13/20 in `ink-muted` to keep visual weight lower than the response.
- Built on native `<details>` and `<summary>` elements for keyboard and screen-reader support.

Don't: open it by default in production views, or style it like an answer.
