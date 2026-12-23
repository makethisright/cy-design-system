# cy-theme-sekiguchi

The Sekiguchi Genetics (SekGen) theme for [cy](../cy): colours, fonts and brand rules. Components, sizes and layout rules come from cy.

Sekiguchi Genetics pairs clean black and near-white grounds with luminous mint green (`#95f6c1`) as its primary accent and lavender (`#ab88fc`) as its secondary hue.

## Use

Load `theme.css` after cy's tokens:

```html
<link rel="stylesheet" href="cy/tokens.css">
<link rel="stylesheet" href="cy-theme-sekiguchi/theme.css">
<link rel="stylesheet" href="cy/components/bundle.css">
```

`theme.css` imports `tokens.css` and self-hosted Archivo, Inter and DM Mono fonts from `fonts/` under the Open Font License (`fonts/OFL.txt`).

| cy token | Here |
| --- | --- |
| `accent` | SekGen Mint, `#95f6c1` (`accent-text`: `#95f6c1` dark / `#5c35b5` lavender on Silk) |
| `brand` | SekGen Mint on Carbon (`#95f6c1`), inverted `ink` (`#0c120f`) on Silk |
| `info` | SekGen Lavender, `#ab88fc` (secondary brand hue) |
| `alert` | Crimson, `#f03e4d` |
| `caution` | Amber, `#f5a600` |
| dark theme | Carbon (`#080b0a`) |
| light theme (`data-theme="light"`) | Silk (`#f6f9f7`) |

## Homage, not a brand

This is a non-commercial fan homage to Bungie's *Marathon*. Sekiguchi Genetics is a fictional corporation from that game. No rights to the source material are claimed. Not affiliated with or endorsed by Bungie.

It contains no game assets, logos, emblems or wordmarks. The mark (`assets/mark.svg`) and lockup (`assets/lockup.svg`) were redrawn by hand for this theme, after the faction's.

## Claim

**A new future, a new you.** Set in `label-tracked` uppercase, centred or below the wordmark, or in sentence case in `SiteFoot`. Do not paraphrase it or add an exclamation mark.

## Colour rules

- **Mint primary, lavender secondary.** Use `accent` (`#95f6c1`) for hero blocks, primary actions, active states and selection; use `info` (`#ab88fc`) for secondary brand moments, links and telemetry.
- **Mint on Silk.** On light grounds (`data-theme="light"`), `#95f6c1` is for fills only. Text and focus rings shift to SekGen lavender (`#5c35b5`), `brand` / `brand-text` invert to `ink` (`#0c120f`), and `accent-edge` (`ink`) borders mint fills.
- **On accent.** Text and marks on mint fills use `#080b0a` (`on-accent`, 15.27:1 contrast).
- **Inverted mark on neutral grounds.** The mark and lockup are normally set in `ink` (white on Carbon, black on Silk), or `on-accent` on mint fills, and `brand-text` in `SiteFoot` via `TextMark`.

## Typography

| Role | SekGen face | Use |
| --- | --- | --- |
| `heading` | Archivo, 125% width, 600 | Page titles, section headings, headings in text. |
| `display` | DM Mono, 400 | Posters, large numerals, tabs, buttons, `Panel`, `Modal`, and `Slug` titles. Uppercase. |
| `sans` | Inter, 400 / 700 | Running text, interface copy, and compact `SekGen` labels. |
| `mono` | DM Mono, 400 / 500 | Labels, codes, tracked captions, numeric readouts. |

## Mark and lockup

The mark is `assets/mark.svg` (`260×140`) and the full lockup (`assets/lockup.svg`, mark paired with stacked serif *Sekiguchi Genetics*) inherits `currentColor`. Use `ink` on dark/light grounds, `on-accent` on mint fills, and `brand-text` in `SiteFoot` via `TextMark`.
