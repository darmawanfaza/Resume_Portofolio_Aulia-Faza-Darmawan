/* Halaman utama: hero, pengalaman, proyek, keahlian, pendidikan, kontak */
let cat = "all", typeTimer;

function art() {
  const base = "M-120 600 C 180 560, 360 400, 540 350 S 840 260, 1120 40";
  let h = "";
  for (let i = 0; i < 13; i++) h += `<path d="${base}" transform="translate(${i*8},${-i*34+120})" fill="none" stroke="${i%2?'#2B7574':'#12484C'}" stroke-width="${2+i*.5}" opacity="${.9-i*.045}"/>`;
  h += `<g class="band"><path d="${base}" transform="translate(60,-260)" fill="none" stroke="#E2E2E0" stroke-width="30" opacity=".9"/><path d="${base}" transform="translate(60,-215)" fill="none" stroke="#861211" stroke-width="20"/><path d="${base}" transform="translate(60,-185)" fill="none" stroke="#861211" stroke-width="5" opacity=".7"/></g>`;
  $("#art").innerHTML = h;
}

const ART = {
  dashboard: '<rect x="30" y="58" width="18" height="34" fill="#2B7574"/><rect x="58" y="40" width="18" height="52" fill="#E2E2E0"/><rect x="86" y="50" width="18" height="42" fill="#2B7574"/><rect x="114" y="28" width="18" height="64" fill="#861211"/><path d="M26 44 L66 30 L104 38 L150 14" stroke="#E2E2E0" fill="none" stroke-width="2.5"/>',
  operasional: '<circle cx="36" cy="56" r="12" fill="#2B7574"/><circle cx="100" cy="30" r="12" fill="#E2E2E0"/><circle cx="100" cy="82" r="12" fill="#E2E2E0"/><circle cx="164" cy="56" r="12" fill="#861211"/><path d="M48 52 L88 34 M48 60 L88 78 M112 34 L152 52 M112 78 L152 60" stroke="#E2E2E0" stroke-width="2.5"/>',
  riset: '<path d="M10 70 C40 20, 70 20, 100 55 S160 90, 190 40" stroke="#E2E2E0" stroke-width="3" fill="none"/><path d="M10 82 C40 40, 70 40, 100 70 S160 100, 190 58" stroke="#2B7574" stroke-width="3" fill="none"/><path d="M10 58 C40 8, 70 8, 100 40 S160 74, 190 22" stroke="#861211" stroke-width="3" fill="none"/>',
  database: '<ellipse cx="100" cy="30" rx="44" ry="12" fill="#E2E2E0"/><path d="M56 30 V56 A44 12 0 0 0 144 56 V30" fill="#2B7574"/><path d="M56 56 V82 A44 12 0 0 0 144 82 V56" fill="#861211"/><ellipse cx="100" cy="56" rx="44" ry="12" fill="none" stroke="#12484C" stroke-width="2"/>',
  web: '<rect x="30" y="16" width="140" height="80" rx="6" fill="#12484C" stroke="#E2E2E0" stroke-width="3"/><path d="M30 34 H170" stroke="#E2E2E0" stroke-width="3"/><circle cx="42" cy="25" r="3" fill="#861211"/><rect x="44" y="46" width="52" height="8" fill="#2B7574"/><rect x="44" y="62" width="100" height="8" fill="#E2E2E0"/><rect x="44" y="78" width="70" height="8" fill="#2B7574"/>'
};

function typeRoles(list) {
  clearTimeout(typeTimer);
  const el = $("#typed"); if (!el) return;
  if (still()) { el.textContent = list[0]; return; }
  let i = 0, c = 0, del = false;
  const step = () => {
    const w = list[i]; c += del ? -1 : 1; el.textContent = w.slice(0, c);
    let s = del ? 35 : 75;
    if (!del && c === w.length) { del = true; s = 1600; } else if (del && c === 0) { del = false; i = (i + 1) % list.length; s = 350; }
    typeTimer = setTimeout(step, s);
  };
  el.textContent = ""; step();
}

function renderHero() {
  const X = getD(); let n = 0;
  $("#name").innerHTML = X.name.split(" ").map(w => `<span class="w">${[...w].map(ch => `<span class="ch" style="--i:${n++}">${esc(ch)}</span>`).join("")}</span>`).join(" ");
  $("#name").setAttribute("aria-label", X.name);
  $("#sum").textContent = X.sum;
  $("#role").innerHTML = `<span id="typed" aria-hidden="true"></span><span class="cursor" aria-hidden="true"></span><span class="sr">${esc(X.roles[0])}</span>`;
  typeRoles(X.roles);
  $("#frame").innerHTML = `<div class="arch">${X.photo ? `<img src="${esc(X.photo)}" alt="${esc(X.name)}" onerror="this.replaceWith(D.initials)">` : esc(X.initials)}</div>`;
}

function renderExp() {
  const X = getD();
  const job = j => `<article class="job rv"><p class="per">${esc(j.per)}</p><h3>${esc(j.role)}</h3><p class="meta">${esc(j.org)}</p><ul>${j.pts.map(p => `<li>${esc(p)}</li>`).join("")}</ul></article>`;
  $("#exp").innerHTML = X.exp.map(job).join("") + `<details class="det other rv"><summary><span class="s-open">${esc(t("otherOpen"))}</span><span class="s-close">${esc(t("otherClose"))}</span></summary>${X.other.map(job).join("")}</details>`;
}

function renderProjects() {
  const X = getD(), ks = [...new Set(X.projects.map(p => p.k))];
  $("#chips").innerHTML = `<button aria-pressed="${cat === "all"}" data-c="all">${esc(t("all"))}</button>` + ks.map(k => `<button aria-pressed="${cat === k}" data-c="${esc(k)}">${esc(X.projects.find(p => p.k === k).c)}</button>`).join("");
  $$("#chips button").forEach(b => b.onclick = () => { cat = b.dataset.c; renderProjects(); observeRv(); });
  const list = X.projects.map((p, i) => ({ p, i })).filter(({ p }) => cat === "all" || p.k === cat);
  $("#count").textContent = String(list.length).padStart(2, "0") + " " + t("count");
  $("#cards").innerHTML = list.map(({ p, i }) => `
    <a class="card rv" href="proyek/${esc(p.slug)}.html">
      <div class="thumb">${p.img ? `<img src="img/proyek/${esc(p.slug)}/${esc(p.img)}" alt="" loading="lazy">` : `<svg viewBox="0 0 200 110" aria-hidden="true">${ART[p.k] || ART.web}</svg>`}</div>
      <div class="cb"><span class="num">${String(i + 1).padStart(2, "0")}</span><span class="cat">${esc(p.c)}</span>
        <h3 class="${p.t.length > 70 ? "long" : ""}">${esc(p.t)}</h3><p>${esc(p.d)}</p>
        <div class="tg">${p.tags.map(g => `<span>${esc(g)}</span>`).join("")}</div><span class="go">${esc(t("view"))} →</span></div>
    </a>`).join("");
}

function renderSkills() {
  const X = getD(), lv = t("lv");
  $("#skills").innerHTML = X.skills.map((g, i) => `<section class="sg rv"><p class="sn">${String(i + 1).padStart(2, "0")}</p><h3>${esc(g.n)}</h3><ul>${g.items.map(([n, s, l]) => `<li><b>${esc(n)}</b>${l ? `<em>${esc(lv[l])}</em>` : ""}${s ? `<small>${esc(s)}</small>` : ""}</li>`).join("")}</ul></section>`).join("");
}

function renderEdu() {
  const X = getD();
  $("#edu").innerHTML = X.edu.map(e => `<div class="row rv"><b>${esc(e.t)}</b>${esc(e.s)}<span class="meta"> | ${esc(e.p)}</span><br><span class="meta">${esc(e.n)}</span></div>`).join("");
  $("#cert").innerHTML = X.cert.map(c => `<div class="row rv"><b>${esc(c.t)}</b>${esc(c.s)}<span class="meta"> | ${esc(c.p)}</span><br><span class="meta">${esc(c.n)}</span>${c.u ? ` <a href="${esc(c.u)}" target="_blank" rel="noopener">${esc(t("credential"))}</a>` : ""}</div>`).join("");
}

function renderContact() {
  const X = getD();
  $("#links").innerHTML = X.contact.map(([l, v, u]) => `<a href="${esc(u)}" target="_blank" rel="noopener"><small>${esc(l)}</small>${esc(v)}</a>`).join("") + `<button type="button" id="copy" class="cp">${esc(t("copy"))}</button>`;
  $("#copy").onclick = async () => { try { await navigator.clipboard.writeText(X.contact[0][1]); $("#cf").textContent = t("copied"); } catch (e) { $("#cf").textContent = X.contact[0][1]; } };
  $("#cf").textContent = "";
}

function renderAll() {
  applyLang(); renderHero(); renderExp(); renderProjects(); renderSkills(); renderEdu(); renderContact(); observeRv(); timeline();
  document.title = "Portofolio | " + D.name;
}

function timeline() {
  const el = $("#exp"); if (!el) return;
  const p = () => { const r = el.getBoundingClientRect(), v = Math.min(Math.max((innerHeight * .6 - r.top) / r.height, 0), 1); el.style.setProperty("--p", v); };
  if (!timeline.on) { addEventListener("scroll", p, { passive: true }); timeline.on = true; timeline.fn = p; } else { timeline.fn = p; }
  p();
}

initChrome("", renderAll);
art(); renderAll();
const secs = ["pengalaman","proyek","keahlian","pendidikan","kontak"];
const navIO = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) $$("#nav a").forEach(a => a.classList.toggle("on", a.getAttribute("href") === "#" + e.target.id)); }), { rootMargin: "-40% 0px -55% 0px" });
secs.forEach(id => navIO.observe(document.getElementById(id)));
addEventListener("scroll", () => { document.documentElement.style.setProperty("--py", Math.min(scrollY, 700) * .12 + "px"); }, { passive: true });
