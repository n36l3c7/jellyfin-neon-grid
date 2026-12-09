# Neon Grid

A cyberpunk neon CSS theme for the Jellyfin web client.

[![Lint](https://github.com/n36l3c7/jellyfin-neon-grid/actions/workflows/lint.yml/badge.svg)](https://github.com/n36l3c7/jellyfin-neon-grid/actions/workflows/lint.yml)
![Version](https://img.shields.io/badge/version-0.1.0-3d9bff)
[![Licence: MIT](https://img.shields.io/badge/licence-MIT-ffb224)](LICENSE)

Documentation: <https://n36l3c7.github.io/jellyfin-neon-grid/>

## Status

The project is under construction. Version 0.1.0 contains the repository
scaffolding, the assets and the approved design mockups. The theme stylesheet
itself arrives in 0.3.0; until then there is nothing to install on a server.
Progress is tracked in the [changelog](CHANGELOG.md).

## What it is

Neon Grid restyles the Jellyfin web interface with a dark `#07070d` base, a
perspective grid with a glowing horizon line, and three accents: blue for
interaction, red for progress and played state, amber for favourites and
ratings. It is written for Jellyfin 12.4 and targets both web layouts (Modern
and Legacy) on desktop, mobile and TV browsers.

It is a single self-contained stylesheet. It does not import or depend on any
other theme.

## Requirements

- Jellyfin server and web client 12.4.
- A client that applies server custom CSS: desktop and mobile browsers, the
  mobile apps, Jellyfin Media Player, and the Samsung Tizen app. Native TV
  apps that do not render the web client ignore custom CSS.

## Installation

Available from version 0.3.0. Two methods will be supported:

1. Paste the whole stylesheet into **Dashboard > Branding > Custom CSS**.
2. Import it from jsDelivr with a single line in the same field:

   ```css
   @import url("https://cdn.jsdelivr.net/gh/n36l3c7/jellyfin-neon-grid@1/jellyfin-neon.css");
   ```

## Quickstart

Open any file in [`mockups/`](mockups/) in a browser to see the approved
design. Each page is static HTML and has an options panel for the variants
that were considered. Start with `mockups/02-header-home-drawer.html`.

## Configuration

The theme will be recoloured from a small set of `--neon-*` custom properties
declared on `:root`. The reference is published together with the stylesheet
in 0.3.0. Renaming or removing one of these properties is a breaking change.

## Development

```sh
npm install
npm test
```

`npm test` runs stylelint on the theme and on the documentation stylesheet.
The screenshot suite against a local Docker Jellyfin is added in 0.2.0.

Repository layout:

| Path | Content |
| --- | --- |
| `assets/fonts/` | Rajdhani web font files and their licence |
| `assets/logo/` | Logo used by the theme |
| `assets/library/` | Library thumbnails that set the visual reference |
| `mockups/` | Approved static design mockups |
| `docs/` | GitHub Pages site |

Contributions are welcome through pull requests. Commit messages follow
[Conventional Commits](https://www.conventionalcommits.org/) and the project
follows [Semantic Versioning](https://semver.org/).

## Licence

The code is released under the [MIT licence](LICENSE).

The Rajdhani font in `assets/fonts/` is distributed under the SIL Open Font
License 1.1; see [`assets/fonts/OFL.txt`](assets/fonts/OFL.txt).

The logo in `assets/logo/` and the copy in `docs/assets/` are not covered by
the MIT licence and remain the property of their owner.
