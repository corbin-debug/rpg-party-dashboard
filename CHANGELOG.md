# Changelog

## 2.0.1 - 2026-08-26

### Added

- A permanent public-demo notice with direct Tour, Use This Template, and Download actions.
- A replayable five-step guided tour over the real dashboard interface.
- GitHub contributor, security, issue, pull-request, and roadmap files.

### Improved

- Restored Open Graph and X/Twitter social preview metadata.
- Clarified the difference between the fictional public demo and an optional local live connection.
- Strengthened the README first screen with release, license, dependency, Pages, and safety badges.

### Privacy

- The public tour explicitly states that the sample crew is fictional and disconnected from private employee and client data.
- No account, cloud backend, or private status feed was added.

## 2.0.0 - 2026-08-25

### Added

- A full visual command center with party search, status filters, command focus, active battles, a human-attention queue, event history, quests, and connected-tool commands.
- Clickable member and quest detail drawers.
- Browser-local member recruiting, editing, removal, and party ordering.
- JSON import/export and a two-step reset.
- Level, lives, and career XP fields with user-defined scoring.
- Keyboard controls, focus containment, accessible control names, responsive phone layouts, and reduced-motion support.

### Improved

- Long party names now wrap and resize instead of disappearing behind an ellipsis.
- Existing OpenCode, Codex, and Claude Code presets remain compatible through an automatic legacy-config adapter.
- The default sample now demonstrates missions, useful outputs, next actions, source freshness, and human review states.

### Privacy

- All editing and persistence stay inside the browser.
- Import and export operate on local JSON files only.
- The public demo still contains fictional sample data and no private worker, account, client, or machine information.

## 1.2.0 - 2026-08-05

### Added

- A three-minute setup path at the top of the README.
- Ready-made static starter configurations for OpenCode, Codex, and Claude Code.
- A small preset command that copies a selected starter into `dashboard.config.js`.
- A direct Use This Template path for faster setup.

### Improved

- The opening promise now explains the practical value before the artwork.
- Setup and customization instructions are shorter, clearer, and closer to the top.
- Public page descriptions now focus on worker status, human attention, and context headroom.

### Fixed

- Removed a duplicate Cloudflare Web Analytics script from the local public page source.

## 1.1.1 - 2026-08-05

### Added

- Privacy-first Cloudflare Web Analytics for real live-demo page views and visits.
- A versioned ready-to-run ZIP release asset so GitHub can report measurable downloads.

### Privacy

- No advertising profiles or marketing pixels.
- No analytics cookies.
- The Cloudflare site beacon is public by design and contains no account login value.

## 1.1.0 - 2026-08-04

### Added

- Working First roster order so active party members automatically rise to the front.
- Level, Lives, and Name sorting controls with a remembered preference.
- Smooth tile-swap animation when the roster order changes.
- A short green arrival flash when a member enters battle.
- A public-safe Demo Battle button for testing live reordering with fictional data.
- Level and life counts on the sample party cards.

### Improved

- Character art uses a consistent bottom baseline.
- Mobile sorting controls stack cleanly.
- Reduced-motion users still receive the reordered roster without movement effects.

### Safety

- The public demo still contains fictional sample data only.
- No private employee names, local paths, session history, account data, or login details are included.
