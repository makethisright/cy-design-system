Square-cornered two-state switch (`role="switch"`).

**Consumer provides:** optional `label`, `code`, `hint`, `checked` / `defaultChecked`, `onChange(checked, event)`, `disabled`, `compact`, `onLabel`, and `offLabel`.

- Always shows an explicit mono state word (`ON` / `OFF` by default) next to the switch or beneath the indicator block.
- `compact` renders a vertical tile with the mono label above a solid indicator block, suited to control banks and subsystem flags.
- Use `Toggle` for settings that apply immediately. Use `Checkbox` inside forms submitted with a button.

Don't: drop the state word or render a rounded pill switch.
