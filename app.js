// Interactive WoW Tooltip Engine, Gear Filter, Copy Macros & Progress Checklist
(function () {
  const DB = window.GRIMOIRE_DB;
  if (!DB) return;

  // Build unified lookup sorted by length descending (longest match wins)
  const entries = [];
  for (const [name, obj] of Object.entries(DB.items)) {
    entries.push({ name, type: "item", data: obj });
  }
  for (const [name, obj] of Object.entries(DB.spells)) {
    entries.push({ name, type: "spell", data: obj });
  }
  for (const [name, obj] of Object.entries(DB.dungeons)) {
    entries.push({ name, type: "dungeon", data: obj });
  }
  entries.sort((a, b) => b.name.length - a.name.length);

  const lookup = new Map(entries.map((e) => [e.name.toLowerCase(), e]));
  const escaped = entries.map((e) => e.name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  const pattern = `(?<![A-Za-z0-9'])(${escaped.join("|")})(?![A-Za-z0-9'])`;
  const testRegex = new RegExp(pattern, "i");
  const masterRegex = new RegExp(pattern, "gi");

  // Auto-link text nodes inside content sections
  function linkifyNode(root) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        if (!node.nodeValue || !node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
        const p = node.parentElement;
        if (!p) return NodeFilter.FILTER_REJECT;
        if (p.closest(".cover-page, .web-toolbar, .wow-tooltip, pre, code, h1, h2, .chapter-header, .gear-bracket-title, .wow-link, button, script, style")) {
          return NodeFilter.FILTER_REJECT;
        }
        return testRegex.test(node.nodeValue) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
      }
    });

    const nodes = [];
    let cur;
    while ((cur = walker.nextNode())) nodes.push(cur);

    for (const textNode of nodes) {
      masterRegex.lastIndex = 0;
      const text = textNode.nodeValue;
      const frag = document.createDocumentFragment();
      let lastIdx = 0;
      let m;
      while ((m = masterRegex.exec(text)) !== null) {
        const matchText = m[0];
        const entry = lookup.get(matchText.toLowerCase());
        if (!entry) continue;
        if (m.index > lastIdx) {
          frag.appendChild(document.createTextNode(text.slice(lastIdx, m.index)));
        }
        const span = document.createElement("span");
        span.className = `wow-link wow-${entry.type}` + (entry.data.rarity ? ` rarity-${entry.data.rarity}` : "");
        span.textContent = matchText;
        span.dataset.tipKey = entry.name.toLowerCase();
        span.tabIndex = 0;
        frag.appendChild(span);
        lastIdx = m.index + matchText.length;
      }
      if (lastIdx < text.length) {
        frag.appendChild(document.createTextNode(text.slice(lastIdx)));
      }
      textNode.parentNode.replaceChild(frag, textNode);
    }
  }

  // Ensure EVERY gear table item cell has a hover tooltip even if not explicitly in data.js
  function ensureAllGearCellsHaveTooltips() {
    document.querySelectorAll(".gear-table tbody tr").forEach((row) => {
      const slotCell = row.querySelector("td.slot-col");
      const itemCell = row.querySelector("td.item-col");
      const srcCell = row.querySelector("td.src-col");
      const howCell = row.cells[3];
      if (!itemCell || !slotCell || !howCell) return;
      if (itemCell.querySelector(".wow-link")) return; // already linked!
      const rawName = itemCell.textContent.trim();
      if (!rawName || rawName.toLowerCase().startsWith("empty")) return;

      const srcType = srcCell && srcCell.querySelector(".b-guar")
        ? "GUARANTEED"
        : srcCell && srcCell.querySelector(".b-drop")
        ? "DROP"
        : "AH";
      const key = `auto:${rawName.toLowerCase()}`;
      lookup.set(key, {
        name: rawName,
        type: "item",
        data: {
          rarity: srcType === "DROP" ? "rare" : "uncommon",
          slot: slotCell.textContent.trim(),
          stats: ["Level-bracket recommended Shadow/Priest upgrade"],
          sourceType: srcType,
          source: howCell.textContent.trim(),
          tip: "Hover other highlighted dungeons, spells, and items for full Forever 1.60.2 details."
        }
      });
      const span = document.createElement("span");
      span.className = `wow-link wow-item rarity-${srcType === "DROP" ? "rare" : "uncommon"}`;
      span.textContent = rawName;
      span.dataset.tipKey = key;
      span.tabIndex = 0;
      itemCell.textContent = "";
      itemCell.appendChild(span);
    });
  }

  // Create floating tooltip container
  const tipEl = document.createElement("div");
  tipEl.className = "wow-tooltip";
  tipEl.setAttribute("role", "tooltip");
  document.body.appendChild(tipEl);

  function renderTooltip(entry) {
    const d = entry.data;
    if (entry.type === "item") {
      const badgeClass = d.sourceType === "GUARANTEED" ? "b-guar" : d.sourceType === "DROP" ? "b-drop" : "b-ah";
      const statsHtml = (d.stats || []).map((s) => `<div class="wt-stat">${s}</div>`).join("");
      return `
        <div class="wt-head">
          <div class="wt-title rarity-${d.rarity}">${entry.name}</div>
          <span class="badge ${badgeClass}">${d.sourceType}</span>
        </div>
        <div class="wt-meta">${d.slot}${d.req ? ` &bull; Requires Level ${d.req}` : ""}</div>
        <div class="wt-stats">${statsHtml}</div>
        <div class="wt-divider"></div>
        <div class="wt-section-label">How to Obtain</div>
        <div class="wt-source">${d.source}</div>
        ${d.tip ? `<div class="wt-tip"><strong>Grimoire Tip:</strong> ${d.tip}</div>` : ""}
      `;
    }
    if (entry.type === "spell") {
      return `
        <div class="wt-head">
          <div class="wt-title wt-spell-title">${entry.name}</div>
          <span class="badge b-drop">SPELL / TALENT</span>
        </div>
        <div class="wt-meta">${d.meta}</div>
        <div class="wt-source" style="margin-top:6px;">${d.desc}</div>
        ${d.tip ? `<div class="wt-tip"><strong>Forever 1.60.2 Tip:</strong> ${d.tip}</div>` : ""}
      `;
    }
    if (entry.type === "dungeon") {
      return `
        <div class="wt-head">
          <div class="wt-title wt-dungeon-title">${entry.name}</div>
          <span class="badge b-ah">DUNGEON</span>
        </div>
        <div class="wt-meta">${d.meta}</div>
        <div class="wt-source" style="margin-top:6px;">${d.desc}</div>
        <div class="wt-divider"></div>
        <div class="wt-section-label">Key Shadow / Priest Loot</div>
        <div class="wt-stat">${d.loot}</div>
      `;
    }
    return "";
  }

  let activeTarget = null;

  function positionTooltip(clientX, clientY) {
    const pad = 14;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const rect = tipEl.getBoundingClientRect();
    let left = clientX + 16;
    let top = clientY + 16;
    if (left + rect.width + pad > vw) left = Math.max(pad, clientX - rect.width - 16);
    if (top + rect.height + pad > vh) top = Math.max(pad, clientY - rect.height - 16);
    tipEl.style.left = `${left}px`;
    tipEl.style.top = `${top}px`;
  }

  function showTooltip(target, x, y) {
    const entry = lookup.get(target.dataset.tipKey);
    if (!entry) return;
    activeTarget = target;
    tipEl.innerHTML = renderTooltip(entry);
    tipEl.classList.add("visible");
    positionTooltip(x, y);
  }

  function hideTooltip() {
    activeTarget = null;
    tipEl.classList.remove("visible");
  }

  document.addEventListener("mouseover", (e) => {
    const el = e.target.closest(".wow-link");
    if (el) showTooltip(el, e.clientX, e.clientY);
  });

  document.addEventListener("mousemove", (e) => {
    if (activeTarget && tipEl.classList.contains("visible")) {
      positionTooltip(e.clientX, e.clientY);
    }
  });

  document.addEventListener("mouseout", (e) => {
    const el = e.target.closest(".wow-link");
    if (el && el === activeTarget) {
      const rel = e.relatedTarget;
      if (!rel || !el.contains(rel)) hideTooltip();
    }
  });

  document.addEventListener("click", (e) => {
    const el = e.target.closest(".wow-link");
    if (el) {
      const r = el.getBoundingClientRect();
      showTooltip(el, r.left + r.width / 2, r.bottom);
    } else if (!e.target.closest(".wow-tooltip")) {
      hideTooltip();
    }
  });

  // Add Copy buttons to every macro <pre>
  function addCopyButtons() {
    document.querySelectorAll("pre").forEach((pre) => {
      const wrap = document.createElement("div");
      wrap.className = "macro-wrap";
      pre.parentNode.insertBefore(wrap, pre);
      wrap.appendChild(pre);
      const btn = document.createElement("button");
      btn.className = "copy-btn";
      btn.type = "button";
      btn.textContent = "Copy";
      btn.addEventListener("click", () => {
        navigator.clipboard.writeText(pre.textContent.trim()).then(() => {
          btn.textContent = "Copied!";
          setTimeout(() => (btn.textContent = "Copy"), 1500);
        });
      });
      wrap.appendChild(btn);
    });
  }

  // Interactive Source Filter + Live Search on Gear Tables
  function initToolbar() {
    const searchInput = document.getElementById("grimoire-search");
    const filterBtns = document.querySelectorAll(".filter-btn");
    let currentFilter = "ALL";

    function applyFilters() {
      const q = (searchInput ? searchInput.value : "").trim().toLowerCase();
      document.querySelectorAll(".gear-table tbody tr").forEach((row) => {
        const text = row.textContent.toLowerCase();
        const matchesSearch = !q || text.includes(q);
        let matchesSource = true;
        if (currentFilter === "GUARANTEED") matchesSource = !!row.querySelector(".b-guar");
        else if (currentFilter === "DROP") matchesSource = !!row.querySelector(".b-drop");
        else if (currentFilter === "AH") matchesSource = !!row.querySelector(".b-ah");
        row.style.display = matchesSearch && matchesSource ? "" : "none";
      });
    }

    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        filterBtns.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        currentFilter = btn.dataset.filter;
        applyFilters();
      });
    });

    if (searchInput) {
      searchInput.addEventListener("input", applyFilters);
    }
  }

  // Interactive Checklist persistence (localStorage)
  function initChecklists() {
    const key = "forsaken_grimoire_checks_v1";
    let saved = {};
    try { saved = JSON.parse(localStorage.getItem(key) || "{}"); } catch {}
    document.querySelectorAll(".check-item input[type='checkbox']").forEach((cb) => {
      if (saved[cb.id]) cb.checked = true;
      cb.addEventListener("change", () => {
        saved[cb.id] = cb.checked;
        localStorage.setItem(key, JSON.stringify(saved));
      });
    });
  }

  function init() {
    linkifyNode(document.body);
    ensureAllGearCellsHaveTooltips();
    addCopyButtons();
    initToolbar();
    initChecklists();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
