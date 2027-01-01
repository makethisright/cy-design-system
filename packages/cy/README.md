# cy

React components and Cradle default design tokens (void/chalk neutrals, hot pink accent, Jost headings, system body/mono, square corners). Themes override colours and typefaces, as in [cy-theme-cyberacme](../cy-theme-cyberacme).

## Use

```html
<link rel="stylesheet" href="cy/tokens.css">
<!-- a theme's css goes here -->
<link rel="stylesheet" href="cy/components/bundle.css">
<!-- React 18 and ReactDOM -->
<script src="cy/components/bundle.js"></script>
```

The components are on `window.Cy`, their classes start with `cy-`, and the types are in `components/index.d.ts`. Dark is the default; put `data-theme="light"` on `<html>` or on any region to switch it.

## Tokens

`tokens.json` is the source. After changing it, run `npm run tokens` in the repo root to rewrite `tokens.css`.

| Role | Token | Use |
| --- | --- | --- |
| Ground | `bg`, `surface`, `surface-raised` | Three flat background levels. |
| Lines | `hairline`, `line-strong` | Hairline for dividers; line-strong for interactive borders (≥3:1). |
| Text | `ink`, `ink-muted` | Both ≥4.5:1 on all three grounds in both themes. |
| Accent | `accent`, `accent-text`, `accent-edge` | Primary action, active state, selection. `accent-edge` is the border of an accent fill. |
| On accent | `on-accent`, `on-accent-muted`, `on-accent-alert` | Text on accent fills. |
| Alert | `alert`, `alert-text` | Destructive, error. |
| Caution | `caution`, `caution-text` | Warnings, timers. Lighter than `alert` so they separate in greyscale. |
| Info | `info`, `info-text` | Info, links, second chart series. |
| On signal | `on-signal` | Text on alert, caution and info fills. |
| Chart series | `chart-1` to `chart-4` | Data series fills mapped to `accent-text`, `info-text`, `caution-text` and `alert-text`. |
| Focus | `focus` | 2px ring, 2px offset. |
| Identity | `brand-text` | The assistant's name in `Message`, list markers, `EdgeRail`, `SiteFoot`, `TextMark`. |

`*-text` tokens are for text on grounds; the plain ones are fills.

A theme may redefine any of these tokens plus `font-heading`, `font-display`, `font-sans` and `font-mono`. Themes must define every colour in both the dark and light blocks, or regions that switch theme fall back to cy's colours. `font-display` should be a monospace font with a 0.6em advance so widths remain consistent.

## Rules

- **One primary per view.** Reserve the accent colour for the main action or active item. Documentation pages use it in three places: the title block, the current navigation item, and the next-page link.
- **Square corners.** Use `radius-0` unless a component's README specifies a radius token. Current exceptions: `radius-pill` on status dots, `Loader`, `Thinking` indicators, and the ring marks in `EdgeRail` and `SiteFoot`; `radius-1` on `Checkbox`. Update both the component README and this list when adding an exception.
- **No shadows.** Separate layers with `surface` levels and `hairline` borders. Do not use drop shadows, blur, or translucency.
- **Do not rely on colour alone.** Pair state colours with a label (`ALERT`, `CAUTION`) or a glyph.
- **Type.** Use `font-heading` for page and section headings. Use `font-display` (uppercase) for posters, large numerals, tabs, buttons, and `Panel`, `Modal`, and `Slug` titles. Use `font-sans` for text longer than one line. Use `font-mono` for labels, codes, units, and aligned numbers. Keep text at least 11px. Interface text is 14/20; reading text is 16/26 with a maximum width of `measure`.
- **Headings.** Do not prefix headings with numbers.
- **Copy.** Follow the [copy guide](COPY.md) for action verbs, CLI wording, error messages, and prose.
- **Numbers.** Zero-pad to fixed width (`07`, `0412.88`, `00:14:32`).
- **Layout.** 12 columns, `space-6` gutters, `space-12` page margin on desktop, spacing on a 4px base.
- **Strokes.** `stroke-hair` for rules, `stroke-rule` for marks and focus, `stroke-heavy` for the leading edge of an active row.
- **Motion.** `motion-fast` (80ms), `motion-base` (160ms), `ease-snap` (`cubic-bezier(0.2, 0.9, 0.2, 1)`).

## Components

Each folder in `components/` has a README with usage rules and a preview.

- **Button**: display caps; one `primary` per view, `danger` only for destructive actions.
- **Field**: mono label, sans value; errors are prefixed `ALERT /`; `multiline` for a textarea.
- **Tabs**: display caps with zero-padded indexes; selected tab underlined in `accent-text`.
- **Panel**: `surface` container with title, marking code, optional crop brackets or accent leading edge; `bar` / `tone` adds a flush header bar with optional status word, close button, and footer.
- **Badge**: mono status marking; alert/caution/info always carry a word.
- **Readout**: tabular mono numbers with label, unit and ▲/▼ delta.
- **Loader**: three stepping capsules plus a tracked caption.
- **GlyphLoader**: 17×17 pixel glyph that morphs between masks with an outward wave; for longer waits and splash states.
- **GridLoader**: 3×3 grid; cells grow in one by one, flash together, switch off in order.
- **Menu**: button-triggered dropdown or single-choice picker; items in sans, shortcut codes in mono.
- **InputGroup** (+ `Input`, `Addon`): inputs, addons, buttons and menus joined edge to edge.
- **Checkbox**: 16px square, `radius-1`, accent fill when checked.
- **Toggle**: square-cornered switch (`role="switch"`) with explicit `ON`/`OFF` word; `compact` renders a vertical indicator tile.
- **RadioGroup**: single-choice native radios in `list` or `tiles` layout.
- **Select**: form dropdown; input-styled trigger, listbox with type-ahead; with `label` it uses the Field frame.
- **ComboInput**: scope Select + text input + optional Checkbox flag + optional action, as one labelled control.
- **Modal**: blocking dialog over `scrim`; focus trap, Esc to close. `tone="danger"` for destructive confirmations; give the safe action `data-autofocus`.
- **Meter**: quantitative `role="meter"` bar with optional threshold mark, 4-series `chart-1`–`chart-4` segmented bar, or vertical column.
- **SlotGrid** (+ `Slot`): hairline-framed resource/category tiles with top code strip, bottom count, and empty `+` crosshair placeholders.
- **Stepper**: connected square-node progression track with optional interactive selection.
- **StatusBar** (+ `Metric`): hairline-segmented bar for live readings, `xs` buttons and upward menus.

Decoration, for posters, splash panels and hero cards:

- **Icon**: 27 geometric 24×24 stroke icons with 45° chamfered corners and sharp status frames.
- **AccentGround**: flips a region to full accent by remapping tokens locally; at most one per screen.
- **RuleStack**: stacked heavy rules, middle third notched down half a pitch.
- **Registration**: four plus marks around a focal element instead of a box.
- **TickStrip**: ruler ticks with a few heavy blocks; a footer edge.
- **SequenceLog**: `[TAG]` plus `LABEL . . . OK` rows.
- **Slug**: colon-coded header (`CY:OPS:REV2`) with boxed chips.

Conversation:

- **Message**: one turn; assistant name in `brand-text`, user turns in a `surface` box.
- **Thinking**: collapsed, dashed, muted reasoning trace; stepping pills while streaming.
- **ToolCall**: tool name, summary, status word (RUNNING / DONE / FAILED), expandable input and output.
- **CodeBlock**: language marking, filename, copy, line numbers, four-colour highlighting.
- **Composer**: auto-growing chat textarea with tool slot, key hint and Send/Stop.

Reading, for documentation pages and articles:

- **Prose**: styles plain HTML, so rendered markdown needs no classes.
- **Heading**: `h2` or `h3` with a permalink on hover.
- **PageHead**: breadcrumbs, title, lead and metadata, optionally on the accent.
- **Notice**: note, info, caution, alert or hazard aside.
- **Table**: reference table with mono column labels.
- **ParamList**: parameters with type, default and description.
- **Figure**: bracketed frame with a caption; optional `treatment="duotone"` or `treatment="dither"`.
- **Sidenote**: marker and note, in the margin when there is one.
- **Pager**: previous and next page.
- **NavTree**: site navigation in groups.
- **PageToc**: the page's sections as a ruler.
- **EdgeRail**: decorative strip that encodes the page's name and place.
- **SiteFoot**: boot-screen footer, always dark.
- **TextMark**: renders an SVG silhouette filled with repeated text.

## Page layouts

Plain classes. Put `cy-page` on the body or a wrapper for the reading size, link focus and selection colour.

A documentation page has navigation, text and an optional `PageToc`:

```html
<header class="cy-topbar">
  <a class="cy-topbar__name" href="/">Name</a>
  <a class="cy-topbar__contents" href="#contents">Contents</a>  <!-- phones only -->
  <a href="/docs" aria-current="true">Docs</a>
  <div class="cy-topbar__end">…</div>
</header>
<div class="cy-railhost cy-railhost--docs">
  <!-- EdgeRail -->
  <div class="cy-layout-docs">
    <!-- NavTree id="contents" -->
    <main><!-- PageHead, Prose, Pager --></main>
    <!-- PageToc -->
  </div>
</div>
<!-- SiteFoot -->
```

An article has one 600px column with room for sidenotes:

```html
<div class="cy-hero cy-accent-ground"><!-- PageHead size="article", TickStrip --></div>
<div class="cy-railhost">
  <!-- EdgeRail -->
  <div class="cy-layout-article"><!-- Prose as="article", Pager --></div>
</div>
```