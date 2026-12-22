# Gaming Observatory

A personal desktop archive for the games you play. Add games manually, record play sessions, keep notes and see your overall stats.

## Current status

**Version 0.1.0 — first implementation**

- Local SQLite database
- Game library with platform, genre and status
- Manual session logging with date, duration and notes
- Optional 1–10 game ratings and personal notes
- Dashboard statistics and recent activity
- No account or cloud database

## Technology

- Tauri 2 and Rust
- SQLite (bundled with the application)
- Bulma 1.0.2
- Vanilla JavaScript

## Development requirements

Install Rust, the Tauri CLI and the Tauri system dependencies for your Linux distribution. See: https://v2.tauri.app/start/prerequisites/

Install the Tauri CLI if needed:

```bash
cargo install tauri-cli --version "^2"
```

## Run in development

From the repository root:

```bash
cd src-tauri
cargo tauri dev
```

## Build

```bash
cd src-tauri
cargo tauri build
```

## Data location

The SQLite database is created in Tauri's application data directory as `gaming-observatory.sqlite3`. It is not stored in this Git repository.

## Behaviour

- Sessions are entered manually; the app does not attempt background game detection.
- Deleting a game also deletes its logged sessions.
- Ratings are optional and use a 1–10 scale.
- The first interface uses Bulma from its CDN, so an internet connection is currently needed to load Bulma styling.