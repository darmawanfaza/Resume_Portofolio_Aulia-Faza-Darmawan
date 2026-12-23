/* Bahasa ID/EN, kerangka halaman (menu, progress bar, footer), dan animasi bersama */
const UI = {
  id: { switch: "Switch to English", menu: "Menu", skip: "Lewati ke konten", hi: "Halo, saya", viewProjects: "Lihat proyek", contactMe: "Hubungi saya", based: "Berbasis di Jakarta",
        nav_exp: "Pengalaman", nav_proj: "Proyek", nav_skills: "Keahlian", nav_edu: "Pendidikan", nav_contact: "Kontak",
        eb_exp: "Pengalaman", eb_proj: "Proyek", eb_skills: "Keahlian", eb_edu: "Pendidikan", eb_contact: "Kontak",
        h_exp: "Pengalaman <em>kerja</em>", h_proj: "Proyek dan <em>studi kasus</em>", h_skills: "Keahlian dan <em>alat</em>", h_edu: "Pendidikan dan <em>sertifikasi</em>", h_eduSub: "Pendidikan", h_cert: "Sertifikasi", h_contact: "<em>Kontak</em>",
        contactLine: "Silakan hubungi saya melalui email atau LinkedIn.", copy: "Salin email", copied: "Email disalin",
        all: "Semua", count: "PROYEK", otherOpen: "Lihat pengalaman lain", otherClose: "Tutup pengalaman lain", credential: "Lihat kredensial", view: "Lihat proyek",
        lv: ["","Dasar","Cukup","Menengah","Mahir","Ahli"],
        back: "← Kembali ke proyek", masked: "Data pada halaman ini telah disamarkan.", dummy: "Halaman ini memakai data contoh (dummy) yang saya olah sendiri.", caseTitle: "Studi kasus",
        f_role: "Peran", f_period: "Periode", f_tools: "Alat", f_link: "Tautan", gal: "Dokumentasi", next: "Proyek berikutnya", prev: "Proyek sebelumnya" },
  en: { switch: "Ganti ke Bahasa Indonesia", menu: "Menu", skip: "Skip to content", hi: "Hello, I'm", viewProjects: "View projects", contactMe: "Contact me", based: "Based in Jakarta",
        nav_exp: "Experience", nav_proj: "Projects", nav_skills: "Skills", nav_edu: "Education", nav_contact: "Contact",
        eb_exp: "Experience", eb_proj: "Projects", eb_skills: "Skills", eb_edu: "Education", eb_contact: "Contact",
        h_exp: "Work <em>experience</em>", h_proj: "Projects and <em>case studies</em>", h_skills: "Skills and <em>toolkit</em>", h_edu: "Education and <em>certifications</em>", h_eduSub: "Education", h_cert: "Certifications", h_contact: "<em>Contact</em>",
        contactLine: "Feel free to reach me by email or LinkedIn.", copy: "Copy email", copied: "Email copied",
        all: "All", count: "PROJECTS", otherOpen: "View other experience", otherClose: "Hide other experience", credential: "View credential", view: "View project",
        lv: ["","Basic","Fair","Intermediate","Advanced","Expert"],
        back: "← Back to projects", masked: "Data on this page has been masked.", dummy: "This page uses sample (dummy) data that I processed myself.", caseTitle: "Case study",
        f_role: "Role", f_period: "Period", f_tools: "Tools", f_link: "Links", gal: "Documentation", next: "Next project", prev: "Previous project" }
};
let lang = "id";
try { lang = localStorage.getItem("lang") === "en" ? "en" : "id"; } catch (e) {}
const merge = (b, o) => o === undefined ? b : Array.isArray(b) ? b.map((x, i) => merge(x, o[i])) : (b && typeof b === "object") ? Object.fromEntries(Object.entries(b).map(([k, v]) => [k, merge(v, o[k])])) : o;
const getD = () => lang === "en" ? merge(D, DEN) : D;
const t = k => UI[lang][k];
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const fmt = (n, d) => n.toLocaleString(lang === "en" ? "en-US" : "id-ID", { minimumFractionDigits: d, maximumFractionDigits: d });
const still = () => matchMedia("(prefers-reduced-motion:reduce)").matches;

function applyLang() {
  document.documentElement.lang = lang;
  $$("[data-i18n]").forEach(e => e.innerHTML = t(e.dataset.i18n));
  const b = $("#lang");
  if (b) { b.textContent = lang === "id" ? "EN" : "ID"; b.setAttribute("aria-label", t("switch")); }
  const m = $("#burger"); if (m) m.setAttribute("aria-label", t("menu"));
}

function countUp(el) {
  const v = +el.dataset.v, d = +el.dataset.d || 0;
  if (still()) { el.textContent = fmt(v, d); return; }
  const t0 = performance.now();
  const step = n => { const p = Math.min((n - t0) / 1200, 1), e = 1 - Math.pow(1 - p, 3); el.textContent = fmt(v * e, d); if (p < 1) requestAnimationFrame(step); };
  requestAnimationFrame(step);
}

let rvIO;
function observeRv() {
  rvIO = rvIO || new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); e.target.querySelectorAll("[data-v]").forEach(countUp); rvIO.unobserve(e.target); } }), { threshold: .12 });
  $$(".rv:not(.in)").forEach((e, i) => { e.style.setProperty("--d", (i % 5) * 80 + "ms"); rvIO.observe(e); });
}

/* home = "" di halaman utama, "../index.html" di halaman proyek */
function initChrome(home, onLang) {
  const links = [["pengalaman","nav_exp"],["proyek","nav_proj"],["keahlian","nav_skills"],["pendidikan","nav_edu"],["kontak","nav_contact"]];
  $("#hdr").innerHTML = `<a class="skip" href="#main" data-i18n="skip"></a><div class="prog" aria-hidden="true"><i id="prog"></i></div>
    <header class="bar"><div class="wrap"><a class="brand" href="${home || "#top"}">${esc(D.initials)}</a>
      <nav id="nav">${links.map(([id, k]) => `<a href="${home}#${id}" data-i18n="${k}"></a>`).join("")}</nav>
      <div class="tools"><button class="langbtn" id="lang" type="button">EN</button><button class="burger" id="burger" type="button" aria-expanded="false"><span></span><span></span></button></div></div></header>`;
  $("#ftr").innerHTML = `<footer><div class="wrap"><span>© ${new Date().getFullYear()} ${esc(D.name)}</span></div></footer>`;
  $("#lang").onclick = () => { lang = lang === "id" ? "en" : "id"; try { localStorage.setItem("lang", lang); } catch (e) {} onLang(); };
  $("#burger").onclick = () => { const o = $("#nav").classList.toggle("open"); $("#burger").setAttribute("aria-expanded", o); };
  $$("#nav a").forEach(a => a.addEventListener("click", () => { $("#nav").classList.remove("open"); $("#burger").setAttribute("aria-expanded", "false"); }));
  const prog = () => { const h = document.documentElement.scrollHeight - innerHeight; $("#prog").style.transform = `scaleX(${h > 0 ? scrollY / h : 0})`; };
  addEventListener("scroll", prog, { passive: true }); prog();
}
