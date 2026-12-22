# cy-design-system

`main` is rendered at https://makethisright.github.io/cy-design-system/, or [with the CyberAcme theme](https://makethisright.github.io/cy-design-system/?theme=cyberacme).

| Package | What it is |
| --- | --- |
| [`packages/cy`](packages/cy) | Components and neutral tokens |
| [`packages/cy-theme-cyberacme`](packages/cy-theme-cyberacme) | CyberAcme colours, fonts and brand rules, a fan homage |

`npm run tokens` rewrites each package's `tokens.css` from its `tokens.json`. `npm run site` builds the rendered pages into `_site`, one per component, from its README and preview.
