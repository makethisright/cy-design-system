Decorative strip at the left edge of a page, encoding the page name and position.

**Consumer provides:** `name`; optional `index` (counted from 1) and `count`.

- The bars spell the name, one row a letter, five bits each: A is `00001`, Z is `11010`. Anything outside A to Z is skipped.
- The cells show the page's place in its section: `index` of `count` are filled.
- Marked `aria-hidden`, so it must not be the only place displaying the page name or position.
- Put it in a `cy-railhost` around the layout, plus `cy-railhost--docs` for the docs layout. It is hidden when the page is too narrow for it.

Don't: use a name longer than about 14 letters, or show two on a page.
