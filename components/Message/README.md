One conversation turn: a mono caps name marking, then Inter body text.

**Consumer provides:** `role`, `children` (already-rendered markdown: `<p>`, lists, inline `<code>`, links, and nested `CodeBlock`, `ToolCall`, `Thinking`), optional `name`, `time`, `meta`.

- **assistant**: no box; the name marking is set in `brand-text` (the brand green, its identity role).
- **user**: body sits in a `surface` box with a hairline, so turns read apart at a glance without bubbles or alignment tricks.
- Both are left-aligned, max 720px wide. Stack turns with `space-8` between them; put `Thinking` and `ToolCall` blocks inside the assistant body in the order they happened.
- Inline code uses DM Mono on `surface-raised`; links use `cyan-text`.

Don't: use acid for the assistant (acid is for actions), round the corners, or set message text in mono.
