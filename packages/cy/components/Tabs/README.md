Horizontal tab list in display caps with zero-padded mono indexes; the selected tab gets a 2px `accent-text` underline.

**Consumer provides:** `items` (`{value, label}`), and either `value` + `onChange` (controlled) or `defaultValue`. Tabs renders the tab strip only; render the matching panel yourself and give it `role="tabpanel"`.

- Keyboard: ←/→ move and select, Home/End jump. Only the selected tab is in the tab order.
- Indexes (`01`, `02`…) are on by default; turn them off with `indexed={false}` in tight spaces.
- Use 2–6 tabs. For more sections, use a navigation component.

Don't: use accent fills for the selected tab, or mix icon-only and text tabs.
