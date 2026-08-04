window.RPG_DASHBOARD_CONFIG = {
  title: "RPG Party Dashboard",
  subtitle: "A command center for tools, teammates, and side quests.",
  eyebrow: "Guild Console",
  refreshLabel: "Static demo",
  party: [
    { name: "Pixel Captain", role: "Knight", level: 19, lives: 4, status: "active", contextHeadroom: 82, mission: "Keeping the launch board alive", sprite: "assets/characters/pixel-captain.png" },
    { name: "Systems Mage", role: "Black Mage", level: 14, lives: 3, status: "active", contextHeadroom: 68, mission: "Taming the local machine spirits", sprite: "assets/characters/systems-mage.png" },
    { name: "Growth Bard", role: "Bard", level: 12, lives: 2, status: "ready", contextHeadroom: 91, mission: "Writing hooks with dangerously high charm", sprite: "assets/characters/growth-bard.png" },
    { name: "Design Ranger", role: "Ranger", level: 11, lives: 2, status: "ready", contextHeadroom: 74, mission: "Polishing pixels until they behave", sprite: "assets/characters/design-ranger.png" },
    { name: "Docs Cleric", role: "White Mage", level: 9, lives: 1, status: "manual", contextHeadroom: 44, mission: "Healing messy paperwork", sprite: "assets/characters/docs-cleric.png" },
    { name: "Data Ninja", role: "Ninja", level: 7, lives: 1, status: "offline", contextHeadroom: 58, mission: "Guarding the spreadsheet dungeon", sprite: "assets/characters/data-knight.png" }
  ],
  tools: [
    { title: "Arcane Console", group: "Core", description: "Main control room for daily work.", status: "ready", href: "#" },
    { title: "Pixel Forge", group: "Creative", description: "Design sandbox and asset bench.", status: "ready", href: "#" },
    { title: "Quest Ledger", group: "Planning", description: "Tasks, goals, and battle notes.", status: "active", href: "#" },
    { title: "Inbox Shrine", group: "Comms", description: "Messages that need human judgment.", status: "manual", href: "#" },
    { title: "Analytics Crystal", group: "Signals", description: "Numbers, trends, and suspicious charts.", status: "ready", href: "#" },
    { title: "Build Furnace", group: "Systems", description: "Local builds, checks, and tiny goblin fires.", status: "active", href: "#" },
    { title: "Docs Vault", group: "Knowledge", description: "Notes, playbooks, and hard-won lessons.", status: "ready", href: "#" },
    { title: "Map Room", group: "Research", description: "Competitors, references, and scout reports.", status: "offline", href: "#" }
  ],
  quests: [
    { title: "Ship the demo", tag: "Main Quest", progress: 82 },
    { title: "Polish README", tag: "Side Quest", progress: 64 },
    { title: "Add real links", tag: "Optional", progress: 28 }
  ]
};
