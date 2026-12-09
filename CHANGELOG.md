# Changelog

All notable changes to this project are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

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

[0.2.0]: https://github.com/n36l3c7/jellyfin-neon-grid/releases/tag/v0.2.0
[0.1.0]: https://github.com/n36l3c7/jellyfin-neon-grid/releases/tag/v0.1.0
