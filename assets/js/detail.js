/* 作品詳細ページ（works/detail.html?id=○○） */
(function () {
  "use strict";
  const U = window.SiteUI, esc = U.esc;
  const root = document.getElementById("detail");
  const id = U.params.get("id");
  const all = U.works();
  const idx = all.findIndex((w) => w.id === id);
  const w = all[idx];

  if (!w) {
    root.innerHTML = `<nav class="breadcrumb"><a href="${U.url("index.html")}">ホーム</a><span>/</span><a href="${U.url("works/index.html")}">作品一覧</a></nav>
      <div class="empty"><p>この作品のページは見つかりませんでした。URLが変わったか、掲載を終了した可能性があります。</p>
      <a class="link-btn" data-internal href="${U.url("works/index.html")}" style="display:inline-flex">作品一覧を開く</a></div>`;
    return;
  }

  document.title = `${w.title} | 生チョコ教団`;
  const md = document.querySelector('meta[name="description"]');
  if (md) md.setAttribute("content", w.summary);

  const linkHTML = (l, i) => {
    const internal = !/^https?:/.test(l.url);
    return `<li><a class="link-btn${i === 0 ? " link-btn--primary" : ""}" href="${esc(l.url)}"${internal ? " data-internal" : ' target="_blank" rel="noopener"'}>${esc(l.label)}</a></li>`;
  };
  const block = (title, items, cls = "") => items && items.length
    ? `<section class="info-block ${cls}"><h2>${title}</h2><ul>${items.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></section>` : "";

  const media = w.youtube
    ? `<div class="yt" id="yt"><button type="button" aria-label="動画を再生する：${esc(w.title)}"><img src="https://i.ytimg.com/vi/${esc(w.youtube)}/hqdefault.jpg" alt="" onerror="this.remove()"></button></div>`
    : U.thumbHTML(w, { eager: true, play: false });

  // ギャラリー：動画が無い作品はメイン画像（サムネイル）も先頭に並べ、マウスを乗せるとメインが差し替わる
  const swapMain = !w.youtube && w.thumb;
  const galleryImgs = (w.youtube || !w.thumb ? [w.youtube && w.thumb ? w.thumb : null] : [w.thumb]).concat(w.gallery).filter(Boolean);
  const gallery = w.gallery.length
    ? `<div class="gallery${swapMain ? " gallery--swap" : ""}">${galleryImgs.map((g, i) =>
        `<button type="button" data-full="${esc(U.img(g))}"${swapMain && i === 0 ? ' aria-current="true"' : ""} aria-label="${swapMain ? "この画像を表示する" : "画像を拡大する"}"><img src="${esc(U.img(g))}" alt="" loading="lazy" onerror="this.parentElement.remove()"></button>`).join("")}</div>` : "";

  const prev = all[idx + 1], next = all[idx - 1]; // 一覧は新しい順
  const pager = `<nav class="pager" aria-label="前後の作品">
    ${next ? `<a class="next-newer" href="${esc(U.detailUrl(next))}"><small>新しい作品</small>${esc(next.title)}</a>` : "<span></span>"}
    ${prev ? `<a class="next" href="${esc(U.detailUrl(prev))}"><small>古い作品</small>${esc(prev.title)}</a>` : "<span></span>"}
  </nav>`;

  const kindLabel = U.KINDS[w.kind] ? U.KINDS[w.kind].label : w.kind;
  root.innerHTML = `
    <nav class="breadcrumb" aria-label="パンくずリスト"><a href="${U.url("index.html")}">ホーム</a><span>/</span><a href="${U.url("works/index.html")}">作品一覧</a><span>/</span><a href="${U.url("works/index.html?kind=" + w.kind)}">${esc(kindLabel)}</a></nav>
    ${w.draft ? '<p class="draft-note">この作品は非公開（draft）です。URLに ?draft=1 が付いているときだけ表示されます。</p>' : ""}
    <header class="detail-head">
      <div class="detail-meta">${U.badge(w)}${U.catBadge(w)}<time datetime="${esc(w.date)}">${esc(U.fmtDate(w.date))}${w.dateLabel ? " " + esc(w.dateLabel) : ""}</time></div>
      <h1>${esc(w.title)}</h1>
      <p class="detail-meta" style="margin:0">${esc(U.clientText(w))}</p>
    </header>
    <div class="detail-grid">
      <div>
        <div class="detail-media">${media}</div>
        ${gallery}
        <p class="detail-summary">${esc(w.summary)}</p>
      </div>
      <aside class="detail-aside">
        ${block("担当したこと", w.role)}
        ${block("注目ポイント", w.results, "info-block--results")}
        ${w.tech.length ? `<section class="info-block"><h2>使った技術</h2>${U.tagsHTML(w.tech).replace('class="tags"', 'class="tags" style="gap:6px 12px"')}</section>` : ""}
        ${w.links.length ? `<section class="info-block"><h2>リンク</h2><ul class="link-list">${w.links.map(linkHTML).join("")}</ul></section>` : ""}
      </aside>
    </div>
    ${pager}
    <dialog class="lightbox" id="lightbox" aria-label="拡大画像（クリックかEscキーで閉じる）"><img alt=""></dialog>`;

  const yt = document.getElementById("yt");
  if (yt) yt.querySelector("button").addEventListener("click", () => {
    // YouTubeの埋め込みは Referer が無いとエラー153になるため referrerpolicy を明示する
    yt.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(w.youtube)}?autoplay=1&rel=0" title="${esc(w.title)}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`;
  });

  const lb = document.getElementById("lightbox");
  const openLightbox = (src) => {
    if (!src) return;
    lb.querySelector("img").src = src;
    if (lb.showModal) lb.showModal();
  };
  // 拡大表示は、画像を含めてどこをクリックしても閉じる
  lb.addEventListener("click", () => lb.close());

  const mainImg = () => root.querySelector(".detail-media .thumb img");
  const thumbs = [...root.querySelectorAll(".gallery button")];
  function showInMain(b) {
    const img = mainImg();
    if (!img || img.getAttribute("src") === b.dataset.full) return;
    img.parentElement.classList.remove("is-contain");
    img.src = b.dataset.full; // 読み込み後に SiteUI.fitThumb が縦横比に合わせて表示を整える
    thumbs.forEach((t) => t.toggleAttribute("aria-current", t === b));
  }
  if (swapMain) {
    thumbs.forEach((b) => {
      b.addEventListener("mouseenter", () => showInMain(b));
      b.addEventListener("focus", () => showInMain(b));
      // タッチ操作では1回目のタップで切り替え、表示中の画像をもう一度タップすると拡大
      b.addEventListener("click", () => {
        if (b.hasAttribute("aria-current")) openLightbox(b.dataset.full); else showInMain(b);
      });
    });
    const media = root.querySelector(".detail-media");
    media.classList.add("is-zoomable");
    media.addEventListener("click", () => { const img = mainImg(); if (img) openLightbox(img.currentSrc || img.src); });
  } else {
    thumbs.forEach((b) => b.addEventListener("click", () => openLightbox(b.dataset.full)));
  }
})();
