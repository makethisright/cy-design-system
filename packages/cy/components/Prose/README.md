Reading text at 16/26. Styles plain HTML by element, so rendered markdown needs no classes.

**Consumer provides:** `children`, or `dangerouslySetInnerHTML` with markdown you rendered from a source you trust; optional `as` (default `div`).

- Styles direct children: `h2`, `h3`, `p`, `ul`, `ol`, `blockquote`, `pre`, `table`, and links and inline code anywhere inside.
- Text stops at `measure` (600px, about 75 characters). Tables, code and figures may run to `measure-wide` (720px).
- Other components sit between paragraphs as they are: `CodeBlock`, `Notice`, `Figure`, `Table`, `ParamList`.
- The page title is not part of it. Use `PageHead`.

Don't: use it for interface copy, which stays at `body` (14/20), or nest one in another.
