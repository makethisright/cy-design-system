Page title with breadcrumbs, a lead and a metadata strip.

**Consumer provides:** `title`; optional `crumbs` (`{label, href?}`), `lead`, `meta` (`{label, value}`), `accent`, `size` (`docs` or `article`).

- `accent` sets the block on the accent ground. It bleeds 24px past the column on both sides, so the text keeps the column edge.
- `size="article"` sets the title at 56px instead of 40px.
- For a full-width article title, put it in `<div class="cy-hero cy-accent-ground">` and leave `accent` off. A `TickStrip` after it closes the block.
- Renders the page's `h1`, so use one per page.

Don't: write a lead longer than two sentences, or put buttons on the accent ground.
