# cy

React components and neutral tokens: greys, one blue accent, system fonts, square corners. It has no brand of its own. A theme sets the colours and faces, for example [cy-theme-cyberacme](../cy-theme-cyberacme).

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
| Ground | `bg`, `surface`, `surface-raised` | Three flat steps. Never more. |
| Lines | `hairline`, `line-strong` | Hairline for decoration, line-strong for anything interactive (≥3:1). |
| Text | `ink`, `ink-muted` | Both ≥4.5:1 on all three grounds in both themes. |
| Accent | `accent`, `accent-text`, `accent-edge` | Primary action, active state, selection. `accent-edge` is the border of an accent fill. |
| On accent | `on-accent`, `on-accent-muted`, `on-accent-alert` | Text on accent fills. |
| Alert | `alert`, `alert-text` | Destructive, error. |
| Caution | `caution`, `caution-text` | Warnings, timers. Lighter than `alert` so they separate in greyscale. |
| Info | `info`, `info-text` | Info, links, second chart series. |
| On signal | `on-signal` | Text on alert, caution and info fills. |
| Focus | `focus` | 2px ring, 2px offset. |
| Identity | `brand-text` | The assistant's name in `Message`. |

`*-text` tokens are for text on grounds; the plain ones are fills.

A theme redefines any of these, plus `font-display`, `font-sans` and `font-mono`. It has to set every colour in both the dark and the light block, or a region that switches theme mixes its colours with cy's. `font-display` should be a monospace with a 0.6em advance, like the default, so widths stay the same.

## Rules

- **One primary per view.** The accent means "this, now".
- **Hard corners.** Everything is `radius-0` unless the component's README allows rounding and names the token. Allowed today: `radius-pill` on status dots, the capsule `Loader` and `Thinking`'s mini pills; `radius-1` on `Checkbox`. To allow it somewhere new, change that README and this list together.
- **Lines, not shadows.** Depth comes from `surface` steps and `hairline` rules. No drop shadows, blur or glass.
- **State is never colour alone.** Pair it with a word (`ALERT`, `CAUTION`) or a glyph.
- **Type.** Display is caps, for headings, tabs and buttons. Sans is for anything longer than a line. Mono is for markings: labels, codes, units, numbers that must align. 11px is the minimum size.
- **Numbers.** Zero-pad to fixed width (`07`, `0412.88`, `00:14:32`).
- **Layout.** 12 columns, `space-6` gutters, `space-12` page margin on desktop, spacing on a 4px base.
- **Strokes.** `stroke-hair` for rules, `stroke-rule` for marks and focus, `stroke-heavy` for the leading edge of an active row.
- **Motion.** 80–160ms, linear or steep ease-out.

## Components

Each folder in `components/` has a README with usage rules and a preview.

- **Button**: display caps; one `primary` per view, `danger` only for destructive actions.
- **Field**: mono label, sans value; errors are prefixed `ALERT /`; `multiline` for a textarea.
- **Tabs**: display caps with zero-padded indexes; selected tab underlined in `accent-text`.
- **Panel**: `surface` container with title, marking code, optional crop brackets or accent leading edge.
- **Badge**: mono status marking; alert/caution/info always carry a word.
- **Readout**: tabular mono numbers with label, unit and ▲/▼ delta.
- **Loader**: three stepping capsules plus a tracked caption.
- **GlyphLoader**: 17×17 pixel glyph that morphs between masks with an outward wave; for longer waits and splash states.
- **Menu**: button-triggered dropdown or single-choice picker; items in sans, shortcut codes in mono.
- **InputGroup** (+ `Input`, `Addon`): inputs, addons, buttons and menus joined edge to edge.
- **Checkbox**: 16px square, `radius-1`, accent fill when checked.
- **Select**: form dropdown; input-styled trigger, listbox with type-ahead; with `label` it uses the Field frame.
- **ComboInput**: scope Select + text input + optional Checkbox flag + optional action, as one labelled control.
- **Modal**: blocking dialog over `scrim`; focus trap, Esc to close. `tone="danger"` for destructive confirmations; give the safe action `data-autofocus`.
- **StatusBar** (+ `Metric`): hairline-segmented bar for live readings, `xs` buttons and upward menus.

Decoration, for posters, splash panels and hero cards:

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

Still missing: table, toast, toggle, radio, an icon set, a chart palette, motion tokens.