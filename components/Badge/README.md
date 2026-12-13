Short status marking in mono caps. Tones map to the signal colours, and every non-neutral tone carries a word.

**Consumer provides:** `tone`, optional `dot`, optional text (`children`). Without text, alert/caution/info tones print `ALERT`, `CAUTION`, `INFO`.

- **neutral**: outlined, for metadata (`REV.2`, `BETA`).
- **accent**: acid fill, for the one "new / live / selected" thing.
- **alert**, **caution**, **info**: pulse, caution and cyan fills with `on-signal` text.
- `dot` adds a status dot, mainly for live/online states.

Don't: rely on the tone colour without a word, or put more than one accent badge in a region.
