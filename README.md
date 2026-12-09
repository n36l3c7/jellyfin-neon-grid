# Neon Grid

A cyberpunk neon CSS theme for the Jellyfin web client.

[![Lint](https://github.com/n36l3c7/jellyfin-neon-grid/actions/workflows/lint.yml/badge.svg)](https://github.com/n36l3c7/jellyfin-neon-grid/actions/workflows/lint.yml)
![Version](https://img.shields.io/badge/version-0.2.0-3d9bff)
[![Licence: MIT](https://img.shields.io/badge/licence-MIT-ffb224)](LICENSE)

Documentation: <https://n36l3c7.github.io/jellyfin-neon-grid/>

## Status

The project is under construction. Version 0.2.0 contains the repository
scaffolding, the assets, the approved design mockups and the local test
environment. The theme stylesheet itself arrives in 0.3.0; until then there is
nothing to install on a server.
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

### Local test server

The theme is checked against a disposable Jellyfin 12.4 running in Docker.
You need Docker with Compose, ffmpeg on `PATH` and Node.js 22 or later.

```sh
npm run media          # generate the placeholder library (24 movies, 5 shows)
npm run server:up      # start Jellyfin on http://127.0.0.1:8097
npm run server:setup   # first-run wizard, libraries, scan, watched states
npx playwright install chromium
```

The media files are one short black clip copied under real titles, so the
metadata providers fetch artwork and descriptions. The setup script needs
internet access for that and takes a few minutes on the first run. The test
user and its random password are written to `.env`. Everything the server
stores lives in `.local/`. Neither is committed.

| Command | Purpose |
| --- | --- |
| `npm run theme:apply` | Install `jellyfin-neon.css` as the server custom CSS |
| `npm run theme:clear` | Remove the custom CSS |
| `npm run screenshots -- --label after` | Capture every key page into `.local/screenshots/after/` |
| `npm run server:down` | Stop the container |

The screenshot suite covers five configurations: the Modern and Legacy layouts
on desktop (1920x1080) and phone (390x844), and the TV layout. Use
`--only <text>` to capture the pages whose name contains the text and
`--configs modern-desktop,tv` to limit the configurations. The suite reports
the pages it could not capture; the images are reviewed by eye.

Repository layout:

| Path | Content |
| --- | --- |
| `assets/fonts/` | Rajdhani web font files and their licence |
| `assets/logo/` | Logo used by the theme |
| `assets/library/` | Library thumbnails that set the visual reference |
| `mockups/` | Approved static design mockups |
| `docs/` | GitHub Pages site |
| `scripts/` | Test server setup: media generation, server configuration, theme install |
| `tests/` | Screenshot suite |

Contributions are welcome through pull requests. Commit messages follow
[Conventional Commits](https://www.conventionalcommits.org/) and the project
follows [Semantic Versioning](https://semver.org/).

## Licence

The code is released under the [MIT licence](LICENSE).

The Rajdhani font in `assets/fonts/` is distributed under the SIL Open Font
License 1.1; see [`assets/fonts/OFL.txt`](assets/fonts/OFL.txt).

The logo in `assets/logo/` and the copy in `docs/assets/` are not covered by
the MIT licence and remain the property of their owner.
