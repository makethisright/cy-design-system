Grid loader: nine square cells that grow into place one by one, flash together, then switch off in the same order.

**Consumer provides:** optional `label` (default `Syncing`; `""` hides it) and `cell` (cell size in px, default 10).

## Motion

One cycle is 2750ms.

| Phase | Time | What happens |
| --- | --- | --- |
| Fill | 0–1800ms | One cell every 200ms, left to right, top to bottom |
| Flash | 1800–2000ms | All nine at full `accent-text` |
| Clear | 2000–2400ms | One cell off every 50ms, same order |
| Blank | 2400–2750ms | Empty |

- **Fill:** a 12% ghost marks the cell's place. The fill scales from zero to full height over 200ms, linear, from an origin half a cell below the cell. Its opacity reaches 57% in the first 50ms and stays there until the flash.
- **Everything else is a hard step.**
- **Reduced motion:** all nine cells on, no animation.
- Announces politely via `role="status"`. Cells are square (`radius-0`), the gap is 0.4 of a cell.

Leave half a cell free below the grid: the bottom row grows from there.

Don't: use it for progress (the fill is a fixed loop), or next to another loader.

The motion was measured frame by frame from a reference loader.
