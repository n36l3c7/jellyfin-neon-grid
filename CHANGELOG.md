# Changelog

All notable changes to this project are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2026-12-09

### Added

- Screenshot gallery on the documentation site, and a screenshot in the README.

### Changed

- The public `--neon-*` variables are frozen: renaming or removing one now requires a major version.
- The jsDelivr path is `@1`, in the install line and in the font URLs of the stylesheet. Installations that import `@0` stay on 0.9.0 until the line is updated.

## [0.9.0] - 2026-12-09

### Added

- Compatibility notes for older TV browsers in the documentation.

### Fixed

- Long page titles in the header end in an ellipsis instead of running under the buttons.
- The user button no longer touches the screen edge in the mobile layout.
- The login panel no longer leaves empty room for a disclaimer the server does not set.
- Screenshot suite: the player controls are captured reliably on touch layouts.

## [0.8.0] - 2026-12-09

### Added

- Dialogs on the surface colour with a neon border and a soft glow, a darker page dim, and ruled headers and footers. Full-screen dialogs stay unframed.
- Action sheets and context menus: accent tint with a left bar on hover, accent check on the selected entry, red delete entry, restyled radio buttons.
- Menus, popovers, dialogs and tooltips of the Modern layout, matching the Legacy ones.
- Toasts with an accent border.
- Screenshot suite: library filter, detail menu, confirmation dialog and metadata editor.

## [0.7.0] - 2026-12-09

### Added

- Sliders: red with a glow for playback position, accent for volume and settings, restyled track, buffer and seek bubble, red chapter ticks.
- Video player: fade-only top bar, darker bottom fade, display font for times, outlined play and pause button, chamfered skip button, framed up next dialog.
- Now playing bar on the surface colour with a neon top line, and matching colours on the queue page.

## [0.6.0] - 2026-12-09

### Added

- Detail pages: full-page backdrop, blurred and dimmed, controlled by the new `--neon-backdrop-blur` and `--neon-backdrop-dim` variables. The TV layout skips the blur.
- Title ribbon as a dark band between two neon lines, glowing title, framed poster.
- Action buttons as outlined discs, with Play as a filled chamfered button; played state in red and favourite in amber.
- Amber tagline, display font on detail labels and ratings.
- Episode lists: framed thumbnails, display font titles, and a blue bar with a light tint on hover.

## [0.5.0] - 2026-12-09

### Added

- Header: clear at the top of the page and solid with a neon line once scrolled, on browsers with scroll-driven animations; solid everywhere else. The TV header stays clear.
- Tabs in the display font, with a glowing label and a neon underline on the active one. The library links of the Modern layout get the same treatment.
- Wordmark logo in the Modern header, and a chamfered accent tile for the user button.
- Drawer on the surface colour with a neon edge, amber section headers and a blue selected item with a left bar.
- Starfield, glowing horizon and perspective floor behind the home and login pages, controlled by the new `--neon-horizon` and `--neon-floor-opacity` variables.
- Login page: framed panel, wordmark above it, glowing title and light scanlines.

## [0.4.0] - 2026-12-09

### Added

- Cards: thin neon frame at rest that brightens on hover, with a halo along the edge instead of the stock dark veil. Nothing lifts or zooms.
- Slice-shift glitch on the cover when the pointer enters a card, once, on pointer devices only. It is skipped with reduced motion and on browsers that cannot load the embedded filter.
- Overlay buttons on dark discs with a neon rim; played state in red and favourite in amber.
- Red chamfered badges for the played tick and the unplayed count, and red progress bars with a glow, in both layouts.
- Display font on card titles, alphabet picker with a glowing selected letter, paging and search field accents.

## [0.3.0] - 2026-12-09

### Added

- The theme stylesheet, `jellyfin-neon.css`, with its foundation: public `--neon-*` variables, mapping of the Jellyfin palette, Rajdhani for titles and controls, text selection and scrollbars.
- Logo replacement in the header of both layouts, the TV layout and the splash screen, embedded in the stylesheet.
- Chamfered filled buttons, accent hover on icon buttons, and restyled inputs, selects, checkboxes and labels in the Modern and Legacy layouts.
- Amber marker in front of section headings.
- `npm run logo:embed`, which regenerates the embedded logo from `assets/logo/embedded/`.
- Configuration reference in the README and on the documentation site.

## [0.2.0] - 2026-12-09

### Added

- Docker Compose file for a local Jellyfin pinned to 12.4.
- Script that generates a placeholder media library named after real titles.
- Script that configures the server: first-run wizard, three libraries with their thumbnails, library scan, and played, in-progress and favourite states.
- Script that installs or removes the theme as server custom CSS.
- Playwright screenshot suite covering the Modern, Legacy and TV layouts on desktop and phone viewports.

## [0.1.0] - 2026-12-09

### Added

- Repository scaffolding: licence, README, changelog, package manifest.
- Stylelint configuration and a lint workflow that runs on every push and pull request.
- Assets: Rajdhani web font (weights 500, 600, 700) with its licence, logo, square logo icon, library thumbnails.
- Approved static design mockups for every area of the interface.
- GitHub Pages site skeleton in `docs/`.

[1.0.0]: https://github.com/n36l3c7/jellyfin-neon-grid/releases/tag/v1.0.0
[0.9.0]: https://github.com/n36l3c7/jellyfin-neon-grid/releases/tag/v0.9.0
[0.8.0]: https://github.com/n36l3c7/jellyfin-neon-grid/releases/tag/v0.8.0
[0.7.0]: https://github.com/n36l3c7/jellyfin-neon-grid/releases/tag/v0.7.0
[0.6.0]: https://github.com/n36l3c7/jellyfin-neon-grid/releases/tag/v0.6.0
[0.5.0]: https://github.com/n36l3c7/jellyfin-neon-grid/releases/tag/v0.5.0
[0.4.0]: https://github.com/n36l3c7/jellyfin-neon-grid/releases/tag/v0.4.0
[0.3.0]: https://github.com/n36l3c7/jellyfin-neon-grid/releases/tag/v0.3.0
[0.2.0]: https://github.com/n36l3c7/jellyfin-neon-grid/releases/tag/v0.2.0
[0.1.0]: https://github.com/n36l3c7/jellyfin-neon-grid/releases/tag/v0.1.0
