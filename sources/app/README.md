<p align="center">
  <a href="https://github.com/agents-tools/app">
    <img src="https://raw.githubusercontent.com/agents-tools/.github/HEAD/profile/assets/icon.png" width="160" alt="agents organization mark">
  </a>
</p>

<h1 align="center">Agents App</h1>

<p align="center">
  Manage agent skills, instructions, and configuration in a native macOS app.
</p>

<p align="center">
  <a href="https://github.com/agents-tools/app/releases/latest">Latest release</a> ·
  <a href="https://agents-tools.github.io/">Website</a>
</p>

<p align="center">
  <a href="#install">Install</a> ·
  <a href="#quick-start">Quick start</a> ·
  <a href="#features">Features</a> ·
  <a href="#related">Related</a>
</p>

## Install

Agents App requires macOS 15 or later and supports Apple silicon and Intel Macs.
Signed and notarized universal binaries are distributed through GitHub Releases
and Homebrew Cask.

```sh
brew install --cask agents-tools/tap/agents-app
```

You can also download the notarized universal ZIP from the
[latest GitHub release](https://github.com/agents-tools/app/releases/latest).
Unzip it, move `Agents App.app` to Applications, and open it. Each release also
provides a SHA-256 checksum for the ZIP.

## Quick start

1. Open **Agents App** and select **User Configuration** in the scope picker to
   work with user-level configuration.
2. For a project, open **Scope Actions**, choose **Add Project…**, and select
   the project directory. Pick that project in the scope picker to inspect and
   manage its configuration. The project list is stored in app preferences.
3. Open **Skills** to browse the selected scope. Choose **Add from Source…** to
   inspect a source and select the content you want. Review the proposed
   changes, then apply them. Open **Instructions & Rules** to
   inspect instruction mappings and preview or copy named prompts.

## Features

- Browse skills and configuration by client, inspect installed components, and
  check deployment status and diagnostics.
- Edit declarations in forms, review updates and removals, or restore content
  from the lockfile. Create a local skill or project instructions from a preview.
- Subscribe to sources, inspect file differences, and mark reviewed content as
  read. Import supported configuration through a review step.
- Inspect MCP server settings and choose **Test Connection…** to test a server.
  From **Overview**, choose **Detect Clients…** to inspect installed clients,
  observed versions, PATH coverage, and configuration locations.
- Back up and restore local sessions and configuration for Codex, Claude Code,
  and Gemini CLI, with optional project configuration.
- Open **Accounts → Credentials** to save and switch desktop logins or manage
  separate CLI profiles. Switching the Mac login also affects the default CLI.
- Open **Accounts → Usage** to see saved quotas and token counts offline.
  Choose **Refresh** on a CLI profile to request current observations.
- Use optional on-device assistance on macOS 26 or later to explain selected
  skills and configuration changes, translate skill descriptions, or summarize
  updates when the system model is available.

## Related

- [Agents Core](https://github.com/agents-tools/agents-core) — open-source Swift
  libraries powering skills, instructions, manifests, locks, and updates.
- [Agents CLI](https://github.com/agents-tools/cli) — open-source command-line
  interface.
- [Issue Tracker](https://github.com/agents-tools/app/issues) — report bugs or
  request features for Agents App.
