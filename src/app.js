(function () {
  const config = window.RPG_DASHBOARD_CONFIG || {};
  const app = document.getElementById("app");
  const sortOptions = new Set(["working", "level", "lives", "name"]);
  const queryDemoStep = Number(new URLSearchParams(window.location.search).get("demo") || 1);
  const savedSort = localStorage.getItem("rpg-party-dashboard-sort");
  const state = {
    sort: sortOptions.has(savedSort) ? savedSort : "working",
    demoStep: Number.isFinite(queryDemoStep) ? Math.max(1, Math.min(6, queryDemoStep)) : 1
  };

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
    return `<article class="party-card ${esc(member.status || "offline")} ${active ? "battle-aura" : ""}" data-member-id="${esc(roleClass(member.name))}">
      ${sprite(member, index)}
      <div class="party-copy">
        <div class="party-line"><strong>${esc(member.name)}</strong><span>${esc(statusLabel(member.status))} | ${esc(member.role || "Adventurer")}</span></div>
        <small class="career-line">LV ${Number(member.level || 1)} | ${Number(member.lives || 0) === 1 ? "1 life" : `${Number(member.lives || 0)} lives`}</small>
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

  const tools = Array.isArray(config.tools) ? config.tools : [];
  const quests = Array.isArray(config.quests) ? config.quests : [];
  const readyTools = tools.filter((tool) => ["active", "ready"].includes(tool.status)).length;

  function sortedParty(rows) {
    const statusRank = { active: 0, ready: 1, manual: 2, offline: 3 };
    return rows.slice().sort((left, right) => {
      const statusDifference = (statusRank[left.status] ?? 4) - (statusRank[right.status] ?? 4);
      const levelDifference = Number(right.level || 1) - Number(left.level || 1);
      const lifeDifference = Number(right.lives || 0) - Number(left.lives || 0);
      const nameDifference = String(left.name).localeCompare(String(right.name));
      if (state.sort === "level") return levelDifference || statusDifference || lifeDifference || nameDifference;
      if (state.sort === "lives") return lifeDifference || levelDifference || statusDifference || nameDifference;
      if (state.sort === "name") return nameDifference;
      return statusDifference || levelDifference || lifeDifference || nameDifference;
    });
  }

  function capturePartyLayout() {
    return new Map([...document.querySelectorAll(".party-card[data-member-id]")].map((card) => [card.dataset.memberId, {
      rect: card.getBoundingClientRect(),
      active: card.classList.contains("battle-aura")
    }]));
  }

  function animatePartyLayout(previous) {
    if (!previous.size || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    requestAnimationFrame(() => document.querySelectorAll(".party-card[data-member-id]").forEach((card) => {
      const before = previous.get(card.dataset.memberId);
      if (!before) return;
      const after = card.getBoundingClientRect();
      const x = before.rect.left - after.left;
      const y = before.rect.top - after.top;
      if (Math.abs(x) > 1 || Math.abs(y) > 1) card.animate([
        { transform: `translate(${x}px, ${y}px) scale(.97)`, filter: "brightness(1.35)" },
        { transform: "translate(0, 0) scale(1)", filter: "brightness(1)" }
      ], { duration: 700, easing: "cubic-bezier(.2,.84,.24,1)" });
      if (!before.active && card.classList.contains("battle-aura")) card.animate([
        { filter: "brightness(1)" },
        { filter: "brightness(1.65)" },
        { filter: "brightness(1)" }
      ], { duration: 1000, easing: "ease-out" });
    }));
  }

  function render() {
    const previous = capturePartyLayout();
    const party = sortedParty(demoParty(Array.isArray(config.party) ? config.party : [], state.demoStep));
    const activeCount = party.filter((member) => member.status === "active").length;
    app.innerHTML = `<main class="dashboard">
      <aside class="side-panel">
        <section class="brand-card">
          <div class="crystal" aria-hidden="true"></div>
          <div><span>${esc(config.eyebrow || "Guild Console")}</span><h1>${esc(config.title || "RPG Party Dashboard")}</h1><p>${esc(config.subtitle || "A command center for side quests.")}</p></div>
        </section>
        <section class="party-panel">
          <header><div><span>Party</span><b>${activeCount} in battle / ${party.length} total</b></div><div class="party-actions"><label><span>Organize</span><select aria-label="Organize party"><option value="working" ${state.sort === "working" ? "selected" : ""}>Working First</option><option value="level" ${state.sort === "level" ? "selected" : ""}>Level</option><option value="lives" ${state.sort === "lives" ? "selected" : ""}>Lives</option><option value="name" ${state.sort === "name" ? "selected" : ""}>Name A-Z</option></select></label><button type="button" data-action="cycle-battle">Demo battle</button></div></header>
          <div class="party-list">${party.map(partyCard).join("")}</div>
        </section>
      </aside>
      <section class="main-panel">
        <header class="hero">
          <div><span>${esc(config.eyebrow || "Guild Console")}</span><h2>Ready Room</h2><p>Working members move to the front. Sort the roster by status, level, lives, or name.</p></div>
          <div class="hero-stats"><article><b>${activeCount}</b><small>in battle</small></article><article><b>${readyTools}</b><small>tools ready</small></article><article><b>${esc(config.refreshLabel || "Static")}</b><small>mode</small></article></div>
        </header>
        <section class="tool-grid">${tools.map(toolCard).join("")}</section>
        <section class="quest-grid">${quests.map(questCard).join("")}</section>
      </section>
    </main>`;
    app.querySelector(".party-actions select").addEventListener("change", (event) => {
      state.sort = sortOptions.has(event.currentTarget.value) ? event.currentTarget.value : "working";
      localStorage.setItem("rpg-party-dashboard-sort", state.sort);
      render();
    });
    app.querySelector('[data-action="cycle-battle"]').addEventListener("click", () => {
      state.demoStep = (state.demoStep % 5) + 1;
      render();
    });
    animatePartyLayout(previous);
  }

  function demoParty(rows, step) {
    if (!Number.isFinite(step) || step <= 0) return rows;
    const activatedByStep = ["Pixel Captain", "Systems Mage", "Growth Bard", "Design Ranger", "Docs Cleric", "Data Ninja"].slice(0, Math.min(step + 1, 6));
    return rows.map((member, index) => {
      const active = activatedByStep.includes(member.name);
      const contextHeadroom = active ? Math.max(22, Number(member.contextHeadroom || 80) - step * 6 - index * 2) : member.contextHeadroom;
      return { ...member, demoOrder: index, status: active ? "active" : member.status === "active" ? "ready" : member.status, contextHeadroom };
    });
  }

  render();
})();
