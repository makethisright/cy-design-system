Triggers an action; label set in display caps (`display-s`), hard corners, one primary per view.

**Consumer provides:** the label (`children`, 1–3 words, verb first), `onClick`, optional `variant`, `size` (`m`, `s`, or `xs` for status bars), `code`.

- **primary**: main action for the view. Accent fill, `on-accent` text. Use at most one per view.
- **secondary** (default): outlined in `line-strong`. Use for standard actions.
- **ghost**: borderless; use in toolbars and dense rows.
- **danger**: destructive and irreversible actions only. Alert fill; pair with a confirmation step.
- **code**: a mono marking before the label for shortcut keys or step numbers (`F1`, `03`).

Use imperative labels (`DEPLOY`, `EXTRACT`, `CONFIRM`). Do not use `primary` for secondary actions, omit `aria-label` on icon-only buttons, or set button text in `font-sans`.
