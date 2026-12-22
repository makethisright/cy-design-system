Joins inputs, addons, buttons and menus edge to edge into one control. Also exports `Input` (a bare input) and `Addon` (a static label).

**Consumer provides:** `children`: any mix of `Cy.Input`, `Cy.Addon`, `Button`, `Menu`; optional `label` (accessible name for the group).

- Adjacent borders overlap by 1px so the group forms one frame; the focused input raises its `z-index` so its focus ring is not clipped.
- `Addon` is mono caps on `surface-raised`: units, protocols, currency (`HTTPS://`, `CR`, `MS`).
- Inputs inside a group have no visible label, so give each one an `aria-label` or label the group.
- Common combos: search input + button; addon + input + unit addon; menu + input (scope picker).

Don't: put more than one primary button in a group, or mix sizes inside one group.
