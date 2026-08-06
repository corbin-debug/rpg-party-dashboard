# RPG Party Dashboard

> Turn AI workers, tools, and tasks into an RPG party you can understand at a glance.

See who is working, who needs attention, and which conversations are running low on context. Customize one JavaScript file, open the dashboard, and get back to the real work.

[Try the live demo](https://corbin-debug.github.io/rpg-party-dashboard/) | [Use this template](https://github.com/corbin-debug/rpg-party-dashboard/generate) | [Download the latest release](https://github.com/corbin-debug/rpg-party-dashboard/releases/latest)

No account. No dependencies. No build step. Plain HTML, CSS, and JavaScript.

![RPG Party Dashboard demo](assets/demo.gif)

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

Edit names, missions, links, and status values in `dashboard.config.js`, then open `index.html`.

For the optional local server:

```bash
npm start
```

Then open `http://127.0.0.1:4177`.

## What You Get

- One-screen party roster for AI workers, teammates, or tools
- HP bars for context headroom and rebirth timing
- Clear active, ready, manual, and offline states
- Working First, Level, Lives, and Name sorting
- Active battle glow and smooth roster movement
- Tool launch tiles and quest progress cards
- Ready-made OpenCode, Codex, and Claude Code starter examples
- Public-safe fictional sample data
- Zero runtime dependencies

## Starter Examples

The included examples give you useful labels and structure without making fake integration claims:

- **OpenCode:** manager, systems worker, research scout, and QA worker
- **Codex:** lead coding session, repo scout, test runner, and reviewer
- **Claude Code:** lead session, explore agent, test agent, and review agent

These are static starter configurations. They do not automatically read another application's activity. Update `dashboard.config.js` manually, or connect it to your own local receipts and status data.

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

Edit `dashboard.config.js`.

```js
{
  name: "Design Ranger",
  role: "Ranger",
  level: 11,
  lives: 2,
  status: "active",
  contextHeadroom: 74,
  mission: "Polishing the launch page",
  sprite: "assets/characters/design-ranger.png"
}
```

The `sprite` field is optional. Leave it blank to use the built-in CSS pixel character, or point it at a local image.

`contextHeadroom` powers the HP bar. Higher means the conversation still has room to think. Lower means it is time to move the work into a fresh chat.

Available status values:

- `active`: in battle now
- `ready`: available
- `manual`: human action needed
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
