(function () {
  "use strict";

  const STORAGE_KEY = "rpg-party-dashboard-v2-local";
  const TOUR_STORAGE_KEY = "rpg-party-dashboard-v2-tour-seen";
  const GITHUB_URL = "https://github.com/corbin-debug/rpg-party-dashboard";
  const TOUR_STEPS = [
    {
      kicker: "Public demo",
      title: "This crew is fictional on purpose",
      copy: "Explore every control safely. This page is not connected to OpenCode, private employees, client data, or a cloud account.",
      target: ".top-command"
    },
    {
      kicker: "Step 1 of 4",
      title: "Read the battlefield in one glance",
      copy: "The signal strip shows active battles, human decisions, stale sources, and ready tools before you dig into details.",
      target: ".attention-strip"
    },
    {
      kicker: "Step 2 of 4",
      title: "Handle the human command queue",
      copy: "Needs You collects decisions, stale work, and disconnected sources instead of hiding them across a pile of chat tabs.",
      target: ".needs-board"
    },
    {
      kicker: "Step 3 of 4",
      title: "Inspect the complete mission",
      copy: "Each member shows the mission, phase, latest useful output, next command, source health, and conversation headroom.",
      target: ".command-focus"
    },
    {
      kicker: "Step 4 of 4",
      title: "Make the party yours",
      copy: "Recruit and edit members in the browser, import a starter preset, or export your local configuration as JSON.",
      target: ".top-actions"
    }
  ];
  const defaults = clone(window.RPG_DASHBOARD_V2_CONFIG || adaptLegacyConfig(window.RPG_DASHBOARD_CONFIG));
  const app = document.getElementById("app");
  const state = {
    config: loadConfig(),
    filter: "all",
    query: "",
    selectedMemberId: "",
    drawer: null,
    editorMemberId: null,
    lastFocus: null,
    resetArmed: false,
    tourOpen: new URLSearchParams(window.location.search).get("tour") !== "0" && !readLocalFlag(TOUR_STORAGE_KEY),
    tourStep: 0
  };
  let lastTourTarget = "";
  let announceTimer = 0;

  state.selectedMemberId = state.config.party?.[0]?.id || "";

  function clone(value) {
    return JSON.parse(JSON.stringify(value || {}));
  }

  function readLocalFlag(key) {
    try { return localStorage.getItem(key) === "1"; } catch { return false; }
  }

  function adaptLegacyConfig(value) {
    if (!value || typeof value !== "object") return {};
    const party = Array.isArray(value.party) ? value.party : [];
    return {
      meta: {
        title: value.title || "RPG Party Dashboard",
        subtitle: value.subtitle || "Know who is working, what changed, and what needs you.",
        mode: value.refreshLabel || "Starter preset",
        updatedAt: new Date().toISOString()
      },
      party: party.map((member, index) => ({
        ...member,
        id: safeId(member.id || member.name || `member-${index + 1}`),
        role: member.role || "Adventurer",
        className: member.className || member.role || "Adventurer",
        phase: member.phase || (member.status === "active" ? "Working" : "Standing by"),
        nextAction: member.nextAction || "Choose the next useful action",
        latestOutput: member.latestOutput || "No output recorded yet",
        source: member.source || "Starter configuration",
        sourceHealth: member.sourceHealth || (member.status === "offline" ? "offline" : "fresh"),
        elapsed: member.elapsed || "-",
        href: member.href || "#"
      })),
      tools: (Array.isArray(value.tools) ? value.tools : []).map((tool, index) => ({
        ...tool,
        id: safeId(tool.id || tool.title || `tool-${index + 1}`),
        lastCheck: tool.lastCheck || "Starter value"
      })),
      quests: (Array.isArray(value.quests) ? value.quests : []).map((quest, index) => ({
        ...quest,
        id: safeId(quest.id || quest.title || `quest-${index + 1}`),
        owner: quest.owner || party[0]?.name || "Party Lead",
        status: quest.status || "ready",
        nextAction: quest.nextAction || "Choose the next milestone",
        evidence: quest.evidence || "Starter configuration"
      })),
      events: []
    };
  }

  function esc(value) {
    return String(value ?? "").replace(/[&<>"']/g, (char) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      "\"": "&quot;",
      "'": "&#39;"
    }[char]));
  }

  function safeId(value) {
    return String(value || "item").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "item";
  }

  function safeHref(value) {
    const href = String(value || "").trim();
    if (!href || href === "#") return "";
    if (/^https:\/\//i.test(href)) return href;
    if (/^http:\/\/(127\.0\.0\.1|localhost)(:\d+)?(?:\/|$)/i.test(href)) return href;
    return "";
  }

  function safeSprite(value) {
    const source = String(value || "").trim();
    const match = source.match(/^(?:\.\.\/)?assets\/characters\/([a-z0-9-]+\.png)$/i);
    return match ? `assets/characters/${match[1]}` : "";
  }

  function loadConfig() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? normalizeConfig(JSON.parse(saved)) : normalizeConfig(defaults);
    } catch {
      return normalizeConfig(defaults);
    }
  }

  function normalizeConfig(value) {
    const input = value && typeof value === "object" ? value : {};
    const meta = { ...(defaults.meta || {}), ...(input.meta || {}) };
    return {
      meta: {
        title: String(meta.title || "RPG Party Dashboard").slice(0, 80),
        subtitle: String(meta.subtitle || "Know who is working, what changed, and what needs you.").slice(0, 180),
        mode: String(meta.mode || "Browser-local").slice(0, 60),
        updatedAt: String(meta.updatedAt || "sample").slice(0, 50)
      },
      party: Array.isArray(input.party) ? input.party.map(normalizeMember).slice(0, 20) : clone(defaults.party),
      tools: Array.isArray(input.tools) ? input.tools.map(normalizeTool).slice(0, 24) : clone(defaults.tools),
      quests: Array.isArray(input.quests) ? input.quests.map(normalizeQuest).slice(0, 24) : clone(defaults.quests),
      events: Array.isArray(input.events) ? input.events.map(normalizeEvent).slice(0, 50) : clone(defaults.events)
    };
  }

  function normalizeMember(member, index) {
    const row = member && typeof member === "object" ? member : {};
    return {
      id: safeId(row.id || row.name || `member-${index + 1}`),
      name: String(row.name || `Party Member ${index + 1}`).slice(0, 60),
      role: String(row.role || "Adventurer").slice(0, 80),
      className: String(row.className || "Adventurer").slice(0, 40),
      level: Math.max(1, Math.min(999, Number(row.level || 1))),
      lives: Math.max(0, Math.min(999, Number(row.lives || 0))),
      xp: Math.max(0, Math.min(999999999, Number(row.xp || 0))),
      status: ["active", "ready", "manual", "stale", "offline"].includes(row.status) ? row.status : "ready",
      phase: String(row.phase || "Standing by").slice(0, 60),
      mission: String(row.mission || "Standing by").slice(0, 140),
      nextAction: String(row.nextAction || "Choose a next action").slice(0, 180),
      latestOutput: String(row.latestOutput || "No output yet").slice(0, 220),
      contextHeadroom: Math.max(0, Math.min(100, Number(row.contextHeadroom ?? 100))),
      lastActiveAt: String(row.lastActiveAt || ""),
      source: String(row.source || "Manual update").slice(0, 100),
      sourceHealth: ["fresh", "stale", "offline"].includes(row.sourceHealth) ? row.sourceHealth : "fresh",
      elapsed: String(row.elapsed || "-").slice(0, 30),
      href: safeHref(row.href),
      sprite: safeSprite(row.sprite)
    };
  }

  function normalizeTool(tool, index) {
    const row = tool && typeof tool === "object" ? tool : {};
    return {
      id: safeId(row.id || row.title || `tool-${index + 1}`),
      title: String(row.title || `Tool ${index + 1}`).slice(0, 80),
      group: String(row.group || "Tool").slice(0, 50),
      description: String(row.description || "Not configured").slice(0, 180),
      status: ["active", "ready", "manual", "stale", "offline"].includes(row.status) ? row.status : "ready",
      lastCheck: String(row.lastCheck || "Unknown").slice(0, 50),
      href: safeHref(row.href)
    };
  }

  function normalizeQuest(quest, index) {
    const row = quest && typeof quest === "object" ? quest : {};
    return {
      id: safeId(row.id || row.title || `quest-${index + 1}`),
      title: String(row.title || `Quest ${index + 1}`).slice(0, 120),
      tag: String(row.tag || "Quest").slice(0, 40),
      owner: String(row.owner || "Party Lead").slice(0, 80),
      progress: Math.max(0, Math.min(100, Number(row.progress || 0))),
      status: ["active", "ready", "manual", "stale", "offline"].includes(row.status) ? row.status : "ready",
      nextAction: String(row.nextAction || "Choose the next milestone").slice(0, 180),
      evidence: String(row.evidence || "No evidence recorded").slice(0, 180)
    };
  }

  function normalizeEvent(event) {
    const row = event && typeof event === "object" ? event : {};
    return {
      at: String(row.at || "Now").slice(0, 30),
      memberId: safeId(row.memberId || "party"),
      label: String(row.label || "Party status updated").slice(0, 180),
      tone: ["good", "warn", "danger", "info"].includes(row.tone) ? row.tone : "info"
    };
  }

  function saveConfig(message) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.config));
      return message || "Local dashboard saved.";
    } catch {
      return "This browser blocked the local save. Export the JSON to keep your changes.";
    }
  }

  function announce(message) {
    const region = document.getElementById("status-message");
    if (!region) return;
    window.clearTimeout(announceTimer);
    region.textContent = "";
    window.setTimeout(() => {
      region.textContent = message;
      announceTimer = window.setTimeout(() => {
        if (region.textContent === message) region.textContent = "";
      }, 2400);
    }, 20);
  }

  function statusInfo(status) {
    const map = {
      active: { label: "In battle", symbol: ">", attention: false },
      ready: { label: "Ready", symbol: "+", attention: false },
      manual: { label: "Needs you", symbol: "!", attention: true },
      stale: { label: "Stale", symbol: "T", attention: true },
      offline: { label: "Offline", symbol: "X", attention: true }
    };
    return map[status] || map.ready;
  }

  function headroomLabel(value) {
    if (value <= 25) return "Rebirth now";
    if (value <= 45) return "Rebirth soon";
    if (value <= 65) return "Watch context";
    return "Healthy thread";
  }

  function relativeTime(value) {
    const timestamp = Date.parse(value || "");
    if (!Number.isFinite(timestamp)) return "Unknown";
    const minutes = Math.max(0, Math.floor((Date.now() - timestamp) / 60000));
    if (minutes < 1) return "Just now";
    if (minutes < 60) return `${minutes}m ago`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}h ago`;
    return `${Math.floor(hours / 24)}d ago`;
  }

  function refreshLabel(value) {
    return value === "sample" ? "Sample snapshot" : relativeTime(value);
  }

  function memberSprite(member, large) {
    const source = safeSprite(member.sprite);
    const className = large ? "member-sprite member-sprite-large" : "member-sprite";
    if (source) return `<img class="${className}" src="${esc(source)}" alt="" aria-hidden="true">`;
    return `<span class="${className} fallback-sprite" aria-hidden="true"><i></i><b></b></span>`;
  }

  function memberMatches(member) {
    const info = statusInfo(member.status);
    if (state.filter === "attention" && !info.attention) return false;
    if (state.filter === "active" && member.status !== "active") return false;
    if (state.filter === "ready" && member.status !== "ready") return false;
    if (state.filter === "offline" && !["stale", "offline"].includes(member.status)) return false;
    if (!state.query) return true;
    const haystack = [member.name, member.role, member.className, member.mission, member.phase, member.nextAction, member.latestOutput].join(" ").toLowerCase();
    return haystack.includes(state.query.toLowerCase());
  }

  function partyCard(member) {
    const selected = member.id === state.selectedMemberId;
    const status = statusInfo(member.status);
    return `<button class="party-member status-${esc(member.status)} ${selected ? "is-selected" : ""}" type="button" data-action="select-member" data-id="${esc(member.id)}" aria-pressed="${selected}">
      ${memberSprite(member, false)}
      <span class="party-member-copy">
        <span class="party-member-line"><strong data-fit-name>${esc(member.name)}</strong><em>${esc(status.label)}</em></span>
        <small>${esc(member.className)} | ${esc(member.role)}</small>
        <span class="career-line">LV ${member.level} | ${member.lives} ${member.lives === 1 ? "life" : "lives"} | ${member.xp.toLocaleString()} XP</span>
        <span class="mission-line">${esc(member.mission)}</span>
        <span class="hp-line"><b>HP</b><progress max="100" value="${member.contextHeadroom}" aria-label="${esc(member.name)} Headroom Points"></progress><i>${member.contextHeadroom}</i></span>
      </span>
    </button>`;
  }

  function attentionButton(label, count, filter, tone) {
    return `<button class="attention-command tone-${tone} ${state.filter === filter ? "is-active" : ""}" type="button" data-action="set-filter" data-filter="${filter}">
      <strong>${count}</strong><span>${esc(label)}</span>
    </button>`;
  }

  function renderDemoRibbon() {
    return `<section class="public-demo-bar" aria-label="Public demo notice">
      <div><strong>PUBLIC DEMO</strong><span>Fictional sample crew. Not connected to OpenCode or private employee data.</span></div>
      <nav aria-label="Public demo actions"><button type="button" data-action="open-tour">Take the 60-second tour</button><a href="${GITHUB_URL}/generate">Use this template</a><a href="${GITHUB_URL}/releases/latest">Download V2</a></nav>
    </section>`;
  }

  function renderHeader() {
    return `<header class="top-command">
      <a class="brand-lockup" href="#command-stage" aria-label="RPG Party Dashboard V2 command stage">
        <span class="brand-crystal" aria-hidden="true"></span>
        <span><small>Guild Console | V2</small><strong>${esc(state.config.meta.title)}</strong></span>
      </a>
      <label class="command-search">
        <span>Find worker, mission, or output</span>
        <input id="dashboard-search" type="search" value="${esc(state.query)}" placeholder="Search the party..." autocomplete="off">
        <kbd>/</kbd>
      </label>
      <div class="top-actions">
        <span class="prototype-seal">Local-first</span>
        <button type="button" data-action="export-config">Export</button>
        <button type="button" data-action="import-config">Import</button>
        <button type="button" data-action="reset-demo">${state.resetArmed ? "Confirm reset" : "Reset demo"}</button>
        <button class="primary-command" type="button" data-action="add-member">Recruit member</button>
        <input id="config-import" type="file" accept="application/json" hidden>
      </div>
    </header>`;
  }

  function renderParty() {
    const members = state.config.party.filter(memberMatches);
    const active = state.config.party.filter((member) => member.status === "active").length;
    const attention = state.config.party.filter((member) => statusInfo(member.status).attention).length;
    return `<aside class="party-rail" aria-label="Party roster">
      <header><span>Party formation</span><b>${active} battling | ${attention} need attention</b></header>
      <div class="party-filters" aria-label="Filter party members">
        <button type="button" data-action="set-filter" data-filter="all" class="${state.filter === "all" ? "is-active" : ""}">All</button>
        <button type="button" data-action="set-filter" data-filter="attention" class="${state.filter === "attention" ? "is-active" : ""}">Needs you</button>
        <button type="button" data-action="set-filter" data-filter="active" class="${state.filter === "active" ? "is-active" : ""}">Battle</button>
        <button type="button" data-action="set-filter" data-filter="ready" class="${state.filter === "ready" ? "is-active" : ""}">Ready</button>
      </div>
      <div class="party-roster">${members.length ? members.map(partyCard).join("") : `<div class="empty-command"><strong>No party members found.</strong><span>Clear the search or change the filter.</span></div>`}</div>
      <button class="rail-customize" type="button" data-action="edit-selected">Customize selected member</button>
    </aside>`;
  }

  function selectedMember() {
    return state.config.party.find((member) => member.id === state.selectedMemberId) || state.config.party[0] || null;
  }

  function renderCommandFocus(member) {
    if (!member) return `<section class="command-focus empty-command"><strong>No party member selected.</strong></section>`;
    const status = statusInfo(member.status);
    const href = safeHref(member.href);
    return `<section class="command-focus status-${esc(member.status)}" aria-labelledby="focus-title">
      <div class="focus-portrait">${memberSprite(member, true)}<span>${esc(member.className)}</span></div>
      <div class="focus-copy">
        <span class="section-kicker">Command focus</span>
        <div class="focus-heading"><div><h1 id="focus-title">${esc(member.name)}</h1><p>${esc(member.role)}</p></div><span class="status-ribbon">${esc(status.label)}</span></div>
        <dl class="focus-facts">
          <div><dt>Current mission</dt><dd>${esc(member.mission)}</dd></div>
          <div><dt>Phase</dt><dd>${esc(member.phase)}</dd></div>
          <div><dt>Level</dt><dd>${member.level}</dd></div>
          <div><dt>Lives</dt><dd>${member.lives}</dd></div>
          <div><dt>Career XP</dt><dd>${member.xp.toLocaleString()}</dd></div>
          <div><dt>Last active</dt><dd>${esc(relativeTime(member.lastActiveAt))}</dd></div>
          <div><dt>Data source</dt><dd>${esc(member.source)} - ${esc(member.sourceHealth)}</dd></div>
        </dl>
        <div class="focus-output"><span>Latest useful output</span><strong>${esc(member.latestOutput)}</strong></div>
        <div class="focus-next"><span>Next command</span><strong>${esc(member.nextAction)}</strong></div>
        <div class="command-menu">
          <button class="primary-command" type="button" data-action="inspect-member" data-id="${esc(member.id)}">Inspect details</button>
          ${href ? `<a href="${esc(href)}" target="_blank" rel="noopener">Open source</a>` : `<button type="button" data-action="edit-selected">Connect source</button>`}
          <button type="button" data-action="edit-selected">Edit member</button>
        </div>
      </div>
      <div class="focus-headroom">
        <span>HP | Headroom Points</span>
        <strong>${member.contextHeadroom}</strong>
        <progress max="100" value="${member.contextHeadroom}"></progress>
        <small>${esc(headroomLabel(member.contextHeadroom))}</small>
      </div>
    </section>`;
  }

  function battleCard(member) {
    return `<button class="battle-row" type="button" data-action="inspect-member" data-id="${esc(member.id)}">
      <span class="battle-turn"><b>${esc(member.elapsed)}</b><small>elapsed</small></span>
      <span class="battle-copy"><strong>${esc(member.mission)}</strong><small>${esc(member.name)} | ${esc(member.phase)}</small></span>
      <span class="battle-next"><small>Next</small><strong>${esc(member.nextAction)}</strong></span>
      <span class="row-arrow" aria-hidden="true">›</span>
    </button>`;
  }

  function attentionRow(member) {
    const status = statusInfo(member.status);
    return `<button class="needs-row status-${esc(member.status)}" type="button" data-action="inspect-member" data-id="${esc(member.id)}">
      <span class="status-mark" aria-hidden="true"><b>${esc(status.symbol)}</b></span>
      <span class="needs-copy"><strong>${esc(status.label)}</strong><small>${esc(member.name)}</small><em>${esc(member.nextAction)}</em></span>
      <span class="needs-action">Review <i aria-hidden="true">›</i></span>
    </button>`;
  }

  function questCard(quest) {
    return `<button class="quest-command status-${esc(quest.status)}" type="button" data-action="inspect-quest" data-id="${esc(quest.id)}">
      <span>${esc(quest.tag)}</span>
      <strong>${esc(quest.title)}</strong>
      <small>${esc(quest.owner)}</small>
      <progress max="100" value="${Number(quest.progress || 0)}"></progress>
      <em>${Number(quest.progress || 0)}%</em>
      <p>${esc(quest.nextAction)}</p>
    </button>`;
  }

  function toolCard(tool) {
    const href = safeHref(tool.href);
    const body = `<span class="tool-rune" aria-hidden="true"></span><span class="tool-copy"><small>${esc(tool.group)}</small><strong>${esc(tool.title)}</strong><p>${esc(tool.description)}</p><em>${esc(tool.lastCheck)}</em></span><span class="tool-status status-${esc(tool.status)}">${esc(statusInfo(tool.status).label)}</span><span class="tool-open">${href ? "Open" : "Configure"} <i aria-hidden="true">›</i></span>`;
    if (href) return `<a class="tool-command status-${esc(tool.status)}" href="${esc(href)}" target="_blank" rel="noopener">${body}</a>`;
    return `<button class="tool-command status-${esc(tool.status)}" type="button" data-action="announce-unconnected">${body}</button>`;
  }

  function renderStage() {
    const party = state.config.party;
    const selected = selectedMember();
    const active = party.filter((member) => member.status === "active");
    const attention = party.filter((member) => statusInfo(member.status).attention);
    const stale = party.filter((member) => ["stale", "offline"].includes(member.status)).length;
    const readyTools = state.config.tools.filter((tool) => ["ready", "active"].includes(tool.status)).length;
    return `<main class="command-stage" id="command-stage">
      <section class="attention-strip" aria-label="Current dashboard signals">
        ${attentionButton("In battle", active.length, "active", "good")}
        ${attentionButton("Needs you", attention.length, "attention", attention.length ? "warn" : "good")}
        ${attentionButton("Stale or offline", stale, "offline", stale ? "danger" : "good")}
        ${attentionButton("Tools ready", readyTools, "all", "info")}
        <div class="refresh-proof"><small>Last refresh</small><strong>${esc(refreshLabel(state.config.meta.updatedAt))}</strong><span>${esc(state.config.meta.mode)}</span></div>
      </section>

      <div class="stage-columns">
        <div class="stage-primary">
          ${renderCommandFocus(selected)}
          <section class="battle-board command-window">
            <header><div><span class="section-kicker">Active battles</span><h2>Work happening now</h2></div><b>${active.length} live</b></header>
            <div class="battle-list">${active.length ? active.map(battleCard).join("") : `<div class="empty-command"><strong>No active battles.</strong><span>Set a party member to In battle when work starts.</span></div>`}</div>
          </section>
        </div>

        <div class="stage-secondary">
          <section class="needs-board command-window">
            <header><div><span class="section-kicker">Needs you</span><h2>Human command queue</h2></div><b>${attention.length}</b></header>
            <div class="needs-list">${attention.length ? attention.map(attentionRow).join("") : `<div class="empty-command"><strong>Nothing needs you.</strong><span>The party can keep moving.</span></div>`}</div>
          </section>
          <section class="event-board command-window">
            <header><div><span class="section-kicker">Battle log</span><h2>Recent events</h2></div></header>
            <ol>${state.config.events.slice(0, 6).map((event) => `<li class="tone-${esc(event.tone || "info")}"><time>${esc(event.at)}</time><span>${esc(event.label)}</span></li>`).join("")}</ol>
          </section>
        </div>
      </div>

      <section class="quest-board command-window">
        <header><div><span class="section-kicker">Quest board</span><h2>Outcomes and next actions</h2></div><b>${state.config.quests.length} quests</b></header>
        <div class="quest-list">${state.config.quests.map(questCard).join("")}</div>
      </section>

      <section class="tool-board command-window">
        <header><div><span class="section-kicker">Inventory</span><h2>Connected tools and portals</h2></div><b>${readyTools} ready</b></header>
        <div class="tool-list">${state.config.tools.map(toolCard).join("")}</div>
      </section>
    </main>`;
  }

  function memberDrawer(member) {
    if (!member) return "";
    const status = statusInfo(member.status);
    const href = safeHref(member.href);
    return `<div class="modal-scrim" data-action="close-overlay">
      <aside class="detail-drawer" role="dialog" aria-modal="true" aria-labelledby="drawer-title" data-modal-panel>
        <header><div><span class="section-kicker">Party details</span><h2 id="drawer-title">${esc(member.name)}</h2><p>${esc(member.className)} | ${esc(member.role)}</p></div><button class="icon-button" type="button" data-action="close-overlay" aria-label="Close details">×</button></header>
        <div class="drawer-portrait">${memberSprite(member, true)}<span class="status-ribbon status-${esc(member.status)}">${esc(status.label)}</span></div>
        <dl class="drawer-facts">
          <div><dt>Mission</dt><dd>${esc(member.mission)}</dd></div>
          <div><dt>Phase</dt><dd>${esc(member.phase)}</dd></div>
          <div><dt>Latest output</dt><dd>${esc(member.latestOutput)}</dd></div>
          <div><dt>Next action</dt><dd>${esc(member.nextAction)}</dd></div>
          <div><dt>Last active</dt><dd>${esc(relativeTime(member.lastActiveAt))}</dd></div>
          <div><dt>Source</dt><dd>${esc(member.source)} - ${esc(member.sourceHealth)}</dd></div>
          <div><dt>Level / lives / XP</dt><dd>${member.level} / ${member.lives} / ${member.xp.toLocaleString()}</dd></div>
          <div><dt>Headroom Points</dt><dd>${member.contextHeadroom} | ${esc(headroomLabel(member.contextHeadroom))}</dd></div>
        </dl>
        <div class="drawer-actions">
          ${href ? `<a class="primary-command" href="${esc(href)}" target="_blank" rel="noopener">Open source</a>` : ""}
          <button type="button" data-action="edit-member" data-id="${esc(member.id)}">Edit member</button>
          <button type="button" data-action="move-member" data-id="${esc(member.id)}" data-direction="-1">Move up</button>
          <button type="button" data-action="move-member" data-id="${esc(member.id)}" data-direction="1">Move down</button>
        </div>
        <footer class="drawer-footer"><strong>Local command view</strong><span>Open source launches the listed proof in a new tab.</span></footer>
      </aside>
    </div>`;
  }

  function questDrawer(quest) {
    if (!quest) return "";
    return `<div class="modal-scrim" data-action="close-overlay">
      <aside class="detail-drawer quest-drawer" role="dialog" aria-modal="true" aria-labelledby="drawer-title" data-modal-panel>
        <header><div><span class="section-kicker">${esc(quest.tag)}</span><h2 id="drawer-title">${esc(quest.title)}</h2><p>${esc(quest.owner)}</p></div><button class="icon-button" type="button" data-action="close-overlay" aria-label="Close quest">×</button></header>
        <div class="quest-progress-large"><strong>${Number(quest.progress || 0)}%</strong><progress max="100" value="${Number(quest.progress || 0)}"></progress></div>
        <dl class="drawer-facts">
          <div><dt>Status</dt><dd>${esc(statusInfo(quest.status).label)}</dd></div>
          <div><dt>Next action</dt><dd>${esc(quest.nextAction)}</dd></div>
          <div><dt>Evidence</dt><dd>${esc(quest.evidence)}</dd></div>
        </dl>
      </aside>
    </div>`;
  }

  function editorModal(member) {
    const editing = Boolean(member);
    const row = member || normalizeMember({ id: `member-${Date.now()}`, name: "New Recruit", status: "ready" }, state.config.party.length);
    return `<div class="modal-scrim" data-action="close-overlay">
      <section class="editor-modal" role="dialog" aria-modal="true" aria-labelledby="editor-title" data-modal-panel>
        <header><div><span class="section-kicker">Local customization</span><h2 id="editor-title">${editing ? "Edit party member" : "Recruit party member"}</h2><p>Saved only in this browser.</p></div><button class="icon-button" type="button" data-action="close-overlay" aria-label="Close editor">×</button></header>
        <form id="member-form" data-id="${esc(row.id)}" data-editing="${editing}" data-status="${esc(row.status)}" data-source-health="${esc(row.sourceHealth)}">
          <label><span>Name</span><input name="name" maxlength="60" required value="${esc(row.name)}"></label>
          <label><span>Plain-English role</span><input name="role" maxlength="80" required value="${esc(row.role)}"></label>
          <label><span>JRPG class</span><input name="className" maxlength="40" required value="${esc(row.className)}"></label>
          <label><span>Level</span><input name="level" type="number" min="1" max="999" value="${row.level}"></label>
          <label><span>Lives</span><input name="lives" type="number" min="0" max="999" value="${row.lives}"></label>
          <label><span>Career XP</span><input name="xp" type="number" min="0" max="999999999" value="${row.xp}"></label>
          <label><span>Status</span><select name="status"><option value="active">In battle</option><option value="ready">Ready</option><option value="manual">Needs you</option><option value="stale">Stale</option><option value="offline">Offline</option></select></label>
          <label><span>Current phase</span><input name="phase" maxlength="60" value="${esc(row.phase)}"></label>
          <label class="wide"><span>Current mission</span><input name="mission" maxlength="140" required value="${esc(row.mission)}"></label>
          <label class="wide"><span>Next action</span><input name="nextAction" maxlength="180" value="${esc(row.nextAction)}"></label>
          <label class="wide"><span>Latest useful output</span><textarea name="latestOutput" maxlength="220">${esc(row.latestOutput)}</textarea></label>
          <label><span>Headroom Points</span><input name="contextHeadroom" type="number" min="0" max="100" value="${row.contextHeadroom}"></label>
          <label><span>Source health</span><select name="sourceHealth"><option value="fresh">Fresh</option><option value="stale">Stale</option><option value="offline">Offline</option></select></label>
          <label class="wide"><span>Tool or result link</span><input name="href" type="url" placeholder="https://..." value="${esc(row.href)}"></label>
          <div class="editor-actions wide"><button class="primary-command" type="submit">Save locally</button>${editing ? `<button class="danger-command" type="button" data-action="remove-member" data-id="${esc(row.id)}">Remove member</button>` : ""}<button type="button" data-action="close-overlay">Cancel</button></div>
        </form>
      </section>
    </div>`;
  }

  function renderOverlay() {
    if (state.drawer?.type === "member") return memberDrawer(state.config.party.find((member) => member.id === state.drawer.id));
    if (state.drawer?.type === "quest") return questDrawer(state.config.quests.find((quest) => quest.id === state.drawer.id));
    if (state.drawer?.type === "editor") return editorModal(state.config.party.find((member) => member.id === state.editorMemberId));
    if (state.drawer?.type === "add") return editorModal(null);
    return "";
  }

  function renderTour() {
    if (!state.tourOpen) return "";
    const step = TOUR_STEPS[state.tourStep] || TOUR_STEPS[0];
    const finalStep = state.tourStep === TOUR_STEPS.length - 1;
    return `<aside class="demo-tour-panel" role="dialog" aria-labelledby="demo-tour-title" aria-describedby="demo-tour-copy" tabindex="-1">
      <button class="tour-close" type="button" data-action="close-tour" aria-label="Close public demo tour">×</button>
      <span>${esc(step.kicker)} <i>${state.tourStep + 1}/${TOUR_STEPS.length}</i></span>
      <h2 id="demo-tour-title">${esc(step.title)}</h2>
      <p id="demo-tour-copy">${esc(step.copy)}</p>
      <div class="tour-progress" aria-label="Tour progress">${TOUR_STEPS.map((_, index) => `<i class="${index === state.tourStep ? "is-current" : index < state.tourStep ? "is-complete" : ""}"></i>`).join("")}</div>
      <footer>${state.tourStep > 0 ? `<button type="button" data-action="tour-back">Back</button>` : `<button type="button" data-action="close-tour">Explore myself</button>`}<button class="primary-command" type="button" data-action="tour-next">${finalStep ? "Finish tour" : state.tourStep === 0 ? "Start tour" : "Next"}</button></footer>
    </aside>`;
  }

  function closeTour(message) {
    state.tourOpen = false;
    state.tourStep = 0;
    lastTourTarget = "";
    try { localStorage.setItem(TOUR_STORAGE_KEY, "1"); } catch {}
    render();
    document.querySelector('[data-action="open-tour"]')?.focus();
    announce(message || "Public demo tour closed. Use Tour to replay it anytime.");
  }

  function syncTourTarget() {
    document.querySelectorAll(".tour-highlight").forEach((element) => element.classList.remove("tour-highlight"));
    if (!state.tourOpen) return;
    const selector = TOUR_STEPS[state.tourStep]?.target || "";
    const target = selector ? document.querySelector(selector) : null;
    if (!target) return;
    target.classList.add("tour-highlight");
    if (selector !== lastTourTarget) {
      lastTourTarget = selector;
      target.scrollIntoView({ block: "center", behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    }
  }

  function render() {
    const focusedId = document.activeElement?.id || "";
    const searchPosition = focusedId === "dashboard-search" ? document.activeElement.selectionStart : null;
    app.innerHTML = `${renderDemoRibbon()}${renderHeader()}<div class="dashboard-layout">${renderParty()}${renderStage()}</div>${renderOverlay()}${renderTour()}<div id="status-message" class="sr-status" role="status" aria-live="polite"></div>`;
    bindEvents();
    const statusSelect = document.querySelector("#member-form select[name='status']");
    const sourceSelect = document.querySelector("#member-form select[name='sourceHealth']");
    const form = document.getElementById("member-form");
    if (statusSelect && form) statusSelect.value = form.dataset.status || "ready";
    if (sourceSelect && form) sourceSelect.value = form.dataset.sourceHealth || "fresh";
    if (searchPosition !== null) {
      const search = document.getElementById("dashboard-search");
      search?.focus();
      search?.setSelectionRange(searchPosition, searchPosition);
    }
    if (state.drawer) {
      const target = document.querySelector("[data-modal-panel] button, [data-modal-panel] input");
      target?.focus();
    }
    if (state.tourOpen) document.querySelector(".demo-tour-panel")?.focus();
    fitPartyNames();
    window.requestAnimationFrame(syncTourTarget);
  }

  function bindEvents() {
    document.querySelectorAll("[data-action]").forEach((control) => control.addEventListener("click", handleAction));
    document.getElementById("dashboard-search")?.addEventListener("input", (event) => {
      state.query = event.target.value;
      render();
    });
    document.getElementById("member-form")?.addEventListener("submit", saveMemberForm);
    document.getElementById("config-import")?.addEventListener("change", importConfig);
  }

  function handleAction(event) {
    const control = event.currentTarget;
    const action = control.dataset.action;
    if (control.classList.contains("modal-scrim") && event.target !== control) return;
    if (action !== "reset-demo" && state.resetArmed) {
      state.resetArmed = false;
      const resetButton = document.querySelector('[data-action="reset-demo"]');
      if (resetButton) resetButton.textContent = "Reset demo";
    }
    if (action === "open-tour") {
      state.drawer = null;
      state.tourOpen = true;
      state.tourStep = 0;
      lastTourTarget = "";
      render();
      announce("Public demo tour opened.");
      return;
    }
    if (action === "close-tour") {
      closeTour();
      return;
    }
    if (action === "tour-back") {
      state.tourStep = Math.max(0, state.tourStep - 1);
      render();
      return;
    }
    if (action === "tour-next") {
      if (state.tourStep >= TOUR_STEPS.length - 1) {
        closeTour("Tour complete. This fictional demo is ready to explore.");
      } else {
        state.tourStep += 1;
        render();
      }
      return;
    }
    if (["inspect-member", "inspect-quest", "edit-selected", "edit-member", "add-member"].includes(action)) {
      state.lastFocus = { action, id: control.dataset.id || "" };
    }
    if (action === "select-member") {
      state.selectedMemberId = control.dataset.id;
      render();
      return;
    }
    if (action === "set-filter") {
      state.filter = control.dataset.filter || "all";
      render();
      announce(`Party filter changed to ${control.textContent.trim()}.`);
      return;
    }
    if (action === "inspect-member") openOverlay({ type: "member", id: control.dataset.id });
    if (action === "inspect-quest") openOverlay({ type: "quest", id: control.dataset.id });
    if (action === "edit-selected") {
      state.editorMemberId = state.selectedMemberId;
      openOverlay({ type: "editor" });
    }
    if (action === "edit-member") {
      state.editorMemberId = control.dataset.id;
      openOverlay({ type: "editor" });
    }
    if (action === "add-member") {
      state.editorMemberId = null;
      openOverlay({ type: "add" });
    }
    if (action === "close-overlay") closeOverlay();
    if (action === "move-member") moveMember(control.dataset.id, Number(control.dataset.direction));
    if (action === "remove-member") removeMember(control.dataset.id);
    if (action === "export-config") exportConfig();
    if (action === "import-config") document.getElementById("config-import")?.click();
    if (action === "reset-demo") resetDemo();
    if (action === "announce-unconnected") announce("This tool is not connected in the browser demo.");
  }

  function openOverlay(drawer) {
    state.drawer = drawer;
    render();
  }

  function closeOverlay() {
    state.drawer = null;
    render();
    if (state.lastFocus) {
      const idPart = state.lastFocus.id ? `[data-id="${CSS.escape(state.lastFocus.id)}"]` : "";
      document.querySelector(`[data-action="${state.lastFocus.action}"]${idPart}`)?.focus();
    }
  }

  function moveMember(id, direction) {
    const index = state.config.party.findIndex((member) => member.id === id);
    const next = index + direction;
    if (index < 0 || next < 0 || next >= state.config.party.length) {
      announce("Party member cannot move farther in that direction.");
      return;
    }
    const [member] = state.config.party.splice(index, 1);
    state.config.party.splice(next, 0, member);
    const message = saveConfig("Party order saved locally.");
    state.drawer = null;
    render();
    announce(message);
  }

  function removeMember(id) {
    if (state.config.party.length <= 1) {
      announce("Keep at least one party member.");
      return;
    }
    state.config.party = state.config.party.filter((member) => member.id !== id);
    state.selectedMemberId = state.config.party[0]?.id || "";
    state.drawer = null;
    const message = saveConfig("Party member removed from this browser.");
    render();
    announce(message);
  }

  function saveMemberForm(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const editing = form.dataset.editing === "true";
    const existing = editing ? state.config.party.find((member) => member.id === form.dataset.id) : null;
    const member = normalizeMember({
      ...existing,
      id: existing?.id || safeId(data.get("name")),
      name: data.get("name"),
      role: data.get("role"),
      className: data.get("className"),
      level: data.get("level"),
      lives: data.get("lives"),
      xp: data.get("xp"),
      status: data.get("status"),
      phase: data.get("phase"),
      mission: data.get("mission"),
      nextAction: data.get("nextAction"),
      latestOutput: data.get("latestOutput"),
      contextHeadroom: data.get("contextHeadroom"),
      source: existing?.source || "Manual local update",
      sourceHealth: data.get("sourceHealth"),
      lastActiveAt: new Date().toISOString(),
      elapsed: existing?.elapsed || "-",
      href: data.get("href"),
      sprite: existing?.sprite || ""
    }, state.config.party.length);
    if (editing) {
      state.config.party = state.config.party.map((row) => row.id === existing.id ? member : row);
    } else {
      let id = member.id;
      let suffix = 2;
      while (state.config.party.some((row) => row.id === id)) id = `${member.id}-${suffix++}`;
      member.id = id;
      state.config.party.push(member);
    }
    state.selectedMemberId = member.id;
    state.drawer = null;
    const message = saveConfig(editing ? "Party member updated locally." : "New party member recruited locally.");
    render();
    announce(message);
  }

  function exportConfig() {
    const blob = new Blob([JSON.stringify(state.config, null, 2)], { type: "application/json" });
    const link = document.createElement("a");
    const objectUrl = URL.createObjectURL(blob);
    link.href = objectUrl;
    link.download = "rpg-party-dashboard-v2-config.json";
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(objectUrl), 1000);
    announce("Configuration exported as JSON.");
  }

  async function importConfig(event) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    try {
      const imported = normalizeConfig(JSON.parse(await file.text()));
      if (!imported.party.length) throw new Error("No party members found");
      state.config = imported;
      state.selectedMemberId = imported.party[0].id;
      state.filter = "all";
      state.query = "";
      const message = saveConfig("Configuration imported and saved locally.");
      render();
      announce(message);
    } catch {
      announce("Import failed. Choose a valid V2 configuration JSON file.");
    }
  }

  function resetDemo() {
    if (!state.resetArmed) {
      state.resetArmed = true;
      render();
      announce("Reset is armed. Choose Confirm reset to restore the sample dashboard.");
      return;
    }
    state.config = normalizeConfig(defaults);
    state.selectedMemberId = state.config.party[0]?.id || "";
    state.filter = "all";
    state.query = "";
    state.drawer = null;
    state.resetArmed = false;
    try { localStorage.removeItem(STORAGE_KEY); } catch {}
    render();
    announce("Sample dashboard restored. Local changes were cleared.");
  }

  function fitPartyNames() {
    document.querySelectorAll("[data-fit-name]").forEach((name) => {
      name.style.removeProperty("font-size");
      let size = Number.parseFloat(getComputedStyle(name).fontSize) || 15;
      const minimum = 10;
      while (size > minimum) {
        name.style.fontSize = `${size}px`;
        const lineHeight = Number.parseFloat(getComputedStyle(name).lineHeight) || size * 1.08;
        if (name.scrollHeight <= lineHeight * 2 + 1) break;
        size = Math.max(minimum, size - 0.25);
      }
      name.style.fontSize = `${size}px`;
    });
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && state.tourOpen) {
      event.preventDefault();
      closeTour();
      return;
    }
    if (event.key === "Escape" && state.drawer) {
      event.preventDefault();
      closeOverlay();
      return;
    }
    if (event.key === "Tab" && state.drawer) {
      const panel = document.querySelector("[data-modal-panel]");
      const focusable = Array.from(panel?.querySelectorAll("a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex='-1'])") || []);
      if (focusable.length) {
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    }
    if (event.key === "/" && !/input|textarea|select/i.test(document.activeElement?.tagName || "")) {
      event.preventDefault();
      document.getElementById("dashboard-search")?.focus();
    }
  });

  if ("ResizeObserver" in window) {
    const observer = new ResizeObserver(fitPartyNames);
    observer.observe(app);
  }
  render();
})();
