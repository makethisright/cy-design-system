# cy-design-system

`main` is rendered at https://makethisright.github.io/cy-design-system/, or [with the CyberAcme theme](https://makethisright.github.io/cy-design-system/?theme=cyberacme).

| Package | What it is |
| --- | --- |
| [`packages/cy`](packages/cy) | Components, neutral tokens, and the [copy guide](packages/cy/COPY.md) |
| [`packages/cy-theme-cyberacme`](packages/cy-theme-cyberacme) | CyberAcme colours, fonts and brand rules, a fan homage |

`npm run tokens` rewrites each package's `tokens.css` from its `tokens.json`. `npm run site` builds the rendered pages into `_site`, one per component, from its README and preview.

## Themes

A theme is a folder in `packages` with:

- `tokens.json`, and the `tokens.css` that `npm run tokens` makes from it.
- `package.json` with a `theme`: its `id` and `wordmark`, and optionally a `claim` (one line, without a full stop), a `mark` (path to an icon-only SVG that takes its colour from `currentColor`), and a `lockup` (path to an SVG combining the mark and name, also using `currentColor`).
- Optionally `theme.css`, which imports `tokens.css` and declares the faces, one `@font-face` per line, and `fonts/` with their files and licences (`.txt`). Whoever builds from a theme may cut `.woff2` files down to the characters they need. A font whose terms don't allow that goes in as `.ttf`.

The flake lists them all as `themes.<id>`, so other flakes pick up a new theme without naming it:

```nix
inputs.cy-design-system.url = "github:makethisright/cy-design-system";
# themes.cyberacme = { id, wordmark, claim, mark, lockup, tokens, stylesheet, fonts }
```

`tokens` is a list of files in load order, starting with cy's own. `claim`, `mark`, `lockup`, `stylesheet` and `fonts` are null when a theme has none.
