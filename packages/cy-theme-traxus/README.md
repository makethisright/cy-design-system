# cy-theme-traxus

The Traxus theme for [cy](../cy): colours, fonts and brand rules. Components, sizes and layout rules come from cy.

Traxus pairs industrial charcoal and mineral concrete grounds with safety orange (`#ff5c00`), crimson-rose alerts, amber cautions, and cyan info.

## Use

Load `theme.css` after cy's tokens:

```html
<link rel="stylesheet" href="cy/tokens.css">
<link rel="stylesheet" href="cy-theme-traxus/theme.css">
<link rel="stylesheet" href="cy/components/bundle.css">
```

`theme.css` imports `tokens.css` and self-hosted Archivo, Inter and DM Mono fonts from `fonts/` under the Open Font License (`fonts/OFL.txt`).

| cy token | Here |
| --- | --- |
| `accent` | Safety Orange, `#ff5c00` (`accent-text`: `#ff7a2e` dark / `#a33600` light) |
| `brand` | Safety Orange (`#ff5c00`) |
| `alert` | Crimson Rose, `#f02e4c` |
| `caution` | Industrial Amber, `#f5b800` |
| `info` | Cyan, `#2ec4e6` |
| dark theme | Forge (`#0c0b0a`) |
| light theme (`data-theme="light"`) | Concrete (`#f3f0ea`) |

## Homage, not a brand

This is a non-commercial fan homage to Bungie's *Marathon*. Traxus is a fictional corporation from that game. No rights to the source material are claimed. Not affiliated with or endorsed by Bungie.

It contains no game assets, logos, emblems or wordmarks. The mark (`assets/mark.svg`) and lockup (`assets/lockup.svg`) were drawn by hand for this theme, after the faction's industrial gantry geometry.

## Claim

**We build worlds.** Set in `label-tracked` uppercase, centred or below the wordmark, or in sentence case in `SiteFoot`. Do not paraphrase it or add an exclamation mark.

## Colour rules

- **Orange for action and identity, crimson for alert.** Destructive states shift to `#f02e4c` so errors never read as safety-orange primary actions.
- **Concrete edge rule.** On light grounds (`data-theme="light"`), `#ff5c00` fills use `accent-edge` (`ink`) and orange text shifts to `#a33600` to clear 4.5:1 across all grounds.
- **On accent.** Text and marks on orange fills use `#0c0b0a` (`on-accent`, 6.35:1 contrast).

## Typography

| Role | Traxus face | Use |
| --- | --- | --- |
| `heading` | Archivo, 125% width, 600 | Page titles, section headings, headings in text. |
| `display` | DM Mono, 400 | Posters, large numerals, tabs, buttons, `Panel`, `Modal`, and `Slug` titles. Uppercase. |
| `sans` | Inter, 400 / 700 | Running text, interface copy, and the wordmark (`Traxus`, Inter 700 at `-0.04em`). |
| `mono` | DM Mono, 400 / 500 | Labels, codes, tracked captions, numeric readouts. |

## Mark and lockup

The mark is `assets/mark.svg` (`200×140`) and the full lockup (`assets/lockup.svg`, mark paired with geometric `TRAXUS`) inherits `currentColor`.
