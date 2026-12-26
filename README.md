<p align="center">
  <a href="https://kagome-sh.github.io/">
    <img src="sources/standard/profile/assets/icon.png" width="160" alt="Kagome icon">
  </a>
</p>

<h1 align="center">kagome-sh.github.io</h1>

<p align="center">Source for the Kagome website and documentation.</p>

<p align="center">
  <a href="https://github.com/kagome-sh/kagome-sh.github.io/actions/workflows/ci.yml"><img src="https://github.com/kagome-sh/kagome-sh.github.io/actions/workflows/ci.yml/badge.svg?branch=master" alt="CI"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-blue" alt="License: MIT"></a>
</p>

<p align="center">
  <a href="https://kagome-sh.github.io/">Website</a> ·
  <a href="#develop">Develop</a> ·
  <a href="#content-sources">Content sources</a> ·
  <a href="#contributing">Contributing</a>
</p>

## Overview

This repository builds the [Kagome website](https://kagome-sh.github.io/), the
[Facet CLI reference](https://kagome-sh.github.io/docs/cli/) and the
[Facet v0.1 specification index](https://kagome-sh.github.io/spec/v0.1/). The site introduces the
Facet CLI and native macOS Facet.app for managing agent configuration, and kago for isolated
execution. The production site serves its fonts and images locally and requires no JavaScript.

## Develop

Use Node.js 22 (22.22 or later; `.nvmrc` selects the current Node 22 release).

```sh
npm ci
npm run dev
```

`site.json` holds the site's name, origin and upstream source paths. Edit product copy in
`src/content/`, page rendering in `scripts/render-site.mjs`, and styles in `src/site.css`. Restart
`npm run dev` after edits to regenerate the pages.

Install Chromium once, then run the complete local check:

```sh
npm run test:install
npm run check
```

The check verifies formatting, offline source digests and font reproduction, Markdown rendering,
generated HTML, the production build, internal links and anchors, and Playwright with axe. Browser
coverage includes all three pages in light and dark at 1280, 375 and 320 px, image loading, runtime
requests, keyboard order and focus, navigation, horizontal overflow, and exact spec responses. The
CI context is `site`; the shared source policy produces `policy / policy`.

To capture full-page screenshots of the production build in light and dark at 1280 and 375 px:

```sh
npm run build
npm run preview -- --host 127.0.0.1 --port 4173 --strictPort
# In another terminal:
npm run screenshots
```

Review `.build/screenshots/{home,cli}-{light,dark}-{1280,375}.png`. Generated HTML, screenshots and
test evidence live in ignored `.build/`; Vite writes the deployable site to ignored `dist/`.

## Content sources

[`sources.json`](sources.json) records each file's owning repository, full revision, upstream path,
local path, SHA-256 and any transform. `sources/` holds the input files and derived assets. GitHub
Pages artifacts omit hidden paths, so the site serves vendored files with the leading dot removed
from directory names such as `.github`; `check:links` rejects any hidden path in `dist/`. The font
license strips trailing spaces and tabs, with its upstream digest recorded as `source_sha256`. Never
edit these files by hand.

```sh
npm run sources:update
npm run sources:update -- --standard <full-sha> --spec <full-sha>
npm run sources:check
```

The updater uses GitHub's API. It resolves each repository's `master` once unless a full SHA is
supplied, and fetches every file at those immutable revisions. An optional `GH_TOKEN` provides
authenticated API access. Downloads are staged in `.build/sources/` and removed when the update
finishes. Review and commit `sources/` and `sources.json` together.

The organization catalog owns the promise, description, mark, repository groups, footer links and
maintainer line. The catalog can reference raw GitHub images or paths relative to its own directory.
The site serves the corresponding vendored copies. The organization also supplies DESIGN.md, Google
Sans Code and its license. Fonts are converted using the lockfile-pinned `wawoff2` WebAssembly
encoder. `sources:check` reproduces the conversion and verifies the snapshot offline.

The site owns its product copy, CLI reference and terminal example in `src/`. The terminal example
uses the script and recording beside the SVGs, and the social preview uses the Facet entry in the
catalog. Both use the organization's DESIGN.md and font.

The Pages artifact serves the specification Markdown, JSON schemas and agent profiles byte-for-byte
from the pinned `kagome-sh/spec` revision at `/spec/v0.1/`. The JSON Schema IDs and profile schema
references use that same base URL.

The policy workflow pin follows the organization's
[workflow integration guide](https://github.com/kagome-sh/.github/blob/master/docs/reference/workflow-integration.md).

## Deployment

[Pages](.github/workflows/pages.yml) builds and deploys pushes to `master`, or manual runs on
`master`, to https://kagome-sh.github.io/. Only the deployment job receives Pages and identity-token
write permissions. Its `pages` concurrency group does not cancel a running deployment. A following
`verify` job fetches every file of the deployed artifact from the live site and compares its bytes.
CI and policy run on branch pushes, pull requests and manual dispatch; policy also runs on
pull-request title edits.

## Contributing

Read the organization's
[contributing guide](https://github.com/kagome-sh/.github/blob/master/CONTRIBUTING.md) and
[maintenance change flow](https://github.com/kagome-sh/.github/blob/master/MAINTENANCE.md#change-flow).
Run `npm run check` and review screenshots before proposing a website change. Update the catalog and
specification in their owning repositories, then refresh the pinned snapshot here.

## License

Available under the [MIT License](LICENSE). Vendored content retains its owning
[organization](sources/standard/LICENSE), [CLI](src/content/LICENSE) and
[specification](sources/spec/LICENSE) notices. Google Sans Code is licensed under the
[SIL Open Font License 1.1](sources/standard/.github/design/fonts/OFL.txt).
