/* Halaman proyek: seluruh isi dibangun dari js/data.js sesuai bahasa yang dipilih */
const slug = document.body.dataset.slug;

function renderCase() {
  applyLang();
  const X = getD(), idx = X.projects.findIndex(p => p.slug === slug), p = X.projects[idx];
  if (!p) { $("#main").innerHTML = `<p><a href="../index.html#proyek">${esc(t("back"))}</a></p>`; return; }
  document.title = p.t.slice(0, 70) + " | " + t("caseTitle");
  const img = f => `../img/proyek/${slug}/${f}`;
  const f = p.facts || {};
  const facts = [[t("f_role"), f.role], [t("f_period"), f.period], [t("f_tools"), p.tags.join(", ")]].filter(r => r[1])
    .map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("") +
    (f.links ? `<div><dt>${esc(t("f_link"))}</dt><dd>${f.links.map(([l, u]) => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(l)}</a>`).join(" · ")}</dd></div>` : "");
  const sec = b => {
    if (b.stats) return `<div class="stats rv">${b.stats.map(s => `<div class="stat"><b data-v="${s.v}" data-d="${s.d}">0</b>${s.u ? `<i>${esc(s.u)}</i>` : ""}<span>${esc(s.l)}</span></div>`).join("")}</div>`;
    if (b.table) return `<div class="tw rv"><table><caption>${esc(b.table.cap)}</caption><thead><tr>${b.table.head.map(h => `<th>${esc(h)}</th>`).join("")}</tr></thead><tbody>${b.table.rows.map(r => `<tr>${r.map(c => `<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
    if (b.gallery) return p.gallery.length ? `<section class="rv"><h2>${esc(t("gal"))}</h2><div class="gal">${p.gallery.map(([fl, cp]) => `<figure><a href="${img(fl)}" target="_blank" rel="noopener"><img src="${img(fl)}" alt="${esc(cp)}" loading="lazy"></a><figcaption>${esc(cp)}</figcaption></figure>`).join("")}</div></section>` : "";
    return `<section class="rv"><h2>${esc(b.h)}</h2>${(b.p || []).map(x => `<p>${esc(x)}</p>`).join("")}${b.ul ? `<ul>${b.ul.map(x => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}</section>`;
  };
  const nx = X.projects[(idx + 1) % X.projects.length], pv = X.projects[(idx - 1 + X.projects.length) % X.projects.length];
  $("#main").innerHTML = `<article class="case wrap">
    <a class="back" href="../index.html#proyek">${esc(t("back"))}</a>
    <header class="cs-h"><p class="cat">${esc(p.c)}</p><h1 class="${p.t.length > 70 ? "long" : ""}">${esc(p.t)}</h1><p class="lead">${esc(p.d)}</p>
      ${p.flag ? `<p class="masked">${esc(t(p.flag))}</p>` : ""}<div class="tg">${p.tags.map(g => `<span>${esc(g)}</span>`).join("")}</div></header>
    <aside class="facts" aria-label="${esc(t("caseTitle"))}"><dl>${facts}</dl></aside>
    ${p.body.map(sec).join("")}
    <nav class="pn" aria-label="${esc(t("caseTitle"))}"><a href="${esc(pv.slug)}.html"><small>${esc(t("prev"))}</small>${esc(pv.t)}</a><a href="${esc(nx.slug)}.html"><small>${esc(t("next"))}</small>${esc(nx.t)}</a></nav></article>`;
  observeRv();
}
initChrome("../index.html", renderCase);
renderCase();
