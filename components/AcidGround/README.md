Acid-ground surface: flips a region to full `acid` with black ink, for posters, splash panels, hero cards and promo tiles.

**Consumer provides:** `children`; optional `as` (element), `className`, `style`.

- Inside it, the colour tokens are remapped locally: `bg`/`surface` become `acid`, `ink` becomes `on-acid`, `ink-muted` becomes `on-acid-muted`, and every line, focus ring and accent text becomes black. Every CyAc component works inside without changes.
- The look is monochrome on acid: black ink, black bars, black rules. No second signal colour; alerts drop to a deep crimson for contrast.
- Use it as a **hero moment**, at most one per screen. It is the loudest thing in the system.
- Build compositions from the decoration set: `Slug` at the top, `RuleStack` and `Registration` around a central figure, `SequenceLog` for texture copy, `TickStrip` as a footer edge, the `wordmark` style to sign off.

Don't: put an acid primary button inside (it disappears; use a secondary), use it for whole pages or long reading, or place it directly next to a `brand` green block.
