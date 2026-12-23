# cy-theme-cyberacme

The CyberAcme (CyAc) theme for [cy](../cy): colours, fonts and brand rules. Components, sizes and layout rules come from cy.

It follows a "graphic realism" direction: flat neutral surfaces, a small material palette, consistent labelling, and one signal colour per region.

## Use

Load `theme.css` after cy's tokens:

```html
<link rel="stylesheet" href="cy/tokens.css">
<link rel="stylesheet" href="cy-theme-cyberacme/theme.css">
<link rel="stylesheet" href="cy/components/bundle.css">
```

`theme.css` pulls in this theme's `tokens.css` and the fonts, which are all in `fonts/`. Nothing loads from another host. Archivo, Inter and DM Mono are under the Open Font License (`fonts/OFL.txt`) and cover Latin and Latin extended. The theme fills cy's token names:

| cy token | Here |
| --- | --- |
| `accent` | Acid, #c8ff1a |
| `alert` | Pulse, #f0186e |
| `info` | Cyan, #1fe3ff |
| dark theme | Void |
| light theme (`data-theme="light"`) | Paper |

It also adds `brand`, `on-brand`, `cobalt`, `on-cobalt` and `cobalt-text`, which cy doesn't have.

## Homage, not a brand

This is a non-commercial fan homage to Bungie's *Marathon*. CyberAcme is a fictional company from that game. I claim no rights to the source material. Not affiliated with or endorsed by Bungie.

It contains no game assets, logos, emblems or wordmarks, except the reference material: three loader masks traced from a screen capture (`assets/Reference`) and a frame-by-frame study of that loader (`reference/glyph-teardown`). No component uses either file set. The mark (`assets/mark.svg`) was drawn by hand for this theme, after the faction's.

Most hex values are an interpretation of public commentary on the game's art direction; `brand` was measured from a screenshot of a CyberAcme boot screen and `cobalt` was sampled from stills of the faction intro. The licensed typefaces are replaced with free stand-ins (see Typography).

## Lineage

Summary of the source art direction:

- A simplified, deconstructed universal design language with strong colour statements and limited materials, balanced against grounded, realistic proportion and implied function.
- Graphic design as the main worldbuilding tool: labels, markings, patterns and hierarchy instead of surface detail.
- Clean geometric forms, stark accents, deliberate negative space, a high-contrast palette, and a tension between familiar and strange.
- Named influences include The Designers Republic, *Mirror's Edge*, *Ghost in the Shell*, *Aeon Flux*, Otomo, Morimoto, high-tech sportswear and Formula 1 signal colours.
- Rendering artefacts (dithering, lattices) treated as visual motifs.

CyAc adds restraint rules to avoid the information overload and mixed typography criticised in the game's UI: one signal colour per region, one display element per screen, an 11px minimum font size, and checked contrast in both themes.

## Claim

**Everything runs on CyberAcme. Or nothing runs at all.** Taken from the faction intro film, this is the theme's tagline. Set it in `label-tracked` uppercase, centred or below the wordmark, with one sentence per line (a line break on static surfaces, a cut in motion). In `SiteFoot`, set it in sentence case on two lines below the log. The first sentence may appear alone when space is limited; the second must not appear without the first. Do not paraphrase it, do not add an exclamation mark, and use it at most once per surface.

## Cues from the faction intro

Stills from the CyberAcme faction intro (not stored in this repository) set these conventions:

- **Black and green.** Pure black ground with green as light and signal. The film also uses deep blue; CyAc treats that blue (`cobalt`) as a rare exception because it belongs to the UESC faction. Acid lime is CyAc's primary accent even though the film uses a purer green.
- **Empty frames with small type.** Large black frames containing a single centred, bracketed, wide-tracked monospace caption (`[WELCOME TO …]`) at 11px.
- **Corner brackets.** L-shaped crop brackets at the viewport corners instead of a closed box.
- **Dot grid with crosshairs.** Fine dot matrices with plus marks at major intersections, in `accent-text` or `line-strong` on black.
- **Bars with index tags.** Vertical bars (acid, or `surface-raised` with an acid top edge) of varying height, each with a small white numbered tag at the top.
- **Pixel glyphs.** Low-resolution bitmap letters and icons on block faces, matching the ModeNine display face.
- **Capsule pills.** Rounded green capsules for loading and status indicators; the only use of `radius-pill` larger than a dot.
- **Sign-off.** Wordmark centred on black with a two-line micro caption under it (a greeting and a version/build string) in `label-tracked`.

## Principles

On top of cy's rules:

1. **Signal over surface.** Keep most of the screen neutral. Use acid as the primary accent for one element per application view (or three on documentation pages: the title block, the current navigation item, and the next-page link). Use `brand` green for brand elements only, not status signals.
2. **Label everything.** Give every panel a code or metadata marking.
3. **One display element per screen.** Use at most one oversized numeral or dither field per screen, not both.

## Content fundamentals

- **Voice:** terse and procedural. Use short statements rather than conversational sentences ("Exfil window open." rather than "Your extraction window is now open!").
- **Wordmark:** exactly "CyAc", mixed case.
- **Codes:** prefix identifiers: `ID-0427`, `SEC-04`, `REV.2`. The brand's own slug is `CYAC:OPS:REV2`.
- **Separators:** slash and middle dot in markings: `ACCESS / RESTRICTED`, `SECTOR 04 · LOWER`.
- **Names:** pass `name="CyAc"` to `Message`; cy's default is "Assistant".

## Visual foundations

### Colour

Two themes: **Void** (default, pure black) and **Paper** (warm off-white, for docs, print and inverted panels).

| Role | Token | Use |
| --- | --- | --- |
| CyAc green | `brand` / `on-brand` / `brand-text` | The mark in the footer, edge rails, list markers, brand bars, splash accents. |
| Acid | `accent` / `on-accent` / `accent-text` | Primary accent: hero blocks, primary action, active state, selection. |
| Cobalt | `cobalt` / `on-cobalt` / `cobalt-text` | Rare exception, UESC-adjacent. At most one deliberate contrast moment per surface. |
| Pulse | `alert` / `alert-text` | Destructive, hostile, error. |
| Cyan | `info` / `info-text` | Info, links in data views, second chart series. |

Rules:

- **Acid first.** Use acid (#c8ff1a) as the primary accent and `brand` (#60cc5a) for brand elements. Every page should include both. Use `cobalt` only as a rare contrast accent.
- **Brand vs acid.** Use `brand` for identity and acid for actions. Do not use `brand` for state or control fills, and do not use acid in logos or brand bars. Do not place `brand` and acid adjacent to each other or inside the same component.
- One signal hue per region. A card can be acid **or** pulse, not both.
- On Paper, acid and `brand` are fills only. Lime or green text and strokes use `accent-text` / `brand-text`, and `accent-edge` borders acid fills in `ink`, because lime on off-white has no contrast.
- On an acid ground everything is black ink: rules, type, marks. No second colour.

### Composition

Built from solid rectangles on the `space-12` (48px) module, often bleeding off an edge. A poster uses at most two rule stacks, one registered figure, one log and one slug, signed off with the Inter wordmark.

### Pattern and texture

- **Plus grid:** small crosshairs at `space-6` pitch, as registration marks or to fill dead space.
- **Dither:** ordered 1-bit dot fields in a single signal colour as a transitional texture (loading states, empty states, block edges).
- **Hazard banding:** 45° stripes in `caution` + `bg`, only on actual hazards.
- Crop marks and index numbers at panel corners in `line-strong` + `label`.

Glitches (a 1–2 frame offset or dither dissolve) are reserved for state changes, never idle.

### GlyphLoader source

cy's `GlyphLoader` takes its timings from a frame-by-frame teardown of the source capture: `reference/glyph-teardown/index.html` (open it locally; it has a live prototype, per-cell envelope data and the frame strips). It differs from the source in three places: square cells at 84% of the pitch instead of rounded cells at ~86%, its own masks instead of the source's, and strays that stop at r ≈ 11–12 so they stay inside the canvas's 4-cell halo. The source's own masks are in `assets/Reference/masks.json`, for comparison only; its medium and large states seal off 13% and 4% of their empty cells.

## Typography

Four font roles plus the wordmark. Sizes come from cy; this theme sets the faces and adds the `wordmark` style. The source's licensed faces are listed for reference.

| Role | CyAc face | Source slot (licensed) | Use |
| --- | --- | --- | --- |
| `heading` | Archivo, 125% width, 600 | Shapiro | Page titles, section headings, headings in text. |
| `display` | ModeNine | KH Interference | Posters, splash screens, large numerals, tabs, buttons, and `Panel`, `Modal`, and `Slug` titles. Uppercase. |
| `sans` | Inter | (body, was Fraktion Mono) | Running text: descriptions, settings, help, articles. Also the wordmark (Inter Bold, "CyAc"). |
| `mono` | DM Mono | Fraktion Mono | Labels, codes, tracked captions, numeric readouts. |

- **Archivo for headings.** Use Archivo, not ModeNine, for page and section headings.
- **ModeNine is display only, and always uppercase.** Set `text-transform: uppercase` on every `display` use; never mixed or lower case. Never use it for page headings, section headings, or body text; the smallest size is `display-s` (13px). It is a freeware screen font derived from the BBC Micro font, single-weight: do not apply fake bold or negative tracking (pixel stems collide). The file ships as `fonts/ModeNine.ttf` with its original readme (`fonts/ModeNine-readme.txt`); keep both files together per the licence.
- **Inter for body text and the wordmark.** `body` and `body-s` use Inter 400; use Inter for any text longer than one line. The `wordmark` style is Inter 700 at -0.04em, always "CyAc" in mixed case, used in the design system header.
- `label-tracked` is the broadcast-caption variant: 0.4em tracking, single line, with generous surrounding space.
- No serif.

## Mark and icons

The mark is `assets/mark.svg` and the combined wordmark lockup is `assets/lockup.svg`. Both take their colour from the text around them: `ink` in the top bar at 24px, and `brand-text` in the footer. There the mark is drawn in characters by `TextMark`, with the claim as its phrases:

```jsx
<SiteFoot mark={<TextMark src="mark.svg" label="CyAc"
  phrases={["Everything runs on CyberAcme", "Or nothing runs at all"]} />}>
  <SequenceLog tag="Docs / Spacing" lines={lines} />
  <p>Everything runs on CyberAcme.</p>
  <p>Or nothing runs at all.</p>
</SiteFoot>
```

The wordmark is "CyAc" set in the `wordmark` style (Inter Bold, mixed case, never caps, never ModeNine), in `ink` or `accent-text` on ground, or `on-accent` on an acid block; never in a state colour or cobalt. Icons, when added, should be geometric, built on a 24px grid with 2px strokes and square caps, monochrome in `ink` or the region's one signal colour.
