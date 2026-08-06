window.RPG_DASHBOARD_CONFIG = {
  title: "OpenCode Party",
  subtitle: "Coding workers, tool lanes, and context health in one ready room.",
  eyebrow: "OpenCode Guild",
  refreshLabel: "Starter",
  party: [
    { name: "Project Lead", role: "Paladin", level: 12, lives: 3, status: "active", contextHeadroom: 76, mission: "Coordinating the current build", sprite: "" },
    { name: "Systems Worker", role: "Black Mage", level: 9, lives: 2, status: "active", contextHeadroom: 62, mission: "Repairing the local toolchain", sprite: "" },
    { name: "Research Scout", role: "Ranger", level: 7, lives: 1, status: "ready", contextHeadroom: 91, mission: "Finding the smallest correct approach", sprite: "" },
    { name: "QA Worker", role: "White Mage", level: 6, lives: 1, status: "manual", contextHeadroom: 43, mission: "Waiting for human proof approval", sprite: "" }
  ],
  tools: [
    { title: "OpenCode", group: "Core", description: "Main coding and worker console.", status: "active", href: "#" },
    { title: "Repository", group: "Code", description: "Current project source and history.", status: "ready", href: "#" },
    { title: "Test Bench", group: "QA", description: "Local checks and proof receipts.", status: "ready", href: "#" },
    { title: "Handoff Vault", group: "Knowledge", description: "Continuation notes for fresh workers.", status: "manual", href: "#" }
  ],
  quests: [
    { title: "Finish the current feature", tag: "Main Quest", progress: 72 },
    { title: "Run final checks", tag: "QA Quest", progress: 48 },
    { title: "Save the handoff", tag: "Safety", progress: 25 }
  ]
};
