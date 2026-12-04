/* トップページ */
(function () {
  "use strict";
  const U = window.SiteUI, S = window.SITE, esc = U.esc;
  const all = U.works();

  document.getElementById("about-text").innerHTML = (S.intro || []).map((p) => `<p>${esc(p)}</p>`).join("");
  document.getElementById("skills").innerHTML = (S.skills || []).map((s) => `<li>${esc(s)}</li>`).join("");
  document.getElementById("about-sns").innerHTML = U.snsHTML();

  const featured = all.filter((w) => w.featured)
    .sort((a, b) => (a.featured === true ? 99 : a.featured) - (b.featured === true ? 99 : b.featured))
    .slice(0, 7);
  document.getElementById("featured-list").innerHTML = featured.map((w, i) => U.cardHTML(w, { eager: i === 0 })).join("");

  document.getElementById("recent-list").innerHTML = U.timelineHTML(all.slice(0, 6), { compact: true });

  document.getElementById("contact-list").innerHTML = (S.contact || []).map((c) => `
    <div class="contact-card${c.wide ? " contact-card--wide" : ""}">
      <h3>${esc(c.title)}</h3>
      <p>${esc(c.body)}</p>
      <div class="contact-links">${(c.links || [{ label: c.label, url: c.url }]).map((l, i) =>
        `<a class="link-btn${i === 0 ? " link-btn--primary" : ""}" href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)}</a>`).join("")}</div>
    </div>`).join("");
})();
