(function () {
  const config = window.RPG_DASHBOARD_CONFIG || {};
  const app = document.getElementById("app");

  function esc(value) {
    return String(value ?? "").replace(/[&<>"]/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;" }[char]));
  }

  function statusLabel(status) {
    if (status === "active") return "In battle";
    if (status === "ready") return "Ready";
    if (status === "manual") return "Manual";
    return "Offline";
  }

  function roleClass(role) {
    return String(role || "adventurer").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "adventurer";
  }

  function safeAssetPath(value) {
    const text = String(value || "").trim();
    if (!text) return "";
    if (/^(https?:|data:|javascript:)/i.test(text)) return "";
    if (text.includes("..")) return "";
    return text;
  }

  function sprite(member, index) {
    const role = roleClass(member.role);
    const active = member.status === "active";
    const spritePath = safeAssetPath(member.sprite || "");
    if (spritePath) {
      return `<img class="sprite sprite-image ${esc(role)} ${active ? "sprite-active" : ""}" src="${esc(spritePath)}" alt="" aria-hidden="true" loading="eager" decoding="async">`;
    }
    return `<div class="sprite ${esc(role)} ${active ? "sprite-active" : ""}" aria-hidden="true" style="--skin:${index % 2 ? "#f0b58d" : "#ffd0a8"};--cloak:${spriteColor(role, index)}"><i></i><b></b><span></span></div>`;
  }

  function spriteColor(role, index) {
    const colors = {
      paladin: "#76a9ff",
      knight: "#9cc3ff",
      ranger: "#49c47a",
      bard: "#a86cff",
      "black-mage": "#3658d8",
      "white-mage": "#fff8e8"
    };
    return colors[role] || ["#ff7068", "#ffd166", "#55d6ff", "#8cffaa"][index % 4];
  }

  function rebirthLabel(headroom) {
    if (headroom <= 25) return "Rebirth now";
    if (headroom <= 45) return "Rebirth soon";
    if (headroom <= 65) return "Watch context";
    return "Healthy thread";
  }

  function contextClass(headroom) {
    if (headroom <= 25) return "danger";
    if (headroom <= 45) return "warn";
    return "good";
  }

  function contextMeter(value) {
    const safe = Math.max(0, Math.min(100, Number(value || 0)));
    return `<div class="context-meter ${esc(contextClass(safe))}"><strong>HP</strong><i><span style="width:${safe}%"></span></i><em>${safe}</em><small>${esc(rebirthLabel(safe))}</small></div>`;
  }

  function partyCard(member, index) {
    const active = member.status === "active";
    return `<article class="party-card ${esc(member.status || "offline")} ${active ? "battle-aura" : ""}">
      ${sprite(member, index)}
      <div class="party-copy">
        <div class="party-line"><strong>${esc(member.name)}</strong><span>${esc(statusLabel(member.status))} | ${esc(member.role || "Adventurer")}</span></div>
        <p>${esc(member.mission || "Standing by")}</p>
        ${contextMeter(member.contextHeadroom ?? member.hp ?? 100)}
      </div>
      ${active ? `<span class="battle-badge" aria-hidden="true"></span>` : ""}
    </article>`;
  }

  function toolCard(tool) {
    const status = tool.status || "offline";
    return `<a class="tool-card ${esc(status)}" href="${esc(tool.href || "#")}">
      <span class="tool-gem" aria-hidden="true"></span>
      <div><strong>${esc(tool.title)}</strong><small>${esc(tool.group || "Tool")}</small><p>${esc(tool.description || "")}</p></div>
      <em>${esc(statusLabel(status))}</em>
    </a>`;
  }

  function questCard(quest) {
    const progress = Math.max(0, Math.min(100, Number(quest.progress || 0)));
    return `<article class="quest-card"><span>${esc(quest.tag || "Quest")}</span><strong>${esc(quest.title)}</strong><i><b style="width:${progress}%"></b></i><em>${progress}%</em></article>`;
  }

  const party = demoParty(Array.isArray(config.party) ? config.party : []);
  const tools = Array.isArray(config.tools) ? config.tools : [];
  const quests = Array.isArray(config.quests) ? config.quests : [];
  const activeCount = party.filter((member) => member.status === "active").length;
  const readyTools = tools.filter((tool) => ["active", "ready"].includes(tool.status)).length;

  app.innerHTML = `<main class="dashboard">
    <aside class="side-panel">
      <section class="brand-card">
        <div class="crystal" aria-hidden="true"></div>
        <div><span>${esc(config.eyebrow || "Guild Console")}</span><h1>${esc(config.title || "RPG Party Dashboard")}</h1><p>${esc(config.subtitle || "A command center for side quests.")}</p></div>
      </section>
      <section class="party-panel">
        <header><span>Party</span><b>${activeCount} in battle / ${party.length} total</b></header>
        <div class="party-list">${party.map(partyCard).join("")}</div>
      </section>
    </aside>
    <section class="main-panel">
      <header class="hero">
        <div><span>${esc(config.eyebrow || "Guild Console")}</span><h2>Ready Room</h2><p>Open your tools, watch the party, and keep the quests moving.</p></div>
        <div class="hero-stats"><article><b>${activeCount}</b><small>in battle</small></article><article><b>${readyTools}</b><small>tools ready</small></article><article><b>${esc(config.refreshLabel || "Static")}</b><small>mode</small></article></div>
      </header>
      <section class="tool-grid">${tools.map(toolCard).join("")}</section>
      <section class="quest-grid">${quests.map(questCard).join("")}</section>
    </section>
  </main>`;

  function demoParty(rows) {
    const step = Number(new URLSearchParams(window.location.search).get("demo") || 0);
    if (!Number.isFinite(step) || step <= 0) return rows;
    const activatedByStep = ["Pixel Captain", "Systems Mage", "Growth Bard", "Design Ranger", "Docs Cleric", "Data Ninja"].slice(0, Math.min(step + 1, 6));
    return rows.map((member, index) => {
      const active = activatedByStep.includes(member.name);
      const contextHeadroom = active ? Math.max(22, Number(member.contextHeadroom || 80) - step * 6 - index * 2) : member.contextHeadroom;
      return { ...member, demoOrder: index, demoActiveRank: activatedByStep.indexOf(member.name), status: active ? "active" : member.status === "active" ? "ready" : member.status, contextHeadroom };
    }).sort((a, b) => {
      if (a.status === "active" && b.status === "active") return b.demoActiveRank - a.demoActiveRank;
      if (a.status === "active") return -1;
      if (b.status === "active") return 1;
      return a.demoOrder - b.demoOrder;
    });
  }
})();
