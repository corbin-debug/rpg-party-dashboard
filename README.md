# RPG Party Dashboard

> Run AI workers, missions, tools, and human decisions from a local-first RPG command center.

See who is working, what needs a human decision, and which conversations are running low on context. Search, filter, inspect, edit, import, and export your party without living in a terminal.

[Try the live demo](https://corbin-debug.github.io/rpg-party-dashboard/) | [Use this template](https://github.com/corbin-debug/rpg-party-dashboard/generate) | [Download the latest release](https://github.com/corbin-debug/rpg-party-dashboard/releases/latest)

No account. No backend. No dependencies. No build step. Plain HTML, CSS, and JavaScript. Your edits stay in your browser.

![RPG Party Dashboard v2 command center](assets/screenshot.png)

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
