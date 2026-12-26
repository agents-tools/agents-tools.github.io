## Install

### Facet.app

Manage agent configuration, credentials and quotas in the native macOS app. Facet.app requires macOS
15 or later and supports Apple silicon and Intel Macs.

```sh
brew install --cask kagome-sh/tap/facet
```

You can also download the signed and notarized universal ZIP from the
[latest GitHub release](https://github.com/kagome-sh/app/releases/latest). Unzip it and move
`Facet.app` to Applications.

### Facet CLI

Use the CLI to apply one declaration across coding agents.

```sh
brew install kagome-sh/tap/facet
facet --help
```

### kago

Install the CLI to run coding agents in isolated, persistent Linux micro-VMs.

```sh
brew install kagome-sh/tap/kago
```

## Usage

Declare skills, instructions and other components in `facet.yaml`. Facet previews updates, records
the resolved configuration in `facet.lock`, and restores it across supported agents.

```sh
facet update
facet update --apply
facet install
facet install --dry-run
facet doctor
```

See the [Facet CLI reference](/docs/cli/) and the [Facet v0.1 specification](/spec/v0.1/) for the
configuration contract.

kago uses `kago.json` for execution settings. Launch a provider with quota-based account selection
using `--auto`, or grant a workspace read-only access with `--ro`.

```sh
kago codex --auto -- --version
kago claude -p work --ro "$PWD"
```
