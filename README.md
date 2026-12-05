# RPG Party Dashboard

> Run AI workers, missions, tools, and human decisions from a local-first RPG command center.

[![Live demo](https://img.shields.io/badge/live-demo-0d58cf?style=flat-square)](https://corbin-debug.github.io/rpg-party-dashboard/)
[![Latest release](https://img.shields.io/github/v/release/corbin-debug/rpg-party-dashboard?style=flat-square)](https://github.com/corbin-debug/rpg-party-dashboard/releases/latest)
[![MIT license](https://img.shields.io/badge/license-MIT-68f59a?style=flat-square)](LICENSE)
[![Zero runtime dependencies](https://img.shields.io/badge/runtime_dependencies-0-ffd86a?style=flat-square)](package.json)
[![GitHub Pages](https://img.shields.io/badge/GitHub_Pages-live-7ee8ff?style=flat-square)](https://corbin-debug.github.io/rpg-party-dashboard/)
[![Public safety test](https://img.shields.io/badge/public_safety-tested-f8fbff?style=flat-square)](scripts/validate-public-safety.mjs)

See who is working, what needs a human decision, and which conversations are running low on context. Search, filter, inspect, edit, import, and export your party without living in a terminal.

[Try the live demo](https://corbin-debug.github.io/rpg-party-dashboard/) | [Use this template](https://github.com/corbin-debug/rpg-party-dashboard/generate) | [Download the latest release](https://github.com/corbin-debug/rpg-party-dashboard/releases/latest)

No account. No backend. No dependencies. No build step. Plain HTML, CSS, and JavaScript. Your edits stay in your browser.

> **What you are seeing:** the hosted page is a fictional public demo. It does not automatically read OpenCode, Codex, Claude Code, or any private employee data. Use a starter preset today; the optional read-only local connector is the next major milestone.

![RPG Party Dashboard V2.0.1 guided tour](assets/readme-tour.gif)

<details>
<summary>Prefer a still image?</summary>

![RPG Party Dashboard v2 command center](assets/screenshot.png)

</details>

If this saves you from living inside a wall of chat tabs, [star the repository](https://github.com/corbin-debug/rpg-party-dashboard) so other builders can find it.

## The Real Thing: Kingdom of Corbino

This project is the public, open-source cousin of the private dashboard its creator, Corbin Chivers, uses every day to run his own AI team. He calls that board the **Kingdom of Corbino**. Here it is on a busy morning, captured unedited on **December 5, 2026 at 8:15 a.m. (Vancouver time)**. Nothing is hidden or staged.

![Kingdom of Corbino, Corbin Chivers' private AI team dashboard, on December 5, 2026 at 8:15 a.m. Vancouver time: 12 AI employees working, 223 on the roster, Release 168](showcase/kingdom-of-corbino-2026-12-05.png)

- **12 AI employees working** at the moment of capture, out of **223** on the roster
- Kingdom **Release 168** (v37.20.1), the brown "Lantern Hall" design
- **Last 14 days (Nov 21 to Dec 5, 2026):** 401 hours of AI work time (every employee's working time added together) and 113 hours with at least one AI employee on the job. These are AI working hours, not a claim of hours saved.
- Live memberships, balances, computers, the Battle Ring of employee cards and the Treasury are shown exactly as they were

[Watch the 20-second clip of the live board](showcase/kingdom-of-corbino-2026-12-05.mp4) | [Full-size image](showcase/kingdom-of-corbino-2026-12-05.png) | [Showcase history](showcase/README.md)

> The Kingdom reads Corbin's own private systems and is not part of this repository. The demo and template above use fictional sample data, so you can build your own party without connecting anything. Corbin shows business owners how he hires and runs AI employees at [Done by Command](https://donebycommand.com) and lists his other projects at [Chivers Ventures](https://chiversventures.com).

## Start In Three Minutes

### 1. Get your own copy

Click **Use this template** above, or download the latest release and unzip it.

### 2. Pick a starter party

If Node.js is installed, load the example closest to your setup:

```bash
npm run preset -- opencode
npm run preset -- codex
npm run preset -- claude-code
```

No Node.js? Copy the matching `dashboard.config.js` from `examples/` over the one in the project root.

### 3. Make it yours

Edit `dashboard.config.js`, then open `index.html`. You can also customize the party directly in the dashboard and export the result as JSON.

For the optional local server:

```bash
npm start
```

Then open `http://127.0.0.1:4177`.

## What You Get

- Searchable and filterable party roster for AI workers, teammates, or tools
- Command focus with missions, outputs, next actions, source health, and freshness
- A Needs You queue for human decisions, stale work, and disconnected workers
- HP bars for context headroom and rebirth timing
- Level, lives, and career XP fields with no forced scoring formula
- Clickable member and quest detail drawers
- Browser-local recruiting, editing, removal, and party ordering
- JSON import/export plus a two-step demo reset
- Active battle rows, tool launch commands, event history, and quest progress
- Keyboard controls, visible focus states, reduced-motion support, and responsive mobile layouts
- Ready-made OpenCode, Codex, and Claude Code starter examples
- Public-safe fictional sample data
- Zero runtime dependencies

## Starter Examples

The included examples give you useful labels and structure without making fake integration claims:

- **OpenCode:** manager, systems worker, research scout, and QA worker
- **Codex:** lead coding session, repo scout, test runner, and reviewer
- **Claude Code:** lead session, explore agent, test agent, and review agent

These are static starter configurations. They do not automatically read another application's activity. Update the file manually, customize the party in the browser, or connect the same fields to your own generated status data.

See [`examples/README.md`](examples/README.md) for details.

See the [public roadmap](ROADMAP.md) for the optional local connector, shareable party cards, and future theme packs.

## Why This Exists

Most dashboards look like a spreadsheet got promoted by HR.

RPG Party Dashboard borrows the fast visual language of a classic JRPG party menu and applies it to modern AI-assisted work. Instead of digging through chat tabs, status logs, and half-finished tasks, you get one roster that answers:

- Who is working now?
- What is each worker doing?
- Who needs a human decision?
- Which conversation needs a fresh start?
- Which tools and quests matter next?

## Customize Your Party

Edit `dashboard.config.js`, use **Recruit member**, or choose **Customize selected member** in the dashboard.

```js
{
  id: "design-ranger",
  name: "Design Ranger",
  role: "Product Design",
  className: "Ranger",
  level: 14,
  lives: 2,
  xp: 82100,
  status: "active",
  phase: "Reviewing",
  contextHeadroom: 74,
  mission: "Polishing the launch page",
  nextAction: "Review the responsive proof",
  latestOutput: "Mobile layout passed",
  source: "Local status file",
  sourceHealth: "fresh",
  elapsed: "18m",
  href: "https://example.com/proof",
  sprite: "assets/characters/design-ranger.png"
}
```

The `sprite` field is optional. Leave it blank to use the built-in CSS pixel character, or point it at a local image.

`contextHeadroom` powers the HP bar. Higher means the conversation still has room to think. Lower means it is time to move the work into a fresh chat. Level, lives, and XP are deliberately manual so you can use the progression rules that fit your team.

Available status values:

- `active`: in battle now
- `ready`: available
- `manual`: human action needed
- `stale`: the source needs a refresh
- `offline`: not running or not configured

Add a tool tile:

```js
{
  title: "Pixel Forge",
  group: "Creative",
  description: "Design sandbox and asset bench.",
  status: "ready",
  href: "#"
}
```

## Browser Controls

- `/` focuses party search.
- `Escape` closes an open drawer or editor.
- **Export** downloads the current browser-local configuration as JSON.
- **Import** loads a previously exported V2 configuration.
- **Reset demo** requires a second confirmation before clearing local changes.

The dashboard stores browser edits under its own local storage key. It does not send your party data anywhere.

## Character Art

Place character images in `assets/characters/`, then point party members at those files from `dashboard.config.js`.

Only publish character art when its license allows public redistribution. When in doubt, keep purchased art local and use the built-in fallback sprites in the public repository.

This project is inspired by classic JRPG party-menu patterns. It is not affiliated with, sponsored by, or endorsed by Final Fantasy, Square Enix, or any other game publisher.

## Public Safety

This repository ships with fictional sample data. It does not include private URLs, account access data, browser sessions, local machine paths, client data, or business automation.

The live demo uses Cloudflare Web Analytics to count visits without advertising profiles or analytics cookies.

Run the public-safety check:

```bash
npm test
```

## License

MIT

Contributions are welcome. Read [CONTRIBUTING.md](CONTRIBUTING.md) before opening a pull request, and use [SECURITY.md](SECURITY.md) for vulnerability reporting.
