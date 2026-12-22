Collapsible reasoning trace inside an assistant turn. Secondary by design: dashed hairline, muted text, closed by default.

**Consumer provides:** `children` (the reasoning text), optional `streaming`, `duration`, `defaultOpen`.

- While `streaming`, the summary reads `THINKING` with stepping accent pills; when done it reads `THOUGHT` plus the duration (`12S`).
- Body text is sans 13/20 in `ink-muted`, so it never competes with the answer.
- Built on native `<details>`/`<summary>`: keyboard and screen-reader support come free.

Don't: open it by default in production views, or style it like an answer.
