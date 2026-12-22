Fenced code: language marking, optional filename, copy button, line numbers and light syntax colouring.

**Consumer provides:** `code` (string), `language`, optional `filename`, `lineNumbers`, `highlightLines`, `copyable`.

- The built-in highlighter only marks keywords (`accent-text`), strings (`info-text`), numbers (`caution-text`) and comments (`ink-muted` italic). For full grammars, render your highlighter's output inside the same frame and map its classes to those four tokens; don't add new colours.
- Line numbers switch on automatically past three lines; zero-padded, `ink-muted`, not selectable.
- `highlightLines` marks lines with a `surface-raised` band and a 2px `accent-text` leading edge: the line being discussed.
- Copy confirms with `COPIED` for 1.2s.
- Long lines scroll horizontally; never wrap code.

Don't: put prose or terminal transcripts with prompts in a CodeBlock labelled as a language (use `text`), or highlight more than a few lines.
