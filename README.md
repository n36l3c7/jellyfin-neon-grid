# Neon Grid

A cyberpunk neon CSS theme for the Jellyfin web client.

[![Lint](https://github.com/n36l3c7/jellyfin-neon-grid/actions/workflows/lint.yml/badge.svg)](https://github.com/n36l3c7/jellyfin-neon-grid/actions/workflows/lint.yml)
![Version](https://img.shields.io/badge/version-1.0.0-3d9bff)
[![Licence: MIT](https://img.shields.io/badge/licence-MIT-ffb224)](LICENSE)

Documentation: <https://n36l3c7.github.io/jellyfin-neon-grid/>

![Home page with the Neon Grid theme](docs/assets/screenshots/home.jpg)

More screenshots are in the
[gallery](https://n36l3c7.github.io/jellyfin-neon-grid/#gallery).

## Status

Stable. Version 1.0.0 covers every area of the web client in the Modern and
Legacy layouts, on desktop, mobile and TV, and freezes the public `--neon-*`
variables.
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
- Older TV browsers are supported: the base rules avoid `backdrop-filter`,
  `:has()`, `inset`, `clamp()` and flex `gap`. Newer features, such as the
  header that fades in on scroll, are progressive enhancements. The TV layout
  uses no blur.

## Installation

Use one of the two methods, in **Dashboard > Branding > Custom CSS**:

1. Import the theme from jsDelivr with a single line:

   ```css
   @import url("https://cdn.jsdelivr.net/gh/n36l3c7/jellyfin-neon-grid@1/jellyfin-neon.css");
   ```

   `@1` follows the latest 1.x release. Pin an exact version, for example
   `@1.0.0`, to stay on it.

2. Or paste the whole content of [`jellyfin-neon.css`](jellyfin-neon.css).

Save, then reload the client with a hard refresh.

The theme loads the Rajdhani font from jsDelivr in both cases. Without
network access to jsDelivr the titles fall back to the system font.

Jellyfin does not apply custom CSS to the administration dashboard, so the
dashboard keeps its stock look.

## Quickstart

Import the theme and change the accent colour, all in the Custom CSS field:

```css
@import url("https://cdn.jsdelivr.net/gh/n36l3c7/jellyfin-neon-grid@1/jellyfin-neon.css");

:root {
  --neon-accent-rgb: 0, 229, 255;
  --neon-accent-channels: 0 229 255;
}
```

The static mockups the design was approved on are in [`mockups/`](mockups/);
open any of them in a browser.

## Configuration

The theme is customised by overriding `--neon-*` custom properties on
`:root`, after the import line or after the pasted stylesheet. The set is
frozen since 1.0.0: renaming or removing one of these properties is a
breaking change and bumps the major version.

| Property | Default | Purpose |
| --- | --- | --- |
| `--neon-bg` | `#07070d` | Page background. |
| `--neon-surface` | `#0e0f1a` | Panels, header, drawer, dialogs. |
| `--neon-surface-2` | `#161829` | Raised controls: buttons, fields. |
| `--neon-text` | `#eef1ff` | Main text. |
| `--neon-muted` | `#9aa3c7` | Secondary text, labels, descriptions. |
| `--neon-accent-rgb` | `61, 155, 255` | Interaction and focus colour, as comma-separated RGB. |
| `--neon-accent-channels` | `61 155 255` | The same colour, space-separated. Keep it in sync with --neon-accent-rgb. |
| `--neon-red-rgb` | `255, 59, 92` | Progress, played state, badges, destructive actions. |
| `--neon-amber-rgb` | `255, 178, 36` | Favourites, ratings, section markers. |
| `--neon-on-accent` | `#07070d` | Text and icons on an accent-coloured surface. |
| `--neon-radius` | `6px` | Corner radius of cards and images. |
| `--neon-chamfer` | `8px` | Size of the cut corner on filled buttons. |
| `--neon-glitch-time` | `0.4s` | Duration of the card hover glitch. |
| `--neon-horizon` | `68%` | Height of the horizon line behind the home and login pages. |
| `--neon-floor-opacity` | `1` | Visibility of the starfield, horizon and floor. `0` hides them. |
| `--neon-backdrop-blur` | `14px` | Blur of the backdrop image behind detail pages. |
| `--neon-backdrop-dim` | `0.72` | Darkness of the veil over that backdrop, from 0 to 1. |
| `--neon-font-display` | `"Rajdhani", ...` | Titles, buttons, labels. |
| `--neon-font-body` | `"Noto Sans", ...` | Body text. |
| `--neon-logo` | `embedded image` | Wordmark logo, as a url("...") value. |
| `--neon-logo-icon` | `embedded image` | Square logo icon, as a url("...") value. |

To replace the logo, point both logo properties at images you host:

```css
:root {
  --neon-logo: url("https://example.com/wordmark.png");
  --neon-logo-icon: url("https://example.com/icon.png");
}
```

The embedded logo is regenerated from `assets/logo/embedded/` with
`npm run logo:embed`.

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
| `docs/` | GitHub Pages site, with the screenshots of the gallery |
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
