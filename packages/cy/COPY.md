# Copy

Rules for interface copy, CLI commands, status text, error messages, and documentation across `cy` and Cradle products. One word maps to one concept; do not use synonyms for variety.

## Voice

Write direct, factual English. State what the system did, what it needs, or what happens next.

- **Active voice, present tense.** Describe current behaviour in the present tense ("Deletes the snapshot", not "Will delete the snapshot"). Use the imperative for actions, buttons, commands, and steps.
- **No filler or false warmth.** Omit "please", "sorry", "oops", "uh oh", "successfully", "simply", "just", and exclamation marks.
  - Write `Project created.` instead of `Project created successfully!`
  - Write `Session expired. Sign in again.` instead of `Oops! Sorry, we couldn't verify your session.`
- **No anthropomorphism.** Software does not want, think, decide, or try. State the condition or mechanism ("Missing `name` field", not "The CLI wants a name").
- **State consequences directly.** Say what breaks, what stays open, and what must restart ("Open connections stay open.", "Cuts power; unsaved data is lost.", "Restart `web` to apply this change.").
- **One word per concept.** Once a verb or noun is assigned below, use it in CLI subcommands, UI buttons, menus, docs, and error messages.
- **Theme voice.** A theme may adjust register or markings (such as CyAc's terse labels), but must not introduce competing action verbs.

## Presence and absence

Show only what applies to the current system, tenant, and object. Absence of information is not an error and should not be filled with placeholder text.

- **Omit unavailable features.** When a plugin, capability, or option is not enabled in the current environment, hide its tabs, menu entries, sections, and controls. Do not render disabled stubs, greyed-out panels, or "Feature not enabled" banners.
- **Omit redundant pickers.** Do not render a selector when only one choice exists (such as a single tenant or a single theme).
- **Omit empty detail sections.** Inside an object's detail view, hide optional sections (such as metrics, units, routes, or problems) when there is nothing to show. Do not print `No data`, `None`, `N/A`, or empty tables.
- **Keep empty states for explicit views.** Use an empty-state message only when the user opens a dedicated collection view or runs a search (`This tenant has no secrets yet.`, `Nothing matches.`). Add an action only when the user can create the missing item there.
- **Distinguish empty from unknown.** When data is absent because it has not been collected yet rather than genuinely empty, state why (`Unknown. Declared credentials appear after the box's first start.`), never `None` or `0`.
- **Omit zero-count problem banners.** When there are no problems, render nothing rather than a banner saying "0 problems".

## Action verbs

Use the canonical verb for each operation. Do not mix synonyms across commands, buttons, or screens.

### Create and attach

| Verb | Use when | Do not use | Example |
| --- | --- | --- | --- |
| `create` | Bring a new managed resource into existence. Pair with `delete` (or `remove`). | `new`, `make`, `generate` | `cradle token create`, `Create box` |
| `init` | Initialise a local workspace or config file in the current directory. | `create`, `setup`, `bootstrap` | `cradle init` |
| `add` | Attach an existing item or rule to a collection or parent without creating the item itself. Pair with `remove`. | `create`, `insert`, `append` | `cradle grant add`, `Add route` |

`new` is an adjective only ("New release available"), never a command, menu label, or action verb. Do not mix `new`, `create`, `make`, and `add` across commands or between a CLI and its UI.

### Destroy and detach

| Verb | Use when | Do not use | Example |
| --- | --- | --- | --- |
| `delete` | Permanently destroy a resource and its backing data. Pair with `create`. | `destroy`, `erase`, `purge` (as command) | `Delete token` |
| `remove` | Detach an item from a parent, or remove a resource while keeping its backing data unless `--purge` is passed. Pair with `add` (or `create` when non-destructive by default). | `drop`, `unlink` | `cradle rm web`, `Remove route` |
| `clear` | Empty the contents of a container, filter, search field, or log without deleting the container. | `empty`, `wipe`, `reset` | `Clear filters`, `Clear log` |
| `prune` | Destroy unreferenced or expired cached artefacts (such as unused images). | `gc`, `clean`, `sweep` | `cradle prune` |

Reserve `kill` for forcefully cutting power or terminating a running process (`cradle kill web`: cuts power, unsaved data is lost), distinct from graceful `stop`.

### Read and inspect

| Verb | Use when | Do not use | Example |
| --- | --- | --- | --- |
| `list` | Return multiple items in a collection. | `ls` (as canonical name), `all`, `enum` | `cradle project list` |
| `show` | Display full details of one item for human reading. | `describe`, `inspect`, `view` | `cradle project show <id>` |
| `get` | Read a single raw key or config value. Pair with `set`. | `fetch`, `read` | `cradle config get <key>` |

In UI headings, prefer the plural noun (`Projects`) over "List of projects".

### Modify

| Verb | Use when | Do not use | Example |
| --- | --- | --- | --- |
| `edit` | Open an item for freeform changes in a form, modal, or `$EDITOR`. | `modify`, `alter`, `change` | `Edit box` |
| `set` / `unset` | Assign or clear a named key, setting, secret, or credential. Pair with `get` or `show`. | `assign`, `configure`, `store` | `cradle secret set <name>` |
| `replace` | Overwrite an existing value (such as a secret or credential) where accidental overwrite must be explicit. | `overwrite`, `re-set` | `Replace secret` |
| `override` | Set a narrower-scope value (such as one box) over an inherited default (such as a tenant). | `shadow`, `specialise` | `Override credential` |
| `update` | Replace an existing resource or package with a newer version or payload. | `upgrade` (unless major version), `patch` | `cradle update`, `Update role` |
| `rename` | Change only an item's name. | `move`, `retitle` | `Rename branch` |

### Domain pairs

When a product defines domain-specific paired operations, use the exact same pair in the CLI, API, and UI. Do not translate one side into a synonym in the UI.

| Pair | Use when | Do not mix with |
| --- | --- | --- |
| `attach` / `detach` | Connect or disconnect a network or service route. | `bind`, `link`, `connect` |
| `expose` / `unexpose` | Publish or stop publishing a port on an endpoint. | `publish`, `open`, `hide` |
| `allow` / `deny` | Permit or block traffic in a policy rule. | `accept`, `reject`, `block` |
| `approve` / `deny` | Decide on a pending access request. | `accept`, `reject`, `decline` |
| `expire` | End a token's validity immediately or after a duration while keeping it listed. | `revoke` (if it stays listed), `disable` |

### Lifecycle and execution

| Verb | Use when | Do not use | Example |
| --- | --- | --- | --- |
| `start` / `stop` | Begin or halt a long-running service, daemon, or process. | `launch`, `boot`, `halt` | `cradle server start` |
| `run` | Execute a one-shot command, job, or script to completion. | `exec`, `execute`, `invoke` | `cradle run <task>` |
| `open` / `close` | Reveal or dismiss a view, panel, file, or dialog. | `dismiss`, `hide` (for modals) | `Close panel` |
| `enable` / `disable` | Turn a feature, flag, or integration on or off. | `activate`, `deactivate`, `toggle` | `cradle flag enable <name>` |
| `pause` / `resume` | Temporarily halt and continue an in-progress operation. | `suspend`, `unpause`, `continue` | `Pause sync` |
| `cancel` | Stop an in-progress action or dismiss a form without saving. | `abort`, `discard` (on modal close) | `Cancel` |
| `retry` | Attempt a failed operation again with the same inputs. | `try again`, `rerun` | `Retry` |

### Persist and undo

| Verb | Use when | Do not use | Example |
| --- | --- | --- | --- |
| `save` | Persist edited fields. | `submit`, `ok`, `done` | `Save changes` |
| `apply` | Commit staged settings or a diff that takes effect immediately. | `commit`, `accept` | `Apply` |
| `reset` | Return settings or state to defaults. | `clear`, `restore` | `Reset to defaults` |
| `revert` | Undo a specific change or return to a named previous version. | `rollback`, `undo` (for versioned state) | `Revert commit` |
| `restore` | Bring back an archived or soft-deleted item. | `undelete`, `recover` | `Restore project` |

Prefer the specific verb over `confirm` in dialogs (`Delete project`, not `Confirm`).

### Copy and transfer

| Verb | Use when | Do not use | Example |
| --- | --- | --- | --- |
| `copy` | Put text or a value on the clipboard. | `yank`, `clip` | `Copy token` |
| `duplicate` | Create an independent copy of a resource. | `clone` (except git), `copy` | `Duplicate template` |
| `move` | Change an item's parent or location. | `relocate`, `transfer` | `Move to archive` |
| `import` / `export` | Bring data into or out of the system in an external format. | `load`, `dump` | `Export CSV` |
| `upload` / `download` | Transfer a file to or from a remote host. | `send`, `pull` | `Download log` |
| `refresh` | Fetch the latest state from the source without changing local data. | `reload` | `Refresh` |
| `sync` | Reconcile state in both directions. | `refresh` | `Sync workspace` |

### Authentication

Use `sign in` and `sign out` in UI copy and documentation (two words as a verb: "Sign in to Cradle"; hyphenated as a modifier: "sign-in link"). Do not use `log in`, `login`, `log out`, or `logout` in UI text.

CLI subcommands may use `login` and `logout` (`cradle login`, `cradle logout`) as single-word commands, with "Sign in" and "Sign out" in their help text.

## CLI conventions

- **Command grammar.** Use `<noun> <verb>` for resource management (`cradle network create`, `cradle network list`, `cradle network show <id>`, `cradle network remove <id>`). When a CLI has one primary resource (such as boxes in `cradle`), its verbs may sit at the top level alongside global operations (`cradle start`, `cradle stop`, `cradle exec`, `cradle login`).
- **One verb style across the CLI.** Pick either full English verbs (`list`, `remove`) or short Unix verbs (`ls`, `rm`) and apply that choice to every resource group. Do not mix `new`, `create`, and `add` for the same kind of operation, and do not mix noun-only subcommands (`routes`, `rules`) with verb subcommands unless the group is explicitly a read-only view.
- **Canonical names only.** List only the canonical verb in `--help`. If short aliases exist for interactive use, mark them explicitly as aliases and do not use them in examples or docs.
- **Flags.**
  - Use lowercase `kebab-case` (`--dry-run`, `--output-format`).
  - Boolean flags must default to `false` and name the enabled state (`--force`, `--quiet`, `--json`). Use `--no-<flag>` only to invert a flag that defaults to `true` (`--no-colour`). Never write double negatives (`--no-skip-verify`).
  - Keep global flag names identical across all commands: `--help` (`-h`), `--version` (`-V`), `--json`, `--quiet` (`-q`), `--verbose` (`-v`), `--yes` (`-y`), `--dry-run`, `--force` (`-f`), `--output` (`-o`).
- **Help text.**
  - Command summaries are one line, imperative, sentence case, without a trailing full stop (`Create a project`).
  - Flag descriptions start with an imperative verb or plain noun phrase, without a trailing full stop. Put defaults in parentheses at the end (`Output format: text or json (default: text)`).
  - Write required placeholders in `<angle-brackets>` and optional ones in `[square-brackets]`, using `kebab-case` (`<project-id>`, `[path]`).
- **Streams and exit codes.**
  - Write primary results and machine-readable output to `stdout`.
  - Write progress, warnings, prompts, and errors to `stderr`.
  - Print the minimal fact on success (such as the created ID or path), or nothing when silent. Do not print decorative banners or "Done!" to `stdout`.
  - Exit `0` on success, `1` on runtime error, and `2` on invalid arguments or usage.

## Interface copy

- **Buttons ([Button](components/Button/README.md)).** Use 1–3 words, imperative verb first (`Create project`, `Save`, `Delete token`). Never use vague labels (`OK`, `Yes`, `No`, `Submit`, `Click here`). Write source strings in sentence case and let CSS apply uppercase in `font-display`, so screen readers do not spell words out as acronyms.
- **Labels ([Field](components/Field/README.md), [Select](components/Select/README.md), [Table](components/Table/README.md)).** Use short nouns without colons or trailing punctuation (`Project name`, `Region`, `Timeout`). Put units or limits in the `code` slot (`MS`, `MAX 64`), not in the label.
- **Placeholders.** Show an example value (`prod-eu-west`), not instructions or a repeat of the label. Never hide a label in a placeholder.
- **Confirmations ([Modal](components/Modal/README.md)).**
  - Title states the action and target (`Delete project "staging"?`).
  - Body states the exact consequence in 1–2 sentences ("Deletes the project, its 4 environments, and all stored secrets. This cannot be undone.").
  - Primary button repeats the specific verb (`Delete project`), with `variant="danger"` when destructive. Give `Cancel` `data-autofocus`.
- **Empty states.** Follow [Presence and absence](#presence-and-absence): omit empty detail sections and unavailable features; in explicit list or search views, state what is absent in one plain sentence (`This tenant has no secrets yet.`, `Nothing matches.`) without jokes or filler.
- **Tooltips and hints.** Add facts the label does not already state. Never repeat the button text in a tooltip.
- **Status words ([Badge](components/Badge/README.md), [ToolCall](components/ToolCall/README.md), [Panel](components/Panel/README.md), [SequenceLog](components/SequenceLog/README.md)).**
  - Use a fixed set: `OK`, `RUNNING`, `PENDING`, `PAUSED`, `DONE`, `FAILED`, `OFFLINE`, `ONLINE`, `INFO`, `CAUTION`, `ALERT`.
  - Always pair state colour with a word or glyph; never rely on colour alone.
  - Keep [Toggle](components/Toggle/README.md) state labels as `ON` and `OFF`.

## Errors and notices

- **Error structure.** State what failed, why (when known), and what to do next (when actionable). Keep to 1–2 sentences.
  - Good: `Cannot delete project "staging": 2 active deployments remain. Stop them first or pass --force.`
  - Bad: `Error: Failed to delete project. Something went wrong.`
- **Inline field errors ([Field](components/Field/README.md)).** State the broken rule rather than calling input "invalid" (`Must be 3–64 lowercase letters, digits, or hyphens`, not `Invalid name`). `Field` prepends `ALERT /`; do not repeat `Error:` or `ALERT` in the message.
- **Do not blame the user.** Write `Port 8080 is already in use.` instead of `You entered an unavailable port.`
- **Severity ([Notice](components/Notice/README.md)).**
  - `note`: optional supplementary context.
  - `info`: factual prerequisite, version requirement, or reference.
  - `caution`: edge case or behaviour to watch for.
  - `alert`: error, failure, or breaking change.
  - `hazard`: irreversible action or data loss.

## Mechanics

- **Spelling.** Pick one English dialect per product and use it consistently across CLI, UI, and docs (`cy-design-system` uses British English: `colour`, `behaviour`, `cancelled`, `centre`; `cradle` uses American English: `color`, `behavior`, `canceled`, `center`). Keep literal code identifiers, CSS properties, and external API names as defined by the language or API.
- **Casing.**
  - Use sentence case for headings, labels, menu items, notices, and help text (`Create a project`, `Token expiry`).
  - Let CSS uppercase `font-display` elements; write normal casing in source strings.
  - Keep exact casing for code identifiers, tool names, environment variables, and filenames (`read_file`, `tokens.json`, `CRADLE_TOKEN`).
- **Punctuation.**
  - Use full stops at the end of complete sentences. Omit them on headings, labels, buttons, single-clause tooltips, CLI help summaries, and table cells that are fragments.
  - Do not use exclamation marks.
  - Write `and` instead of `&` in prose and UI copy, except in proper names or tight markings.
  - Use `/` in category-to-value markings (`ALERT / TIMEOUT`, `ACCESS / RESTRICTED`) and `·` between peer items (`SECTOR 04 · LOWER`, `42 MS · 200 OK`).
  - Use the single character `…` (not `...`) for truncation or in-progress states (`Loading…`).
- **Numbers, dates, and units.**
  - Use digits for all counts, measurements, and limits (`3 retries`, `0 errors`, `24 h`).
  - Zero-pad fixed-width readouts (`07`, `0412.88`, `00:14:32`).
  - Use ISO 8601 (`2027-01-01`, `17:47:48Z`) in logs, CLI output, and technical tables. In prose, write `1 Jan 2027` without ordinals.
  - Put a space between a number and its unit (`400 ms`, `12 KB`), except `%` (`84%`) and CSS literals (`16px`).

## Documentation and prose

- **Start with the content.** Open each page or section with what the thing is or does, not with framing or a count of items that follow.
- **Short sentences.** Keep descriptive prose to one topic per sentence and at most 25 words. Keep procedural steps to one imperative instruction per sentence and at most 20 words.
- **Plain words.** Prefer `use` over `leverage`, `list` over `enumerate`, `about` over `regarding`, `before` over `prior to`, and `if` over `in the event that`. Keep exact technical nouns when precision matters.
- **Normative rules.** Use RFC 2119 verbs (`must`, `must not`, `should`, `should not`, `may`) for requirements.
- **Emphasis.** Bold field names, values, and counts for scanning. Do not bold opinions or arguments.
- **Headings.** Do not prefix headings with numbers.

## Word list

| Use | Avoid | Notes |
| --- | --- | --- |
| `create` | `new` (verb), `make`, `gen` | New managed resource |
| `delete` | `destroy`, `erase`, `purge` (verb) | Permanent destruction |
| `remove` | `unlink`, `detach` (for lists), `drop` | Detach, or remove while keeping data (`--purge` to destroy) |
| `show` | `describe`, `inspect`, `view` | Single-item detail |
| `list` | `enum`, `all` | Collection output (or `ls` consistently across a CLI) |
| `edit` | `modify`, `alter` | Open for user changes |
| `set` / `unset` | `assign`, `configure`, `store` | Single key, secret, or credential |
| `replace` | `overwrite` | Explicit overwrite of an existing secret or credential |
| `allow` / `deny` | `accept`, `reject`, `block` | Policy rules and access decisions (keep CLI and UI identical) |
| `cancel` | `abort`, `nevermind` | Stop or dismiss without saving |
| `sign in` / `sign out` | `log in`, `log out` | UI and docs (`login` / `logout` allowed as CLI subcommands) |
| `select` | `choose`, `pick` | UI controls and options |
| `cannot` | `unable to` | Shorter and direct |
| `use` | `leverage`, `utilize` | Plain word |
| `before` / `after` | `prior to`, `subsequent to` | Plain word |
| *(omit section)* | `No data`, `N/A`, `None` | Absent feature or empty detail section |
| `Project created.` | `Project created successfully!` | Fact without filler or `!` |
