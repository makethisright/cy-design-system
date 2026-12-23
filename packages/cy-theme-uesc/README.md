# cy-theme-uesc

The UESC theme for [cy](../cy): colours, fonts and brand rules. Components, sizes and layout rules come from cy.

UESC pairs deep orbital navy and chalk white grounds with authority cobalt (`#1a50e0`), crimson alerts, amber cautions, and cyan telemetry info.

## Use

Load `theme.css` after cy's tokens:

```html
<link rel="stylesheet" href="cy/tokens.css">
<link rel="stylesheet" href="cy-theme-uesc/theme.css">
<link rel="stylesheet" href="cy/components/bundle.css">
```

`theme.css` imports `tokens.css` and self-hosted Archivo, Inter and DM Mono fonts from `fonts/` under the Open Font License (`fonts/OFL.txt`).

| cy token | Here |
| --- | --- |
| `accent` | Authority Cobalt, `#1a50e0` (`accent-text`: `#6ea0ff` dark / `#1447cc` light) |
| `brand` | Authority Cobalt (`#1a50e0`) |
| `alert` | Signal Red, `#f02840` |
| `caution` | Caution Yellow, `#f0c000` |
| `info` | Cyan, `#33d6ff` |
| dark theme | Orbital (`#050b18`) |
| light theme (`data-theme="light"`) | Chalk (`#f2f5fa`) |

## Homage, not a brand

This is a non-commercial fan homage to Bungie's *Marathon*. UESC is a fictional governing body from that game. No rights to the source material are claimed. Not affiliated with or endorsed by Bungie.

It contains no game assets, logos, emblems or wordmarks. The stacked 2×2 monogram (`assets/mark.svg`) and lockup (`assets/lockup.svg`) were drawn by hand for this theme.

## Claim

**Rigorous protocol, lasting security.** Set in `label-tracked` uppercase, centred or below the wordmark, or in sentence case in `SiteFoot`. Do not paraphrase it or add an exclamation mark.

## Colour rules

- **Cobalt with white ink.** Text and marks on cobalt fills use `#ffffff` (`on-accent`, 6.43:1 contrast).
- **Orbital text contrast.** On dark Orbital grounds, `accent-text` lifts to `#6ea0ff` and `focus` uses `accent-text` so links and focus rings stay above 4.5:1 / 3:1.

## Typography

| Role | UESC face | Use |
| --- | --- | --- |
| `heading` | Archivo, 125% width, 600 | Page titles, section headings, headings in text. |
| `display` | DM Mono, 400 | Posters, large numerals, tabs, buttons, `Panel`, `Modal`, and `Slug` titles. Uppercase. |
| `sans` | Inter, 400 / 700 | Running text, interface copy, and the wordmark (`UESC`). |
| `mono` | DM Mono, 400 / 500 | Labels, codes, tracked captions, numeric readouts. |

## Mark and lockup

The mark is `assets/mark.svg` (`160×140`) and the full lockup (`assets/lockup.svg`, stacked monogram paired with horizontal `UESC`) inherits `currentColor`.
