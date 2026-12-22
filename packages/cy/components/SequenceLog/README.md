Terminal-style sequence log: a bracketed tag, rows of `LABEL . . . STATUS` with dot leaders, and a summary line. Works as live status or as graphic texture copy.

**Consumer provides:** `lines` (`{label, status?, value?, sub?}`; `status` is `ok` (default), `fail` or `wait`; `value` overrides the status word, e.g. `098%`; `status: null` for a heading row with no leader; `sub` indents), optional `tag` (rendered `[TAG]`) and `footer`.

- Mono caps 11px. Statuses are words (`OK`, `FAIL`, `--`), never colour alone; `fail` adds `alert-text`.
- Keep lines short (under ~32 characters) so the leaders have room.
- As decoration, keep the copy plausible and on-voice: procedural, terse, zero-padded numbers.

Don't: use it for long logs (use a `CodeBlock` with `language="text"`), or invent alarming failures for texture.
