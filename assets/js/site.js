/* 共通処理：ヘッダー・フッター、カードやタイムラインの描画 */
(function () {
  "use strict";
  const ROOT = (document.body.dataset.root || ".").replace(/\/$/, "");
  const SITE = window.SITE || {};
  const params = new URLSearchParams(location.search);
  const SHOW_DRAFT = params.has("draft");

  const KINDS = {
    corporate:  { label: "企業案件", desc: "企業様からのご依頼" },
    individual: { label: "個人案件", desc: "個人のクリエイター・団体からのご依頼" },
    personal:   { label: "個人制作", desc: "自分で企画したゲームワールド" },
    asset:      { label: "アセット", desc: "BOOTHで頒布している制作物" }
  };
  const CATEGORIES = {
    world: "ワールド", avatar: "アバター", event: "イベント", shader: "シェーダー",
    model: "3Dモデル", video: "映像", article: "記事", other: "その他"
  };

  const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const url = (p) => ROOT + "/" + p.replace(/^\//, "");
  const img = (p) => (/^https?:/.test(p) ? p : url("assets/img/" + p));

  /* ---------- 日付 ---------- */
  function parseDate(d) {
    const [y, m, day] = String(d || "").split("-").map((n) => parseInt(n, 10));
    return { y: y || 0, m: m || 0, d: day || 0, key: (y || 0) * 10000 + (m || 0) * 100 + (day || 0) };
  }
  function fmtDate(d) {
    const p = parseDate(d);
    if (!p.y) return "";
    return p.y + (p.m ? "." + String(p.m).padStart(2, "0") : "") + (p.d ? "." + String(p.d).padStart(2, "0") : "");
  }

  /* ---------- データ ---------- */
  function works() {
    return (window.WORKS || [])
      .filter((w) => SHOW_DRAFT || !w.draft)
      .map((w) => Object.assign({ client: [], role: [], tech: [], results: [], gallery: [], links: [] }, w))
      .sort((a, b) => parseDate(b.date).key - parseDate(a.date).key);
  }
  const detailUrl = (w) => url("works/detail.html?id=" + encodeURIComponent(w.id) + (SHOW_DRAFT ? "&draft=1" : ""));
  const clientText = (w) => (w.client && w.client.length ? w.client.join(" / ")
    : w.kind === "asset" ? "BOOTHで頒布" : "個人制作");

  /* ---------- サムネイル ---------- */
  function thumbHTML(w, opts = {}) {
    const src = w.thumb ? img(w.thumb) : (w.youtube ? "https://i.ytimg.com/vi/" + w.youtube + "/hqdefault.jpg" : "");
    const ph = `<div class="thumb-ph"><span>${esc(w.title)}</span></div>`;
    const play = w.youtube && opts.play !== false ? '<span class="thumb-play" aria-hidden="true"></span>' : "";
    if (!src) return `<div class="thumb">${ph}${play}</div>`;
    const fallback = w.youtube && w.thumb ? ` data-fallback="https://i.ytimg.com/vi/${esc(w.youtube)}/hqdefault.jpg"` : "";
    return `<div class="thumb">${ph}<img src="${esc(src)}"${fallback} alt="" loading="${opts.eager ? "eager" : "lazy"}" decoding="async" onload="SiteUI.fitThumb(this)" onerror="SiteUI.thumbError(this)">${play}</div>`;
  }
  function fitThumb(el) {
    const box = el.parentElement;
    const r = el.naturalWidth / el.naturalHeight;
    // 正方形に近い画像（BOOTHサムネなど）は切り抜かず、ぼかし背景で全体を見せる
    if (r && r < 1.3) { box.classList.add("is-contain"); box.style.setProperty("--thumb-bg", `url("${el.currentSrc || el.src}")`); }
    const ph = box.querySelector(".thumb-ph"); if (ph) ph.remove();
  }
  function thumbError(el) {
    const fb = el.dataset.fallback;
    if (fb && el.src !== fb) { el.src = fb; return; }
    el.remove();
  }

  /* ---------- 部品 ---------- */
  const badge = (w) => `<span class="badge" data-kind="${esc(w.kind)}">${esc((KINDS[w.kind] || {}).label || w.kind)}</span>` + (w.draft ? '<span class="badge badge--draft">非公開</span>' : "");
  const catBadge = (w) => (CATEGORIES[w.category] ? `<span class="badge badge--ghost">${esc(CATEGORIES[w.category])}</span>` : "");
  const tagsHTML = (tags) => (tags && tags.length ? `<ul class="tags">${tags.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>` : "");

  function cardHTML(w, opts = {}) {
    return `<article class="card" data-kind="${esc(w.kind)}">
      ${thumbHTML(w, opts)}
      <div class="card-body">
        <div class="card-meta">${badge(w)}${catBadge(w)}<time datetime="${esc(w.date)}">${esc(fmtDate(w.date))}</time></div>
        <h3 class="card-title"><a href="${esc(detailUrl(w))}">${esc(w.title)}</a></h3>
        <p class="card-client">${esc(clientText(w))}</p>
        ${opts.summary === false ? "" : `<p class="card-summary">${esc(w.summary)}</p>`}
        ${w.results[0] ? `<p class="card-result">${esc(w.results[0])}</p>` : ""}
        ${tagsHTML(w.tech)}
      </div>
    </article>`;
  }

  function timelineHTML(list, opts = {}) {
    if (!list.length) return '<p class="empty">該当する作品がありません。</p>';
    const years = new Map();
    list.forEach((w) => {
      const y = parseDate(w.date).y || "年不明";
      if (!years.has(y)) years.set(y, []);
      years.get(y).push(w);
    });
    let html = `<div class="timeline${opts.compact ? " timeline--compact" : ""}">`;
    years.forEach((items, y) => {
      const counts = {};
      items.forEach((w) => (counts[w.kind] = (counts[w.kind] || 0) + 1));
      const sum = Object.keys(KINDS).filter((k) => counts[k]).map((k) => `${KINDS[k].label} ${counts[k]}`).join("、");
      html += `<section class="tl-year" id="y${esc(y)}">
        <div class="tl-year-head"><h2>${esc(y)}</h2><p>${esc(sum)}</p></div>
        <ol class="tl-items">${items.map((w) => {
          const p = parseDate(w.date);
          const md = p.m ? `${p.m}/${p.d || "–"}` : "";
          return `<li class="tl-item" data-kind="${esc(w.kind)}">
            <div class="tl-date">${esc(md)}${w.dateLabel ? `<small>${esc(w.dateLabel)}</small>` : ""}</div>
            ${thumbHTML(w, { play: false })}
            <div class="tl-main">
              <div class="card-meta">${badge(w)}${catBadge(w)}<time class="visually-hidden" datetime="${esc(w.date)}">${esc(fmtDate(w.date))}</time></div>
              <div class="tl-title"><a href="${esc(detailUrl(w))}">${esc(w.title)}</a></div>
              <p class="tl-sub">${esc(clientText(w))}${w.results[0] ? "　★ " + esc(w.results[0]) : ""}</p>
            </div>
          </li>`;
        }).join("")}</ol>
      </section>`;
    });
    return html + "</div>";
  }

  /* ---------- SNSアイコン ---------- */
  const ICONS = {
    x: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M17.75 3h3.07l-6.7 7.66L22 21h-6.17l-4.83-6.32L5.47 21H2.4l7.17-8.2L2 3h6.32l4.37 5.78L17.75 3zm-1.08 16.17h1.7L7.4 4.74H5.58l11.09 14.43z"/></svg>',
    youtube: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#ff3b30" d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.8 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8z"/><path fill="#fff" d="M9.8 15.1 15.6 12 9.8 8.9z"/></svg>',
    booth: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect width="24" height="24" rx="6" fill="#fc4d50"/><path fill="#fff" d="M7 6h5.2c2.2 0 3.6 1 3.6 2.8 0 1.1-.6 1.9-1.5 2.3 1.3.3 2.1 1.3 2.1 2.6 0 2.1-1.6 3.3-4 3.3H7V6zm2.4 4.4h2.5c1 0 1.6-.5 1.6-1.3s-.6-1.2-1.6-1.2H9.4v2.5zm0 4.7h2.8c1.1 0 1.8-.5 1.8-1.4s-.7-1.4-1.8-1.4H9.4v2.8z"/></svg>',
    buicha: '<img src="' + img("site/icon-buicha.png") + '" alt="" width="20" height="20">',
    note: '<svg viewBox="0 0 493 493" aria-hidden="true"><rect x="1" y="1" width="490.2" height="490.2" rx="104" fill="#fff" stroke="#EBEBEB" stroke-width="2"/><path d="M139.2 141.7C180.4 141.7 236.8 139.6 277.3 140.7C331.6 142.1 352.1 165.8 352.8 224.2C353.5 257.3 352.8 351.9 352.8 351.9H294C294 269.1 294.3 255.4 294 229.3C293.3 206.3 286.8 195.4 269.1 193.3C250.4 191.2 198 193 198 193V352H139.2V141.7Z" fill="#040000"/></svg>',
    qiita: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="12" fill="#55c500"/><text x="12" y="16.5" text-anchor="middle" font-size="13" font-weight="700" fill="#fff" font-family="Arial, sans-serif">Q</text></svg>'
  };
  function snsHTML(opts = {}) {
    return `<ul class="sns${opts.icons ? " sns--icons" : ""}">${(SITE.sns || []).map((s) =>
      `<li><a href="${esc(s.url)}" target="_blank" rel="noopener" title="${esc(s.label)}">${ICONS[s.id] || ""}<span>${esc(opts.icons ? s.label : s.label)}</span></a></li>`).join("")}</ul>`;
  }

  /* ---------- ヘッダー・フッター ---------- */
  function renderChrome() {
    const page = document.body.dataset.page;
    const nav = [
      ["home", "ホーム", url("index.html")],
      ["works", "作品一覧", url("works/index.html")],
      ["timeline", "年表", url("works/index.html?view=timeline")],
      ["contact", "コンタクト", url("index.html#contact")]
    ];
    const view = params.get("view");
    const current = page === "works" && view === "timeline" ? "timeline" : page;
    const header = document.getElementById("site-header");
    if (header) {
      header.className = "site-header";
      header.innerHTML = `<div class="container">
        <a class="brand" href="${url("index.html")}"><img src="${img("site/logo.webp")}" alt="" width="34" height="34" onerror="this.style.visibility='hidden'"><span>${esc(SITE.circle)}<small>${esc(SITE.catch)}</small></span></a>
        <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="site-nav">メニュー</button>
        <nav class="nav" id="site-nav" aria-label="メインメニュー">${nav.map(([k, l, h]) => `<a href="${h}"${k === current ? ' aria-current="page"' : ""}>${l}</a>`).join("")}</nav>
      </div>`;
      const btn = header.querySelector(".nav-toggle");
      const navEl = header.querySelector(".nav");
      btn.addEventListener("click", () => {
        const open = navEl.classList.toggle("is-open");
        btn.setAttribute("aria-expanded", String(open));
      });
      navEl.addEventListener("click", (e) => { if (e.target.closest("a")) navEl.classList.remove("is-open"); });
    }
    const footer = document.getElementById("site-footer");
    if (footer) {
      footer.className = "site-footer";
      footer.innerHTML = `<div class="container">${snsHTML({ icons: true })}<p style="margin:0">${esc(SITE.copyright)}</p></div>`;
    }
  }

  window.SiteUI = {
    ROOT, KINDS, CATEGORIES, SHOW_DRAFT, params,
    esc, url, img, parseDate, fmtDate, works, detailUrl, clientText,
    thumbHTML, fitThumb, thumbError, badge, catBadge, tagsHTML, cardHTML, timelineHTML, snsHTML
  };
  renderChrome();
})();
