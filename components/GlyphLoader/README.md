Pixel-glyph loader: a 17×17 cell glyph that morphs from mask to mask, one ring at a time outward from the centre, with each cell flashing acid as the wavefront passes.

**Consumer provides:** optional `label` (default `Syncing`; `""` hides it), `pitch` (cell size in px, default 6) and `masks` (default: the three CyAc glyphs below).

## Motion

- **Sequence:** a new morph starts every 2450ms. After the last mask, every lit cell drops to ghost in 100ms and disappears; after 700ms of blank it rebuilds from empty.
- **Wave:** a cell's trigger time is its Euclidean distance from the centre cell (8, 8) × 130ms, so the front is round. Bigger masks take longer to settle.
- **Cells in the next mask** flash `acid-text`: a 130ms linear rise, then a 370ms ease-out decay (`1 − (1 − u)^1.6`) to `line-strong`. Cells that stay on flash too.
- **Cells being added** fade in as `surface-raised` ghosts 500ms before their flash.
- **Cells being removed** drop to ghost 270ms behind the front, hold for 400ms, then fade out over 200ms.
- **Strays on a build from empty:** about nine mirrored pairs of ghost cells appear just outside the glyph (r ≈ 8.5–10), brighten from 20% to full ghost over 250ms, and step outward one cell every 85–120ms until they switch off at r ≈ 11–12. Later morphs only get near-invisible flecks (12% ghost) at the wavefront.
- **Reduced motion:** the last mask is drawn once, settled, with no animation.
- Announces politely via `role="status"`. Cells are square (`radius-0`), 84% of the pitch.

## Authoring masks: leave negative space

A mask reads as a glyph only if the empty space carries the shape. Density is not the issue: a 17×17 mask can fill 30% of its cells and still work. What matters is where the empty cells sit.

- **Open, not enclosed.** At most ~15% of the empty cells inside the mask's bounding box may be sealed off from the outside. Every other empty cell needs a 4-connected path to the edge. The reference loader in the source material measures 13% and 4% on its medium and large states. Pictorial masks (a face, an outline with a filled interior) land at 20–50% and read as clip art.
- **Deep channels.** Empty channels from the edge should reach at least half the glyph's radius toward the centre. The CyAc glyphs reach 9–10 cells.
- **Dense spine, sparse limbs.** Mass belongs in a vertical spine through the centre column (alternating `###` and `#.#` rows). Limbs are one cell wide, run straight or diagonal, and never form 2×2 solid blocks.
- **Mirror-symmetric**, centred on cell (8, 8), and **growing**: each mask's farthest cell should sit farther out than the previous mask's, so every morph pushes the wave further.
- No outlines around regions, no recognisable pictures. The glyph is a signal, not an illustration.

| CyAc glyph | Cells | Bounding box | Farthest cell | Enclosed empty | Deepest channel |
| --- | --- | --- | --- | --- | --- |
| 1 · Mast | 25 | 9 × 11 | 5.0 | 14% | 4 |
| 2 · Array | 53 | 13 × 16 | 8.0 | 2% | 9 |
| 3 · Burst | 86 | 17 × 17 | 11.3 | 2% | 10 |

The source's own masks are in the `Reference` asset group (`assets/Reference/masks.json`), for comparison only.

Don't: colour a glyph by state, run it next to the capsule `Loader`, put it on an `AcidGround` (the flash disappears), or use it for waits under ~1s. A wait that short never gets past the first mask.

## Source

The timings above come from a frame-by-frame teardown of the source capture: `reference/glyph-teardown/index.html` (open it locally; it has a live prototype, per-cell envelope data and the frame strips). CyAc differs in three places: square cells (`radius-0`, since GlyphLoader isn't on the list of components allowed to round) at 84% of the pitch instead of rounded cells at ~86%, its own masks instead of the source's, and strays that stop at r ≈ 11–12 so they stay inside the canvas's 4-cell halo.
