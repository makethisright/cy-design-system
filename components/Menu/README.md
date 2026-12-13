Button-triggered dropdown. With `value` it becomes a single-choice picker (check mark on the current item); without it, an action menu.

**Consumer provides:** `items` (`{value, label, code?, danger?, disabled?}` or `{divider: true}`), `onSelect`, optional `value`, `label`, `placement`, `align`, `variant`, `size`.

- The trigger is a CyAc `Button` (ModeNine caps) with a chevron; items are Inter 13px for readability, with shortcut codes in mono.
- Keyboard: ↓/↑ on the trigger opens it and focuses the first/last item; arrows, Home/End move; Enter/Space choose; Esc closes and returns focus. Clicking outside closes it.
- `placement="top"` for anything anchored near the bottom of the screen (status bars, composers).
- `danger` items use `pulse-text`; put them last, after a divider.

Don't: put more than ~10 items in a menu, nest submenus, or use a menu for primary navigation.
