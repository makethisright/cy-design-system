One tool invocation: tool name in mono, a one-line summary, a status word, and expandable input and output.

**Consumer provides:** `name`, optional `summary`, `status`, `duration`, `input`, `output`, `defaultOpen`.

- Status is always a word: `RUNNING` (with stepping pills), `DONE` in `accent-text`, `FAILED` in `alert-text`. Failed calls also get a 4px alert leading edge.
- `name` keeps its real casing (`read_file`, not `READ_FILE`), because people copy it.
- `summary` should be the one argument a person cares about: a path, a query, a URL. It truncates.
- Objects in `input`/`output` are pretty-printed JSON in a scrollable mono block capped at 240px.
- Several calls in a row stack with `space-2` between them.

Don't: open every call by default, or hide failures inside a collapsed block without the status word.
