# cy-theme-cyberacme

Everything runs on CyberAcme. Or nothing runs at all.

The CyberAcme (CyAc) theme for [cy](../cy): colours, fonts and brand rules. The components, sizes and layout rules are cy's.

It is built on the "graphic realism" idea: a reduced, almost generic design language carried by a few strong colour statements, a small set of materials, and a lot of disciplined labelling. Surfaces are flat and quiet so that the one signal colour on screen means something.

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

What the source art direction says about itself, paraphrased:

- A simplified, deconstructed universal design language with strong colour statements and limited materials, balanced against grounded, realistic proportion and implied function.
- Graphic design as the main worldbuilding tool: labels, markings, patterns and hierarchy instead of surface detail.
- Clean geometric forms, stark accents, deliberate negative space, a high-contrast palette, and a tension between familiar and strange.
- Named influences include The Designers Republic, *Mirror's Edge*, *Ghost in the Shell*, *Aeon Flux*, Otomo, Morimoto, high-tech sportswear and Formula 1 signal colours.
- Rendering artefacts (dithering, lattices) treated as visual motifs.

What CyAc adds: the shipped game's UI drew wide criticism for information overload and mixed type, so CyAc keeps the look but enforces restraint rules (one signal per region, one display moment per screen, an 11px text floor, contrast checked in both themes).

## Claim

**Everything runs on CyberAcme. Or nothing runs at all.** The faction's own line, taken from its intro film, in two beats. It is the system's tagline: set in `label-tracked`, caps, centred or under the wordmark, one sentence per line, the second beat after a pause (a line break on static surfaces, a cut in motion). In `SiteFoot` it is in sentence case, as two lines under the log. The first sentence may stand alone where space is short; the second never appears without the first. Don't paraphrase it, don't punctuate it with an exclamation mark, and use it at most once per surface.

## Cues from the faction intro

Stills pulled from the CyberAcme faction intro (not stored in this system) set these:

- **Black and green.** Pure black ground with green as light and signal. The film also leans on deep blue; CyAc treats that blue (`cobalt`) as a rare exception because it sits closer to the UESC side of the setting. Acid lime is CyAc's primary accent even though the film itself uses a purer green.
- **Empty frames with tiny type.** Long stretches of black with one centred, bracketed, hugely tracked mono caption: `[WELCOME TO …]`. Scale contrast between vast empty space and 11px type does the work.
- **Corner brackets.** The viewport is framed by L-shaped crop brackets at the corners, not a box.
- **Dot grid with crosshairs.** Fine dot matrices with plus marks at major intersections, in `accent-text` or `line-strong` on black.
- **Bars with index tags.** Vertical bars (acid, or `surface-raised` with an acid leader) of varying height, each carrying a small white numbered tag at its top: data as ornament.
- **Pixel glyphs.** Low-resolution bitmap letters and icons on block faces, which is why the display face is ModeNine.
- **Capsule pills.** Rounded green capsules as a loading/heartbeat motif; the one place `radius-pill` is used on something larger than a dot.
- **Sign-off.** Wordmark centred on black with a two-line micro caption under it (a greeting and a version/build string) in `label-tracked`.

## Principles

On top of cy's:

1. **Signal over surface.** Neutrals do 90% of the work. Acid is the primary accent and the only colour that means "this, now". In an interface, one thing per view is acid. A documentation page has three: the title block, the current page and the link to the next one. `brand` green is the other colour of the identity, never a signal.
2. **Label everything.** A panel without a marking is unfinished.
3. **Make weird cool, once.** One strange gesture per screen: an oversized numeral or a dither field, not both.

## Content fundamentals

- **Voice:** terse, procedural, slightly corporate-ominous. Statements, not sentences. "Exfil window open." not "Your extraction window is now open!"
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

- **Acid first.** Acid (#c8ff1a) is the accent people should remember CyAc by. `brand` (#60cc5a) is a different green, for brand furniture. Every page should show both. `cobalt` appears only as a rare, deliberate exception.
- **Brand vs acid.** `brand` says "this is CyAc"; acid says "act here". Brand never marks state or fills a control; acid never appears in a logo or brand bar. Keep them apart: never adjacent, never in the same component.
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

Four voices, each with one job, plus the wordmark. Sizes come from cy; this theme sets the faces and adds the `wordmark` style. The source's licensed faces are listed for reference.

| Voice | CyAc face | Source slot (licensed) | Job |
| --- | --- | --- | --- |
| `heading` | Archivo, 125% width, 600 | Shapiro | The heading face: page titles, section headings, headings in text. |
| `display` | ModeNine | KH Interference | Special purposes: posters, splash screens, big numerals, tabs, buttons, and the titles of a few components (`Panel`, `Modal`, `Slug`). Caps. |
| `sans` | Inter | (body, was Fraktion Mono) | All running text: descriptions, settings, help, long reads. Also the wordmark (Inter Bold, "CyAc"). |
| `mono` | DM Mono | Fraktion Mono | Markings only: labels, codes, tracked captions, numeric readouts. |

- **Archivo sets the headings.** If it heads a page or a section, it is Archivo, not ModeNine.
- **ModeNine is display only, and always caps.** Set `text-transform: uppercase` on every `display` use; never mixed or lower case. Never a page or section heading, never body; the smallest use is `display-s` (13px). It is a freeware screen face derived from the BBC Micro font, single-weight: no fake bold, no negative tracking (pixel stems collide). The file ships as `fonts/ModeNine.ttf` with its original readme (`fonts/ModeNine-readme.txt`); the licence is "freely distributable" on condition that readme travels with the font, so keep the two together.
- **Inter carries reading and the name.** `body` and `body-s` are Inter 400; if it is more than one line, it is Inter. The `wordmark` style is Inter 700 at -0.04em, always "CyAc" in mixed case, and the design system's own header uses it.
- `label-tracked` is the broadcast-caption variant: 0.4em tracking, one line, lots of black around it.
- No serif.

## Mark and icons

The mark is `assets/mark.svg`. It takes its colour from the text around it: `ink` in the top bar at 24px, in front of the wordmark, and `brand-text` in the footer. There it is drawn in characters by `TextMark`, with the claim as its phrases:

```jsx
<SiteFoot mark={<TextMark src="mark.svg" label="CyAc"
  phrases={["Everything runs on CyberAcme", "Or nothing runs at all"]} />}>
  <SequenceLog tag="Docs / Spacing" lines={lines} />
  <p>Everything runs on CyberAcme.</p>
  <p>Or nothing runs at all.</p>
</SiteFoot>
```

The wordmark is "CyAc" set in the `wordmark` style (Inter Bold, mixed case, never caps, never ModeNine), in `ink` or `accent-text` on ground, or `on-accent` on an acid block; never in a state colour or cobalt. Icons, when added, should be geometric, built on a 24px grid with 2px strokes and square caps, monochrome in `ink` or the region's one signal colour.
