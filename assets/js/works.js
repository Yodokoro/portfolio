/* 作品一覧（カード表示／年表表示） */
(function () {
  "use strict";
  const U = window.SiteUI, esc = U.esc;
  const all = U.works();
  const p = U.params;
  const state = {
    view: p.get("view") === "timeline" ? "timeline" : "grid",
    kind: p.get("kind") || "",
    tech: p.get("tech") || "",
    sort: p.get("sort") === "asc" ? "asc" : "desc"
  };

  // 技術タグを件数順に
  const techCount = {};
  all.forEach((w) => w.tech.forEach((t) => (techCount[t] = (techCount[t] || 0) + 1)));
  const techs = Object.keys(techCount).sort((a, b) => techCount[b] - techCount[a] || a.localeCompare(b, "ja"));

  const kindBox = document.getElementById("kind-chips");
  const techBox = document.getElementById("tech-chips");
  const list = document.getElementById("works-list");
  const countEl = document.getElementById("result-count");
  const sortEl = document.getElementById("sort");

  function chip(attr, value, label, n, extra = "") {
    return `<button type="button" class="chip${extra}" data-${attr}="${esc(value)}" ${attr === "kind" && value ? `data-kind="${esc(value)}"` : ""}>${esc(label)}${n != null ? ` <span class="count">${n}</span>` : ""}</button>`;
  }
  kindBox.innerHTML = chip("kind", "", "すべて", all.length) +
    Object.keys(U.KINDS).filter((k) => all.some((w) => w.kind === k))
      .map((k) => chip("kind", k, U.KINDS[k].label, all.filter((w) => w.kind === k).length)).join("");
  techBox.innerHTML = chip("tech", "", "すべて", null, " chip--small") + techs.map((t) => chip("tech", t, t, techCount[t], " chip--small")).join("");

  function syncURL() {
    const q = new URLSearchParams();
    if (state.view !== "grid") q.set("view", state.view);
    if (state.kind) q.set("kind", state.kind);
    if (state.tech) q.set("tech", state.tech);
    if (state.sort !== "desc") q.set("sort", state.sort);
    if (U.SHOW_DRAFT) q.set("draft", "1");
    const qs = q.toString();
    history.replaceState(null, "", location.pathname + (qs ? "?" + qs : ""));
  }

  function render() {
    let items = all.filter((w) => (!state.kind || w.kind === state.kind) && (!state.tech || w.tech.includes(state.tech)));
    if (state.sort === "asc") items = items.slice().reverse();

    document.querySelectorAll("[data-view]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.view === state.view)));
    kindBox.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", String(b.getAttribute("data-kind") === state.kind || (!state.kind && !b.getAttribute("data-kind")))));
    techBox.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.tech === state.tech)));
    sortEl.value = state.sort;

    const kindInfo = U.KINDS[state.kind];
    document.getElementById("page-title").textContent = state.view === "timeline" ? "年表" : "作品一覧";
    const lead = document.getElementById("page-lead");
    lead.textContent = kindInfo ? kindInfo.desc + "です。" : state.view === "timeline" ? "これまでの活動を年ごとに並べています。" : "";
    lead.hidden = !lead.textContent;
    document.title = (state.view === "timeline" ? "年表" : "作品一覧") + " | 生チョコ教団";
    document.querySelectorAll(".nav a").forEach((a) => {
      const h = a.getAttribute("href");
      if (!h.includes("works/")) return;
      if (h.includes("view=timeline") === (state.view === "timeline")) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });

    countEl.textContent = `${items.length}件`;
    if (!items.length) {
      list.innerHTML = '<p class="empty">この条件に合う作品はありません。種別か技術の絞り込みを「すべて」に戻してください。</p>';
    } else if (state.view === "timeline") {
      list.innerHTML = U.timelineHTML(items);
    } else {
      list.innerHTML = `<div class="cards">${items.map((w) => U.cardHTML(w)).join("")}</div>`;
    }
    syncURL();
  }

  document.getElementById("toolbar").addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    if (b.dataset.view) state.view = b.dataset.view;
    else if (b.closest("#kind-chips")) state.kind = b.getAttribute("data-kind") || "";
    else if (b.closest("#tech-chips")) state.tech = state.tech === b.dataset.tech ? "" : b.dataset.tech;
    render();
  });
  sortEl.addEventListener("change", () => { state.sort = sortEl.value; render(); });
  render();
})();
