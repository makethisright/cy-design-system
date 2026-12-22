The sections of the current page, drawn as a ruler. The section in view is the heavy tick.

**Consumer provides:** `items` (`{label, href, sub?}`); optional `current`, the href of the section in view, and `label`.

- `sub` marks a third-level heading with a shorter tick.
- Does not track scroll position automatically; pass `current` from the parent.
- In `cy-layout-docs` it is the right column, and it is hidden below 1160px.

Don't: show it for a page with fewer than three sections.
