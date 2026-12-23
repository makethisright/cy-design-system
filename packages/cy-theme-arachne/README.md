# cy-theme-arachne

The Arachne theme for [cy](../cy): colours, fonts and brand rules. Components, sizes and layout rules come from cy.

Arachne pairs pitch red-black and stark bone grounds with crimson (`#cc1226`), burnt-orange alerts so destructive states stay distinct from primary actions, amber cautions, and cyan info.

## Use

Load `theme.css` after cy's tokens:

```html
<link rel="stylesheet" href="cy/tokens.css">
<link rel="stylesheet" href="cy-theme-arachne/theme.css">
<link rel="stylesheet" href="cy/components/bundle.css">
```

`theme.css` imports `tokens.css` and self-hosted Archivo, Inter and DM Mono fonts from `fonts/` under the Open Font License (`fonts/OFL.txt`).

| cy token | Here |
| --- | --- |
| `accent` | Crimson, `#cc1226` (`accent-text`: `#ff5c6c` dark / `#b30f20` light) |
| `brand` | Crimson (`#cc1226`) |
| `alert` | Burnt Orange, `#ff6a1a` |
| `caution` | Amber, `#f0b400` |
| `info` | Cyan, `#4dc4e6` |
| dark theme | Pitch (`#090708`) |
| light theme (`data-theme="light"`) | Bone (`#f5f2f0`) |

## Homage, not a brand

This is a non-commercial fan homage to Bungie's *Marathon*. Arachne is a fictional faction from that game. No rights to the source material are claimed. Not affiliated with or endorsed by Bungie.

It contains no game assets, logos, emblems or wordmarks. The toothed comb bar mark (`assets/mark.svg`) and lockup (`assets/lockup.svg`) were drawn by hand for this theme.

## Claim

**Kill or be killed.** Set in `label-tracked` uppercase, centred or below the wordmark, or in sentence case in `SiteFoot`. Do not paraphrase it or add an exclamation mark.

## Colour rules

- **Crimson for action and identity, burnt orange for alert.** Because Arachne's primary accent is crimson (`#cc1226`), `alert` shifts to burnt orange (`#ff6a1a`) so destructive states remain distinct in hue.
- **On accent.** Text and marks on crimson fills use `#ffffff` (`on-accent`, 5.7:1 contrast).

## Typography

| Role | Arachne face | Use |
| --- | --- | --- |
| `heading` | Archivo, 125% width, 600 | Page titles, section headings, headings in text. |
| `display` | DM Mono, 400 | Posters, large numerals, tabs, buttons, `Panel`, `Modal`, and `Slug` titles. Uppercase. |
| `sans` | Inter, 400 / 700 | Running text, interface copy, and the wordmark (`Arachne`, Inter 700 at `-0.04em`). |
| `mono` | DM Mono, 400 / 500 | Labels, codes, tracked captions, numeric readouts. |

## Mark and lockup

The mark is `assets/mark.svg` (`240×140`) and the full lockup (`assets/lockup.svg`, comb bar paired with geometric `ARACHNE`) inherits `currentColor`.
