# CyAc

Everything runs on CyberAcme. Or nothing runs at all.

CyAc is a dark-first interface system built on the "graphic realism" idea: a reduced, almost generic design language carried by a few strong colour statements, a small set of materials, and a lot of disciplined labelling. Surfaces are flat and quiet so that the one signal colour on screen means something.

> **Baseline status.** This is a first pass derived from public commentary on the art direction of Bungie's *Marathon* (2026). It contains no game assets, logos, emblems or wordmarks, except the `Reference` asset group: three loader masks traced from a screen capture, kept for study and not used by any component. Most hex values are an interpretation; `brand` comes from the community codex site and `cobalt` was sampled from stills of the faction intro. The licensed typefaces are replaced with ModeNine, Inter and Google Fonts stand-ins (see Typography). Treat every value here as a starting point to tune.

## Lineage

What the source art direction says about itself, paraphrased:

- A simplified, deconstructed universal design language with strong colour statements and limited materials, balanced against grounded, realistic proportion and implied function.
- Graphic design as the main worldbuilding tool: labels, markings, patterns and hierarchy instead of surface detail.
- Clean geometric forms, stark accents, deliberate negative space, a high-contrast palette, and a tension between familiar and strange.
- Named influences include The Designers Republic, *Mirror's Edge*, *Ghost in the Shell*, *Aeon Flux*, Otomo, Morimoto, high-tech sportswear and Formula 1 signal colours.
- Rendering artefacts (dithering, lattices) treated as visual motifs.

What CyAc adds: the shipped game's UI drew wide criticism for information overload and mixed type, so CyAc keeps the look but enforces restraint rules (one signal per region, one display moment per screen, an 11px text floor, contrast checked in both themes).

## Claim

**Everything runs on CyberAcme. Or nothing runs at all.** The faction's own line, taken from its intro film, in two beats. It is the system's tagline: set in `label-tracked`, caps, centred or under the wordmark, one sentence per line, the second beat after a pause (a line break on static surfaces, a cut in motion). The first sentence may stand alone where space is short; the second never appears without the first. Don't paraphrase it, don't punctuate it with an exclamation mark, and use it at most once per surface.

## Cues from the faction intro

Stills pulled from the CyberAcme faction intro (not stored in this system) set these:

- **Black and green.** Pure black ground with green as light and signal. The film also leans on deep blue; CyAc treats that blue (`cobalt`) as a rare exception because it sits closer to the UESC side of the setting. Acid lime is CyAc's primary accent even though the film itself uses a purer green.
- **Empty frames with tiny type.** Long stretches of black with one centred, bracketed, hugely tracked mono caption: `[WELCOME TO …]`. Scale contrast between vast empty space and 11px type does the work.
- **Corner brackets.** The viewport is framed by L-shaped crop brackets at the corners, not a box.
- **Dot grid with crosshairs.** Fine dot matrices with plus marks at major intersections, in `acid-text` or `line-strong` on black.
- **Bars with index tags.** Vertical bars (acid, or `surface-raised` with an acid leader) of varying height, each carrying a small white numbered tag at its top: data as ornament.
- **Pixel glyphs.** Low-resolution bitmap letters and icons on block faces, which is why the display face is ModeNine.
- **Capsule pills.** Rounded green capsules as a loading/heartbeat motif; the one place `radius-pill` is used on something larger than a dot.
- **Sign-off.** Wordmark centred on black with a two-line micro caption under it (a greeting and a version/build string) in `label-tracked`.

## Principles

1. **Signal over surface.** Neutrals do 90% of the work. `acid` is the primary accent and the only colour that means "this, now". If two things are acid, neither is. `brand` green is a quieter second green, never a signal.
2. **Label everything.** Index codes, field names, units and states are set as markings in `label` (mono); prose stays in Inter. A panel without a marking is unfinished.
3. **Hard corners by default.** Everything is `radius-0` unless the component's own README explicitly allows rounding, and names the token. Allowed today: `radius-pill` on status dots, the capsule `Loader` and `Thinking`'s mini pills; `radius-1` on `Checkbox`. Anything not on that list stays square. To allow rounding somewhere new, add it to that component's README and to this list in the same change.
4. **Lines, not shadows.** Depth comes from `surface` steps and `hairline` rules. No drop shadows, no blur, no glass.
5. **Make weird cool, once.** One strange gesture per screen: a serif interruption, an oversized numeral, a dither field. Never all three.

## Content fundamentals

- **Voice:** terse, procedural, slightly corporate-ominous. Statements, not sentences. "Exfil window open." not "Your extraction window is now open!"
- **Case:** display, headings and labels in caps (`display-*`, `heading*`, `label`); body in sentence case; the wordmark exactly "CyAc".
- **Codes and numbers:** zero-pad to fixed width (`07`, `0412.88`, `00:14:32`). Prefix identifiers: `ID-0427`, `SEC-04`, `REV.2`.
- **Separators:** slash and middle dot in markings: `ACCESS / RESTRICTED`, `SECTOR 04 · LOWER`.
- **No emoji, no exclamation marks** except as a deliberate alert glyph.

## Visual foundations

### Colour

Two themes: **Void** (default, pure black) and **Paper** (warm off-white, for docs, print and inverted panels).

| Role | Token | Use |
| --- | --- | --- |
| Ground | `bg`, `surface`, `surface-raised` | Three flat steps. Never more. |
| Lines | `hairline`, `line-strong` | Hairline for decoration, line-strong for anything interactive (≥3:1). |
| Text | `ink`, `ink-muted` | Both ≥4.5:1 on all three grounds in both themes. |
| Brand | `brand` / `on-brand` / `brand-text` | Secondary identity green: brand bars, splash accents, nav brand stripe. |
| Accent | `acid` / `on-acid` / `acid-text` | Primary accent: hero blocks, primary action, active state, selection. |
| Cobalt | `cobalt` / `on-cobalt` / `cobalt-text` | Rare exception, UESC-adjacent. At most one deliberate contrast moment per surface. |
| Alert | `pulse` / `pulse-text` | Destructive, hostile, error. |
| Caution | `caution` / `caution-text` | Warnings, timers. Lighter than `pulse` so they separate in greyscale. |
| Info | `cyan` / `cyan-text` | Info, links in data views, second chart series. |
| Focus | `focus` | 2px ring, 2px offset. |

Rules:

- **Acid first.** Acid (#c8ff1a) is the accent people should remember CyAc by. `brand` (#00ff41) is a secondary green for brand furniture, and `cobalt` appears only as a rare, deliberate exception.
- **Brand vs acid.** `brand` says "this is CyAc" quietly; `acid` says "act here". Brand never marks state or fills a control; acid never appears in a logo or brand bar. Keep them apart: never adjacent, never in the same component. Their lightness is close, so they must be told apart by role and placement, not by eye.
- One signal hue per region. A card can be acid **or** pulse, not both.
- On Paper, `acid` and `brand` are fills only. Lime or green text and strokes on Paper use `acid-text` / `brand-text`; any acid fill whose edge carries meaning gets a `line-strong` border.
- `*-text` tokens are for text on grounds. Fills carry `on-acid` / `on-signal` text.
- State is never colour alone: pair it with a `label` word (`ALERT`, `CAUTION`) or a glyph.

### Shape and layout

- 12-column grid, `space-6` gutters, `space-12` page margin on desktop.
- Spacing on a 4px base: `space-1` … `space-12`.
- Strokes: `stroke-hair` (1px) for rules, `stroke-rule` (2px) for marks and focus, `stroke-heavy` (4px) for signal bars such as the leading edge of an active row.
- Compositions are built from solid rectangles on the `space-12` (48px) module, often bleeding off an edge.

### Pattern and texture

- **Plus grid:** small crosshairs at `space-6` pitch, as registration marks or to fill dead space.
- **Dither:** ordered 1-bit dot fields in a single signal colour as a transitional texture (loading states, empty states, block edges).
- **Hazard banding:** 45° stripes in `caution` + `bg`, only on actual hazards.
- Crop marks and index numbers at panel corners in `line-strong` + `label`.
- **Pixel glyphs:** bitmap glyphs on a cell grid (`GlyphLoader`) get their shape from negative space. Keep them open: at most ~15% of the empty cells inside the bounding box sealed off from the outside, empty channels reaching at least halfway to the centre, a dense spine with one-cell limbs, no 2×2 solid blocks in the limbs, mirror-symmetric. Filled pictures and outlined regions read as clip art. Details and measurements: `components/GlyphLoader/README.md`.

### Motion

Fast and mechanical: 80–160ms, linear or steep ease-out. Glitches (a 1–2 frame offset or dither dissolve) are reserved for state changes, never idle.

## Typography

Four voices, each with one job, plus the wordmark. Functional text comes first: the characterful faces stay at headline size. The source's licensed faces are listed for reference.

| Voice | CyAc face | Source slot (licensed) | Job |
| --- | --- | --- | --- |
| `display` | ModeNine | KH Interference | Display text and all headings: hero titles, big numerals, section heads, tabs, buttons. Caps. |
| `serif` | Instrument Serif | IvyPresto Headline | Rare editorial interruption. |
| `sans` | Inter | (body, was Fraktion Mono) | All running text: descriptions, settings, help, long reads. Also the wordmark (Inter Bold, "CyAc"). |
| `mono` | DM Mono | Fraktion Mono | Markings only: labels, codes, tracked captions, numeric readouts. |

- **ModeNine is display only, and always caps.** Set `text-transform: uppercase` on every `display` use; never mixed or lower case. Never body; the smallest use is `heading-s` (13px). It is a freeware screen face derived from the BBC Micro font, single-weight: no fake bold, no negative tracking (pixel stems collide). The file ships as `fonts/ModeNine.ttf` with its original readme (`fonts/ModeNine-readme.txt`); the licence is "freely distributable" on condition that readme travels with the font, so keep the two together.
- **Inter carries reading and the name.** `body` and `body-s` are Inter 400; if it is more than one line, it is Inter. The `wordmark` style is Inter 700 at -0.04em, always "CyAc" in mixed case, and the design system's own header uses it.
- **Mono is for markings.** `label`, `label-tracked` and `data` are DM Mono: codes, field labels, units, captions and numbers that must align.
- `label` (11px) is the minimum size for any text. `label-tracked` is the broadcast-caption variant: 0.4em tracking, one line, lots of black around it.
- Never mix `display` and `serif` in the same block.

## Iconography

No marks yet. Until there is a drawn mark, the wordmark is "CyAc" set in the `wordmark` style (Inter Bold, mixed case, never caps, never ModeNine), in `ink` or `acid-text` on ground, or `on-acid` on an `acid` block; never in a state colour or cobalt. Icons, when added, should be geometric, built on a 24px grid with 2px strokes and square caps, monochrome in `ink` or the region's one signal colour.

## Components

Load React 18, `tokens.css`, `components/bundle.css`, then `components/bundle.js` (global `window.CyAc`). Class prefix `cy-`.

- **Button**: ModeNine caps; one `primary` (acid) per view, `danger` (pulse) only for destructive actions.
- **Field**: mono label, Inter value; errors are prefixed `ALERT /`; `multiline` for a textarea.
- **Tabs**: ModeNine caps with zero-padded indexes; selected tab underlined in `acid-text`.
- **Panel**: `surface` container with title, marking code, optional crop brackets or acid leading edge.
- **Badge**: mono status marking; alert/caution/info always carry a word.
- **Readout**: tabular mono numbers with label, unit and ▲/▼ delta.
- **Loader**: three stepping acid capsules plus a tracked caption.
- **GlyphLoader**: 17×17 pixel glyph that morphs between masks with an outward wave; for longer waits and splash states. Masks must follow the negative-space rule below.
- **Menu**: button-triggered dropdown or single-choice picker; items in Inter, shortcut codes in mono.
- **InputGroup** (+ `Input`, `Addon`): inputs, addons, buttons and menus joined edge to edge.
- **Checkbox**: 16px square, `radius-1`, acid fill when checked (ink border on Paper); label and hint in Inter.
- **Select**: form dropdown; input-styled trigger, listbox with type-ahead; with `label` it uses the Field frame.
- **ComboInput**: scope Select + text input + optional Checkbox flag + optional action, as one labelled control.
- **Modal**: blocking dialog over `scrim`; ModeNine title, mono code, footer actions with the primary last; focus trap, Esc to close. `tone="danger"` for destructive confirmations; give the safe action `data-autofocus`.
- **StatusBar** (+ `Metric`): hairline-segmented bar for live readings, `xs` buttons and upward menus.

Decoration (graphic vocabulary for posters, splash panels and hero cards):

- **AcidGround**: flips a region to full `acid` with black ink by remapping tokens locally; one hero moment per screen.
- **RuleStack**: stacked heavy rules, middle third notched down half a pitch; dividers and framing.
- **Registration**: four plus marks around a focal element instead of a box.
- **TickStrip**: ruler ticks with a few heavy blocks; a footer edge.
- **SequenceLog**: `[TAG]` plus `LABEL . . . OK` rows; live status or texture copy.
- **Slug**: colon-coded ModeNine header (`CYAC:OPS:REV2`) with boxed chips.

Poster rule: on an acid ground everything is black ink: rules, type, marks. No second colour. A composition uses at most two rule stacks, one registered figure, one log and one slug, signed off with the Inter wordmark.

Conversation:

- **Message**: one turn; assistant name in `brand-text`, user turns in a `surface` box, Inter body.
- **Thinking**: collapsed, dashed, muted reasoning trace; stepping pills while streaming.
- **ToolCall**: tool name, summary, status word (RUNNING / DONE / FAILED), expandable input and output.
- **CodeBlock**: language marking, filename, copy, line numbers, four-colour highlighting (`acid-text` keywords, `cyan-text` strings, `caution-text` numbers, `ink-muted` comments).
- **Composer**: auto-growing chat textarea with tool slot, key hint and Send/Stop. Send is the screen's one acid button.

On Paper, acid fills that carry an edge (primary button, accent badge) get an `ink` border, because lime on off-white has no contrast.

## Not yet in this system

An icon set, a drawn mark, a chart/data-viz palette, motion tokens, and components still missing: table, toast, toggle, radio.
