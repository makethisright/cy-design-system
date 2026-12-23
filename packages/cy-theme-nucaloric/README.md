# cy-theme-nucaloric

The NuCaloric (NuCal) theme for [cy](../cy): colours, fonts and brand rules. Components, sizes and layout rules come from cy.

NuCaloric is a consumer-packaging and clinical-utility direction: cool near-white and obsidian grounds, magenta brand and primary accent, clinical teal info, and vermilion alerts.

## Use

Load `theme.css` after cy's tokens:

```html
<link rel="stylesheet" href="cy/tokens.css">
<link rel="stylesheet" href="cy-theme-nucaloric/theme.css">
<link rel="stylesheet" href="cy/components/bundle.css">
```

`theme.css` imports `tokens.css` and self-hosted Inter and DM Mono fonts from `fonts/` under the Open Font License (`fonts/OFL.txt`).

| cy token | Here |
| --- | --- |
| `accent` | NuCal Magenta, `#ff2e88` |
| `brand` | NuCal Magenta, `#ff2e88` (`brand-text`: `#ff5ca3` dark / `#b30052` light) |
| `alert` | Vermilion, `#ff4b3a` |
| `caution` | Amber, `#f5a600` |
| `info` | Clinical Teal, `#00d4c8` |
| dark theme | Obsidian (`#0b0a0e`) |
| light theme (`data-theme="light"`) | Clinical (`#f6f6f9`) |

## Homage, not a brand

This is a non-commercial fan homage to Bungie's *Marathon*. NuCaloric Agricultural is a fictional corporation from that game. No rights to the source material are claimed. Not affiliated with or endorsed by Bungie.

It contains no game assets, logos, emblems or wordmarks. The mark (`assets/mark.svg`) was redrawn by hand for this theme, after the faction's.

## Claim

**Essentially. Everywhere.** Set in `label-tracked` uppercase, centred or below the wordmark, or in sentence case in `SiteFoot`. Do not paraphrase it or add an exclamation mark.

## Colour rules

- **Magenta for action, vermilion for alert.** Because NuCaloric's primary accent is magenta (`#ff2e88`), `alert` shifts to vermilion red (`#ff4b3a`) so destructive states stay distinct from primary actions.
- **Magenta for brand and action.** NuCaloric uses one signature hue (`#ff2e88`) for both identity (`brand`, `brand-text`: the mark, lockup, `SiteFoot`, `EdgeRail`, list markers, assistant name in `Message`) and primary actions (`accent`, `accent-text`). Keep `accent` sparse so brand furniture and primary controls do not compete.
- **On accent.** Text and marks on magenta fills use `#0b0a0e` (`on-accent`, 5.64:1 contrast).
- **One signal hue per region.** Do not mix magenta and vermilion in the same card or panel.

## Typography

| Role | NuCal face | Use |
| --- | --- | --- |
| `heading` | Inter, 600 | Page titles, section headings, headings in text. |
| `display` | DM Mono, 400 | Posters, large numerals, tabs, buttons, `Panel`, `Modal`, and `Slug` titles. Uppercase. |
| `sans` | Inter, 400 / 700 | Running text, interface copy, and the wordmark (`NuCal`, Inter 700 at `-0.04em`). |
| `mono` | DM Mono, 400 / 500 | Labels, codes, tracked captions, numeric readouts. |

## Mark and wordmark

The mark is `assets/mark.svg` and the combined wordmark lockup (`nu` with stacked `NuCaloric / Agricultural`) is `assets/lockup.svg`; both inherit `currentColor`. Use `brand` / `brand-text` (NuCal Magenta) for branded placements (`SiteFoot` via `TextMark`, splash headers, lockups on neutral grounds) and `ink` in compact navigation bars at 24px. The short wordmark is `NuCal` in mixed case (Inter Bold, never uppercase).
