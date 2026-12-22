Triggers an action; label set in display caps (`display-s`), hard corners, one primary per view.

**Consumer provides:** the label (`children`, 1–3 words, verb first), `onClick`, optional `variant`, `size` (`m`, `s`, or `xs` for status bars), `code`.

- **primary**: the single most important action on the screen. Accent fill, `on-accent` text. Never two on one surface.
- **secondary** (default): outlined in `line-strong`. Everything else.
- **ghost**: toolbars and dense rows where borders would add noise.
- **danger**: destructive and irreversible actions only. Alert fill; pair with a confirm step.
- **code**: a mono marking before the label for shortcut keys or step numbers (`F1`, `03`).

Do: write labels as commands (`DEPLOY`, `EXTRACT`, `CONFIRM`). Don't: use the accent for secondary actions, put icons-only buttons without an `aria-label`, or set button text in the sans face.
