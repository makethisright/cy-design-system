Joins inputs, addons, buttons and menus edge to edge into one control. Also exports `Input` (a bare input) and `Addon` (a static label).

**Consumer provides:** `children`: any mix of `CyAc.Input`, `CyAc.Addon`, `Button`, `Menu`; optional `label` (accessible name for the group).

- Borders overlap by one hairline so the group reads as one frame; the focused input lifts above its neighbours so its focus border is whole.
- `Addon` is mono caps on `surface-raised`: units, protocols, currency (`HTTPS://`, `CR`, `MS`).
- Inputs inside a group have no visible label, so give each one an `aria-label` or label the group.
- Common combos: search input + button; addon + input + unit addon; menu + input (scope picker).

Don't: put more than one primary button in a group, or mix sizes inside one group.
