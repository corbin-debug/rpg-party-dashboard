window.RPG_DASHBOARD_CONFIG = {
  title: "Claude Code Party",
  subtitle: "Lead work, exploration, tests, and review in one party roster.",
  eyebrow: "Claude Code Guild",
  refreshLabel: "Starter",
  party: [
    { name: "Lead Claude", role: "Paladin", level: 12, lives: 3, status: "active", contextHeadroom: 73, mission: "Leading the current implementation", sprite: "" },
    { name: "Explore Agent", role: "Ranger", level: 8, lives: 2, status: "ready", contextHeadroom: 92, mission: "Tracing the feature through the codebase", sprite: "" },
    { name: "Test Agent", role: "Black Mage", level: 7, lives: 1, status: "active", contextHeadroom: 64, mission: "Checking the important behavior", sprite: "" },
    { name: "Review Agent", role: "White Mage", level: 6, lives: 1, status: "manual", contextHeadroom: 41, mission: "Waiting for final owner direction", sprite: "" }
  ],
  tools: [
    { title: "Claude Code", group: "Core", description: "Main coding and coordination console.", status: "active", href: "#" },
    { title: "Project Files", group: "Code", description: "The current repository and working tree.", status: "ready", href: "#" },
    { title: "Test Bench", group: "QA", description: "Local behavior and regression checks.", status: "active", href: "#" },
    { title: "Plan Board", group: "Planning", description: "Current steps, decisions, and blockers.", status: "manual", href: "#" }
  ],
  quests: [
    { title: "Complete implementation", tag: "Main Quest", progress: 70 },
    { title: "Run the test pass", tag: "Quality", progress: 45 },
    { title: "Write the handoff", tag: "Continuity", progress: 18 }
  ]
};
