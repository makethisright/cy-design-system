One conversation turn: a mono caps name marking, then sans body text.

**Consumer provides:** `role`, `children` (already-rendered markdown: `<p>`, lists, inline `<code>`, links, and nested `CodeBlock`, `ToolCall`, `Thinking`), optional `name`, `time`, `meta`.

- **assistant**: no box; the name marking (default `Assistant`) is set in `brand-text`.
- **user**: body sits in a `surface` box with a `hairline` border to distinguish turns without chat bubbles or right-alignment.
- Both are left-aligned, max 720px wide. Stack turns with `space-8` between them; put `Thinking` and `ToolCall` blocks inside the assistant body in the order they happened.
- Inline code is mono on `surface-raised`; links use `info-text`.

Don't: use the accent for the assistant (it is for actions), round the corners, or set message text in mono.
