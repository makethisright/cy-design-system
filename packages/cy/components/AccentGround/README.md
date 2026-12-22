Accent-ground surface: flips a region to full `accent` with `on-accent` ink, for posters, splash panels, hero cards and promo tiles.

**Consumer provides:** `children`; optional `as` (element), `className`, `style`.

- Inside it, the colour tokens are remapped locally: `bg`/`surface` become `accent`, `ink` becomes `on-accent`, `ink-muted` becomes `on-accent-muted`, `alert-text` becomes `on-accent-alert`, and every line, focus ring and accent text becomes `on-accent`. Every component works inside without changes.
- The look is monochrome on the accent: one ink for type, bars and rules. No second signal colour.
- Use it as a **hero moment**, at most one per screen. It is the loudest thing in the system.
- Build compositions from the decoration set: `Slug` at the top, `RuleStack` and `Registration` around a central figure, `SequenceLog` for texture copy, `TickStrip` as a footer edge.

Don't: put a primary button inside (it disappears; use a secondary), or use it for whole pages or long reading.
