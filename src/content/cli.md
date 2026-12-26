# CLI Reference

`facet` manages declared agent components. Resolution, installation, state, and recovery operations
use `KagomeCore`, `KagomeSkills`, and `KagomeInstructions`. Combined lifecycle, content audit,
component inspection, import, host plugin synchronization, skill governance, and MCP tests use
`KagomeUpdates`. `KagomeManifest` owns declaration parsing and editing, and the manifest dump
contract.

## Commands

Each command's `--help` describes its arguments and options. The root `--help` groups commands by
purpose. Groups open help by default. `facet usage` and `facet credentials cli alias` run their
default subcommands and accept those subcommands' options.

`facet --version` prints `facet X.Y.Z`. It is available on the root command, and the executable
version lives in `Sources/CLI/EntryPoint.swift`.

### Workspace

```text
facet install [--scope project|user] [--pure] [--offline] [--sync-plugins] [--dry-run | --check] [--skip-toolchains | --toolchains-only] [--install-toolchains] [--json] [--binding NAME=ENV_VAR]
facet update [--scope project|user] [--apply | --json] [--binding NAME=ENV_VAR] [--replace] [--changing-access]
facet explain [--root <dir>] [--pure] [--json]
facet doctor [--scope project|user] [--agent <agent>…] [--root <dir>…] [--pure] [--ci] [--probe <absolute-path>]… [--require-organization-policy] [--json]
facet doctor --source <selector> [--scope project|user] [--validate] [--json]
facet doctor --host <host[:port]> [--json]
facet toolchain list [--scope project|user] [--pure] [--json]
facet toolchain trust [--apply [--reviewed-digest <digest>]] [--json]
facet toolchain untrust [--json]
facet audit [--scope project|user] [--file <path> | --agent <agent>…] [--ci] [--format markdown|json|sarif]
facet audit --file <path> --strip [--scope project|user] [--apply]
facet manifest [inspect] [--scope project|user] [--json]
facet manifest migrate [--scope project|user] [--dry-run] [--json]
facet lifecycle list [--scope project|user] [--json]
facet lifecycle validate [--scope project|user] [--json]
facet lifecycle init [--scope project|user] [--force] [--apply [--reviewed-digest <digest> [--reviewed-original-digest <digest>]]] [--json]
facet lifecycle test [<event>] [--scope project|user] [--execute] [--json]
facet lifecycle trust [--apply [--reviewed-digest <digest> --reviewed-root <id> --reviewed-revision <revision>]] [--json]
facet lifecycle untrust [<path> | --root-id <id>] [--json]
facet lifecycle trusted [--json]
```

### Components

```text
facet skill add <source> [names… | --all] [--scope project|user] [--local] [--agent <agent>…] [--mode link|copy|edit] [--path <dir>] [--full-depth] [requirement options]
facet skill list [source] [--json]
facet skill remove <names…> [--scope project|user] [--local] [--agent <agent>…]
facet skill update [names…] [--apply | --json]
facet skill init [name]
facet instruction add <source|.> [names…] [--replace]
facet instruction list [source|.] [--json]
facet instruction remove <names…>
facet instruction update [--apply [--replace] | --json]
facet instruction init <name>
facet instruction export [--root <dir>…] [--json]
facet instruction render chatgpt <prompt>
facet mcp search [<query>] [--registry <url>] [--token-env <variable>] [--scope project|user] [--limit <count>] [--cursor <cursor>] [--all-versions] [--json]
facet mcp show <server> [--server-version <version>] [--registry <url>] [--token-env <variable>] [--scope project|user] [--json]
facet mcp add <server> --name <name> --agent <client>… [--choice <number>] [--server-version <version>] [--registry <url>] [--token-env <variable>] [--input INPUT=ENV_VAR] [--package-command <command>] [--scope project|user] [--apply | --json] [component write options]
facet mcp test <name> [--kind mcpServer] [--identity <id>] [--occurrence <id>] [--binding NAME=ENV_VAR] [--json] [--scope project|user]
facet plugin list [--scope project|user] [--agent <agent>…] [--pure] [--declared-only] [--json]
facet plugin add (<pluginId> | --source <alias|.> --path <path>) --agent <agent>… [--name <name>] [--marketplace <location>] [--claude-scope user|project|local] [--disabled] [--scope project|user] [--local] [--no-sync] [--dry-run] [--json]
facet plugin remove <name|pluginId> [--agent <agent>…] [--disable | --uninstall] [--scope project|user] [--local] [--dry-run] [--json]
facet plugin sync [--scope project|user] [--agent <agent>…] [--pure] [--offline] [--apply] [--json]
facet component list [<source> --group <group> [--alias <alias>] [--path <dir>] [requirement options]] [--json] [--scope project|user]
facet component add-group <source> --group <group> [--alias <alias>] [--path <dir>] [requirement options] [--scope project|user] [component write options]
facet component remove <name> [--kind <kind>] [--identity <id>] [--occurrence <id>] [--agent <agent>] [--scope project|user] [component write options]
facet component inventory [--format cyclonedx|spdx] [--scope project|user]
facet component import <document> --format <profile> [--root <directory>] [--select <member>…] [--apply | --json] [--scope project|user] [component write options]
facet component export-patch [--scope project|user] [--dry-run] [(-o | --out) <directory>] [--json]
```

Component write options are `--replace`, `--changing-access` and repeatable
`--binding NAME=ENV_VAR`. See [shared options](#shared-options) for skill and instruction command
options.

### Packages

```text
facet package install <package> <catalog> [release] [hosted access] [--alias <name>] (--agent <agent>… [--component <entry-id>… | --member <member>…] | --metadata-only) [--replace] [--binding NAME=ENV_VAR] [--lock-only] [--json | --apply] [--scope <scope>]
facet package upgrade <dependency> [release] [hosted access] [--agent <agent>… --member <member>…] [--binding NAME=ENV_VAR] [--lock-only] [--json | --apply] [--scope <scope>]
facet package remove <dependency> [hosted access] [--binding NAME=ENV_VAR] [--lock-only] [--json | --apply] [--scope <scope>]
facet package list [--scope <scope>]
facet package outdated [<dependency>] [hosted access] [--scope <scope>]
facet package resolve [<package> <catalog> [release] [--alias <name>]] [hosted access] [--json] [--scope <scope>]
facet package deps [--scope <scope>]
facet package why <package> [--scope <scope>]
facet package lock [hosted access] [--json | --apply] [--scope <scope>]
facet package deploy [--replace] [--binding NAME=ENV_VAR] [--json | --apply] [--scope <scope>]

facet package catalog add <name> <origin> [--scope <scope>]
facet package catalog list [--scope <scope>]
facet package catalog remove <name> [--scope <scope>]
facet package catalog search [<query>] <catalog> [hosted access] [--scope <scope>]
facet package catalog verify <catalog> [hosted access] [--scope <scope>]
facet package catalog publish <file> (--directory <directory> | --catalog <name>) [--summary <text>] [--scope <scope>]
facet package catalog stage <file> --directory <directory> [--summary <text>]

facet package bundle init <directory> --name <package> --package-version <version>
facet package bundle pack [--output <file> | --publish-to <directory>] [--reviewed-digest <digest>]
facet package bundle inspect <file>
facet package bundle import <file> --agent <agent>… [--component <entry-id>…] [--replace] [--binding NAME=ENV_VAR] [--scope <scope>] [--json | --apply]
facet package bundle export <file> --name <package> --package-version <version> --component <identity>… [--dependency <package-requirement>]… [--scope <scope>]
facet package bundle export-plugin --target <client> [--marketplace <name> --category <category>] [--output <directory>] [--reviewed-digest <digest>]
```

- `<origin>` selects `--directory <path>`, `--index <https-url>` or
  `--git <repository> [--ref <ref>] [--subpath <path>]`.
- `<catalog>` selects `--catalog <name>` or one explicit `<origin>`.
- `[release]` selects `--package-version <version>` or `--requirement <expression>`.
- `[hosted access]` accepts repeatable `--token-env NAME=VARIABLE` and
  `--download-origin <https-url>`.

### Maintenance & Policy

```text
facet cache info [--json]
facet cache clean [--apply] [--json]
facet cache prune [--days <nonnegative-days>] [--apply] [--json]
facet policy source show [--scope project|user] [--json]
facet policy source set <file> [--scope project|user] [--apply]
facet policy status [--scope project|user] [--json]
```

### Provider Accounts

```text
facet credentials status [provider] [--domain cli|app] [--json]
facet credentials doctor [provider] [--json]
facet credentials cli login <provider> <profile> [--json]
facet credentials cli exec <provider> <profile> [--workdir <dir>] [--dry-run] [--json] -- <command...>
facet credentials cli remove <provider> <profile> --yes [--json]
facet credentials cli alias [list] [--json]
facet credentials cli alias init <bash|zsh>
facet credentials cli alias sync [--json]
facet credentials cli alias resolve <alias> [--json]
facet credentials app save <provider> <profile> [--force] [--hint <text>] [--json]
facet credentials app use <provider> <profile> [--reload] [--json]
facet credentials app rollback <provider> [--reload] [--json]
facet credentials app restore <provider> [--reload] [--json]
facet credentials app remove <provider> <profile> --yes [--json]
facet usage [show] [provider] [--profile <name>] [--domain cli|app] [--cached | --latest] [--json]
facet usage ingest <provider> <profile> [--domain cli|app] [--json]
```

## Shared Options

| Option                     | Meaning                                                                                                                                                                                                                               | Commands                                                                                                                                 |
| -------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| `--scope project\|user`    | Select the project or user declaration. Default: project.                                                                                                                                                                             | Commands with a scope option. Lifecycle trust commands use the current project or the user trust store.                                  |
| `--agent <agent>`          | Agent to install for: codex, claude-code, cursor, gemini-cli, opencode, or antigravity. Repeat for several. Default: the agents already recorded for this skill or source, else the declaration's agents, else codex and claude-code. | `skill add`                                                                                                                              |
| `--agent <agent>`          | Limit to this agent: codex, claude-code, cursor, gemini-cli, opencode, or antigravity. Repeat for several. Default: all recipients.                                                                                                   | `skill list`, `skill remove`, `doctor`                                                                                                   |
| `--agent <agent>`          | Select `codex`, `claude-code`, `cursor`, `gemini-cli`, or `antigravity`. Add requires one host for marketplace plugins and one or more for bundles. Remove defaults to all hosts in the declaration.                                  | All `plugin` commands                                                                                                                    |
| `--agent <agent>`          | Select instruction recipients. `add` can select Antigravity rules for specific sections. `remove` and `update` set the scope's instruction recipient list. Repeat for several.                                                        | `instruction add`, `instruction remove`, `instruction update`                                                                            |
| `--path <subdir>`          | Search this subdirectory of the source.                                                                                                                                                                                               | Both kinds' `add` and `list <source>`                                                                                                    |
| `--full-depth`             | Discover recursively beyond conventional skill directories                                                                                                                                                                            | `skill add`, `skill list <source>`                                                                                                       |
| `--mode link\|copy\|edit`  | How to install: link (default), copy, or edit (a live link to a local source).                                                                                                                                                        | `skill add`                                                                                                                              |
| `--pure`                   | Ignore personal profiles and the local overlay. Has no effect in user scope.                                                                                                                                                          | `explain`, `install`, workspace `doctor`, `toolchain list`, `plugin list`, `plugin sync`                                                 |
| `--offline`                | Use local or cached content for acquisition and skip host commands that require remote content.                                                                                                                                       | `install`, `plugin sync`                                                                                                                 |
| `--local`                  | Edit the primary checkout's `facet.local.yaml`. Requires project scope.                                                                                                                                                               | `skill add`, `skill remove`, `plugin add`, `plugin remove`                                                                               |
| `--root <dir>`             | Inspect one project directory. Defaults to the current directory.                                                                                                                                                                     | `explain`                                                                                                                                |
| `--root <dir>…`            | Audit or map these project directories read-only. Repeat for several.                                                                                                                                                                 | `doctor`, `instruction export`                                                                                                           |
| `--replace`                | Take over target files that Facet did not generate.                                                                                                                                                                                   | `instruction add`, `instruction update --apply`                                                                                          |
| `--declared-only`          | Show only host plugins declared in the selected scope.                                                                                                                                                                                | `plugin list`                                                                                                                            |
| `--sync-plugins`           | Synchronize vendor plugins after static installation or include them in the preview.                                                                                                                                                  | `install`                                                                                                                                |
| `--dry-run`                | Preview plugin declaration changes without writing.                                                                                                                                                                                   | `manifest migrate`                                                                                                                       |
| `--dry-run`                | Preview locked restoration and stale deployment cleanup.                                                                                                                                                                              | `install`                                                                                                                                |
| `--check`                  | Compare workspace state against the lockfile in read-only mode. Exit 0 if converged or 1 on drift, pending work, or blockers.                                                                                                         | `install`                                                                                                                                |
| `--skip-toolchains`        | Skip toolchain provisioning. Fail if an active asset declares a `requires` dependency on a missing or unverified toolchain.                                                                                                           | `install`                                                                                                                                |
| `--toolchains-only`        | Select toolchains without restoring assets.                                                                                                                                                                                           | `install`                                                                                                                                |
| `--install-toolchains`     | Install missing or drifted managed project toolchain binaries with one-time authorization. Use `facet toolchain trust --apply` to grant persistent trust.                                                                             | `install`                                                                                                                                |
| `--probe <absolute-path>`  | Request a known client's version. Repeat for several paths.                                                                                                                                                                           | Workspace `doctor`                                                                                                                       |
| `--dry-run`                | Preview the declaration and any host changes without writing files or running host commands.                                                                                                                                          | `plugin add`, `plugin remove`                                                                                                            |
| `--no-sync`                | Write the declaration without synchronizing host state. Combine with `--dry-run` to preview only the declaration.                                                                                                                     | `plugin add`                                                                                                                             |
| `--disable`, `--uninstall` | Apply the selected host cleanup before changing the declaration. Choose at most one.                                                                                                                                                  | `plugin remove`                                                                                                                          |
| `--apply`                  | Synchronize declared host plugins and verify the resulting state.                                                                                                                                                                     | `plugin sync`                                                                                                                            |
| `--json`                   | Emit a versioned JSON report on stdout                                                                                                                                                                                                | Both kinds' `list`, `install`, `explain`, `doctor`, all update previews, all `plugin` subcommands, `instruction export`, and `manifest`. |

Skill and instruction recipients are `codex`, `claude-code`, `cursor`, `gemini-cli`, `opencode`, and
`antigravity`. ChatGPT is a named render target. Core also accepts `claude` and `gemini` as input
aliases. Output uses canonical IDs. On skill add, omitted recipients use the agents already recorded
for the skill or source, then declaration defaults (initially Codex and Claude Code). On skill list,
skill remove, and doctor, omission covers all recipients. Source listing shows available content
regardless of recipients. Doctor's agent filter limits skill installation and governance checks.
Skill source checks and instruction diagnostics cover the scope. Instruction targets can be shared
by several agents, and are audited as physical files.

Skill updates use declared paths, recipients, and modes. Instruction updates use declared paths and
section order; `instruction update --agent` previews replacement recipients and persists them only
with `--apply`. `instruction remove --agent` removes the named sections and sets recipients for the
remaining list; it does not remove only one agent's copy. Read commands do not accept instruction
recipient overrides. Installation restores recipients recorded in the lock. Top-level update and
install accept no recipient or mode override. `--path` always refers to source discovery, never a
project root; change directory for project operations or use doctor's `--root` for auditing.
Unsupported options are usage errors.

## Explain and Personal Declarations

Run `facet explain` in a project or `facet explain --root <dir>` from elsewhere to inspect effective
layers, personal overlays, profiles, and toolchains. Use `--json` for the structured report. The
output shows the checkout root, the primary root for a linked worktree, the repository manifest's
presence and the local overlay path and status. Use `facet explain --pure` to see only repository
declarations.

In a Git checkout, the effective declaration combines `facet.yaml`, matching profiles from
`~/.config/kagome/facet.yaml` and the primary checkout's `facet.local.yaml`. See the
[personal declaration syntax](https://github.com/kagome-sh/core/blob/master/Documentation/Reference/Manifest.md#personal-declarations).
For example, this user manifest selects a profile when a matching remote and a Swift package
manifest are both present.

```yaml
version: 1
profiles:
  swift:
    when: { remote: ["**example.com/team/**"], has: [Package.swift] }
    components:
      - { kind: plugin, name: review, pluginId: review@work, agents: [cursor] }
```

Set `disableProfiles: [swift]` in the local overlay to skip that profile or `disableProfiles: ["*"]`
to skip all profiles. Matching still appears in the report for disabled profiles. A profile matches
if any clause matches. Within a clause all predicates must hold and a matching `not` group excludes
it. A remote match identifies the Git remote by name and normalized identity.

Components list their agents, owners (`repository`, `personal`, or both) and provenance (`repo`,
`profile:<name>`, `local`). Compatible declarations share ownership. A conflicting profile yields to
the repository (`deferredToRepo`) or local overlay (`overriddenByLocal`). Unresolved conflicts
between profiles or between local and repository declarations cause exit 1 after the report is
printed. Warnings alone exit 0.

`facet explain --json` emits version 1. `primaryRoot` is optional and `localOverlayStatus` is
`active`, `absent`, `ignored` or `invalid`. Each profile includes `name`, `matched`, `disabled` and
`clauses`. Each clause has a zero-based `index`, `matched` and `predicates`. Predicates report `key`
(including the `not.` prefix), `pattern`, `matched` and, when available, `value` and `remoteName`.
Each component has `kind`, `name`, `agents`, `provenance` and `owners`. Each toolchain has an ID,
provider, owner, provenance, status and trust. `disableToolchains` marks opt-outs as `disabled`. The
`resolution` field identifies overrides. Warnings and conflicts are arrays of messages.

Use `--local` on skill and plugin additions and removals to edit personal declarations. The command
prints the absolute path of the edited manifest. In a linked worktree the declaration lives in the
primary checkout and deployment runs in the current checkout. These are separate operations, so the
declaration can remain after a deployment failure. The repository manifest and lock stay unchanged.
A verified Git checkout is required. Combining `--local` with `--scope user` exits 64.

## Package Lifecycle Actions

`lifecycle list` shows action sources, events, order and eligibility. `lifecycle validate` reports
declaration diagnostics with their source and field. Both are read-only. Project scope includes
administrator, user and current project sources. User scope includes administrator and user sources.

`lifecycle init` reviews starter events in an existing `facet.yaml` for the selected scope. Pass
`--apply` to save them and `--force` to replace an existing lifecycle block. For a separate review,
pass its document digest with `--reviewed-digest`. A reviewed replacement also requires the
preview's `originalDigest` as `--reviewed-original-digest`. A scaffold save grants no trust.

Project actions require trust for their exact lifecycle declaration and physical project root. Run
`lifecycle trust` to review the authored actions, then `lifecycle trust --apply` to confirm at a
terminal. For noninteractive approval, pass the review's `digest`, `rootID` and `revision` as
`--reviewed-digest`, `--reviewed-root` and `--reviewed-revision`. Shell actions run with your access
and can invoke mutable checkout files outside the digest. `lifecycle trusted` lists stored grants,
including absent paths. Revoke any grant with `lifecycle untrust --root-id <id>`, or use its path
when unique.

`lifecycle test` simulates `post-install` by default. Select any event shown below. `--execute` runs
eligible actions from that review and waits for their results. A failed or withheld explicit
execution exits nonzero. Validation errors also exit nonzero. `APM_NO_SCRIPTS=1` withholds action
starts.

| Package operation                                                                             | Events                            |
| --------------------------------------------------------------------------------------------- | --------------------------------- |
| Applied `install` with asset restoration, package bundle import and package install or deploy | `pre-install`, `post-install`     |
| Applied `update`, `skill update`, `package upgrade`, `package lock`                           | `pre-update`, `post-update`       |
| `skill remove`, `instruction remove`, `component remove`, applied `package remove`            | `pre-uninstall`, `post-uninstall` |
| Applied `instruction update`                                                                  | `pre-compile`                     |

A marketplace operation with `--lock-only` uses that command's own events. Previews, inspection and
exports run no actions. A package operation reports action failures as advisory results and uses its
package outcome for the exit status. A failed package apply reports which actions already started.
Recovery before a review can retry preparation. A submitted review has one attempt.

Lifecycle JSON reports carry `schemaVersion: 1` and a `kind` for the command. Action entries use
zero-based indices within each source event. Execution results report dispatch, disposition and
applicable exit, signal, HTTP or withholding details. Inspection and execution summaries show the
shell or HTTPS origin, and the project trust review displays the authored declaration.
`install --json` includes an optional `lifecycle` object with `pre`, `post`, `diagnostics` and the
package `disposition`. The report marks interruption or pending recovery when applicable. Review
notices go to stderr when a JSON command writes or executes.

## Adding and Inspecting Skills

`source` is a local path, Git URL or shorthand accepted by core, well-known HTTP source, or an
existing declaration alias. By default, add writes the declaration, installations, and lock
together. If an unmanaged directory, file or link occupies a requested skill path, add and install
stop before any change and name the path. Move or remove the conflicting item first.

`<names>`: Skills to add. Omit to add the source's only skill, or to list the choices when it has
several. Explicit names select those skills. `--all` selects all current and future members on
unnamed updates; combining names and `--all` is a usage error.

`link` links verified, pinned cache content. `copy` installs pinned copies. For repository
declarations, both modes read committed content from local Git sources. Personal declarations can
also copy from a local directory. `edit` links live local directories and accepts no requirement.

User-scope skills install in each host's private directory, recorded under `skills-<agent>` in the
lock.

| Agent         | Default user directory      | Override                           |
| ------------- | --------------------------- | ---------------------------------- |
| `codex`       | `~/.codex/skills`           | `$CODEX_HOME/skills`               |
| `claude-code` | `~/.claude/skills`          | `$CLAUDE_CONFIG_DIR/skills`        |
| `cursor`      | `~/.cursor/skills`          |                                    |
| `gemini-cli`  | `~/.gemini/skills`          |                                    |
| `opencode`    | `~/.config/opencode/skills` | `$XDG_CONFIG_HOME/opencode/skills` |
| `antigravity` | `~/.gemini/config/skills`   |                                    |

User-scope skill commands never write to `~/.agents/skills`. Project-scope skills install in
`.claude/skills` for Claude Code and `.agents/skills` for the other hosts.

Requirement options on add populate a source's `requirement` mapping in `facet.yaml`:

| Option                          | Declaration                                 | Matching versions              |
| ------------------------------- | ------------------------------------------- | ------------------------------ |
| `--branch main`                 | `requirement: {branch: main}`               | Git branch                     |
| `--revision <rev>`              | `requirement: {revision: "<rev>"}`          | Git revision                   |
| `--exact 1.2.3`                 | `requirement: {exact: "1.2.3"}`             | Exact semantic version         |
| `--from 1.2.3`                  | `requirement: {from: "1.2.3"}`              | At least 1.2.3, below 2.0.0    |
| `--up-to-next-minor-from 1.2.3` | `requirement: {upToNextMinor: "1.2.3"}`     | At least 1.2.3, below 1.3.0    |
| `--from 1.2.3 --to 1.8.0`       | `requirement: {from: "1.2.3", to: "1.8.0"}` | Half-open range [1.2.3, 1.8.0) |

Choose one requirement form; `--to` requires `--from`. With no requirement, core uses the latest
version tag or the default branch if there are no tags.

A source can end in typed selectors instead of options. A selector starts at an `@` followed by one
of these labels and `:`, so SSH locations such as `git@host:owner/repo` keep their `@`:

| Selector          | Same as                                         |
| ----------------- | ----------------------------------------------- |
| `@branch:main`    | `--branch main`                                 |
| `@ref:v1.2.3`     | `--revision v1.2.3`: any branch, tag, or commit |
| `@revision:<rev>` | `--revision <rev>`                              |
| `@exact:1.2.3`    | `--exact 1.2.3`                                 |
| `@from:1.2.3`     | `--from 1.2.3`                                  |
| `@minor:1.2.3`    | `--up-to-next-minor-from 1.2.3`                 |
| `@path:<subdir>`  | `--path <subdir>`                               |
| `@skill:<name>`   | one skill name after the source                 |

`facet skill add larksuite/cli@from:1.0.0@skill:lark-base` is
`facet skill add larksuite/cli lark-base --from 1.0.0`. Use at most one requirement selector, one
`@path:`, and one `@skill:`; percent-encode an `@` inside a value as `%40`. A selector and an option
that give the same field must agree; both replace the branch and path of a hosted tree URL.
`facet.yaml` stores the structured fields, and the alias comes from the location. `instruction add`
accepts requirement and path selectors; `@skill:` applies to `skill add` and `skill list <source>`.

A source added by location keeps the alias that already declares it, or takes its last path
component. When another source holds that alias, preceding components are prefixed, as in
`anthropics-skills`, then a number is appended.

`skill list` lists managed lock records, including missing or drifted installs, one row per
recipient. `skill list <source>` inspects what a source provides. Source discovery paths can refer
to cache materializations and are not stable identifiers; use the source ID and skill name for
identity.

## Instructions

Instruction sources are Git URLs, shorthands, local Git roots, or existing source aliases. Discovery
reads committed `*.md` files, including those in subdirectories, inside `instructions/` and
`.agents/instructions/`, relative to the source root or `--path` subdirectory. A file's name is its
container-relative path without `.md`, such as `epd/review`. Local paths must identify the Git root.
Instruction add supports the same requirement options as skill add; instructions do not have
installation modes or `--all`. The source `.` is the project's own `.agents/instructions/`: its
files are read from the working tree, referenced by bare name, and locked by hash.

Each instructions file starts with front matter holding a required `description` and optional
`paths`, a list of glob patterns using `*`, `**` and `?`. The body starts with one heading at any
level, and every other heading in it is deeper. `instruction init <name>` creates
`.agents/instructions/<name>.md` with this skeleton in the current project and rejects an existing
file.

`instruction add <source> [names…]` appends sections in argument order to the scope's ordered list.
In a legacy single-list configuration, `--agent` sets the list's recipients. With no names, one
available section is added. When several are available, `add` lists them for selection without
writing declarations or locks. `instruction list <source>` lists available sections with their
headings and descriptions. `instruction list` reports locked sections, physical targets and named
prompts, including missing targets. Doctor reports their disk status.

Core generates each legacy target in full with a notice line followed by the sections in declared
order. Project Codex, Claude Code, and OpenCode share `AGENTS.md`; Gemini CLI uses `GEMINI.md`. User
targets are the corresponding agent files under their configuration directories. A section with
`paths` gets an `Applies when working on files matching …` line after its first heading; in project
scope it goes to the target in the directory its patterns share, which must exist. When a project
Claude file exists, core adds a managed import of `AGENTS.md` where needed. A local link must
resolve to a file in the project being written. User targets accept no local links.

Cursor user-scope instructions write one always-on rule per selected section to
`~/.cursor/rules/agents-*.mdc`. Cursor finds this directory by traversing project ancestors, so
these rules apply to projects under `$HOME`. In project scope, Cursor uses shared `AGENTS.md` for
sections also assigned to Codex, Claude Code, or OpenCode. Other Cursor sections go to
`.cursor/rules/agents-*.mdc`. Project rules with `paths` set `alwaysApply: false` and render the
patterns as a YAML block list under `globs:`; unscoped project rules are always on.

Antigravity and `agy` read one managed Markdown file per selected section. Project rules live in
`.agents/rules/` and user rules in `~/.gemini/config/rules/`. Each file has `trigger: always_on`
front matter. The rendered file, including expanded references and front matter, can be at most
24,000 UTF-8 bytes. Core reports the rule and size when that limit is exceeded. The preview also
shows the shared 20,000-token budget advisory for active global and always-on rules.
`facet instruction add team review --scope user --agent antigravity` installs `review` as an
Antigravity rule and preserves other sections' recipient assignments. In `facet.yaml`, a section's
`condition.agents` narrows the instruction component's recipient list for that section.
`facet install --scope user` restores the locked selections. Core migrates a Memex rule whose source
path, revision, and bytes match. The preview reports conflicts when a rule differs or unmanaged
content occupies the destination.

A legacy target is generated when its first line is the notice. Edits below the notice are drift,
which update and `install` replace. Any other file in a legacy target location, unless blank, stops
`add`, `update --apply`, `remove` and `install`, even when the lock records it; move what it needs
into instructions files, then `--replace` on `add` or `update --apply` shows its diff and takes it
over. For `install` and `remove`, move the file aside and retry, then put what it needs into
instructions files. `instruction remove <names…>` removes sections from file targets and ChatGPT
prompts. Use `source-alias:name` if a bare name is ambiguous. A target left without sections is
deleted while it matches its locked rendering; an edited one stays in place and leaves the lock.

`instruction export [--root <dir>…]` maps each locked target to the sections it receives, reading
the user scope and then each project root (default: the current directory) without writing. A scope
without a lock, with pending recovery, or with unreadable state is reported with that status. A
project section is placed from its `paths`, so one whose content is not available locally, an own
file changed since the lock or a source section missing from the cache, is listed as unplaced;
`facet install` fills the cache.

Declare named ChatGPT prompts in the scope's `facet.yaml`, using an existing source alias (here
`rules`):

```yaml
version: 1
sources:
  rules:
    path: ../team-rules
components:
  - kind: instructions
    sections:
      - { name: canonical-artifacts, source: rules }
    chatgpt:
      weekly:
        sections:
          - { name: canonical-artifacts, source: rules }
        append: prompt-custom.md
```

Add the named prompt to the instructions component's `chatgpt` mapping. `append` is optional and
relative to the project root or HOME for user scope. Run `facet instruction update` to preview, then
`--apply` to lock the prompt. `facet instruction render chatgpt weekly` writes the locked sections
in declared order, followed by the current append file content, without markers or status text. Tabs
and line breaks are preserved; other control characters use visible escapes. It does not resolve
upstream versions. An absent prompt or one without locked sections fails. Add `--scope user` for a
user prompt.

Update previews and `--apply` list changed prompts. Re-paste changed prompts; removed prompts must
be cleared in ChatGPT. Core detects changes to section bytes, membership, order, or append path.
Edits to the append file's contents are read at render time and are not tracked as prompt changes.

## Manifest

`manifest [--scope project|user]` reads the selected scope's existing `facet.yaml` under a shared
lock. The default report shows the file location, declared sources, component counts by kind and
totals for groups and packages. Pass `--json` for Core's encoded manifest and source locations.
Change directory to select another project.

The command parses the local YAML document without resolving external groups, fetching sources or
secrets, inspecting native files, or starting configured programs. Conditions and group references
remain symbolic. It never creates state, replays recovery or writes the declaration. A missing file,
pending recovery, or invalid manifest fails with exit 1 and empty stdout. YAML syntax, schema and
domain failures include path, line, UTF-8 byte column, severity and stable diagnostic code on
stderr; related locations follow when available. Invalid arguments exit 64. See the
[dump contract](ManifestDump.md) for encoding and schema ownership.

`facet manifest inspect` is the explicit form of `facet manifest`. Use
`facet manifest migrate --dry-run` to count plugin declarations that need migration in the selected
scope. Remove `--dry-run` to validate and atomically write the changes to `facet.yaml`. Migration
preserves comments, quoting and group structure. It marks host registrations and supported user
extensions with `mode: host` and makes implicit bundle expansion explicit with `mode: components`. A
second run leaves the migrated file unchanged.

A standalone Claude Code bundle needs a matching entry in `.claude-plugin/marketplace.json`. Without
a verified match, migration exits 1 and leaves the manifest and ownership records intact. Add the
mapping or review the bundle members and select `mode: components` before retrying.

With `--json`, `kind: "manifestMigrate"` reports the absolute manifest `path`, `scope`, `dryRun`,
the number of affected declarations in `changes`, and `changed` (true when that count is positive,
including in previews).

## Components

Use `facet component inventory > inventory.cdx.json` to export the current project's locked
components as CycloneDX 1.6 JSON. Use `--format spdx` for SPDX 2.3. Set `SOURCE_DATE_EPOCH` to the
build timestamp for reproducible output. Pass `--scope user` for user configuration. Each source
lists its locked version or revision and the components it provides. Each component records its kind
and target clients. The inventory reads committed state and reports pending recovery before emitting
a document.

`component list` inspects the committed scope without resolving sources, reading bindings or running
recovery. `--json` includes exact logical identities, inspection generations and occurrence IDs. A
pending transaction fails rather than recovering. A missing scope lists no components and creates no
state.

`component list <source> --group <group>` discovers a canonical exported group without installing
it. A source can be an existing alias; a new path or repository requires `--alias <name>`. `--path`
and the existing source requirement flags select the source root and revision. Discovery resolves
sources in Core’s borrowed source session; it does not deploy components, resolve runtime bindings
or start programs. The returned graph includes existing scope intent as well as the selected group.

`component add-group` accepts the same source/group options and applies that canonical group use.
Source aliases must be distinct. `component remove <name>` removes a managed component through
Core’s exact selection API. Duplicate names require `--kind`, `--identity` or an exact
`--occurrence`; the command never chooses the first match. `--occurrence` selects one listed
authored occurrence; without it, the logical component selection applies. `--agent` limits recipient
removal. Core rejects stale selections and protects unrelated domains and authored bytes.

Top-level update, component add-group, component remove and component import support `--replace` for
Core’s explicit conflict takeover and `--changing-access` for its reported owner-only permission
changes. These options are passed to Core’s prepared request; Core continues to decide ownership and
safety. Install restores existing locked intent.

Native component update previews print changed or unchanged component rows, symbolic before/after
content, required binding names and permission changes. Completion lines identify the component and
target after a successful apply.

## Host Plugins

All plugins use `kind: plugin`. A marketplace `pluginId` implies `mode: host`. Bundles with `source`
and `path` require an explicit mode. Use `mode: host` to register the plugin with a host or
`mode: components` to expand selected members into the component graph. The `plugin` commands manage
host mode.

```yaml
version: 1
components:
  - { kind: plugin, name: docs, pluginId: docs@work, agents: [codex] }
  - { kind: plugin, mode: host, name: tools, source: ".", path: tools, agents: [gemini-cli] }
  - { kind: plugin, mode: components, name: review, source: ".", path: review, select: [command] }
```

The example uses user scope. To add the Gemini CLI extension from `~/.agents/tools`, run
`facet plugin add --scope user --agent gemini-cli --source . --path tools`.

| Host          | Scope                | Installation                                                                                                                                                   |
| ------------- | -------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `gemini-cli`  | user                 | Copy a bundle with `gemini-extension.json` into `~/.gemini/extensions/<id>/`.                                                                                  |
| `cursor`      | user                 | Publish a local bundle under `~/.cursor/plugins/local/<id>/` with an ownership receipt.                                                                        |
| `cursor`      | project              | Edit `.cursor/settings.json` for a catalog ID or a Git bundle pinned to the locked commit.                                                                     |
| `antigravity` | project              | Register a live workspace path for `source: "."` or a read-only copy of an external bundle under `.agents/local-plugins/`. Marketplace IDs require user scope. |
| `antigravity` | user                 | Use the vendor CLI for a marketplace ID or bundle.                                                                                                             |
| `codex`       | project, user        | Use the vendor CLI for marketplace installation and apply scoped settings.                                                                                     |
| `claude-code` | project, local, user | Use the vendor CLI with a marketplace ID or matching marketplace bundle.                                                                                       |

`plugin list` and `plugin sync` use the effective project declarations by default. Pass `--pure` to
select repository declarations only. `plugin list` reads local host records for the selected scope
and reports declared desired state, observed installation and enablement, locations and drift. It
includes unmanaged host entries by default. Use `--declared-only` to show only declared entries.

`plugin add` writes a `kind: plugin` component in `mode: host` to the selected scope's `facet.yaml`
by default and synchronizes only that declaration. Give a marketplace plugin ID with one `--agent`,
or select a bundle with `--source` (a declared source alias or `.` for the scope root) and `--path`
(relative to the source discovery root). A bundle can target several hosts. `--marketplace` is
available for Codex and Claude Code marketplace IDs. `--disabled` declares `enabled: false`. By
default, the plugin is declared enabled. Claude Code uses the selected scope unless you set
`--claude-scope`. Use `user` in user scope and `project` or `local` in project scope. With
`plugin add --local`, Claude Code uses `local` and rejects `--claude-scope project`. The
`--claude-scope` option alone selects the host configuration and leaves the manifest destination
unchanged.

The declaration name defaults to the marketplace ID before the first `@`, or the last segment of the
bundle path. For a bundle at `--path .`, the default is the declared source alias. Provide `--name`
when both `--source` and `--path` are `.`. For Cursor project Git bundles, the declaration name is
also the Cursor plugin ID.

An exact declaration match is idempotent. Add reports `added` for a new declaration and `unchanged`
for an exact match. Conflicting declarations fail before saving. Use `--no-sync` to save a
declaration without synchronizing the host. When synchronization fails after saving, the declaration
remains. Retry with `facet plugin sync --apply` in the same scope or undo the declaration with
`facet plugin remove <name>` in that scope. Include `--local` on removal when the original addition
used `--local`.

`plugin remove` accepts a top-level declaration name or its marketplace plugin ID. When a name
matches, it takes precedence over an ID. Removal requires a matching declaration in the selected
scope. By default, removal unmanages the selected hosts and leaves their installations and settings
intact. Use repeatable `--agent` to remove only some hosts from a multi-host bundle. Partial removal
reports `updated` and keeps the remaining hosts in the declaration. Removing all hosts reports
`removed`.

Pass `--disable` with `plugin remove` to disable the selected managed plugins or `--uninstall` to
remove their managed installations or scoped settings. Both apply cleanup before committing the
declaration edit. When cleanup fails or the declaration changes concurrently, the command reports
the completed host results and leaves the declaration in place. Rerun the same remove command to
retry. Project cleanup can remove a project registration or a managed project copy while leaving a
user installation intact.

On Claude Code, `--uninstall` passes `--keep-data` to preserve the plugin data directory. Claude
Code may still clear stored plugin options and secrets when uninstalling the last installation
across scopes.

On Cursor in user scope, `--disable` removes the verified managed local bundle copy. If
`--uninstall` refuses because the source is missing or the copy has drifted, its diagnostic can
offer manual cleanup of `~/.cursor/plugins/local/<id>` only when the ownership receipt still
identifies that directory. You can restore the declared source and retry, or unmanage the user
declaration and clean up the receipt-owned copy manually. For an unowned directory, the diagnostic
offers unmanage and leaves the directory in place.

Use the scope and shell quoting shown in the diagnostic when unmanaging. For a declaration named
`review's tools`, it prints the following command.

```sh
facet plugin remove --scope user 'review'\''s tools'
```

The command includes `--` before a name that begins with a hyphen. It removes the user declaration
and preserves any project declaration with the same name.

Use `--dry-run` on add or remove to preview changes without writing files, creating directories, or
running host commands. A removal preview that predicts a cleanup refusal exits 1 and reports the
reason.

`plugin sync` previews host commands, settings edits, and file copies or removals for the selected
scope. Listing and previewing run no host commands. Use `--apply` to execute the plan and read back
the resulting state. For local marketplace bundles, Codex and Claude Code can report an outdated
copy when the installed files differ even if the version is unchanged. Cursor writes a catalog ID
such as `plugin@marketplace` as `marketplace/plugin`. Removing a vendor-managed declaration leaves
the installation visible as unmanaged unless you request cleanup. A project Codex toggle can be
retired independently of the global cache.

Completed previews exit 0. Applied sync exits 0 when every result is `installed`, `updated`,
`enabled`, `disabled`, or `unchanged`. When several changes occur, the reported outcome follows this
precedence: `installed` > `updated` > `enabled` or `disabled` > `unchanged`. Sync reports all
results and exits 1 if any outcome is `unsupported`, `cliUnavailable`, `authRequired`, `timeout`, or
`failed`.

### Host Plugin JSON

`plugin list --json` emits `schemaVersion: 1`, `kind: "plugins"`, `scope`, and `plugins`. Each
plugin has `kind: "plugin"`, `mode: "host"`, `agent`, `scope`, `name`, `locations` (absolute
filesystem paths), and `drift` (`current`, `missing`, `enablement`, `content`, `unsupported`, or
`unverified`). Human output displays `content` as `outdated`. Each plugin includes `claudeScope`,
`pluginId`, `desiredEnabled`, `installed`, `explicitEnabled`, `effectiveEnabled`, and `diagnostic`
where available. Unmanaged entries omit `desiredEnabled`.

`plugin sync --json` emits `schemaVersion: 1`, `kind: "pluginSync"`, `scope`, `applied`, `ok`, and
`results`. Each result has `preview`, current `status` in the same shape as a list entry,
`commandsRun`, and optional `outcome` and `diagnostic`. The outcome is one of the applied outcomes
above, including `updated` for a refresh. The preview contains the initial `status`, `commands`,
`configurationChanges`, and `fileChanges`. Each command is an array of arguments with the executable
first. `commandsRun` contains attempts, including commands that failed. Each configuration change
contains an absolute `file` path, a `key` array of settings path segments, optional `before`, and
`after`. Configuration values use a boolean for enablement, a string array for replacement lists, a
string for a scalar setting or a path to append, and `null` for a setting to remove. Each file
change has an `action` (`copy` or `remove`), a `source` for copies, and a `destination`. These are
absolute filesystem paths.

A sync preview sets `applied: false` and `ok: true`, leaves `commandsRun` empty, and omits
`outcome`. An applied report sets `applied: true` and uses `ok` to report whether every result
succeeded.

`plugin add` and `plugin remove` with `--local` report the absolute manifest path in `editedPath`,
including previews.

`plugin add --json` emits `schemaVersion: 1`, `kind: "pluginAdd"`, `scope`, `applied`, `synced`,
`ok`, `declarationAction`, `declaration`, `results`, and an optional `diagnostic`. `synced` records
whether host synchronization was requested, including in previews. With `--no-sync`, `synced` is
false and `results` is empty.

`plugin remove --json` emits `schemaVersion: 1`, `kind: "pluginRemove"`, `scope`, `applied`,
`cleanup` (`unmanage`, `disable`, or `uninstall`), `ok`, `declarationAction`, the original
`declaration`, `removedAgents`, `results`, and optional `remainingDeclaration` and `diagnostic`.
`removedAgents` and `remainingDeclaration` describe the planned edit even when an apply fails with
`declarationAction: "unchanged"`. Unmanage has an empty `results` array.

A declaration object contains `kind: "plugin"`, `mode: "host"`, `name`, `agents`, and `enabled`,
plus `claudeScope` if explicitly declared. Marketplace declarations include `pluginId` and an
optional `marketplace`. Bundle declarations include `source` and `path`.

Add and remove use the same result shape as sync. A removal result's `preview.status` describes the
host before cleanup. Its `status` describes the observed state relative to the selected cleanup,
with `drift: "current"` when that cleanup has converged. `desiredEnabled` is false for disable and
omitted for uninstall. Installation and enablement properties reflect what the selected host and
scope can verify. A project-only uninstall can leave a user installation present. Applied cleanup
can report `disabled`, `uninstalled`, or `unchanged` on success.

With `--dry-run`, `applied` is false, `commandsRun` is empty, and `outcome` is omitted. A removal
preview reports `ok: false` for a refused or unverified cleanup. Without `--dry-run`, `applied` is
true even when the operation reports `ok: false`. Usage and errors raised before a report use
stderr.

## Import

`component import <document> --format <profile> [--root <directory>]` previews one explicit producer
document. The document is relative to root (cwd by default); Core validates path containment and the
profile. `--select` may be repeated for profile-defined member selection. Profiles include
`codexConfigV1`, `claudeSettingsV1`, `cursorMCPV1`, `cursorPluginV1`, `claudeCommandV1`,
`geminiCommandV1`, `openCodeCommandV2`, `rulesyncSourcesV1`, `apmManifest` and `apmLock`. Core owns
supported profile names and conversion rules.

The default human report and `--json` describe source claims, converted component kinds, resources,
unresolved bindings and conversion diagnostics. This is an import inspection, not an installed-state
or deployment-success report. Preview reads only the explicit producer inputs and does not write the
scope or resolve bindings. `--apply` captures the current scope, merges converted canonical intent
and uses the normal prepared transaction. Each JSON diagnostic has a `severity` of `blocking` or
`advisory`. Blocking diagnostics, unresolved bindings, source alias conflicts and stale captured
inputs prevent application. Advisory diagnostics, such as those for unknown, non-sensitive primitive
plugin metadata, allow application. Native producer deployment claims do not grant ownership of
existing targets. A separate apply invocation rereads the producer document. `--json --apply` is a
usage error.

## Package Source Credentials

`facet doctor --source <selector>` uses the same selector as installation. It reads the declaration
and effective source policy for the selected scope, which defaults to `project`. The report
describes the provider, effective host and port, transport, credential source category, and
availability. An archive route reports the mirror's host and uses the mirror's credential binding.
`facet doctor --host <host[:port]>` inspects host-wide bindings only, with port 443 by default.
Choose one mode. Both accept `--json`, and `--scope` applies to selection by `--source`. Workspace
audit options apply to the workspace form of `doctor`. Core's trusted runtime configuration supplies
provider registrations, mirrors, and credential bindings. Project declarations select sources.

Default inspection makes zero network requests and leaves credential resolution to the operations
that use it. SSH reports `ssh-managed` and delegated Git authentication reports
`delegated/unverified`. With `--source`, `--validate` explicitly requests a check at the binding's
authorized provider identity endpoint, subject to current egress policy. Validation reports
`accepted`, `refused`, or `indeterminate`. Reports omit credentials, response bodies, and subprocess
diagnostics. A remote source with no available credential or an explicitly refused credential
produces its report and exits 1. An inconclusive provider check with an available credential
exits 0. With `--json`, the `validation` property is omitted when validation was skipped.

## Provider credentials

Providers are `agy`, `claude` and `codex`. Profile names contain 1–64 lowercase ASCII letters,
digits or hyphens, beginning with a letter or digit. The names `auto`, `default`, `all` and `help`
are reserved.

`credentials status` shows app and CLI profiles. Use `--domain cli` or `--domain app` to select one
section. The optional provider filters either selection. App status includes native login
availability, observed active profile, last applied profile and any pending switch. Claude Desktop
login remains unverified. CLI availability combines account directory readiness and lease state. On
Linux the combined report marks the app section unsupported. An explicit app-domain query fails with
status `unsupported` and exit 1.

`credentials doctor` checks CLI storage, provider-specific authentication, leases and aliases. On
macOS it also checks the app index, pending switches and credential metadata. Each section has
checks with `item`, `status` (`ok`, `warning` or `error`) and `message`. An uninitialized CLI root
is an error. A completed report with errors has `ok: false` and exits 1. Both commands read local
state without running providers or recovering transactions.

### CLI profiles

The CLI credential root is `$XDG_DATA_HOME/kagome/credentials/cli`, defaulting to
`~/.local/share/kagome/credentials/cli`. An absolute `KAGOME_CREDENTIALS_DIR` overrides the CLI
root. It must be physically disjoint from the app root. The private root contains
`profiles/<provider>/<profile>/`, `leases/`, `bin/`, `state.json`, `.cli.lock` and
`usage-snapshots.json`. Private directories use mode 0700 and state files use 0600. Both domains
keep credentials and quota outside project declarations and locks.

`login` runs the native provider interactively and registers a profile after it writes provider
authentication. With `--json`, provider stdout goes to stderr so stdout holds the action report.
Login and confirmed removal reconcile aliases. If reconciliation fails after the profile changed,
fix the directory and run `facet credentials cli alias sync`. CLI removal deletes the isolated
account and registration and preserves saved app logins.

`exec` requires a provider, a registered profile and a command after `--`. A live launch requires a
free profile lease. All arguments after `--` belong to the child, including `--help`, `--version`
and `--json`. `--workdir` selects its working directory. Codex uses a private `CODEX_HOME` and file
credential storage, Claude uses `CLAUDE_CONFIG_DIR`, and Antigravity uses a private HOME and
`GEMINI_HOME` with file token storage. Other inherited variables can still reach the command. Run
only trusted commands.

`--dry-run` previews the executable, account directory, working directory, environment overrides and
variable names to unset. Previewing leaves last use unchanged. Live execution and alias invocations
pass through child streams, including ACP traffic. Aliases and human-mode launches report the
selected profile on stderr. With `exec --json`, Facet suppresses the notice and reports launch
errors as JSON. The child controls its own output.

```sh
facet credentials cli login codex work
eval "$(facet credentials cli alias init zsh)"
facet credentials cli alias resolve codex-work --json
codex-work --help
facet credentials cli exec codex work -- codex
```

`alias init bash` and `alias init zsh` print shell code that adds the alias directory to PATH once
when either `KAGOME_CREDENTIALS_DIR` or `HOME` is set and nonempty. `alias list` shows expected
`<provider>-<profile>` names, installed links, missing entries, stale managed links and paths
occupied by foreign items. `alias sync` installs expected links to the executable and removes stale
managed links. Foreign items are preserved. Bare provider names continue to use the native login.
`alias resolve` previews the launch for a registered profile alias without running the provider.

### App logins on macOS

**Switching the active macOS login also affects the default bare CLI.** `save` snapshots the current
native login in the local Keychain. Use `--force` to replace an existing snapshot and `--hint` for a
non-secret masked label. `use` applies a saved login, `rollback` recovers an interrupted switch or
undoes the last switch, and `restore` returns to the original login. Close independent provider
sessions first. With `--reload`, Facet can quit and reopen a running desktop app. A pending switch
requires `rollback`. App removal deletes only the named snapshot, preserving the active native login
and CLI profiles. Both removal commands require `--yes`.

App state, `.app.lock` and usage snapshots live in the Kagome data directory under
`credentials/app/`, which defaults to `~/.local/share/kagome/credentials/app/`.

## Usage

`facet usage` defaults to `show`. Both forms accept a positional provider filter and the
`--profile`, `--domain`, `--cached`, `--latest` and `--json` options. Normal reads are offline and
combine persisted observations with eligible Codex and Claude CLI session logs. `--cached` reads
persisted observations only. Rows are ordered by domain (CLI then app), provider and profile. Join
on all three fields. Same-name profiles have independent registration-bound observations. A new
registration starts with its own data.

`--latest` requests official quota for matching Antigravity and Codex CLI profiles with refresh
support. An explicit `--domain app` request reports that live refresh is unavailable and exits 1.
Other specific filters with no eligible profiles also exit 1. An unfiltered report includes offline
data for profiles without refresh support, even when there are no eligible profiles. Each successful
refresh saves its result independently. The command then reports all matching rows and exits 1 if
any attempt failed. An older quota observation can remain visible after a failed attempt. `--cached`
and `--latest` are mutually exclusive.

`ingest` reads one agy or claude status line JSON object from stdin, limited to 256 KiB. When both
domains have the name, ingestion fails with exit 64 until `--domain cli` or `--domain app` selects
one. Each domain owns its own `usage-snapshots.json`.

```sh
facet usage claude --domain cli --profile work
facet usage ingest claude work --domain cli < status.json
facet usage codex --profile work --domain cli --latest
facet usage --cached --json
```

The [SwiftBar example](../../Examples/swiftbar-agents.10s.sh) requires `jq`. It polls status and
cached usage every ten seconds. Refresh and switch login run when selected in the menu.

### Account JSON reports

Reports carry an integer `schemaVersion` and a `kind`. Times are ISO 8601 UTC strings. Missing
values are omitted. Reports exclude credential bytes, registration IDs, fingerprints, recovery
handles and the inherited environment.

| Schema                                                     | Kinds and fields                                                                                                                                                                                                    |
| ---------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [Profiles](Schemas/credentials.schema.json)                | Version 1 `credentialStatus` contains the selected `app` and/or `cli` sections with `profiles`. App also contains `supported` and `providers`.                                                                      |
| [Credential checks](Schemas/credential-doctor.schema.json) | Version 1 `credentialDoctor` contains `ok` and both sections with `supported` and `checks`.                                                                                                                         |
| [Aliases](Schemas/credential-aliases.schema.json)          | Version 1 `credentialAliases` lists `expected`, `installed`, `missing`, `stale` and `conflicts`.                                                                                                                    |
| [Launch plan](Schemas/credential-launch.schema.json)       | Version 1 `credentialLaunch` contains `provider`, `profile`, optional `alias`, `executablePath`, `accountDirectory`, `workdir`, `env` and `unsetEnv`.                                                               |
| [Usage](Schemas/usage.schema.json)                         | Version 1 `usage` contains `profiles` with domain, provider, profile, capabilities, quota buckets and optional plan and local metrics. Buckets are ordered by ID and distinguish measurement, source and freshness. |
| [Action](Schemas/account-action.schema.json)               | Version 1 `credentialAction` or `usageAction` contains the action, success outcome and applicable provider, profile or domain. Alias sync includes `aliases`. Ingest omits domain when inferred.                    |
| [Failure](Schemas/account-error.schema.json)               | Version 1 `accountError` on stderr contains exit `code`, sanitized `message` and optional `status`.                                                                                                                 |

With `--latest`, each usage row includes `refresh.status` (`succeeded`, `failed`, `unavailable` or
`notAttempted` if an eligible registration appeared after selection). A failed row includes a fixed
`refresh.error` message. The completed report goes to stdout even when an attempted refresh fails.

With `--json`, parser and operation failures use the failure schema. A completed doctor report
remains on stdout. Child failures retain the child status and streams. App transaction statuses
include `conflict`, `rolled-back`, `recovery-required`, `uncertain-persistence`, `cleanup-failed`
and `applied-relaunch-failed`. The latter means the login changed and the app needs reopening.
`alias-sync-failed` indicates a committed CLI profile change.

## Download Cache

Use `facet cache info` to see the cache location, sizes and entry counts for `git`, `http`,
`deployed` and `bundles`. The `bundles` store indexes public bundle trees by content digest.
`facet cache clean` previews all disposable downloads. `facet cache prune --days 30` previews Git
revisions and bundles last used more than 30 days ago and entries pending disposal in those stores.
The default is 30 days. Set `--days 0` to review all eligible revisions and bundles. Add `--apply`
to remove the selected entries. Each invocation checks the current inventory. A changed or busy
entry can survive cleanup. The result lists skipped entries, failures and actual reclaimed bytes.
Partial failure returns a nonzero status and leaves completed removals in place.

The user cache is shared across projects. Set `KAGOME_CACHE_DIR` to select its root. Frozen
deployment state and its required recovery contents stay with the owning scope.

## Packages, Catalogs and Bundles

Choose a local directory with `--directory <path>`, a Git repository with `--git <repository>`, or a
hosted HTTPS index with `--index <https-url>`. Use `package catalog add <name>` with the address to
save it. Search and install accept the same address or a saved `--catalog <name>`. Git sources also
accept `--ref` and `--subpath`. Use `package catalog stage <file> --directory <path>` to add a
bundle to a static hosting directory. The command prints the index path. Deploy that directory with
your hosting service. Project registrations take precedence over user registrations of the same
name. A relative registration is resolved against its declaring scope. Installing records the
catalog origin, so changing a registration does not redirect an installed root.

For a private hosted marketplace, register its index with `--scope user`. Bind a token for the
current command with `--token-env team=TEAM_MARKET_TOKEN`, where `team` names that user
registration. Resolving an index by another name still uses its exact URL to select the credential.
Repeat the option for dependencies from other private indexes. For archive redirects to a trusted
CDN, pass `--download-origin https://cdn.example.com`. The CDN receives no market token.

Run `facet package bundle init` to scaffold a package. In that directory, select first-party
instructions, complete skill directories, MCP servers or locked members in `author-package.json`.
Run `facet package bundle pack` to review the members, paths, findings and digest. Pass `--output`
to write a portable archive. To publish the reviewed version, repeat the command with `--publish-to`
and `--reviewed-digest`. A changed input requires a fresh review. Use
`facet package bundle export-plugin` to inspect a client-native distribution and `--output` to write
it. For a Codex marketplace, supply both `--marketplace <name>` and `--category <category>`. Plugin
exports take the author and description from the project specification.

Use `facet component export-patch --dry-run --json` to review edits to deployed copies. Each patch
identifies its producer, base and affected paths and includes the exact patch text. The review lists
any skipped files with their reasons. Run `facet component export-patch -o <directory>` to write the
patches. The default output is `patches/` in the current project. Identical files can be reused. A
conflicting file is preserved and the command reports a partial export with a failing status.

Use `package bundle export` with an identity from `component list --json` for each member. Repeat
`--dependency '[CATALOG:]PACKAGE@REQUIREMENT'` to declare the package's edges. An unqualified edge
uses the catalog that publishes the bundle. A qualified edge records the registered Git repository
or the canonical HTTPS index URL. `package bundle inspect` lists the dependencies and selectable
entry IDs. Publish a dependency-bearing archive to a catalog and install it through
`package install`. `package bundle import` applies an archive directly and requires a self-contained
bundle.

`--package-version <version>` chooses an exact release. `--requirement` takes an exact version,
`major:1.2.0` (up to the next major), `minor:1.2.0` (up to the next minor), or a half-open range
such as `'1.2.0..<2.0.0'`. Without a constraint, a new install selects the latest release. A graph
upgrade keeps the root's constraint and recipients unless you explicitly replace them. Use
`--requirement` to change the constraint or `--package-version` to pin an exact release. Exact leaf
installs made without graph options retain their existing upgrade behavior and can advance to the
newest release by default.

Use `facet package lock` to resolve the package roots already in the declaration. Add `--apply` to
save the frozen graph for later deployment.

Use `--lock-only` with package install, upgrade or remove to review the exact releases and target
selections for a later deployment. Add `--apply` to save that pending lock. Existing deployed files
stay in place. Run `facet package deploy` to preview native changes from the frozen resources, then
add `--apply` to deploy them. `--lock-only` rejects `--binding`. Supply bindings during deployment.

Use `package resolve` for read-only discovery. With no arguments it resolves the scope's declared
graph roots. Supply a package and catalog to discover a prospective root. The result lists
dependencies, available members, the locked version, the selected eligible version and the highest
published version. The latest release can be outside the graph's constraints.
`package outdated <dependency-name>` uses upgrade preferences to show eligible changes for an
installed root. `package deps` and `package why <package>` read committed state without opening
catalogs.

With `--agent`, installation selects all members of the root release by default. Repeat
`--component` to select its entry IDs or repeat `--member` to select logical members of the root or
its dependencies. A member has the form `[CATALOG:]PACKAGE/KIND/NAME`, where kind is `skills`,
`instructions` or `mcpServer`. Unqualified members use the root's catalog. Every named agent
receives the selected members. On upgrade, an explicit member list replaces the root's selections. A
dependency can be resolved with no selected native members. `--metadata-only` installs a root with
an empty selection. On an existing root this previews removal of that root's current selections.

`package install`, `upgrade` and `remove` preview by default. With `--apply` they recheck the
preview and commit the graph and its native deployments together. Use `--binding NAME=ENV_VAR` for
selected components that need runtime values. On install, `--replace` offers to replace conflicting
instruction content in the preview. Removing one root keeps versions and recipients still required
by another root. Top-level `facet install` restores the committed packages without rediscovering
catalog releases.

```sh
facet package resolve onboarding --catalog team --requirement 'major:1.0.0'
facet package install onboarding --catalog team --requirement 'major:1.0.0' \
  --agent codex --member onboarding/mcpServer/handbook --member shared/skills/review
facet package why shared
facet package upgrade onboarding --apply
```

## MCP Registry

Use `mcp search` to browse the registry, then `mcp show` to inspect an exact version, its numbered
installation choices and input requirements. Set `MCP_REGISTRY_URL` to use a team registry by
default. The public registry is the default when the variable is unset. Pass `--registry <base-url>`
to override the endpoint for one command and `--token-env <variable>` when it requires bearer
authentication. The token is read for the registry request. Search and inspection leave the selected
scope unchanged.

Use `mcp add` to preview installation under the chosen name for one or more `--agent` recipients.
Pass the same `--server-version` and `--choice` that you inspected. A server with a single choice
selects it by default. Map requested inputs with `--input INPUT=ENV_VAR`. Apply the configuration
with `--apply`. Native private materialization uses the ordinary `--binding` and `--changing-access`
options when the preview identifies that need.

## Runtime Bindings and MCP Tests

`install`, top-level `update`, component add-group/remove, `import` and `mcp test` accept repeated
`--binding NAME=ENV_VAR`. The mapping names the only environment variable that may supply that
symbolic secret binding. At most 256 distinct mappings are accepted; each mapping is at most 4096
UTF-8 bytes and each requested value at most 1 MiB. Missing or invalid values identify only the
symbolic binding. No command is evaluated and no credential store or other client configuration is
read. Mapping validation does not read values. Only Core’s actual provider call during apply or an
explicit MCP test reads the named variable; previews, list, doctor and help do not resolve it.
Native `{env: NAME}` bindings remain Core’s ordinary runtime environment references.

`mcp test <name>` selects one managed MCP server using the same exact identity and occurrence
options as component removal. It captures Core’s selected typed snapshot before testing, without
refreshing sources or parsing native client configuration. This explicit command can start its
displayed stdio process or contact its configured HTTP/SSE endpoint. It initializes the MCP protocol
and discovers tools; it does not apply configuration or change the scope ledger. The JSON result
contains transport, outcome, issue code, protocol version, redacted tool metadata, elapsed time and
cleanup status. Human output contains outcome and redacted tool names. Successful discovery or a
handshake with no tools exits 0; incomplete/failed tests or incomplete cleanup exit 1. Core owns
timeout, redaction and owned process/resource cleanup. This result describes the explicit test,
independently of a native client’s authentication, trust and tool permissions.

## Update, Restore, Remove, and Initialize

All update commands preview by default, comparing newly resolved declarations against disk.
`skill update <names…>` limits resolution to named skills; `facet update` and unnamed `skill update`
reconcile every declared skill, including membership changes in `all` selections.
`instruction update` resolves all declared sections and ChatGPT prompts. Top-level `update` prepares
both kinds together and reports one combined preview.

Human output for top-level `update` and `update --apply` includes only changed items. When neither
kind has changes, they print `No changes.` once. The kind-specific commands keep `No skill changes.`
and `No instruction changes.` for unchanged runs.

Human update item lines use `+ new`, `~ changed`, `= repinned`, and `- removed`. Repinned means only
the pin moved and content is identical. Items sort in that order, then by name, with skills before
instructions for the same name. Top-level preview and apply use the same combined ordering.
Instruction names carry `(instructions)`. Revisions use seven characters; selected versions for both
kinds appear as `1.2.0 (abc1234)`. Versions are absent for live edit skills, well-known sources and
Git resolutions without a selected version tag. Item summaries omit hashes. Skill rows omit the pin
part when both sides have neither version nor revision, as for live edit links. Otherwise an absent
side uses `none`. Managed membership determines whether a skill is new, changed or removed, even
when no files differ.

```text
~ changed  code-review (instructions)  local:~/Developer/team-rules  6c09c94 -> 9661957
= repinned  commits (instructions)  local:~/Developer/team-rules  6c09c94 -> 9661957
AGENTS.md (claude-code, codex)
--- a/AGENTS.md
+++ b/AGENTS.md
@@ -3,7 +3,7 @@
 Review checklist:
 Read the change.
 Check correctness.
-Review the code.
+Review the code and tests.
 Check tests.
 Check edge cases.
 Record findings.
Preview only. Run again with --apply to write these changes.
```

Human diffs are for reading. JSON reports carry exact content bytes in base64. Tabs print verbatim;
other control characters in payload lines and upstream text use visible escapes such as `\r`,
`\x1b`, `\x00`, or `\u{202e}`. Rendered ChatGPT Markdown preserves line breaks and tabs and uses the
same escaping.

File comparisons use unified line diffs with three lines of context and `--- a/<path>`,
`+++ b/<path>`, and `@@` hunk headers. New files use `--- /dev/null`; removed files use
`+++ /dev/null`. Missing trailing newlines are marked with `\ No newline at end of file`. Empty file
creation or removal prints only `empty file <path> added` or `empty file <path> removed`. Binary,
mode, link, and directory changes include executable-mode changes. `644` and `755` describe the
absence or presence of any execute bit, not full POSIX permissions. A mode-only change is changed
rather than repinned, even when content hashes match.

Skill content differences appear once per skill, using paths relative to its root prefixed by its
name. Identical changes across installations are combined. Recipient-specific differences, such as
divergent local copies, are labeled by recipient. Installation links moving between cached snapshots
are omitted. Links to live edit targets and changes between link, copy, and edit modes remain
visible, as do symbolic links within the skill content.

```text
~ changed  pdf  local:~/Developer/team-rules  6c09c94 -> 9661957
  = unchanged  claude-code (link)  .claude/skills/pdf
  = unchanged  codex (link)  .agents/skills/pdf
--- a/pdf/SKILL.md
+++ b/pdf/SKILL.md
@@ -6,7 +6,7 @@
 PDF checklist:
 Open the document.
 Inspect page sizes.
-Inspect PDF pages.
+Inspect PDF pages and metadata.
 Check metadata.
 Check annotations.
 Review extracted text.
Preview only. Run again with --apply to write these changes.
```

Instruction targets print `<path> (<recipients>)` before their diff. Recipient changes print
`Recipients of AGENTS.md: codex -> claude-code, codex`, including changes with identical file bytes.
Each side lists sorted agent IDs; `none` means no recipients or no previous lock entry.

Skill membership rows list every previous or prospective agent for a changed skill, sorted by agent
ID. They show `+ added`, `- removed`, `= unchanged`, or `~ changed` for an installation-mode change.
Each row prints the agent followed by its mode in parentheses and the physical installation path.
Changed modes use `(old mode -> new mode)`; unchanged, added, and removed memberships show just
their installed mode. Agents can share the same path and still have separate membership rows. A
missing target on disk does not remove its recorded membership.

```text
~ changed  pdf  local:~/Developer/team-rules  1.2.0 (6c09c94) -> 1.3.0 (9661957)
  = unchanged  claude-code (copy)  .claude/skills/pdf
  = unchanged  codex (copy)  .agents/skills/pdf
mode pdf/run.sh: 644 -> 755
Updated pdf for claude-code, codex: 1.2.0 (6c09c94) -> 1.3.0 (9661957).
```

An installation-mode change uses both modes:

```text
~ changed  pdf  local:~/Developer/team-rules  6c09c94 -> 6c09c94
  ~ changed  codex (link -> copy)  .agents/skills/pdf
```

A live edit skill can change recipients without changing physical files:

```text
~ changed  pdf  local:~/Developer/team-rules
  = unchanged  claude-code (edit)  .claude/skills/pdf
  - removed  codex (edit)  .agents/skills/pdf
  + added  cursor (edit)  .agents/skills/pdf
Removed pdf for codex.
Added pdf for cursor.
Updated pdf for claude-code.
```

If `facet.lock` is missing, a note precedes skill items:

```text
Lock missing: earlier membership is unknown.
+ new  pdf  local:~/Developer/team-rules
  + added  codex (edit)  .agents/skills/pdf
```

This reports unrecorded membership, not absent files. An existing live link can produce no physical
diff, but applying still rejects an entry the scope does not manage. Preview does not grant
ownership of existing files.

`facet update --apply` prepares all components under one writer lock, prints the combined report
once, and applies that exact preparation in one transaction. All selected kinds and their merged
state commit together. It prints completion lines only after the combined operation returns
successfully. Recovery retries the entire preparation and displays its fresh report. `No changes.`
uses core's combined `hasChanges`, which also covers state-only changes such as prompt repins and
section ordering.

`skill update --apply` and `instruction update --apply` retain their kind-specific operations. Skill
completions print one line per skill and outcome:
`Updated <skill> for <agents>: <old pin> -> <new pin>.`, `Added <skill> for <agents>.`, and
`Removed <skill> for <agents>.` Updated recipients were installed before and remain installed; added
recipients have new membership. Agent lists are comma-separated and sorted by agent ID. Pins use the
same version and seven-character revision format as previews. When both pins are unavailable, the
update line is `Updated <skill> for <agents>.` Unchanged skills print no completion. Instruction
target completions describe the file action as `Created <path>.`, `Updated <path>.`, or
`Removed <path>.` Changed ChatGPT prompts are named for re-pasting after a combined apply. A preview
can become stale; a separate `--apply` invocation prepares again and displays the content it will
actually write. `--json --apply` is a usage error.

Completion lines name their content and destinations:

```text
Installed pdf for claude-code, codex (link).
Added code-review, commits to AGENTS.md (claude-code, codex).
Updated pdf for claude-code, codex: 6c09c94 -> 9661957.
Updated AGENTS.md.
Removed ~/.gemini/config/rules/example.md.
Removed pdf for claude-code, codex.
```

Normal instruction adds print only the completion lines. Taking over a file with `--replace` first
prints `Take over <path>, which Facet did not generate` and its diff. Instruction removal prints
target diffs before its completion lines, and
`Left <path> in place because it differs from its generated version` for an edited target it keeps.

`update` previews toolchain pin additions, changes, and removals. When a pin requires authorization
or provider resolution, the preview reports it as pending without running a provider or writing the
lock. `update --apply` resolves repository toolchain pins under the current trust and policy, then
publishes them with the portable asset lock. Asset-only commands preserve toolchain pins. Removing a
toolchain declaration drops its portable pin. Personal pins live in checkout state.

`install` reconciles authorized toolchains before restoring locked components and file-based plugins
in one transaction. Applying asset restoration runs the eligible administrator, user, and project
package lifecycle actions around publication. Personal toolchains carry user authority. Managed
repository toolchains require workspace trust or `--install-toolchains` for the current invocation.
External tools are observed. Offline installation requires matching pins and verified local
evidence. Use `--pure` to select repository declarations while preserving existing personal
deployments.

Use `--dry-run` for a read-only restoration preview. Pending work still exits 0 when restoration is
unblocked. `--check` compares workspace state against the lockfile without writing files. It exits 0
when selected toolchains, deployments, pins, retention, cleanup, and any requested vendor plugin
sync are converged. Drift, pending work, and blockers cause the check to exit 1. Both modes leave
pending recovery untouched. Run `facet install` in the affected scope to recover and restore.

Choose either `--dry-run` or `--check`. `--skip-toolchains` skips provisioning and fails if an
active asset declares a `requires` dependency on a missing or unverified toolchain. It conflicts
with `--toolchains-only` and `--install-toolchains`. `--toolchains-only` selects the runtime stage
and conflicts with `--sync-plugins`. Lifecycle actions stay inert during `--dry-run`, `--check`, and
`--toolchains-only`.

`facet install --sync-plugins` synchronizes vendor plugins after static publication. With
`--dry-run`, it reports the vendor work in the same preview. With `--check`, pending vendor work
prevents convergence. If synchronization fails after publication, the static files stay committed
and the command reports the partial result with exit 1.

With a valid lock, top-level `install` and `update --apply` prune stale managed deployments in the
current checkout. Cleanup removes unchanged entries or owned regions that the desired state no
longer needs. It preserves unrelated content in shared files. A modified orphan stays in place and
is reported as `drifted-orphan` so other changes can proceed. Review these edits before removing the
orphan yourself. Filtered updates leave unrelated deployments alone. A missing repository lock does
not authorize pruning repository deployments.

`skill remove` requires names and by default removes their declarations, files, and lock entries.
With `--agent`, it removes only those recipients. Removing a member of an `all` selection records an
exclusion so an update does not reinstall it.

`skill init [name]` creates a skill directory and `SKILL.md` in the current directory; without a
name it creates `SKILL.md` directly there. Existing files are errors.

Preparation failure leaves all domains unchanged. Applying `install` reports completion only after
the entire restore succeeds. Recovery retries the whole restore.

A failed combined update exits 1 and prints no completion or successful JSON report. Preparation
errors leave all selected kinds unchanged. Apply errors report core's confirmed outcome: no update
applied, committed with a later failure, or recovery required. A committed outcome calls for
inspection with `facet doctor` in the same scope; recovery requires an applying operation in the
same scope. Concurrent external edits can invalidate a preparation and remain untouched.

## Toolchains and Workspace Trust

`toolchain list` reports effective declarations, provider guarantees, owners, authorization, and the
selected locks. The JSON `locked` field uses the current portable lock for repository and user-scope
toolchains and compatible checkout pins for personal project toolchains. A different checkout
receipt appears in `applied`. Use `--scope user` to inspect user declarations and `--pure` to select
repository intent.

Run `facet toolchain trust` to review the project's toolchain manifest digest, which binds the
physical checkout, toolchain declarations, and locked pins. Then run
`facet toolchain trust --apply --reviewed-digest <digest>` with the digest from the review.
Interactive `--apply` can prompt for approval. JSON apply requires the digest. A changed
declaration, pin, or checkout requires a fresh review. Reports show HTTP and HTTPS origins and
redact version arguments. The reviewed digest binds the complete declaration and lock values. Trust
grants provisioning authority for a subsequent installation. External binaries remain observe-only.
`toolchain untrust` revokes the grant.

## Doctor and State

Doctor inspects locked skills, instructions, other managed deployments and runtime toolchains from
one read generation. The default audit uses local evidence and leaves pending recovery untouched. It
reports missing prerequisites, unverified toolchains, disabled opt-outs, PATH shadowing, and
differences between observed CLI and desktop versions.

Repeat `--probe <absolute-path>` to request bounded version queries of exact known client
executables. Project-local programs, credential aliases and shadowed candidates are excluded.
Refused or failed probes exit 1. Relative paths and combinations with `--source` or `--host`
exit 64.

The following checks are warnings by default. With `--ci` they become errors, set `ok` to `false`
and cause exit status 1.

| Check IDs                                             | Finding                                                                        |
| ----------------------------------------------------- | ------------------------------------------------------------------------------ |
| `missing`, `copy-drift`, `broken-link`                | A locked skill is missing, modified or linked to a missing target.             |
| `missingTarget`, `drift`, `missingLock`, `ownChanged` | An instruction target, lock or local instruction source is missing or changed. |
| `stale-link`, `stale-broken-link`                     | A managed link is obsolete and may also be broken.                             |
| `stale-managed-entry`, `stale-managed-region`         | A managed entry or region remains after its removal from the lock.             |
| `drifted-orphan`                                      | Cleanup preserved a modified skill, file or region.                            |
| `source-replay-unverified`                            | Local evidence is insufficient to verify the reported deployment path.         |
| `missing-prerequisite`, `unverified-toolchain`        | A runtime prerequisite is missing or its evidence is insufficient.             |

An `unmanaged-broken-link` remains a warning under `--ci`. An available upstream update alone
remains informational. Warnings alone exit 0. The passive audit evaluates local source and
organization policy evidence. Blocking findings, including toolchain denials, fail the audit.
Missing passive evidence, such as an uncached remote parent policy, is reported as
`policy-unverified`. Both `--ci` and `--require-organization-policy` treat that finding as an error.

`--root` audits every managed kind and accepts multiple directories, either after one option or
repeated. Each root is an explicit project directory; `--root` cannot combine with user scope. A
nonexistent root is an error. Without roots, project scope uses the current directory and user scope
uses HOME.

Each project's `overlay` checks include conflicts (`id: "conflict"`, error) and warnings
(`id: "warning"`). Use `explain` to inspect Git-ignore warnings for local state. Conflicts fail the
audit with or without `--ci`. Overlay warnings remain advisory. `doctor --pure` skips personal
declarations and their diagnostics for every root. Credential diagnostics (`--source` and `--host`)
reject `--pure`.

Doctor also inspects declared host plugin drift and collisions between standalone and effectively
enabled plugin skills. In user scope, it reports `shared-user-skill` advisory warnings for skill
directories and symlinks in `~/.agents/skills`, including hidden entries and dangling links. It
estimates each selected agent's listing size from deduplicated skill names and descriptions in UTF-8
bytes, including skills in the private and shared directories the agent scans. The advisory
threshold is 8,000 bytes by default. Claude Code accepts a nonnegative integer override through
`SLASH_COMMAND_TOOL_CHAR_BUDGET`. Governance warnings remain advisory under `--ci`. Doctor skips
governance when transaction recovery is pending. Plugin drift is reported as unverified when local
evidence is insufficient.

| Scope   | Declaration                   | Lock                          | Cache                   |
| ------- | ----------------------------- | ----------------------------- | ----------------------- |
| Project | `facet.yaml`                  | `facet.lock`                  | `.agents/.facet/cache/` |
| User    | `~/.config/kagome/facet.yaml` | `~/.config/kagome/facet.lock` | `~/.cache/kagome/`      |

Commit the project declaration and lock. Ignore `.agents/.facet/cache/`, `.agents/.facet/scope.lock`
and `facet.local.yaml` in Git. `.agents/.facet/installed.json` records what was applied in that
checkout, including ownership of shared regions and preserved orphans. Each worktree needs its own
cache. After creating a worktree, switching branches or merging a lock change, run these commands
from that worktree's root to review, restore and verify it.

```sh
facet install --dry-run
facet install
facet doctor --ci
```

`facet.yaml` uses the [manifest schema](/spec/v0.1/schemas/manifest.schema.json), a versioned YAML
mapping with required `version: 1`. Sources are named mappings; components are ordered sequences.
Unknown structural fields produce located diagnostics. The declaration schema and parser are owned
by core. Lifecycle commands use core's deployable subset; unsupported deployment constructs produce
located diagnostics. The manifest report accepts the complete format. Add, remove and recipient
edits preserve comments and bytes outside the supported edit. If declaration semantics are
unchanged, the original bytes stay untouched, including authored formatting. An unchanged update
also leaves lock bytes untouched. `facet.lock` remains tool-owned JSON, formatted by core when it
changes.

An empty scope can be inspected without creating state. `manifest` requires an existing declaration
and reports its selected path when absent. A lock without `facet.yaml` is an error; restore the
declaration before retrying.

Project roots are the current directory, not a search up the Git ancestry. Core resolves
installation locations, including `CODEX_HOME`, `CLAUDE_CONFIG_DIR`, and `XDG_CONFIG_HOME` when
applicable. User paths follow the [Kagome layout](/spec/v0.1/).

Read commands and previews do not recover interrupted transactions or write declarations, locks, or
installations. Doctor inspects existing state without fetching sources, writing caches, or creating
locks. A pending transaction is reported as skill check `pending-recovery` and instruction
diagnostic `pendingRecovery`. Both are error checks: the state is inconsistent until recovery, so
doctor sets `ok` to false and exits 1. Human output includes the affected state directory, which can
belong to the other scope. To finish recovery, run `facet install --scope user` for user scope, or
run `facet install` in the project root for that project root.

Commands that change a scope finish pending recovery before proceeding. When core reports recovery,
the CLI prints a notice on stderr and retries that operation once. A second recovery or any other
failure stops the command. When core reports an unresolved transaction conflict, doctor emits error
checks `unresolved-transaction` (skills) and `unresolvedTransaction` (instructions), retains core's
owner-action message and locations, and exits 1. Inspect those locations and resolve the conflict
before retrying. Read operations preserve both pending journals and conflicts.

## Content Audit

`facet audit` inspects recognized local prompt surfaces in the current directory (project scope) or
HOME (`--scope user`). It discovers prompts even before a lock exists. Repeat `--agent` to limit
discovery to selected clients: `codex`, `claude-code`, `cursor`, `gemini-cli`, `opencode`, or
`antigravity`. Scope scans include scope-wide prompt surfaces and check present, admitted managed
content against recorded hashes where available. For deployment presence, source policy, and full
deployment drift, use `facet doctor`.

`--file <path>` inspects one file inside the selected scope. Relative paths resolve from the current
directory. It accepts recognized native documents and text prompts, including `.md`, `.mdc`, `.txt`,
and `.prompt`. Native documents contribute only recognized prompt fields. An explicit file scan uses
recorded ownership without comparing recorded content hashes.

All scan formats go to stdout. Markdown is the default and summarizes scanned, skipped, and
incomplete targets. JSON includes `targets`, `findings`, `passesCI`, and `ciExitCode`. SARIF 2.1.0
reports findings for code scanning. Locations are scope-relative. Native findings identify the
decoded prompt field and include physical coordinates when Core can map them. Skipped targets, such
as a native document without prompt fields, are distinct from incomplete coverage. Discovery stays
inside the scope, skips protected paths and nested repositories, and admits linked skills through
matching ledger entries. Incomplete coverage is a critical finding, including when an admitted
prompt is unreadable or scope recovery is pending.

| Exit | Scan                                                                                | Scan with `--ci`     |
| ---- | ----------------------------------------------------------------------------------- | -------------------- |
| 0    | Clean or informational findings only                                                | No critical findings |
| 1    | Critical findings, including incomplete coverage or detected recorded-content drift | Critical findings    |
| 2    | Warning findings without critical findings                                          | Unused               |
| 64   | Invalid arguments                                                                   | Invalid arguments    |

Use `facet audit --file AGENTS.md --strip` to preview deletions by location, Unicode code point, and
reason. The preview shows no prompt text and leaves the file untouched. Rerun with `--apply` to
prepare and apply a checked preview in that invocation. Core verifies the file identity and bytes
before publishing the replacement. Strip accepts one regular, unshared, non-executable UTF-8 text
prompt and preserves all other bytes. It exits 0 on a successful preview or apply, or 1 on refusal
or failure. Use the scan again to check the result. Native settings and linked files require manual
edits. If you edit a managed file in place, update its source and refresh the deployment as needed.

## Output and Exit Status

Human-readable stdout is the default. Interactive `lifecycle trust --apply` prompts for
confirmation. Provider login and launched commands can also be interactive. Credential removal
requires explicit confirmation with `--yes`. Only `update --apply` writes an update. Diagnostics and
recovery notices go to stderr. Human paths are project-relative inside the project in project scope,
`~/…` under HOME, and absolute otherwise. Local source IDs abbreviate HOME, for example
`local:~/Developer/team-rules`. Installed skill listings use the same path rules. JSON retains full
revisions, hashes, and absolute paths.

Errors preserve line breaks. The first line starts with `Error: `; every continuation line is
indented by two spaces, including Git stderr and remote text that itself begins with `Error:`.
Trailing blank lines are dropped. Punctuation is added only when the error's last non-empty line
lacks it. The capitalized remedy is its own final sentence on a separate line, indented by two
spaces. Tabs print verbatim; all other controls within each line, including ESC, CR, C1, and bidi
controls, use visible escapes:

```text
Error: No ChatGPT prompt named 'daily' is declared.
  Declare it under chatgpt in the instructions component of facet.yaml and run 'facet instruction update --apply'.
Error: Unknown option '--all'. Did you mean '--path'?
  Run 'facet --help' for usage.
```

Git failures name the operation and source, followed by Git's diagnostics and a remedy. For a source
alias `missing` declared in `facet.yaml` as
`sources: {missing: {url: "file://localhost/missing/skills.git"}}`, a failed add reports:

```text
$ facet skill add missing demo
Error: Git could not clone file://localhost/missing/skills.git.
  fatal: '/missing/skills.git' does not appear to be a git repository
  fatal: Could not read from remote repository.
  Please make sure you have the correct access rights
  and the repository exists.
  Check Git access and the source location.
```

A declared ChatGPT prompt without locked sections retains the diagnostic
`A ChatGPT prompt must have at least one locked section.` Human-readable source text preserves tabs
and visibly escapes other control characters. ChatGPT render also preserves line breaks and the
append file's final newline behavior; only diagnostics go to stderr.

| Code                           | Meaning                                                                                                                                                                                                                                                            |
| ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `0`                            | Success, including unblocked install previews, converged install checks, and doctor warnings                                                                                                                                                                       |
| `1`                            | Operation failure, a blocked install or unconverged install check, an `explain` report with conflicts, a failed live quota refresh, a plugin report with `ok: false` (including a refused removal preview), or a completed doctor report containing an error check |
| Child status or `128 + signal` | Live credential execution and profile aliases                                                                                                                                                                                                                      |
| `64`                           | Invalid usage, including unknown commands, options, or invalid option combinations                                                                                                                                                                                 |

The credentials and usage groups and source credential diagnostics sanitize errors and omit supplied
arguments, even with a misplaced `--`. Elsewhere, unknown commands and subcommands report
`Unknown command '<name>'` and exit 64 even when `--help` or `-h` comes before or after the unknown
name. Both `facet unknown --help` and `facet skill --help unknown` are usage errors. Command-path
validation stops at `--`; leaf command positionals remain arguments.

Doctor's `ok` means there are no error checks; warnings do not make it false. Instruction
`invalidTarget`, `foreignTarget`, `invalidLink`, `invalidConfiguration`, `stateUnavailable` and
`unresolvedTransaction` diagnostics, the skill `unresolved-transaction` check and both
pending-recovery findings are errors. See [Doctor and State](#doctor-and-state) for the warnings
that `--ci` promotes to errors. A completed doctor or host plugin operation can emit a JSON report
with `ok: false` and exit 1. JSON stdout contains only one object and a trailing newline. Recovery
notices remain on stderr.

## JSON Schemas

The [manifest dump contract](ManifestDump.md) is produced by core and printed byte-for-byte, with no
CLI wrapper or scope field. The remaining schemas are CLI-owned reports, independent of core's state
encodings.

Versioned JSON reports use the integer `schemaVersion` 1. Object keys are sorted. Arrays follow
core's deterministic ordering; instruction section lists preserve selection order, targets and
prompt names are sorted, and doctor roots retain input order. Optional properties are omitted when
unavailable. Instruction target `beforeAgents` is always present and is `null` when no previous lock
entry exists. Filesystem paths, including update file `path` fields, are absolute except instruction
section `path` (source-relative), `target` keys (project-relative, `~`-relative for user targets
under HOME, otherwise absolute), and prompt `append` paths (scope-root-relative). File bytes use
standard base64. Missing `before` or `after` means that entry is absent, distinct from an empty file
or directory. Clients should ignore unknown properties; incompatible changes require a new schema
version. Diagnostic IDs are core-defined strings, not a closed enum.

| Command                                                                    | Schema                                                                  | Required root fields                                                                                                                                                                               |
| -------------------------------------------------------------------------- | ----------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `manifest migrate --json`                                                  | [Manifest migration](Schemas/manifest-migrate.schema.json)              | `schemaVersion`, `kind: "manifestMigrate"`, `scope`, `dryRun`, `changed`, `changes`, `path`                                                                                                        |
| `manifest --json`                                                          | [Manifest dump contract](ManifestDump.md)                               | Producer-owned manifest object                                                                                                                                                                     |
| `skill list --json`                                                        | [Installed list](Schemas/installed-list.schema.json)                    | `schemaVersion`, `kind: "installed"`, `scope`, `skills`                                                                                                                                            |
| `skill list <source> --json`                                               | [Source list](Schemas/source-list.schema.json)                          | `schemaVersion`, `kind: "source"`, `scope`, `source`, `skills`                                                                                                                                     |
| `update --json`, `skill update --json`                                     | [Update](Schemas/update.schema.json)                                    | `schemaVersion`, `scope`, `changed`, `skills`; top-level update also emits `instructions`, `components`, and any effective `toolchains` and `toolchainChanges`                                     |
| `instruction list --json`                                                  | [Managed instructions](Schemas/instructions-installed-list.schema.json) | `schemaVersion`, `kind: "installed"`, `scope`, `sections`, `targets`, `prompts`                                                                                                                    |
| `instruction list <source> --json`                                         | [Instruction source](Schemas/instructions-source-list.schema.json)      | `schemaVersion`, `kind: "source"`, `scope`, `source`, `sections`                                                                                                                                   |
| `instruction update --json`                                                | [Instruction update](Schemas/instructions-update.schema.json)           | `schemaVersion`, `scope`, `changed`, `instructions`                                                                                                                                                |
| `instruction export --json`                                                | [Instruction export](Schemas/instructions-export.schema.json)           | `schemaVersion`, `scopes`                                                                                                                                                                          |
| `lifecycle … --json`                                                       | [Lifecycle reports](Schemas/lifecycle.schema.json)                      | `schemaVersion`, `kind` and fields for each command                                                                                                                                                |
| `explain --json`                                                           | [Explain](Schemas/explain.schema.json)                                  | `schemaVersion`, `kind: "explain"`, `checkoutRoot`, `pure`, `repositoryManifestPresent`, `localOverlayPath`, `localOverlayStatus`, `profiles`, `components`, `toolchains`, `warnings`, `conflicts` |
| `install --json`                                                           | [Install](Schemas/install.schema.json)                                  | Restoration receipt or read-only toolchain and asset convergence report                                                                                                                            |
| `doctor --json`                                                            | [Doctor](Schemas/doctor.schema.json)                                    | `schemaVersion`, `ok`, `roots` with deployment checks and runtime observations                                                                                                                     |
| `toolchain {list,trust,untrust} --json`                                    | [Toolchain](Schemas/toolchain.schema.json)                              | Version 1 inventory, trust review or trust receipt                                                                                                                                                 |
| `plugin list --json`                                                       | [Plugin list](Schemas/plugin-list.schema.json)                          | `schemaVersion`, `kind: "plugins"`, `scope`, `plugins`                                                                                                                                             |
| `plugin add --json`                                                        | [Plugin add](Schemas/plugin-add.schema.json)                            | `schemaVersion`, `kind: "pluginAdd"`, `scope`, `applied`, `synced`, `ok`, `declarationAction`, `declaration`, `results`                                                                            |
| `plugin remove --json`                                                     | [Plugin remove](Schemas/plugin-remove.schema.json)                      | `schemaVersion`, `kind: "pluginRemove"`, `scope`, `applied`, `cleanup`, `ok`, `declarationAction`, `declaration`, `removedAgents`, `results`                                                       |
| `plugin sync --json`                                                       | [Plugin sync](Schemas/plugin-sync.schema.json)                          | `schemaVersion`, `kind: "pluginSync"`, `scope`, `applied`, `ok`, `results`                                                                                                                         |
| `component list --json`                                                    | [Components](Schemas/components-list.schema.json)                       | `schemaVersion`, `kind`, `scope`, `components`                                                                                                                                                     |
| `component import --json`                                                  | [Import](Schemas/import.schema.json)                                    | `schemaVersion`, `kind`, `format`, `specificationStatus`, `sources`, `components`, `diagnostics`, `bindings`, `resources`                                                                          |
| `mcp search --json`                                                        | [MCP registry search](Schemas/mcp-registry-page.schema.json)            | `schemaVersion`, `servers`                                                                                                                                                                         |
| `mcp show --json`                                                          | [MCP registry server](Schemas/mcp-registry-server.schema.json)          | `schemaVersion`, `name`, `version`, `description`, `choices`                                                                                                                                       |
| `mcp add --json`                                                           | [Update](Schemas/update.schema.json)                                    | `schemaVersion`, `scope`, `changed`, `skills`, `instructions`, `components`                                                                                                                        |
| `doctor --source/--host --json`                                            | [Source credential status](Schemas/source-credential.schema.json)       | `schemaVersion`, `transport`, `availability`, and optional `scope`, `provider`, `effectiveHost`, `credentialSource`, `validation`                                                                  |
| `cache info/clean/prune --json`                                            | [Download cache](Schemas/cache.schema.json)                             | See the inventory, preview and removal alternatives.                                                                                                                                               |
| `package resolve --json`                                                   | [Marketplace resolution](Schemas/marketplace-resolution.schema.json)    | `schemaVersion`, `scope`, `roots`, `nodes`                                                                                                                                                         |
| `package lock --json`, `package install/upgrade/remove --lock-only --json` | [Pending lock](Schemas/marketplace-pending.schema.json)                 | `schemaVersion`, `resolution`, `pendingDigest`, `changed`, `policyFindings`                                                                                                                        |
| `package deploy --json`                                                    | [Update](Schemas/update.schema.json)                                    | Native changes from the pending lock                                                                                                                                                               |
| `package install/upgrade/remove --json` for graph packages                 | [Marketplace preview](Schemas/marketplace-preview.schema.json)          | `schemaVersion`, `resolution`, `update`, `affectedRoots`, `pinChanges`                                                                                                                             |
| `package install/upgrade/remove --json` for exact leaf packages            | [Update](Schemas/update.schema.json)                                    | `schemaVersion`, `scope`, `changed`, `skills`, `marketplaceChanges` when pins change                                                                                                               |
| `mcp test --json`                                                          | [MCP test](Schemas/mcp-test.schema.json)                                | `schemaVersion`, `kind`, `transport`, `outcome`, `cleanupComplete`, `elapsed`, `tools`                                                                                                             |

An empty installed list:

```json
{ "schemaVersion": 1, "kind": "installed", "scope": "project", "skills": [] }
```

An empty skill update preview:

```json
{ "schemaVersion": 1, "scope": "project", "changed": false, "skills": [] }
```

A healthy doctor report:

```json
{
  "schemaVersion": 1,
  "ok": true,
  "roots": [{ "root": "/project", "scope": "project", "ok": true, "checks": [] }]
}
```

Top-level update includes `instructions` and root `lockMissing`, and takes root `changed` from
core's combined report, including state-only changes. Both update forms add optional `oldVersion`
and `newVersion`, `lockMissing`, and `membership` to each skill. Each membership row has `agent`,
absolute physical `path`, `before` and `after`. Membership states use `{"kind":"absent"}` or
`{"kind":"installed","mode":"link|copy|edit"}`. Rows include unchanged membership and are sorted by
agent ID. A missing lock means before membership is unrecorded. When a recipient loses membership
but its modified skill stays on disk, `after` is `{"kind":"absent"}` and `files` omits deletions for
that path. The skill appears in `driftedOrphans`. Regular skill file snapshots add the optional
boolean `executable` alongside `kind` and `base64`.

Doctor checks use `kind` to identify skills, instructions, components, source policy, organization
policy, marketplace, overlay, or governance diagnostics. Consumers distinguish checks by
`(kind, id)` because kinds may use the same ID. A root includes `skillBudgets` when estimates are
available. Each budget contains `agent`, `skills`, `utf8Bytes`, `advisoryThreshold`, and a
description in `estimate`. Roots with no estimates or pending recovery omit the property.

The shared [instruction definitions](Schemas/instructions.schema.json) describe:

- `sections`: pin changes with optional `before` and `after` section records.
- `targets`: all affected physical files, each with `target`, absolute `path`, `changed` (file bytes
  differ), `agentsChanged` (recipients differ), `beforeAgents` (previous agent IDs, or `null` when
  no lock entry existed), `afterAgents` (planned agent IDs, empty when no longer managed), optional
  `before`/`after` file snapshots, optional `drift` (`clean`, `drifted` or `missing`, against the
  previous lock), and `foreign` (the proposed destination holds a file that Facet did not generate).
  Agent IDs use their raw values in deterministic order.
- `changedPrompts`: prompt names whose content definition changed.
- `advisories`: optional nonblocking messages from Core, such as the shared Antigravity rule budget,
  which can appear on a preview without changes.
- `conflicts`: optional messages from Core about conditions that block apply.
- `lockMissing`: no scope lock existed when the operation began.
- `changed`: applying changes the declaration, locked state, or target bytes, including
  recipient-only changes with identical file bytes and targets that need a missing lock recorded.

Instruction file snapshots use the same `{ "kind": "file", "base64": "…" }` shape as skill files.
Applied `install --json` reports restored skills, instructions and components when assets were
published. `toolchainStage` reports completed, failed and skipped work and the asset publication
outcome. `policyBlocked` identifies an organization policy refusal.

Read-only install reports set `mode` to `dry-run` or `check`, with `dryRun: true` on dry runs. Both
report `blocked`, `converged`, toolchain status and redacted asset rows with target paths, regions,
statuses and fixed reason codes. With `--sync-plugins`, the preview reports vendor commands, setting
keys and file actions. Setting values are omitted.

`install` and top-level `update` include two optional arrays. `pruned` lists planned or completed
removals with `path`, `kind`, `name` and an optional `region`. `driftedOrphans` identifies preserved
edits with the same fields plus `component` and `reason`. For these edits, `kind` identifies the
modified unit (`skill`, `wholeFile` or `region`) and `component` identifies its component type.
Empty arrays are omitted for both fields.

Applied asset restorations and top-level update previews also report `components`. Rows identify
kind, name, source, destination, recipients, format, ownership, symbolic before/after values,
required binding names, resource hashes, effective readers and planned permission changes. Provider
values are never included. Scoped skill and instruction reports retain their existing shapes. The
definitions are CLI-owned and do not expose core's encoded lock objects.

Top-level `update` includes `toolchainChanges` when portable pins would change or are pending. A row
gives the toolchain `id`, available `before` and `after` pin details, and an `issue` of
`unauthorized` or `unresolved` when a candidate needs further resolution. An omitted `after` without
an issue means removal. Pending pin changes set `changed` to `true`.

Instruction source listings add each file's `level`, `description` and `paths` beside its `heading`.
The export report lists `scopes`, the user scope first, each with `scope`, absolute `root`, `status`
(`locked`, `missingLock`, `pendingRecovery` or `unavailable` with a `message`), `targets` (each with
its lock key `target`, sorted `agents`, optional `import` for a Claude forwarding file, and the
`sections` it receives), `unplaced` sections and `prompts`.

## Source policies

Run `facet policy status --scope project` to inspect the organization policies selected for a
workspace. Select an organization install policy by setting `KAGOME_USER_ORGANIZATION_POLICY` or
`KAGOME_PROJECT_ORGANIZATION_POLICY` to an absolute file path, an HTTPS policy URL, or
`github:OWNER/REPO`. The report shows each governing document and its digest. Add `--json` for the
full findings with subject, rule, authority and dependency path. Blocking findings cause exit
status 1. Advisory findings remain visible in both this report and `facet doctor --ci`.

Use `facet policy source show --scope project` to see the applicable organization, user and project
policies. Add `--json` for structured output. Preview a file with
`facet policy source set rules.yaml --scope project` and add `--apply` to save it in
`.agents/policy.yaml`. Use `--scope user` to edit `~/.config/kagome/policy.yaml`. Set
`KAGOME_ORGANIZATION_SOURCE_POLICY` to the path of an administrator-managed policy. A source must
pass every applicable layer. Run `facet doctor --ci` to check installed configuration in CI.

```yaml
version: 1
allow:
  - git: https://github.com/example/team-skills
  - http: https://registry.example.org
  - inline
```
