window.RPG_DASHBOARD_CONFIG = {
  title: "Codex Party",
  subtitle: "Coding sessions, repository work, and verification at a glance.",
  eyebrow: "Codex Ready Room",
  refreshLabel: "Starter",
  party: [
    { name: "Lead Codex", role: "Knight", level: 11, lives: 3, status: "active", contextHeadroom: 79, mission: "Implementing the requested change", sprite: "" },
    { name: "Repo Scout", role: "Ranger", level: 8, lives: 2, status: "ready", contextHeadroom: 88, mission: "Mapping the relevant source files", sprite: "" },
    { name: "Test Runner", role: "Black Mage", level: 7, lives: 1, status: "active", contextHeadroom: 67, mission: "Running focused verification", sprite: "" },
    { name: "Review Agent", role: "White Mage", level: 6, lives: 1, status: "manual", contextHeadroom: 46, mission: "Waiting for the final diff", sprite: "" }
  ],
  tools: [
    { title: "Codex", group: "Core", description: "Primary coding session.", status: "active", href: "#" },
    { title: "Git History", group: "Code", description: "Commits, branches, and current changes.", status: "ready", href: "#" },
    { title: "Test Suite", group: "QA", description: "Focused project verification.", status: "active", href: "#" },
    { title: "Issue Board", group: "Planning", description: "Requested work and owner decisions.", status: "manual", href: "#" }
  ],
  quests: [
    { title: "Implement the change", tag: "Main Quest", progress: 68 },
    { title: "Review the diff", tag: "Quality", progress: 42 },
    { title: "Prepare the release", tag: "Launch", progress: 20 }
  ]
};
