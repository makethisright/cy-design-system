Accent-ground surface: flips a region to full `accent` with `on-accent` ink, for posters, splash panels, hero cards and promo tiles.

**Consumer provides:** `children`; optional `as` (element), `className`, `style`.

- Inside it, the colour tokens are remapped locally: `bg`/`surface` become `accent`, `ink` becomes `on-accent`, `ink-muted` becomes `on-accent-muted`, `alert-text` becomes `on-accent-alert`, and every line, focus ring and accent text becomes `on-accent`. Every component works inside without changes.
- The look is monochrome on the accent: one ink for type, bars and rules. No second signal colour.
- Use at most one per screen for high-emphasis hero or splash regions.
- Build compositions from the decoration set: `Slug` at the top, `RuleStack` and `Registration` around a central figure, `SequenceLog` for texture copy, `TickStrip` as a footer edge.

Don't: put a primary button inside (it blends into the background; use a secondary button), or use it for full pages or long-form reading.
