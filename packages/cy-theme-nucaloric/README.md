# cy-theme-nucaloric

The NuCaloric (NuCal) theme for [cy](../cy): colours, fonts and brand rules. Components, sizes and layout rules come from cy.

NuCaloric is a consumer-packaging and clinical-utility direction: cool near-white and obsidian grounds, magenta primary accent, violet brand furniture, and vermilion alerts.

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
| `brand` | NuCal Violet, `#b46eff` |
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
- **Brand vs accent.** Use `brand` (`#b46eff`) for identity furniture (`SiteFoot`, `EdgeRail`, list markers, assistant name in `Message`). Use `accent` (`#ff2e88`) for hero blocks, primary actions, active states and selection. Do not use `brand` for state or control fills.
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

The mark is `assets/mark.svg` and the combined wordmark lockup (`nu` with stacked `NuCaloric / Agricultural`) is `assets/lockup.svg`; both inherit `currentColor`. Use `ink` in the top bar at 24px, and `brand-text` in `SiteFoot` via `TextMark`. The short wordmark is `NuCal` in mixed case (Inter Bold, never uppercase).
