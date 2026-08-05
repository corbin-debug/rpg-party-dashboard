# RPG Party Dashboard

A productive, entertaining, nostalgic command center for tools, teams, AI workers, and side quests.

[Live demo](https://corbin-debug.github.io/rpg-party-dashboard/) | [Source](https://github.com/corbin-debug/rpg-party-dashboard)

![RPG Party Dashboard social preview](assets/social-preview.png)

![RPG Party Dashboard screenshot](assets/screenshot.png)

![RPG Party Dashboard demo](assets/demo.gif)

## What It Is

RPG Party Dashboard is a static browser dashboard with a game-party roster, HP bars, active battle glow, tool tiles, and quest cards. It takes the productivity, entertainment, and nostalgia of a classic JRPG party menu, the kind Final Fantasy fans instantly understand, and points it at modern teams, tools, and AI-agent workflows.

It is built with plain HTML, CSS, and JavaScript. No build step. No account. No server required for basic use.

Use it as a fun home base for:

- personal tools
- indie projects
- AI-agent rosters
- team links
- streaming setups
- maker dashboards
- game-flavored productivity boards

## Why This Exists

Most dashboards look like a spreadsheet got promoted by HR.

This one asks a better question: what if the dashboard you use with your team made AI-agent management productive, fast to understand, and actually fun to look at?

Use the sample data as-is, or swap in your own team, tools, agents, quests, links, and licensed character art.

## Features

- Final Fantasy-inspired retro JRPG layout
- Party members with roles, status labels, and HP bars
- Active members get a glowing aura and crossed-sword badge
- Working First live order plus Level, Lives, and Name sorting
- Smooth tile movement when a member enters battle or the roster order changes
- Fictional battle-cycle button so the static demo can show live reordering
- Configurable tool tiles and quest cards
- Zero dependencies
- Works by opening `index.html`
- Optional local server with `npm start`
- Public-safe sample data only
- Privacy-first Cloudflare Web Analytics with no analytics cookies

## Quick Start

Open `index.html` in a browser.

Or run the tiny local server:

```bash
npm start
```

Then open:

```text
http://127.0.0.1:4177
```

## Customize

Edit `dashboard.config.js`.

Add a party member:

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

The `sprite` field is optional. If it is blank, the dashboard uses the built-in CSS pixel character. If it points to a local image, the dashboard uses that sprite instead.

`contextHeadroom` powers the visible HP bar. In this dashboard, HP means Headroom Points: higher means the worker still has room to think; lower means the thread should be reborn into a fresh chat soon. This is sample data in the static demo, but you can wire it to any local agent/tool receipt that tracks conversation size.

## Character Art

Place character images in `assets/characters/`, then point party members at those files from `dashboard.config.js`.

Important: only commit character art to a public GitHub repo if the asset license allows public redistribution. Many purchased sprite packs allow use in your own project but do not allow uploading the raw art files for everyone else to copy. When in doubt, keep the purchased art local and publish the dashboard with the built-in fallback sprites.

This project is inspired by classic JRPG party-menu patterns. It is not affiliated with, sponsored by, or endorsed by Final Fantasy, Square Enix, or any other game publisher.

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

## Status Labels

- `active` means in battle now
- `ready` means available
- `manual` means human action needed
- `offline` means not running or not configured

## Public Safety

This repo ships with fictional sample data. It does not include private URLs, auth data, browser session data, local machine paths, client data, or business automation.

The live demo uses Cloudflare Web Analytics to count page views and visits without advertising profiles or analytics cookies. The site-beacon ID embedded in `index.html` is public by design and is not an account login key.

Run the safety check:

```bash
npm test
```

## License

MIT
