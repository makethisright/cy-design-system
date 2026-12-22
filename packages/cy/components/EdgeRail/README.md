Decorative strip at the left edge of a page. Every page gets its own.

**Consumer provides:** `name`; optional `index` (counted from 1) and `count`.

- The bars spell the name, one row a letter, five bits each: A is `00001`, Z is `11010`. Anything outside A to Z is skipped.
- The cells show the page's place in its section: `index` of `count` are filled.
- It is hidden from screen readers, so it can't be the only place that says either thing.
- Put it in a `cy-railhost` around the layout, plus `cy-railhost--docs` for the docs layout. It is hidden when the page is too narrow for it.

Don't: use a name longer than about 14 letters, or show two on a page.
