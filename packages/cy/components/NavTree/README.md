Site navigation in labelled groups, one level deep.

**Consumer provides:** `groups` (`{label, items: [{label, href}]}`) and `current`, the href of the page being shown; optional `id` and `label`.

- The current page is filled with the accent.
- In `cy-layout-docs` it is the left column. On phones it moves below the text, so give it an `id` and link to it from the top bar with `cy-topbar__contents`.

Don't: nest groups. If a group needs groups, the site needs sections.
