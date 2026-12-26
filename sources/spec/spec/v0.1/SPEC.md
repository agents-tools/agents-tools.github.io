# Facet Specification v0.1

Kagome (k4e, GitHub `kagome-sh`) maintains Facet. The canonical base URL for v0.1 is `https://kagome-sh.github.io/spec/v0.1/`.

The key words **MUST**, **MUST NOT**, **SHOULD**, **SHOULD NOT**, and **MAY** are used as described in [RFC 2119] and [RFC 8174] when shown in uppercase.

## Project and user layout

A project commits `facet.yaml` and its JSON lockfile, `facet.lock`, at the project root alongside `AGENTS.md`. The root `facet.local.yaml` is a gitignored personal overlay.

| Project metadata path | Role |
| --- | --- |
| `.agents/instructions/`, `.agents/skills/` | Open standard roots for authored instructions and skills. |
| `.agents/policy.yaml`, `.agents/marketplaces.yaml` | Optional project policy and marketplace configuration. |
| `.agents/.facet/` | Local records and working files. It contains `installed.json`, `materializations.json`, `transaction.json`, `scope.lock`, `deployed/`, `packages/`, and `cache/`. |

User paths use the `kagome` namespace under the XDG base directories. The table shows the default locations.

| XDG base | Default directory | Entries |
| --- | --- | --- |
| `XDG_CONFIG_HOME` | `~/.config/kagome/` | `facet.yaml`, `facet.lock`, `policy.yaml`, `remotes.yaml`, `marketplaces.yaml`. |
| `XDG_DATA_HOME` | `~/.local/share/kagome/` | `credentials/cli`, `credentials/app`, `deployed/`, `packages/`, `bin/`. |
| `XDG_STATE_HOME` | `~/.local/state/kagome/` | `installed.json`, `materializations.json`, `cursor-host-plugins.json`, `transaction.json`, `scope.lock`, `git-refs.pending`, `recovery/`. |
| `XDG_CACHE_HOME` | `~/.cache/kagome/` | Disposable acquisition cache containing `git/`, `http/`, and `bundles/`. |

`kago.json` in the user configuration directory holds local execution-plane settings outside the Facet manifest contract. The open standard user roots `~/.agents/skills/` and `~/.agents/instructions/` mirror the project authored roots.

## Declarations and conformance

| Declaration | Role |
| --- | --- |
| Project `facet.yaml` | Repository intent. |
| User `facet.yaml` | User intent. Its top-level components belong to user scope. Named `profiles` contribute personal declarations to matching checkouts. |
| `facet.local.yaml` | Personal overlay. It can use visible project and user source aliases. Use `disableProfiles` to suppress named profiles or `disableProfiles: ["*"]` to suppress all profiles. |

A profile inherits the user manifest’s sources and default agents. It matches any of its `when` clauses. Within a clause every predicate must hold. `path` matches checkout roots and `remote` matches normalized Git identities. `has` requires one file pattern to match in the active checkout and `hasAll` requires every pattern to match. A leaf clause under `not` excludes a match when its predicates hold together. Conflicting definitions of a visible source alias are errors. Personal Claude Code plugin declarations default to local enablement.

An overlay requires a verified Git checkout. It MUST be untracked and stored only in the primary checkout. Implementations MUST reject a Git-tracked overlay or a separate copy in a linked worktree. The active checkout's Git index governs target writes. A personal-only output MUST NOT overwrite a Git-tracked target.

Readers MUST reject `lifecycle`, `packages`, `groups`, and `uses` in the overlay and in profile bodies. The overlay also excludes `exports`. `disableProfiles` is permitted only in the overlay.

Compatible components that resolve to the same output across layers MUST share ownership (`repository` and `personal`). An incompatible matching profile component defers to the repository component (`deferredToRepo`) or is overridden by the local overlay component (`overriddenByLocal`). After this precedence is applied, incompatible components from matching profiles MUST be reported as conflicts. Incompatible local and repository components MUST be reported as conflicts. Toolchains have the explicit override and opt-out rules below. `explain` reports these decisions and exits `1` on a conflict.

Project operations that accept `--pure` select repository declarations and skip personal profiles, the local overlay, and their diagnostics. Existing personal deployments remain in place during pure reconciliation. In user scope, `--pure` has no effect.

The [manifest], [lockfile], [policy], [discovery index], and [agent profile schema] use JSON Schema Draft 2020-12. A conforming manifest reader MUST apply YAML 1.2 Core scalar resolution and reject duplicate keys, invalid scalar kinds, unknown fixed fields, anchors, aliases, directives, multiple documents, and complex keys. Native decimals use `!!float` with exact JSON-number text. Readers MUST preserve their numeric kind and spelling and reject other explicit tags. The `x-agents-scalar-kind` and `x-agents-native-value` annotations express YAML-specific rules that require reader validation. Role validation, reference resolution, dependency-cycle detection, path containment, and byte verification are semantic checks.

| Level | Requirements |
| --- | --- |
| **L0 — Validation** | Validate the v0.1 document shapes, manifest scalar rules, and static lock invariants. Report malformed data and unsupported versions without loading sources, running executables, or writing to the environment. |
| **L1 — Config and assets** | Meet L0. Resolve and replay supported assets, lower them to declared client surfaces, enforce organization policy, and implement locked restoration, preview, and convergence checks. Preserve unrelated native settings and detect conflicts across applied, live, and desired state. |
| **L2 — Toolchains and runtime** | Meet L1. Resolve and restore supported toolchains under the provider guarantees, enforce Workspace Trust for repository-authored toolchains, and diagnose both layers. Check toolchain dependencies before publication and report unavailable guarantees. |

Implementations MUST identify the levels, client surfaces, and providers they support. Unsupported requests MUST produce actionable diagnostics. The [agent profiles] describe evidenced client routes and capabilities and are informative.

## Layer 1. Toolchains and runtime prerequisites

Declare `toolchains` in the repository manifest, the user manifest, a conditional user profile, or the local overlay. Each entry has an ID beginning with an ASCII letter or digit and containing only ASCII letters, digits, dot, underscore, and hyphen. The provider defines the package or release coordinates. Conditions restrict eligibility by scope, platform, or agent. External tools are observe-only by default.

Toolchain `requires`, executable `run.requires`, and MCP stdio `transport.requires` resolve against the effective toolchain set for the operation. In project scope that set comes from the repository manifest, matching enabled user profiles, and the local overlay. In user scope it comes from the top-level user manifest. Resolve IDs after precedence and opt-outs are applied. Implementations MUST reject unknown IDs and cycles. A disabled ID remains recognizable for diagnostics and cannot satisfy a requirement. Before restoring an active dependent, an implementation MUST verify that every required toolchain is eligible, enabled, and satisfies its guarantee. A hard unmet requirement MUST produce a blocking diagnostic naming the dependent and its prerequisite. A dependency grants no execution or installation authority.

For checkout reconciliation, a local overlay MAY override a repository or profile toolchain with the same ID, including by declaring `provider: external` for a user-managed binary. The replacement carries personal authority in the checkout. Without a local override, a matching profile toolchain defers to the repository definition of that ID. Incompatible definitions of an ID supplied by multiple active profiles MUST be reported as a conflict if precedence leaves the ID unresolved. `explain` exits `1` for such a conflict.

In the user manifest or local overlay, `disableToolchains` opts out of matching IDs locally. An ID is disabled if either declaration opts out. Use `["*"]` to disable all repository-declared IDs. Implementations MUST report an opted-out ID as `disabled` and skip both provisioning and observation for it. Unrelated eligible toolchains can proceed. An opt-out alone exits `0`. A hard unmet requirement of an active dependent or a blocking organization `deny` exits `1`. Project `--pure` ignores personal replacements and opt-outs.

### Provider restoration guarantees

| Provider | Guarantee | Required restore behavior |
| --- | --- | --- |
| `brew` | `verified-channel` | Use the recorded formula or cask and channel. Verify the resulting version against the recorded version when present and any applicable requirement. Report an unavailable historical version or version mismatch as a failure. |
| `npm` | `exact-package` | Use the exact recorded package version at the recorded origin when present. Verify recorded tarball integrity and the installed version. |
| `cargo` | `exact-package` | Use the exact recorded crate version at the recorded origin when present. Verify recorded package integrity and the installed version. |
| `go` | `exact-package` | Use the exact recorded module package version. Verify recorded module integrity and the installed version. |
| `github-release` | `exact-artifact` | Select the correct platform artifact, verify its bytes against a trusted locked SHA-256 digest, and publish the verified artifact atomically. |
| `external` | `observe-only` | Report availability and observed version evidence against the declared requirement. Never install, replace, or remove the external tool. Report insufficient evidence explicitly. |

The exact-package guarantee fixes the coordinate and version. Build outputs, transitive dependencies, and local executables can vary with platform and provider behavior. Providers MUST fail when the recorded guarantee cannot be honored and MUST reject substitutions of versions, origins, artifacts, and guarantees. Provider processes MUST use explicit arguments without shell interpolation, with bounded time and output and interactive prompts disabled.

## Layer 2. Configuration and assets

The component families are `skills`, `instructions`, `mcpServer`, `hook`, `subagent`, `command`, `lspServer`, `permissions`, `ignore`, and `plugin`. Components use the shared linker for source selection, conditions, groups, and producer exports. Declaration reads and static validation keep commands, endpoints, and runtime bindings inert.

A `kind: plugin` declaration has one identity in the component graph.

- A bundle specifies `source` and `path` and declares its mode explicitly. `mode: components` expands selected members into managed components. `select` filters component kinds and `exclude` names individual members.
- `mode: host` registers a bundle for explicit `agents`. A marketplace `pluginId` selects a catalog entry for one agent and implies host mode. It retains declaring-source provenance without a bundle resource pin. External bundles use frozen resources in the resolved ledger.
- File-based host registrations participate in the locked file transaction. Operations involving vendor plugin CLIs require explicit authorization. Removing a declaration can retire its owned file configuration. Vendor uninstall requires explicit cleanup. Organization policy treats host plugins as executable inputs.

Renderers MUST preserve meaningful declaration order and reject lowerings that the selected client surface cannot represent. They MUST track ownership of generated files and managed regions, such as a named MCP server entry or instruction block. Equal unmanaged values confer no ownership. Unrelated native settings MUST be preserved. Manifest permissions and ignore entries control the target agent's runtime and MUST be lowered within its supported semantics. They grant no authority to provision a toolchain or run package lifecycle actions.

## Portable desired lock and checkout state

`facet.lock` is the portable desired lock. Its version 1 JSON ledger records exact source inputs and uses, symbolic components, ordered occurrences and groups, verified resources, deployments, lowerings with named formats, and optional toolchain pins. Content objects hold non-secret bytes keyed by SHA-256 digest. Runtime bindings remain symbolic. A pending marketplace snapshot requires explicit deployment before becoming the desired deployed selection.

Project lock writers MUST exclude personal profile and overlay intent, their pins, and machine-local observations. Use symbolic deployment locations resolved against trusted roots. The toolchains map is optional. Absolute authored asset locations are host-bound and MUST be revalidated before replay. Portable writers MUST use relocatable asset locations.

A toolchain pin MUST contain portable coordinates and evidence. Executable paths, installation paths, credentials, machine IDs, trust receipts, and observation timestamps belong outside the pin. Platform artifacts are keyed by os-arch or os-arch-libc, such as `macos-arm64` or `linux-x86_64-gnu`. Each artifact has an HTTPS URL and a digest of `sha256:` followed by 64 lowercase hexadecimal digits. Restore MUST fail if a required matching artifact or verification input is unavailable. Writers MUST omit an empty toolchains map and preserve existing pins through asset-only updates and publication.

Version 1 checkout state (`CheckoutState`) in `.agents/.facet/installed.json` records the applied ledger, owner information, personal deployments, local receipts, and `driftedOrphans`. Reconciliation compares the desired ledger, the applied ledger, and the live targets. A divergent edit to the same owned region is a conflict. After a branch switch, reconciliation retires unchanged stale deployments and preserves edited stale targets as `driftedOrphans`. A missing lock gives no authority to retire repository deployments. An explicit empty lock selects an empty repository graph. Implementations MUST publish checkout state and its corresponding file changes in the same recoverable transaction.

Before replay, implementations MUST verify content bytes, logical references, and the integrity and applicability of the recorded lowerings. Branch switching and personal reconciliation update checkout state independently of the portable lock.

## Workspace Trust and organization policy

The trusted host selects the applicable organization policy. User `policy.yaml` also governs project operations, and project `.agents/policy.yaml` contributes separate authority when present. A manifest, producer, or imported package cannot select or override organization policy. A required policy that is unavailable, or a blocking violation, MUST prevent mutation and publication. Warn-mode findings are advisory. Off mode still reports the policy that was loaded.

Policy inheritance via `extends` MUST preserve the origin of each rule. Every applicable allow list and backend list must admit a toolchain. Denials and requirements accumulate and limits tighten. A child document MUST NOT weaken a parent's enforcement or its required version-conflict handling.

Toolchain `allow` and `deny` rules match IDs. A `*` matches within a segment and `**` matches across segments. Explicit empty lists admit none. Omitted or null lists add no constraint. Denials take precedence over allows. Each `require` entry names an exact ID that must be present in applicable intent. Requirements grant no trust. With `require_pinned_version`, managed toolchains MUST declare an exact version requirement and resolve to that version. Brew retains its verified-channel guarantee.

An enforced organization `deny` is a hard compliance blocker and exits `1`. Implementations MUST evaluate blocking policy before applying personal opt-outs or invoking providers. Trust, a personal replacement, an opt-out, and invocation flags cannot override a denial. An allowed personal opt-out is reported as `disabled` and exits `0` when remaining work succeeds and all required active components can run.

Authorization follows the declaration's `LayerOwner` into the linked checkout graph.

- `repository` toolchains require Workspace Trust for the selected declarations or explicit one-invocation authorization via `--install-toolchains` before provider mutation. In the absence of that authority, passive observation may proceed. A missing required runtime remains a blocker.
- `personal` toolchains from the user manifest, a matching profile, or the local overlay carry user authority, including when applied in a project. They remain subject to organization policy, provider guarantees, and the operation’s bounds on host mutation.
- `external` tools remain observe-only under either owner. Resolving a dependency from a personal declaration does not transfer personal authority to a repository toolchain.

## Operations

The following grammar defines the v0.1 CLI surface. Other interfaces MAY expose equivalent behavior.

| Command | Contract |
| --- | --- |
| `update [--apply]` | Resolve declared intent against admitted sources and providers. Preview by default. Apply publishes the reviewed desired lock with the corresponding asset deployments. Removing a toolchain declaration removes its pin. Shared packages are left installed. |
| `install [--dry-run \| --check] [--offline] [--pure] [--sync-plugins] [--skip-toolchains \| --toolchains-only] [--install-toolchains]` | Restore the existing lock and reconcile selected local state under current policy and trust. Use exact locked inputs. |
| `explain [--pure]` | Report effective declarations, layer and source provenance, and configuration conflicts without writing state. Declared component programs, toolchain providers, hooks, and lifecycle actions MUST remain inert. The implementation MAY inspect trusted local Git metadata, including worktree roots, remotes, and ignore rules (`.gitignore`). |
| `doctor [--probe <absolute-path>] [--pure] [--ci]` | Diagnose managed state, prerequisites, unsupported targets, policy findings, and PATH shadowing. Inspect passively by default. |
| `toolchain list \| trust [--apply [--reviewed-digest <digest>]] \| untrust` | List effective toolchains and their guarantees, ownership, and authorization. Preview a workspace trust decision by default. Apply records local trust for the reviewed workspace and toolchain declarations. If given, the reviewed digest must match the current review. Untrust revokes local authorization. |

| Exit code | Meaning |
| --- | --- |
| `0` | Success. A successful preview may report pending changes. A successful convergence check confirms that the selected state is converged. |
| `1` | Operational failure, a blocker, an unconverged `install --check`, or a failing `doctor`. |
| `64` | Invalid usage, including conflicting flags or an invalid probe argument. |

### Locked restoration and host effects

Plain `install` reconciles locked files, file-based plugin registrations, and checkout state. Plain `install` MUST provision missing, eligible, enabled managed toolchains when authorized by Workspace Trust or personal ownership (from the user manifest, an active profile, or the local overlay), subject to organization policy, provider guarantees, `--offline`, and `--skip-toolchains`. It MUST NOT provision untrusted repository toolchains. They remain observe-only until authorized by `toolchain trust --apply` or by `--install-toolchains` for one invocation.

Use `--sync-plugins` to authorize vendor CLI synchronization after static restoration succeeds. Toolchain authority grants no permission to run vendor plugin commands. If synchronization fails after the file transaction commits, the operation reports the partial result and exits `1`.

`install --dry-run` reports pending restorations, stale deployments, preserved orphans, and blockers. `install --check` checks the same selected state and exits `1` for pending work, managed drift, conflicts, recorded checkout orphans, or other blockers. Reports MUST identify managed regions without exposing unrelated values, credentials, or binding contents. Both invocations are read-only and MUST avoid write locks, recovery, new upstream resolution, provider mutations, lifecycle actions, and vendor commands. An authorization flag can inform the report without granting either read-only invocation permission to mutate.

`--skip-toolchains` skips provisioning while still checking mandatory prerequisites for requested assets. `--toolchains-only` selects the runtime stage alone. Combining these flags is invalid, as is requesting installation with `--skip-toolchains --install-toolchains` or requesting vendor plugin synchronization with `--toolchains-only --sync-plugins`.

`--offline` uses verified local bytes and metadata and MUST enforce network-free behavior across both layers. Missing required content, policy evidence, or provider capability fails preflight before mutation. Install MUST preflight lock integrity, policy, authority, conflicts, and prerequisites. Authorized provider actions run outside the asset publication lock. Before publishing, the implementation MUST revalidate the lock, policy, trust decision, and local preconditions. On a changed precondition or required toolchain failure, it MUST withhold asset publication and report completed, failed, and skipped work. Successfully installed packages may remain available for retry. An applying operation MUST recover an interrupted asset transaction before publishing again.

### Diagnosis

Passive `doctor` inspects metadata, PATH entries, installed records, bundles, and locks without executing candidates, package managers, MCP servers, hooks, or lifecycle scripts. It SHOULD enumerate matching PATH entries before choosing a preferred candidate and report ambiguous evidence. `doctor --ci` MUST fail required checks that report unhealthy or unverified state. Unrelated warnings and available upstream updates alone do not fail the audit.

`doctor --probe <absolute-path>` authorizes a bounded version query of that exact path, subject to local trust and policy. The selected executable identity MUST be allowlisted. PATH-shadowed candidates, project-declared executables, and credential aliases MUST be excluded. A refused or failed requested probe exits `1`. Each query MUST use an explicit argument vector, a monotonic deadline, bounded output, and a noninteractive environment. A probe MUST leave installed state untouched.

## Well-Known discovery

Publishers expose the JSON [discovery index] at `/.well-known/agents/index.json`. The index MAY list skills, instructions, MCP definitions, and hosted marketplace indexes and MAY carry publisher metadata. Skills use the Agent Skills discovery 0.2.0 entry shape. For skill-only consumers, publishers MAY also serve a projection containing `$schema` set to `https://schemas.agentskills.io/discovery/0.2.0/schema.json` and a skills list at `/.well-known/agent-skills/index.json`. They MUST preserve each skill URL's resolved meaning when projecting to a different index path. [Agent Skills Discovery RFC]

Consumers MUST resolve relative artifact URLs against the index location and apply source admission to each fetched location. Before an artifact can be used, consumers MUST verify the digest of its retrieved bytes. An index and a digest do not establish trust in a publisher. A consumer MUST NOT execute discovered content solely because it appeared in an index. A hosted catalog points to a separate marketplace index and its own release evidence.

[RFC 2119]: https://www.rfc-editor.org/rfc/rfc2119
[RFC 8174]: https://www.rfc-editor.org/rfc/rfc8174
[manifest]: schemas/manifest.schema.json
[lockfile]: schemas/lockfile.schema.json
[policy]: schemas/policy.schema.json
[discovery index]: schemas/well-known-index.schema.json
[agent profile schema]: schemas/agent-profile.schema.json
[agent profiles]: profiles/
[Agent Skills Discovery RFC]: https://github.com/cloudflare/agent-skills-discovery-rfc
