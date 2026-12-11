// The other 3A website pages, in the same look as the home page (landing.ts):
//   /inkstreamly  product page (features, pictures of the app drawn in HTML, FAQ; no download: it will be a Play link)
//   /contact      contact form -> POST /api/contact (stored in contact_messages, read in Admin -> Messages)
//   /privacy      privacy policy for the website, the accounts server and the app
//   404           any other address
// Each page = shared shell (nav, footer, colours, fonts, AR/EN switch) + its own body, css, words and script.


type Words = { ar: Record<string, unknown>; en: Record<string, unknown> };

const SHARED: Words = {
  ar: { nProjects:"مشاريعنا", nContact:"تواصل معنا", nAccount:"حسابي", lang:"English",
    fHome:"الرئيسية", fPrivacy:"الخصوصية", fRights:"© 2026 3A. جميع الحقوق محفوظة.", myAcct:"حسابي" },
  en: { nProjects:"Projects", nContact:"Contact", nAccount:"My account", lang:"العربية",
    fHome:"Home", fPrivacy:"Privacy", fRights:"© 2026 3A. All rights reserved.", myAcct:"My account" },
};

export const SHELL_CSS = `
:root { color-scheme:dark; --bg:#0b0d10; --bg2:#12151a; --line:#232830; --ink:#f3f4f6; --sub:#9aa1ad; --acc:#ff4d2e; --cool:#8fb3d9; }
* { box-sizing:border-box; min-width:0; margin:0; }
html { scroll-behavior:smooth; scroll-padding-top:80px; }
body { background:var(--bg); color:var(--ink); font:16.5px/1.7 "IBM Plex Sans Arabic", "Space Grotesk", system-ui, sans-serif; overflow-x:clip; }
html[lang=en] body { font-family:"Space Grotesk", "IBM Plex Sans Arabic", system-ui, sans-serif; }
a { color:inherit; text-decoration:none; }
.band { padding:clamp(48px,7vw,104px) max(5vw,16px); }
.max { max-width:1240px; margin:0 auto; }
nav { position:sticky; top:0; z-index:5; background:rgba(11,13,16,.85); backdrop-filter:blur(10px); border-bottom:1px solid var(--line); }
nav .in { display:flex; align-items:center; gap:22px; height:64px; padding-inline:max(5vw,16px); max-width:1240px; margin:0 auto; box-sizing:content-box; }
.mark { display:flex; align-items:center; gap:10px; font:700 22px/1 "Space Grotesk", sans-serif; letter-spacing:-.02em; direction:ltr; }
.mark i { width:10px; height:10px; background:var(--acc); display:block; }
nav .links { margin-inline-start:auto; display:flex; gap:22px; align-items:center; font-size:15px; color:var(--sub); }
nav .links a:hover, nav .links a.on { color:var(--ink); }
.lang { font:inherit; font-size:14px; background:none; color:var(--sub); border:1px solid var(--line); border-radius:8px; padding:6px 12px; cursor:pointer; min-height:36px; }
.btn { display:inline-flex; align-items:center; justify-content:center; gap:10px; min-height:48px; padding:0 22px; border-radius:10px; font:inherit; font-weight:600; font-size:16px; border:1px solid var(--line); background:none; color:var(--ink); cursor:pointer; transition:border-color .2s, transform .2s; }
.btn:hover { border-color:var(--ink); transform:translateY(-1px); }
.btn.acc { background:var(--acc); border-color:var(--acc); color:#fff; }
.btn.acc:hover { border-color:#fff; }
.btn.sm { min-height:40px; padding:0 16px; font-size:15px; }
.btn:disabled { opacity:.6; cursor:default; transform:none; }
.btn:focus-visible, .lang:focus-visible, input:focus-visible, textarea:focus-visible, select:focus-visible, summary:focus-visible { outline:2px solid var(--acc); outline-offset:3px; }
@media (max-width:640px) { nav .links .opt { display:none; } }
h1 { font:700 clamp(34px,5vw,56px)/1.15 "IBM Plex Sans Arabic", sans-serif; }
h2 { font:700 clamp(28px,3.4vw,42px)/1.2 "IBM Plex Sans Arabic", sans-serif; }
html[lang=en] h1, html[lang=en] h2 { font-family:"Space Grotesk", sans-serif; letter-spacing:-.03em; line-height:1.08; }
.lead { color:var(--sub); font-size:clamp(17px,1.5vw,19px); margin-top:16px; max-width:38em; }
.row { display:flex; gap:12px; flex-wrap:wrap; align-items:center; margin-top:28px; }
.dots { background:radial-gradient(circle at 1px 1px, #1d2128 1px, transparent 1.5px) 0 0/28px 28px; }
.who { display:inline-grid; place-items:center; width:26px; height:26px; border-radius:50%; background:var(--acc); color:#fff; font:700 13px/1 "Space Grotesk", sans-serif; text-transform:uppercase; }
nav .btn.in { padding-inline:6px 14px; gap:8px; }
footer { border-top:1px solid var(--line); }
footer .in { display:flex; justify-content:space-between; align-items:center; gap:18px 28px; flex-wrap:wrap; padding:30px max(5vw,16px); max-width:1240px; margin:0 auto; box-sizing:content-box; color:var(--sub); font-size:14px; }
footer .fl { display:flex; gap:20px; flex-wrap:wrap; }
footer .fl a:hover { color:var(--ink); }
@media (prefers-reduced-motion: reduce) { html { scroll-behavior:auto; } *, *::before, *::after { animation:none !important; transition:none !important; } }
`;

export const FONTS = `<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;700&family=IBM+Plex+Sans+Arabic:wght@400;600;700&display=swap" rel="stylesheet">`;

export const NAV = (on: string) => `<nav><div class="in">
  <a class="mark" href="/"><i></i>3A</a>
  <div class="links">
    <a class="opt" href="/#projects" data-t="nProjects"></a>
    <a class="opt${on === "inkstreamly" ? " on" : ""}" href="/inkstreamly">Inkstreamly</a>
    <a class="opt${on === "contact" ? " on" : ""}" href="/contact" data-t="nContact"></a>
    <button class="lang" id="lang" type="button"></button>
    <a class="btn sm" id="acct" href="/account" data-t="nAccount"></a>
  </div>
</div></nav>`;

export const FOOTER = `<footer><div class="in">
  <a class="mark" href="/"><i></i>3A</a>
  <div class="fl"><a href="/" data-t="fHome"></a><a href="/inkstreamly">Inkstreamly</a><a href="/contact" data-t="nContact"></a><a href="/privacy" data-t="fPrivacy"></a><a href="/account" data-t="nAccount"></a></div>
  <span data-t="fRights"></span>
</div></footer>`;

// language switch + fill [data-t] (and [data-ph] placeholders); pages add their own work in window.onLang
export const I18N_JS = (words: Words) => `
const T = ${JSON.stringify({ ar: { ...SHARED.ar, ...words.ar }, en: { ...SHARED.en, ...words.en } })};
const QL = new URLSearchParams(location.search).get("lang");
if (QL === "ar" || QL === "en") localStorage.setItem("lang", QL);
let L = localStorage.getItem("lang") || "ar";
const $ = (s) => document.querySelector(s);
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[c]));
const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
function applyLang() {
  const t = T[L];
  document.documentElement.lang = L; document.documentElement.dir = L === "ar" ? "rtl" : "ltr";
  document.querySelectorAll("[data-t]").forEach((e) => { const v = t[e.dataset.t]; if (typeof v === "string") e.textContent = v; });
  document.querySelectorAll("[data-ph]").forEach((e) => e.placeholder = t[e.dataset.ph]);
  if (t["title"]) document.title = t["title"];
  $("#lang").textContent = t.lang;
  if (window.onLang) window.onLang(t);
  paintAcct();
  if (window.onMe && window.ME !== undefined) window.onMe(window.ME);
}
window.ME = undefined;
const meReady = fetch("/api/me", { credentials: "same-origin" }).then((r) => r.ok ? r.json() : null).catch(() => null).then((m) => {
  window.ME = m && m.email ? m : null;
  const b = document.querySelector("#acct");
  if (b && window.ME) { b.classList.add("in"); b.dataset.who = window.ME.email[0]; paintAcct(); }
  if (window.onMe) window.onMe(window.ME);
  return window.ME;
});
const paintAcct = () => { const b = document.querySelector("#acct"); if (b && b.dataset.who) b.innerHTML = '<span class="who">' + esc(b.dataset.who) + "</span>" + esc(T[L].myAcct || b.textContent); };

$("#lang").onclick = () => { L = L === "ar" ? "en" : "ar"; localStorage.setItem("lang", L); applyLang(); };
`;

function page(o: { title: string; desc: string; on: string; css: string; body: string; words: Words; js: string }) {
  return `<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${o.title}</title>
<meta name="description" content="${o.desc}">
<meta name="theme-color" content="#0b0d10">
<meta name="color-scheme" content="dark">
<meta name="darkreader-lock">
${FONTS}
<style>${SHELL_CSS}${o.css}</style>
</head>
<body>
${NAV(o.on)}
<main>${o.body}</main>
${FOOTER}
<script>
{
${I18N_JS(o.words)}
${o.js}
applyLang();
}
</script>
</body>
</html>`;
}

// ------------------------------------------------------------------ /inkstreamly
const INK = page({
  title: "Inkstreamly · 3A", on: "inkstreamly",
  desc: "Inkstreamly by 3A: a pen-first notes app for Android. Write on pages, PDFs and PowerPoint slides, present with a laser and disappearing ink, draw over any app.",
  css: `
.top { display:grid; grid-template-columns:minmax(0,1fr) minmax(0,1.05fr); gap:clamp(24px,4vw,64px); align-items:center; }
.ver { color:var(--sub); font-size:14px; margin-top:14px; }
.ver b { color:var(--ink); font-weight:600; }
.slide { aspect-ratio:16/10; border-radius:20px; background:#050607; border:1px solid #2b3038; padding:3.4%; direction:ltr; position:relative; }
.sl { width:100%; height:100%; border-radius:8px; background:#fbfbf8; position:relative; overflow:hidden; color:#16181d; font-family:"Space Grotesk", sans-serif; }
.sl h4 { position:absolute; left:7%; top:9%; font-size:clamp(14px,2.2vw,26px); font-weight:700; }
.sl .bars { position:absolute; left:7%; right:7%; bottom:12%; height:52%; display:flex; align-items:flex-end; gap:5%; }
.sl .bars i { flex:1; background:#d9dee7; border-radius:4px 4px 0 0; transform-origin:bottom; animation:grow 1.2s cubic-bezier(.2,.8,.2,1) both; }
.sl .bars i.hot { background:#ff4d2e; }
@keyframes grow { from { transform:scaleY(0); } }
.sl svg { position:absolute; inset:0; width:100%; height:100%; }
.laser { fill:#ff2d2d; filter:drop-shadow(0 0 6px #ff2d2d); }
.trail { fill:none; stroke:#ff2d2d; stroke-width:3; stroke-linecap:round; opacity:.55; }
.fade { fill:none; stroke:#1f6feb; stroke-width:4; stroke-linecap:round; stroke-linejoin:round; stroke-dasharray:400; stroke-dashoffset:400; animation:ink 6s 1.4s infinite; }
@keyframes ink { 0% { stroke-dashoffset:400; opacity:1; } 18% { stroke-dashoffset:0; opacity:1; } 45% { opacity:1; } 62%,100% { stroke-dashoffset:0; opacity:0; } }
.pbar { position:absolute; left:50%; bottom:-22px; transform:translateX(-50%); display:flex; gap:8px; padding:8px 12px; background:#16191f; border:1px solid #2b3038; border-radius:12px; }
.pbar i { width:26px; height:26px; border-radius:7px; background:#232830; display:grid; place-items:center; }
.pbar i.on { background:#ff4d2e; }
.pbar svg { width:15px; height:15px; stroke:#fff; fill:none; stroke-width:2; stroke-linecap:round; }
.feats { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:1px; background:var(--line); border:1px solid var(--line); border-radius:18px; overflow:hidden; margin-top:36px; }
.feat { background:var(--bg); padding:26px; }
.feat:hover { background:var(--bg2); }
.feat i { display:block; width:9px; height:9px; background:var(--acc); }
.feat b { display:block; font-size:18px; margin-top:16px; }
.feat p { color:var(--sub); margin-top:6px; font-size:15px; }
.play { display:inline-flex; align-items:center; gap:10px; min-height:48px; padding:6px 16px; border:1px solid var(--line); border-radius:10px; color:var(--ink); line-height:1.15; direction:ltr; }
.play svg { width:24px; height:24px; flex:none; }
.play span { display:grid; font-weight:600; font-size:16px; }
.play small { font-size:11px; color:var(--sub); font-weight:400; }
.you { border:1px solid var(--line); border-radius:18px; background:var(--bg2); padding:clamp(20px,3vw,32px); display:grid; grid-template-columns:auto minmax(0,1fr) auto; gap:20px; align-items:center; }
.you .sk { grid-column:1/-1; height:64px; border-radius:12px; background:linear-gradient(90deg, #161a20, #1d2129, #161a20); background-size:200% 100%; animation:sk 1.2s linear infinite; }
@keyframes sk { to { background-position:-200% 0; } }
.you .av { width:56px; height:56px; border-radius:50%; display:grid; place-items:center; background:var(--acc); color:#fff; font:700 24px "Space Grotesk", sans-serif; text-transform:uppercase; }
.you .av.off { background:none; border:1.5px dashed #39404b; color:var(--sub); }
.you h3 { font-size:19px; }
.you .meta { color:var(--sub); font-size:15px; margin-top:4px; display:flex; gap:6px 16px; flex-wrap:wrap; }
.you .meta b { color:var(--ink); font-weight:600; }
.you .meta .ok { color:#3ddc84; }
.you .acts { display:flex; gap:10px; flex-wrap:wrap; }
@media (max-width:760px) { .you { grid-template-columns:auto minmax(0,1fr); } .you .acts { grid-column:1/-1; } }
.shots { display:grid; grid-template-columns:repeat(4,minmax(0,1fr)); gap:18px; margin-top:32px; }
.shots figure { margin:0; }
.shots figcaption { color:var(--sub); font-size:15px; margin-top:12px; }
.dev { aspect-ratio:3/5; border-radius:22px; background:#050607; border:1px solid #2b3038; padding:7px; transition:transform .3s; direction:ltr; }
.dev:hover { transform:translateY(-4px); }
/* copies of the real app screens (dark theme "Charcoal + Yellow"), sizes in cqw so they scale with the card */
.scr2 { width:100%; height:100%; border-radius:15px; overflow:hidden; position:relative; background:#121212; color:#f1f1f1; container-type:inline-size; font:4.2cqw/1.3 Roboto, "IBM Plex Sans Arabic", system-ui, sans-serif; }
html[dir=rtl] .scr2.home, html[dir=rtl] .scr2.pages { direction:rtl; }
.scr2 svg.i { width:5.4cqw; height:5.4cqw; stroke:#f1f1f1; fill:none; stroke-width:2; stroke-linecap:round; stroke-linejoin:round; }
.hd { display:flex; align-items:center; gap:2cqw; padding:5cqw 4cqw 0; }
.hd b { flex:1; font-size:8cqw; font-weight:700; white-space:nowrap; }
.rb { width:9cqw; height:9cqw; border-radius:50%; background:#1f1f1f; border:1px solid #2a2a2a; display:grid; place-items:center; position:relative; flex:none; }
.rb.dot::after { content:""; position:absolute; top:1.2cqw; inset-inline-end:1.4cqw; width:1.6cqw; height:1.6cqw; border-radius:50%; background:#34c759; }
.crumb { padding:2cqw 4cqw 0; font-size:3.6cqw; color:#9a9a9a; } .crumb em { color:#fdd835; font-style:normal; margin-inline-end:3cqw; }
.lbl { padding:6cqw 4cqw 2.4cqw; font-size:3cqw; letter-spacing:.3cqw; color:#9a9a9a; font-weight:600; }
.fold { display:grid; grid-template-columns:1fr 1fr; gap:2.4cqw; padding:0 4cqw; }
.fold div { background:#1c1c1c; border:1px solid #262626; border-radius:4cqw; padding:2.4cqw; display:flex; gap:2.4cqw; align-items:center; min-width:0; }
.fold i { width:9cqw; height:9cqw; border-radius:2.6cqw; background:#4a4226; display:grid; place-items:center; flex:none; }
.fold i::before { content:""; width:4.4cqw; height:3.4cqw; background:#f1f1f1; border-radius:.5cqw; clip-path:polygon(0 0,40% 0,50% 18%,100% 18%,100% 100%,0 100%); }
.fold span { text-align:start; flex:1; } .fold b { display:block; font-size:3.6cqw; font-weight:500; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; } .fold small { font-size:2.8cqw; color:#9a9a9a; }
.nts { display:grid; grid-template-columns:1fr 1fr; gap:2.4cqw; padding:0 4cqw; }
.nt { background:#1c1c1c; border:1px solid #262626; border-radius:4cqw; padding:1.6cqw; min-width:0; }
.nt .th { aspect-ratio:3/3.4; background:#2a2a2a; border-radius:2.6cqw; display:grid; place-items:center; overflow:hidden; }
.nt .th svg { width:100%; height:100%; }
.nt b { display:block; font-size:3.4cqw; font-weight:500; margin:1.6cqw 1cqw 0; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; } .nt small { display:block; font-size:2.7cqw; color:#9a9a9a; margin:0 1cqw .6cqw; }
.fab { position:absolute; bottom:5cqw; inset-inline-end:5cqw; width:14cqw; height:14cqw; border-radius:50%; background:#fdd835; color:#121212; display:grid; place-items:center; font-size:9cqw; font-weight:300; box-shadow:0 2cqw 5cqw rgba(0,0,0,.5); }
.ovl { display:flex; align-items:center; gap:1.4cqw; padding:1.2cqw 3cqw 1.2cqw 1.2cqw; border-radius:99px; background:#1f1f1f; border:1px solid #2a2a2a; font-size:3cqw; white-space:nowrap; }
.penb { width:8cqw; height:8cqw; border-radius:50%; background:radial-gradient(circle at 50% 50%, #1b1d3a 55%, transparent 57%), conic-gradient(#7c4dff, #2979ff, #00e5ff, #7c4dff); display:grid; place-items:center; flex:none; }
.penb::before { content:""; width:40%; height:12%; background:#43d17a; border-radius:2px; transform:rotate(-45deg); box-shadow:1.2cqw -1.2cqw 0 -.3cqw #e8e8e8; }
.ed2 { background:#000; }
.ed2 .penb { position:absolute; top:3cqw; left:3cqw; width:10cqw; height:10cqw; }
.ppanel { position:absolute; top:15cqw; left:1cqw; width:46cqw; background:#1e1e1e; border-radius:3.4cqw; padding:2.4cqw; display:grid; gap:2.6cqw; z-index:2; box-shadow:0 2cqw 6cqw rgba(0,0,0,.6); }
.ppanel .r { display:flex; gap:1.6cqw; align-items:center; }
.ppanel .t { width:7cqw; height:7cqw; border-radius:2cqw; display:grid; place-items:center; } .ppanel .t.on { background:#333; }
.ppanel .t svg { width:5cqw; height:5cqw; stroke:#eee; fill:none; stroke-width:1.6; stroke-linecap:round; stroke-linejoin:round; }
.ppanel .t b { font:700 5cqw Georgia, serif; color:#eee; }
.ppanel .c { width:6.6cqw; height:6.6cqw; border-radius:50%; border:1px solid #444; } .ppanel .c.on { outline:.6cqw solid #2979ff; outline-offset:-.2cqw; }
.ppanel .s { width:7cqw; height:7cqw; border-radius:2cqw; display:grid; place-items:center; } .ppanel .s.on { background:#333; }
.ppanel .s::before { content:""; border-radius:50%; background:#fff; width:var(--d); height:var(--d); }
.sheet { position:absolute; left:0; right:0; top:52%; height:31%; transform:translateY(-50%); background:#fbfbf8 repeating-linear-gradient(transparent 0 5.6cqw, #e3e7ee 5.6cqw calc(5.6cqw + 1px)); }
.sheet svg { width:100%; height:100%; }
.pgbar { position:absolute; bottom:4cqw; left:50%; transform:translateX(-50%); display:flex; align-items:center; gap:2.2cqw; padding:1.6cqw 1.8cqw 1.6cqw 3cqw; background:#1a1a1a; border:1px solid #2c2c2c; border-radius:99px; font-size:3.2cqw; white-space:nowrap; color:#eee; }
.pgbar svg { width:3.8cqw; height:3.8cqw; stroke:#eee; fill:none; stroke-width:2.2; stroke-linecap:round; stroke-linejoin:round; }
.pgbar .n { padding:1cqw 2.2cqw; background:#262626; border-radius:99px; font-weight:600; }
.pgbar .go { display:flex; align-items:center; gap:1cqw; padding:1.4cqw 3cqw; background:#fdd835; color:#121212; border-radius:99px; font-weight:600; }
.pgbar .go::before { content:""; border-left:2.2cqw solid #121212; border-block:1.3cqw solid transparent; }
.pr2 { background:#000; }
.pr2 .psl { position:absolute; left:0; right:0; top:44%; transform:translateY(-50%); height:56.25cqw; background:#1f3a5f; }
.pr2 .psl b { position:absolute; left:6%; top:8%; font:700 6cqw Roboto, system-ui, sans-serif; color:#fff; }
.pr2 .psl svg { position:absolute; inset:0; width:100%; height:100%; }
.ptb { position:absolute; bottom:4cqw; left:50%; transform:translateX(-50%); display:grid; gap:1.6cqw; padding:2cqw; background:#1a1a1a; border:1px solid #2c2c2c; border-radius:4cqw; }
.ptb .r { display:flex; gap:1.6cqw; align-items:center; justify-content:center; font-size:3.2cqw; color:#eee; white-space:nowrap; }
.ptb i { width:7.4cqw; height:7.4cqw; border-radius:2.2cqw; background:#262626; display:grid; place-items:center; font:700 3.2cqw Roboto, sans-serif; font-style:normal; color:#eee; }
.ptb i.on { background:#fdd835; color:#121212; }
.ptb i svg { width:4cqw; height:4cqw; stroke:currentColor; fill:none; stroke-width:2; stroke-linecap:round; }
.ptb em { font-style:normal; padding:1cqw 2.4cqw; background:#262626; border-radius:99px; font-weight:600; }
.ptb .x { padding:1.4cqw 3cqw; border-radius:99px; background:#262626; }
.pages2 .card2 { position:absolute; inset:9cqw 3cqw; background:#1e1e1e; border-radius:5cqw; padding:4cqw; box-shadow:0 3cqw 8cqw rgba(0,0,0,.6); }
.pages2 { background:#0a0a0a; }
.pages2 h4 { font-size:5cqw; font-weight:700; margin:0 0 3cqw; }
.pages2 .gt { display:flex; gap:2cqw; margin-bottom:3.4cqw; }
.pages2 .gt span { flex:1; padding:2.2cqw 3cqw; border-radius:99px; background:#2a2a2a; color:#9a9a9a; font-size:3.2cqw; }
.pages2 .gt b { padding:2.2cqw 4cqw; border-radius:99px; background:#fdd835; color:#121212; font-size:3.2cqw; }
.pages2 .g { display:grid; grid-template-columns:repeat(3,1fr); gap:3cqw 2.6cqw; }
.pages2 .g div { text-align:center; font-size:2.8cqw; color:#9a9a9a; }
.pages2 .g i { display:block; aspect-ratio:3/4; border-radius:1.6cqw; background:#fbfbf8 repeating-linear-gradient(transparent 0 2.4cqw, #e6e9ef 2.4cqw calc(2.4cqw + 1px)); position:relative; margin-bottom:1cqw; overflow:hidden; }
.pages2 .g i svg { position:absolute; inset:0; width:100%; height:100%; }
.pages2 .g .cur i { outline:.8cqw solid #fdd835; outline-offset:.4cqw; } .pages2 .g .cur { color:#fdd835; }
.pages2 .g .mk i::after { content:""; position:absolute; top:0; right:10%; width:3cqw; height:5cqw; background:#e53935; clip-path:polygon(0 0,100% 0,100% 100%,50% 75%,0 100%); }
.pages2 .g .plus i { background:none; border:.4cqw dashed #555; display:grid; place-items:center; font:300 8cqw/1 system-ui; color:#9a9a9a; font-style:normal; }
@media (max-width:900px) { .you { border:1px solid var(--line); border-radius:18px; background:var(--bg2); padding:clamp(20px,3vw,32px); display:grid; grid-template-columns:auto minmax(0,1fr) auto; gap:20px; align-items:center; }
.you .sk { grid-column:1/-1; height:64px; border-radius:12px; background:linear-gradient(90deg, #161a20, #1d2129, #161a20); background-size:200% 100%; animation:sk 1.2s linear infinite; }
@keyframes sk { to { background-position:-200% 0; } }
.you .av { width:56px; height:56px; border-radius:50%; display:grid; place-items:center; background:var(--acc); color:#fff; font:700 24px "Space Grotesk", sans-serif; text-transform:uppercase; }
.you .av.off { background:none; border:1.5px dashed #39404b; color:var(--sub); }
.you h3 { font-size:19px; }
.you .meta { color:var(--sub); font-size:15px; margin-top:4px; display:flex; gap:6px 16px; flex-wrap:wrap; }
.you .meta b { color:var(--ink); font-weight:600; }
.you .meta .ok { color:#3ddc84; }
.you .acts { display:flex; gap:10px; flex-wrap:wrap; }
@media (max-width:760px) { .you { grid-template-columns:auto minmax(0,1fr); } .you .acts { grid-column:1/-1; } }
.shots { grid-template-columns:repeat(2,minmax(0,1fr)); } }
.faq { margin-top:28px; border-top:1px solid var(--line); }
details { border-bottom:1px solid var(--line); }
summary { cursor:pointer; list-style:none; padding:20px 0; font-weight:600; font-size:17px; display:flex; justify-content:space-between; gap:16px; }
summary::-webkit-details-marker { display:none; }
summary::after { content:"+"; color:var(--acc); font:500 24px/1 "Space Grotesk", sans-serif; transition:transform .2s; }
details[open] summary::after { transform:rotate(45deg); }
details p { color:var(--sub); padding:0 0 20px; max-width:46em; }
@media (max-width:900px) { .top { grid-template-columns:minmax(0,1fr); } .feats { grid-template-columns:minmax(0,1fr) minmax(0,1fr); } }
@media (max-width:560px) { .feats { grid-template-columns:minmax(0,1fr); } }
`,
  body: `
<header class="band dots"><div class="max top">
  <div>
    <span style="color:var(--acc);font-weight:600" data-t="kick"></span>
    <h1 style="margin-top:8px">Inkstreamly</h1>
    <p class="lead" data-t="lead"></p>
    <div class="row">
      <span class="play" aria-label="Google Play"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 3.5v17l9.5-8.5z" fill="#3ddc84"/><path d="M4 3.5l12.2 6.9-2.7 2.1z" fill="#4f9cff"/><path d="M4 20.5l12.2-6.9-2.7-2.1z" fill="#ff4d2e"/><path d="M16.2 10.4l3.3 1.9c.7.4.7 1 0 1.4l-3.3 1.9-2.7-2.6z" fill="#ffc83d"/></svg><span><small data-t="playSoon"></small>Google Play</span></span>
      <a class="btn" href="#shots" data-t="seeShots"></a>
    </div>
    <p class="ver" data-t="needs"></p>
  </div>
  <div class="slide" aria-hidden="true"><div class="sl">
    <h4>Q4 · Results</h4>
    <div class="bars"><i style="height:38%;animation-delay:.2s"></i><i style="height:52%;animation-delay:.35s"></i><i style="height:46%;animation-delay:.5s"></i><i class="hot" style="height:88%;animation-delay:.65s"></i><i style="height:64%;animation-delay:.8s"></i></div>
    <svg viewBox="0 0 400 250">
      <path class="fade" d="M232 52 C262 40 300 44 300 62 C300 80 262 84 232 72 C214 64 216 52 232 52"/>
      <path class="trail" id="trail" d="M0 0"/>
      <circle class="laser" id="laser" r="5" cx="-20" cy="-20"/>
    </svg>
  </div>
  <div class="pbar"><i class="on"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3"/></svg></i><i><svg viewBox="0 0 24 24"><path d="M4 20l4-1 11-11-3-3L5 16z"/></svg></i><i><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8"/></svg></i><i><svg viewBox="0 0 24 24"><path d="M12 7v5l3 2"/><circle cx="12" cy="12" r="9"/></svg></i></div>
  </div>
</div></header>

<section class="band" id="yours" style="padding-bottom:0"><div class="max">
  <div class="you" id="you"><div class="sk"></div></div>
</div></section>

<section class="band"><div class="max">
  <h2 data-t="featT"></h2>
  <p class="lead" data-t="featL"></p>
  <div class="feats" id="feats"></div>
</div></section>

<section class="band" id="shots" style="padding-top:0"><div class="max">
  <h2 data-t="shotsT"></h2>
  <div class="shots">
    <figure><div class="dev"><div class="scr2 home">
      <div class="hd"><b data-t="mNotes"></b><i class="rb"><svg class="i" viewBox="0 0 24 24"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/></svg></i><i class="rb dot"><svg class="i" viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4.5 20c1.2-4 4.2-6 7.5-6s6.3 2 7.5 6"/></svg></i><i class="rb"><svg class="i" viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M12 2.5l1.6 2.6 3-.6.6 3 2.6 1.6-1.2 2.9 1.2 2.9-2.6 1.6-.6 3-3-.6L12 21.5l-1.6-2.6-3 .6-.6-3-2.6-1.6L5.4 12 4.2 9.1l2.6-1.6.6-3 3 .6z"/></svg></i><i class="rb"><svg class="i" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8"/><path d="M12 4a8 8 0 0 1 0 16z" fill="#f1f1f1"/></svg></i></div>
      <div class="hd" style="padding-top:2.4cqw"><span class="crumb" style="padding:0;flex:1"><em data-t="mNotes"></em><span data-t="mCount"></span></span><span class="ovl"><i class="penb" style="width:5.6cqw;height:5.6cqw"></i><span data-t="mOverlay"></span></span></div>
      <div class="lbl" data-t="mFolders"></div>
      <div class="fold"><div><i></i><span style="min-width:0"><b data-t="mPhys"></b><small data-t="mI6"></small></span></div><div><i></i><span style="min-width:0"><b data-t="mMath"></b><small data-t="mI4"></small></span></div></div>
      <div class="lbl" data-t="mNotesL"></div>
      <div class="nts">
        <div class="nt"><div class="th"><svg viewBox="0 0 60 68"><rect x="6" y="6" width="48" height="56" rx="2" fill="#fbfbf8"/><path d="M12 18h26M12 25h34M12 32h22" stroke="#1d4ed8" stroke-width="1.8" fill="none" stroke-linecap="round"/><path d="M12 48c6-8 12 5 18-3s8 3 14-1" stroke="#e53935" stroke-width="1.8" fill="none" stroke-linecap="round"/></svg></div><b data-t="mN1"></b><small data-t="mToday"></small></div>
        <div class="nt"><div class="th"><svg viewBox="0 0 60 68"><rect x="2" y="20" width="56" height="31" fill="#1f3a5f"/><text x="6" y="28" font-size="4.5" font-weight="700" fill="#fff" font-family="Roboto,sans-serif">1. Ohm's law</text><rect x="8" y="33" width="12" height="9" rx="2" fill="#f2c14e"/><ellipse cx="30" cy="40" rx="6" ry="5" fill="#4fc8f0"/><rect x="40" y="33" width="12" height="9" rx="2" fill="#f26f4f"/></svg></div><b data-t="mN4"></b><small data-t="mToday"></small></div>
        <div class="nt"><div class="th"><svg viewBox="0 0 60 68"><rect x="6" y="6" width="48" height="56" rx="2" fill="#fbfbf8"/><rect x="12" y="12" width="36" height="5" rx="1" fill="#e53935" opacity=".85"/><path d="M12 24h36M12 29h30M12 34h36M12 39h24M12 44h32" stroke="#9aa1ad" stroke-width="1.2"/><path d="M14 52c8 4 16-4 26 0" stroke="#16a34a" stroke-width="1.8" fill="none" stroke-linecap="round"/></svg></div><b data-t="mN2"></b><small data-t="mYest"></small></div>
        <div class="nt"><div class="th"><svg viewBox="0 0 60 68"><rect x="6" y="6" width="48" height="56" rx="2" fill="#fbfbf8"/><circle cx="22" cy="26" r="9" stroke="#16a34a" stroke-width="1.8" fill="none"/><path d="M34 44l10-16 6 16z" stroke="#1d4ed8" stroke-width="1.8" fill="none" stroke-linejoin="round"/><path d="M12 52h34" stroke="#111" stroke-width="1.4"/></svg></div><b data-t="mN3"></b><small data-t="mYest"></small></div>
      </div>
      <div class="fab">+</div>
    </div></div><figcaption data-t="c1"></figcaption></figure>

    <figure><div class="dev"><div class="scr2 ed2">
      <i class="penb"></i>
      <div class="ppanel">
        <div class="r"><i class="t on"><svg viewBox="0 0 24 24"><path d="M4 20l1-4L16 5l3 3L8 19z M14 7l3 3"/><path d="M3 22c3-1 5 0 8-1" /></svg></i><i class="t"><svg viewBox="0 0 24 24"><path d="M5 19l1-4L15 6l3 3-9 9z"/><path d="M4 21h9"/></svg></i><i class="t"><svg viewBox="0 0 24 24"><path d="M12 5c5 0 8 2 8 4.5S16.5 14 12 14s-8-2-8-4.5S7 5 12 5z" stroke-dasharray="2 2"/><path d="M6 13c-1 2 0 4 2 4"/></svg></i><i class="t"><svg viewBox="0 0 24 24"><circle cx="9" cy="9" r="4"/><rect x="11" y="11" width="8" height="8"/></svg></i><i class="t"><b>T</b></i></div>
        <div class="r"><i class="c" style="background:#000"></i><i class="c" style="background:#fff"></i><i class="c" style="background:#f00"></i><i class="c on" style="background:#1d4ed8"></i><i class="c" style="background:#0a0"></i></div>
        <div class="r"><i class="s" style="--d:1.4cqw"></i><i class="s on" style="--d:2cqw"></i><i class="s" style="--d:2.8cqw"></i></div>
        <div class="r"><i class="t"><svg viewBox="0 0 24 24"><path d="M8 19l-4-4 9-9 6 6-7 7z M3 20h9 M11 8l5 5"/></svg></i><i class="t"><svg viewBox="0 0 24 24"><path d="M8 8H5V5 M5.5 8.5A7 7 0 1 1 7 17" /></svg></i><i class="t"><svg viewBox="0 0 24 24"><path d="M16 8h3V5 M18.5 8.5A7 7 0 1 0 17 17" /></svg></i></div>
      </div>
      <div class="sheet"><svg viewBox="0 0 300 180" preserveAspectRatio="xMidYMid meet"><path d="M26 30v34M18 30h16M18 64h16M48 64V44M48 50c4-10 18-10 18 0v14M82 28v36M82 54l16-16M86 50l14 15" stroke="#1d4ed8" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M20 80c70-6 150-4 210-2" stroke="#e53935" stroke-width="3.5" fill="none" stroke-linecap="round"/><rect x="18" y="94" width="130" height="16" rx="2" fill="#fde047" opacity=".55"/><path d="M24 104h110" stroke="#111827" stroke-width="2" stroke-linecap="round"/><circle cx="196" cy="128" r="22" stroke="#16a34a" stroke-width="2.6" fill="none"/><path d="M236 156l22-44 22 44z" stroke="#16a34a" stroke-width="2.6" fill="none" stroke-linejoin="round"/><path d="M30 150c10-14 20 10 30-2s14 6 24-4" stroke="#111827" stroke-width="2.4" fill="none" stroke-linecap="round"/></svg></div>
      <div class="pgbar"><svg viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6"/></svg><span class="n">3 / 12</span><svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg><svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg><svg viewBox="0 0 24 24"><path d="M7 4h10v16l-5-4-5 4z"/></svg><span class="go" data-t="mPresent"></span></div>
    </div></div><figcaption data-t="c2"></figcaption></figure>

    <figure><div class="dev"><div class="scr2 pr2">
      <div class="psl"><b>1. Ohm's law</b><svg viewBox="0 0 160 90"><rect x="14" y="36" width="34" height="22" rx="4" fill="#f2c14e"/><ellipse cx="80" cy="54" rx="17" ry="13" fill="#4fc8f0"/><rect x="112" y="36" width="34" height="22" rx="4" fill="#f26f4f"/><path d="M24 74c20-8 40 6 60-2s30 4 50-2" stroke="#fff" stroke-width="1.6" fill="none" stroke-linecap="round" opacity=".9"/><path d="M96 30l18 10" stroke="#ff2d2d" stroke-width="2.4" stroke-linecap="round" opacity=".35"/><circle cx="116" cy="41" r="2.6" fill="#ff2d2d"/></svg></div>
      <div class="ptb">
        <div class="r"><i class="on"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3" fill="currentColor"/><path d="M4 20l5-5"/></svg></i><i><svg viewBox="0 0 24 24"><path d="M4 18c4-6 8 2 12-4" stroke-dasharray="3 2"/></svg></i><i><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="6"/></svg></i><i>B</i><i>W</i><em>04:12</em></div>
        <div class="r"><svg class="i" viewBox="0 0 24 24" style="width:4cqw;height:4cqw"><path d="M15 6l-6 6 6 6"/></svg><em>3 / 12</em><svg class="i" viewBox="0 0 24 24" style="width:4cqw;height:4cqw"><path d="M9 6l6 6-6 6"/></svg><span class="x" data-t="mEnd"></span></div>
      </div>
    </div></div><figcaption data-t="c3"></figcaption></figure>

    <figure><div class="dev"><div class="scr2 pages2"><div class="card2">
      <h4 data-t="mPages"></h4>
      <div class="gt"><span data-t="mGo"></span><b data-t="mGoB"></b></div>
      <div class="g">
        <div><i><svg viewBox="6 6 48 56" preserveAspectRatio="none"><rect x="6" y="6" width="48" height="56" rx="2" fill="#fbfbf8"/><path d="M12 18h26M12 25h34M12 32h22" stroke="#1d4ed8" stroke-width="1.8" fill="none" stroke-linecap="round"/><path d="M12 48c6-8 12 5 18-3s8 3 14-1" stroke="#e53935" stroke-width="1.8" fill="none" stroke-linecap="round"/></svg></i>1</div>
        <div class="mk"><i><svg viewBox="6 6 48 56" preserveAspectRatio="none"><rect x="6" y="6" width="48" height="56" rx="2" fill="#fbfbf8"/><circle cx="22" cy="26" r="9" stroke="#16a34a" stroke-width="1.8" fill="none"/><path d="M34 44l10-16 6 16z" stroke="#1d4ed8" stroke-width="1.8" fill="none" stroke-linejoin="round"/><path d="M12 52h34" stroke="#111" stroke-width="1.4"/></svg></i>2</div>
        <div class="cur"><i><svg viewBox="6 6 48 56" preserveAspectRatio="none"><rect x="6" y="6" width="48" height="56" rx="2" fill="#fbfbf8"/><rect x="12" y="12" width="36" height="5" rx="1" fill="#e53935" opacity=".85"/><path d="M12 24h36M12 29h30M12 34h36M12 39h24M12 44h32" stroke="#9aa1ad" stroke-width="1.2"/><path d="M14 52c8 4 16-4 26 0" stroke="#16a34a" stroke-width="1.8" fill="none" stroke-linecap="round"/></svg></i>3</div>
        <div><i></i>4</div><div class="mk"><i></i>5</div><div><i></i>6</div>
        <div><i></i>7</div><div><i></i>8</div><div class="plus"><i>+</i>&nbsp;</div>
      </div>
    </div></div></div><figcaption data-t="c4"></figcaption></figure>
  </div>
</div></section>

<section class="band" style="padding-top:0"><div class="max" style="max-width:900px">
  <h2 data-t="faqT"></h2>
  <div class="faq" id="faq"></div>
</div></section>`,
  words: {
    ar: { title:"Inkstreamly · 3A", kick:"مشروع من 3A", download:"تحميل لأندرويد",
      lead:"تطبيق ملاحظات مصمَّم للقلم. اكتب وارسم على الصفحات وملفات PDF وعروض PowerPoint، واعرض بالليزر والحبر المختفي، وارسم فوق أي تطبيق.",
      needs:"يعمل على أندرويد 8 أو أحدث.", yT:"حسابك في Inkstreamly", yOff:"لم تسجّل الدخول بعد", yOffP:"سجّل الدخول لترى نسختك وجهازك، أو أنشئ حسابًا جديدًا.",
      yIn:"مسجّل الدخول", yFull:"النسخة الكاملة حتى", yFree:"النسخة المجانية", yDev:"الجهاز", yNoDev:"لم يُفعَّل على جهاز بعد", yManage:"إدارة الحساب", ySignIn:"تسجيل الدخول", ySignUp:"إنشاء حساب", playSoon:"قريبًا على", seeShots:"شاهد الصور", shotsT:"من داخل التطبيق",
      mNotes:"ملاحظاتي", mAll:"الكل", mPhys:"فيزياء", mMath:"رياضيات", mN1:"محاضرة 3", mN2:"ملخص الفصل", mN3:"هندسة", mN4:"عرض المشروع", mN5:"أفكار", mPages:"الصفحات", mCount:"مجلدان · 4 ملاحظات", mOverlay:"الرسم على الشاشة", mFolders:"المجلدات", mNotesL:"الملاحظات", mI6:"6 عناصر", mI4:"4 عناصر", mToday:"اليوم 10:24", mYest:"أمس 21:05", mPresent:"عرض", mEnd:"إنهاء", mGo:"الانتقال إلى صفحة", mGoB:"انتقال",
      c1:"كل ملاحظاتك ومجلداتك في مكان واحد.", c2:"اكتب وارسم بالألوان والأشكال على أي صفحة.", c3:"اعرض شرائحك بالليزر والمؤقّت.", c4:"رتّب الصفحات وضع علامات على المهم.", featT:"كل ما تحتاجه في صفحة واحدة",
      featL:"أدوات للمذاكرة والشرح والعرض، تعمل بدون إنترنت.", faqT:"أسئلة شائعة",
      feats:[["الكتابة بالقلم","قلم جاف وحبر وقلم رصاص وقلم تحديد وممحاة، بسُمك تختاره."],["PDF","استورد أي ملف PDF واكتب فوق صفحاته ثم صدّره."],["PowerPoint","افتح العروض واعرضها بالحركات والانتقالات، واكتب عليها أثناء العرض."],["أدوات العرض","ليزر، وحبر يختفي وحده، وإضاءة، وشاشة سوداء أو بيضاء، ومؤقّت."],["فوق أي تطبيق","ارسم على الشاشة وأنت داخل أي تطبيق آخر."],["أشكال ونصوص","اضغط باستمرار لتحويل الرسم إلى شكل مضبوط، وأضف مربعات نص."],["علامات وفهرس","ضع علامة على الصفحات المهمة وأنشئ فهرسًا في الصفحة الأولى."],["قوالب وصفحات","قوالب جاهزة وقوالبك الخاصة، ومدير للصفحات بالسحب والإفلات."],["تصدير ونسخ احتياطي","PDF وصور وPowerPoint وملف Inkstreamly، ونسخة احتياطية لكل ملاحظاتك."]],
      faq:[["هل التطبيق مجاني؟","يمكنك استخدامه مجانًا. بعض الميزات المتقدمة مثل الاستيراد تحتاج النسخة الكاملة، وتُدار من حسابك."],["أين تُحفظ ملاحظاتي؟","على جهازك فقط. لا نستلم ملاحظاتك ولا ملفاتك."],["هل يحتاج إنترنت؟","لا. الإنترنت فقط لتسجيل الدخول للحساب ولمعرفة التحديثات."],["هل يوجد على Google Play؟","قريبًا على Google Play."],["كيف أنقل ملاحظاتي لجهاز جديد؟","من الإعدادات ← نسخة احتياطية، ثم استعادة النسخة على الجهاز الجديد."]] },
    en: { title:"Inkstreamly · 3A", kick:"A 3A project", download:"Download for Android",
      lead:"A pen-first notes app. Write and draw on pages, PDFs and PowerPoint slides, present with a laser and disappearing ink, and draw over any app.",
      needs:"Runs on Android 8 or newer.", yT:"Your Inkstreamly", yOff:"You are not signed in yet", yOffP:"Sign in to see your version and device, or create a new account.",
      yIn:"Signed in", yFull:"Full version until", yFree:"Free version", yDev:"Device", yNoDev:"Not active on a device yet", yManage:"Manage account", ySignIn:"Sign in", ySignUp:"Create account", playSoon:"Coming soon on", seeShots:"See pictures", shotsT:"Inside the app",
      mNotes:"My notes", mAll:"All", mPhys:"Physics", mMath:"Math", mN1:"Lecture 3", mN2:"Chapter summary", mN3:"Geometry", mN4:"Project slides", mN5:"Ideas", mPages:"Pages", mCount:"2 folders · 4 notes", mOverlay:"Screen overlay", mFolders:"FOLDERS", mNotesL:"NOTES", mI6:"6 items", mI4:"4 items", mToday:"Today 10:24", mYest:"Yesterday 21:05", mPresent:"Present", mEnd:"End", mGo:"Go to page", mGoB:"Go",
      c1:"All your notes and folders in one place.", c2:"Write and draw with colours and shapes on any page.", c3:"Present your slides with a laser and a timer.", c4:"Reorder pages and bookmark what matters.", featT:"Everything on one page",
      featL:"Tools for studying, explaining and presenting. Works offline.", faqT:"Questions",
      feats:[["Pen first","Ballpoint, fountain pen, pencil, highlighter and eraser, in the width you choose."],["PDF","Import any PDF, write on its pages, then export it."],["PowerPoint","Open slides and present them with animations and transitions, and write on them live."],["Presenter tools","Laser, ink that fades by itself, spotlight, black or white screen and a timer."],["Over any app","Draw on the screen while you are in any other app."],["Shapes and text","Hold to turn a drawing into a clean shape, and add text boxes."],["Bookmarks and contents","Mark important pages and build a contents list on page one."],["Templates and pages","Built-in and custom templates, and a drag-and-drop page manager."],["Export and backup","PDF, pictures, PowerPoint and Inkstreamly files, and a backup of all your notes."]],
      faq:[["Is it free?","You can use it for free. Some advanced features, such as importing, need the full version, managed from your account."],["Where are my notes saved?","Only on your device. We never receive your notes or files."],["Does it need the internet?","No. The internet is only for signing in to your account and checking for updates."],["Is it on Google Play?","Coming soon to Google Play."],["How do I move my notes to a new device?","Settings → Backup, then restore that backup on the new device."]] },
  },
  js: `
window.onMe = (m) => {
  const t = T[L], el = $("#you"), next = "?next=" + encodeURIComponent("/inkstreamly#yours");
  const d = (v) => v ? new Date(v).toLocaleDateString(L === "ar" ? "ar-EG" : "en-GB", { dateStyle: "medium" }) : "";
  if (!m) {
    el.innerHTML = '<div class="av off">?</div><div><h3>' + esc(t.yOff) + '</h3><div class="meta">' + esc(t.yOffP) + "</div></div>" +
      '<div class="acts"><a class="btn acc" href="/account' + next + '#signin">' + esc(t.ySignIn) + '</a><a class="btn" href="/account' + next + '#signup">' + esc(t.ySignUp) + "</a></div>";
    return;
  }
  el.innerHTML = '<div class="av">' + esc(m.email[0]) + "</div><div><h3>" + esc(t.yT) + '</h3><div class="meta"><span dir="ltr">' + esc(m.email) + "</span>" +
    (m.full ? '<span class="ok">' + esc(t.yFull) + " " + esc(d(m.fullUntil)) + "</span>" : "<span>" + esc(t.yFree) + "</span>") +
    "<span>" + esc(t.yDev) + ": <b>" + esc(m.device ? m.device.model : t.yNoDev) + "</b></span></div></div>" +
    '<div class="acts"><a class="btn" href="/account">' + esc(t.yManage) + "</a></div>";
};
window.onLang = (t) => {
  $("#feats").innerHTML = t.feats.map((f) => '<div class="feat"><i></i><b>' + esc(f[0]) + "</b><p>" + esc(f[1]) + "</p></div>").join("");
  $("#faq").innerHTML = t.faq.map((q) => "<details><summary>" + esc(q[0]) + "</summary><p>" + esc(q[1]) + "</p></details>").join("");
};

// laser: wanders over the slide, circles the tall bar, leaves a short tail
if (!still) {
  const dot = $("#laser"), tr = $("#trail"), pts = [];
  const way = [[80,200],[150,170],[230,110],[262,62],[300,58],[262,75],[230,60],[262,48],[320,130],[200,200],[120,150]];
  let i = 0, t0 = performance.now();
  const step = (now) => {
    const k = ((now - t0) / 900) % way.length, a = way[Math.floor(k)], b = way[(Math.floor(k) + 1) % way.length], f = k % 1;
    const e = f < .5 ? 2 * f * f : 1 - Math.pow(-2 * f + 2, 2) / 2;
    const x = a[0] + (b[0] - a[0]) * e, y = a[1] + (b[1] - a[1]) * e;
    dot.setAttribute("cx", x); dot.setAttribute("cy", y);
    pts.push([x, y]); if (pts.length > 14) pts.shift();
    tr.setAttribute("d", "M" + pts.map((p) => p[0].toFixed(1) + " " + p[1].toFixed(1)).join(" L"));
    requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}
`,
});

// ------------------------------------------------------------------ /contact
const CONTACT = page({
  title: "Contact · 3A", on: "contact",
  desc: "Contact 3A: questions, support for Inkstreamly, or working with us.",
  css: `
.grid { display:grid; grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr); gap:clamp(24px,5vw,72px); align-items:start; }
.side p { color:var(--sub); margin-top:14px; }
.side ul { list-style:none; padding:0; margin-top:26px; display:grid; gap:14px; }
.side li { display:flex; gap:12px; }
.side li::before { content:""; flex:none; width:7px; height:7px; margin-top:11px; background:var(--acc); }
form { background:var(--bg2); border:1px solid var(--line); border-radius:18px; padding:clamp(20px,3vw,34px); display:grid; gap:16px; }
label { display:grid; gap:6px; font-size:14px; color:var(--sub); }
input, textarea, select { width:100%; font:inherit; font-size:16px; color:var(--ink); background:var(--bg); border:1px solid var(--line); border-radius:10px; padding:12px 14px; min-height:48px; }
textarea { min-height:160px; resize:vertical; }
input:hover, textarea:hover, select:hover { border-color:#39404b; }
.two { display:grid; grid-template-columns:minmax(0,1fr) minmax(0,1fr); gap:16px; }
.hp { position:absolute; left:-9999px; width:1px; height:1px; overflow:hidden; }
.msg { min-height:1.6em; font-size:15px; }
.msg.err { color:#ff8a7a; }
.ok { display:grid; gap:10px; place-items:start; }
.ok i { width:48px; height:48px; border-radius:50%; background:rgba(61,220,132,.12); display:grid; place-items:center; }
.ok i svg { width:24px; height:24px; stroke:#3ddc84; fill:none; stroke-width:2.4; stroke-linecap:round; stroke-linejoin:round; }
.count { font-size:13px; color:var(--sub); text-align:end; }
@media (max-width:860px) { .grid, .two { grid-template-columns:minmax(0,1fr); } }
`,
  body: `
<section class="band dots"><div class="max grid">
  <div class="side">
    <h1 data-t="h"></h1>
    <p class="lead" data-t="lead"></p>
    <ul id="why"></ul>
  </div>
  <div>
    <form id="f" novalidate>
      <div class="two">
        <label><span data-t="name"></span><input id="name" name="name" autocomplete="name" maxlength="80" required></label>
        <label><span data-t="email"></span><input id="email" name="email" type="email" autocomplete="email" maxlength="160" required dir="ltr"></label>
      </div>
      <label><span data-t="topic"></span><select id="topic" name="topic"></select></label>
      <label><span data-t="message"></span><textarea id="message" name="message" maxlength="4000" required></textarea></label>
      <div class="count" id="count">0 / 4000</div>
      <div class="hp" aria-hidden="true"><label>Website<input id="website" name="website" tabindex="-1" autocomplete="off"></label></div>
      <p class="msg" id="msg" role="status"></p>
      <div><button class="btn acc" id="send" type="submit" data-t="send"></button></div>
    </form>
    <div class="ok" id="ok" hidden>
      <i><svg viewBox="0 0 24 24"><path d="M5 12l5 5 9-10"/></svg></i>
      <h2 data-t="thanks"></h2>
      <p class="lead" style="margin-top:0" data-t="thanksP"></p>
      <button class="btn" id="again" type="button" data-t="again"></button>
    </div>
  </div>
</div></section>`,
  words: {
    ar: { title:"تواصل معنا · 3A", h:"تواصل معنا", lead:"عندك سؤال، أو مشكلة في Inkstreamly، أو فكرة تريد أن نعمل عليها معًا؟ اكتب لنا وسنرد على بريدك.",
      why:["أسئلة عامة عن 3A","الدعم الفني لـ Inkstreamly","اقتراحات وأفكار لميزات جديدة","العمل معنا"],
      name:"الاسم", email:"البريد الإلكتروني", topic:"الموضوع", message:"رسالتك", send:"إرسال", sending:"جارٍ الإرسال…",
      topics:{ general:"سؤال عام", inkstreamly:"Inkstreamly", support:"مشكلة أو دعم فني", work:"العمل معنا" },
      bad_name:"اكتب اسمك.", bad_email:"اكتب بريدًا إلكترونيًا صحيحًا.", bad_message:"اكتب رسالة من 5 أحرف على الأقل.",
      too_many:"أرسلت رسائل كثيرة. حاول مرة أخرى بعد ساعة.", failed:"تعذّر الإرسال. تحقق من الاتصال وحاول مرة أخرى.",
      thanks:"وصلتنا رسالتك", thanksP:"شكرًا لك. سنقرأها ونرد على بريدك في أقرب وقت.", again:"إرسال رسالة أخرى" },
    en: { title:"Contact · 3A", h:"Contact us", lead:"A question, a problem with Inkstreamly, or an idea to build together? Write to us and we will reply by email.",
      why:["General questions about 3A","Inkstreamly support","Suggestions and ideas for new features","Working with us"],
      name:"Name", email:"Email", topic:"Topic", message:"Your message", send:"Send", sending:"Sending…",
      topics:{ general:"General question", inkstreamly:"Inkstreamly", support:"Problem or support", work:"Working with us" },
      bad_name:"Please write your name.", bad_email:"Please write a valid email.", bad_message:"Please write at least 5 characters.",
      too_many:"Too many messages. Please try again in an hour.", failed:"Could not send. Check your connection and try again.",
      thanks:"Message received", thanksP:"Thank you. We will read it and reply to your email soon.", again:"Send another message" },
  },
  js: `
const topicFromUrl = new URLSearchParams(location.search).get("topic");
window.onLang = (t) => {
  $("#why").innerHTML = t.why.map((w) => "<li>" + esc(w) + "</li>").join("");
  const cur = $("#topic").value || topicFromUrl || "general";
  $("#topic").innerHTML = Object.entries(t.topics).map(([k, v]) => '<option value="' + k + '">' + esc(v) + "</option>").join("");
  $("#topic").value = t.topics[cur] ? cur : "general";
  if ($("#send").disabled) $("#send").textContent = t.sending;
};
$("#message").addEventListener("input", () => $("#count").textContent = $("#message").value.length + " / 4000");
const show = (k) => { const m = $("#msg"); m.textContent = k ? T[L][k] : ""; m.className = "msg" + (k ? " err" : ""); };
$("#f").addEventListener("submit", async (e) => {
  e.preventDefault();
  const data = { name: $("#name").value, email: $("#email").value, topic: $("#topic").value, message: $("#message").value, website: $("#website").value, lang: L };
  if (!data.name.trim()) { show("bad_name"); return $("#name").focus(); }
  if (!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(data.email.trim())) { show("bad_email"); return $("#email").focus(); }
  if (data.message.trim().length < 5) { show("bad_message"); return $("#message").focus(); }
  show(""); const b = $("#send"); b.disabled = true; b.textContent = T[L].sending;
  try {
    const r = await fetch("/api/contact", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(data) });
    const j = await r.json().catch(() => ({}));
    if (r.ok) { $("#f").hidden = true; $("#ok").hidden = false; $("#f").reset(); $("#count").textContent = "0 / 4000"; }
    else show(T[L][j.error] ? j.error : "failed");
  } catch { show("failed"); }
  b.disabled = false; b.textContent = T[L].send;
});
$("#again").onclick = () => { $("#ok").hidden = true; $("#f").hidden = false; $("#name").focus(); };
`,
});

// ------------------------------------------------------------------ /privacy
const P_AR = [
  ["من نحن", "3A فريق تقني يبني منتجات رقمية، منها تطبيق Inkstreamly. تشرح هذه الصفحة ما نجمعه عبر هذا الموقع وخادم الحسابات والتطبيق، ولماذا، وكيف تتحكم فيه."],
  ["ملاحظاتك تبقى على جهازك", "كل ما تصنعه في Inkstreamly من ملاحظات ورسومات وملفات PDF وPowerPoint وصور وفيديو يُحفظ على جهازك فقط. لا نستلم ملاحظاتك ولا ملفاتك، ولا نستطيع رؤيتها."],
  ["الحساب (اختياري)", "إذا أنشأت حسابًا نحفظ: بريدك الإلكتروني، واسمًا مأخوذًا من البريد، وكلمة المرور بصيغة مشفّرة لا يمكن قراءتها، وجلسات الدخول (ومعها عنوان IP ونوع المتصفح أو الجهاز وقت الدخول)."],
  ["الجهاز والنسخة الكاملة", "عند تفعيل حسابك على جهاز نحفظ رقمًا عشوائيًا ينشئه التطبيق لهذا الجهاز، واسم طراز الجهاز، ووقت التفعيل وآخر ظهور، وسجل نقل الحساب بين الأجهزة، وتاريخ انتهاء النسخة الكاملة. نستخدم ذلك فقط لتشغيل الحساب على جهاز واحد في نفس الوقت."],
  ["نموذج التواصل", "عندما تراسلنا نحفظ اسمك وبريدك والموضوع ورسالتك لنرد عليك. لا نحفظ عنوان IP نفسه، بل رمزًا مشفّرًا منه يُستخدم فقط لمنع الرسائل المزعجة."],
  ["التحديثات", "نسخة التطبيق التي تُحمَّل من هذا الموقع تقرأ ملف إصدار عامًا على GitHub مرة في اليوم على الأكثر لتعرف إن كان هناك تحديث. لا يُرسل شيء عنك أو عن ملاحظاتك. نسخة Google Play لا تتصل بالإنترنت."],
  ["ما لا نفعله", "لا إعلانات، ولا أدوات تحليل أو تتبّع، ولا نبيع بياناتك ولا نشاركها لأغراض تسويقية."],
  ["ملفات تعريف الارتباط", "نستخدم ملف تعريف ارتباط واحدًا لإبقائك مسجّل الدخول في الموقع. ونحفظ اختيار اللغة في متصفحك فقط."],
  ["من يستضيف البيانات", "الموقع والخادم على Cloudflare، وقاعدة البيانات على Neon في فرانكفورت (الاتحاد الأوروبي)، وملفات التطبيق على GitHub. هذه الشركات تعالج البيانات نيابةً عنا فقط."],
  ["حذف بياناتك", "يمكنك حذف حسابك وكل بياناته في أي وقت من التطبيق أو من صفحة حسابي. الحذف نهائي. ولحذف رسالة أرسلتها لنا، راسلنا من صفحة التواصل."],
  ["الأمان", "الاتصال مشفّر دائمًا (HTTPS)، وكلمات المرور مشفّرة، وترخيص النسخة الكاملة موقّع رقميًا حتى لا يمكن تزويره."],
  ["الأطفال", "خدماتنا غير موجهة للأطفال دون 13 عامًا، ولا نجمع بياناتهم عن قصد."],
  ["التغييرات", "إذا غيّرنا هذه السياسة سنحدّث التاريخ أعلى الصفحة."],
];
const P_EN = [
  ["Who we are", "3A is a technology team building digital products, including the Inkstreamly app. This page explains what we collect through this website, the accounts server and the app, why, and how you control it."],
  ["Your notes stay on your device", "Everything you make in Inkstreamly (notes, drawings, PDF and PowerPoint files, pictures and videos) is saved only on your device. We never receive your notes or files and cannot see them."],
  ["Your account (optional)", "If you create an account we keep: your email, a name taken from it, your password in a hashed form that cannot be read, and your sign-in sessions (with the IP address and browser or device type at sign-in)."],
  ["Device and full version", "When you activate your account on a device we keep a random id the app creates for that device, the device model, when it was activated and last seen, the history of moving the account between devices, and when the full version ends. We use this only to run the account on one device at a time."],
  ["Contact form", "When you write to us we keep your name, email, topic and message so we can reply. We do not keep your IP address itself, only a one-way code made from it, used only to stop spam."],
  ["Updates", "The app downloaded from this website reads a public version file on GitHub at most once a day to see if an update exists. Nothing about you or your notes is sent. The Google Play version does not use the internet."],
  ["What we don't do", "No ads, no analytics or tracking tools, and we never sell your data or share it for marketing."],
  ["Cookies", "We use one cookie to keep you signed in on the website. Your language choice is kept only in your browser."],
  ["Who hosts the data", "The website and server run on Cloudflare, the database on Neon in Frankfurt (European Union), and the app files on GitHub. These companies process data only on our behalf."],
  ["Deleting your data", "You can delete your account and all its data at any time from the app or from My account. Deletion is final. To delete a message you sent us, write to us from the contact page."],
  ["Security", "Connections are always encrypted (HTTPS), passwords are hashed, and the full-version licence is digitally signed so it cannot be forged."],
  ["Children", "Our services are not meant for children under 13, and we do not knowingly collect their data."],
  ["Changes", "If we change this policy we will update the date at the top of this page."],
];
const PRIVACY = page({
  title: "Privacy · 3A", on: "privacy",
  desc: "How 3A and Inkstreamly handle your data: notes stay on your device, no ads, no tracking.",
  css: `
.doc { max-width:820px; }
.upd { color:var(--sub); margin-top:10px; }
.sum { margin-top:30px; display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:14px; }
.sum div { border:1px solid var(--line); border-radius:14px; padding:18px; background:var(--bg2); font-weight:600; }
.sum div::before { content:""; display:block; width:8px; height:8px; background:var(--acc); margin-bottom:12px; }
.secs { margin-top:40px; display:grid; gap:0; }
.sec { display:grid; grid-template-columns:minmax(0,.38fr) minmax(0,1fr); gap:24px; padding:24px 0; border-top:1px solid var(--line); }
.sec h3 { font-size:18px; }
.sec p { color:var(--sub); }
@media (max-width:720px) { .sum, .sec { grid-template-columns:minmax(0,1fr); } .sec { gap:6px; } }
`,
  body: `
<section class="band"><div class="max doc">
  <h1 data-t="h"></h1>
  <p class="upd" data-t="upd"></p>
  <div class="sum"><div data-t="s1"></div><div data-t="s2"></div><div data-t="s3"></div></div>
  <div class="secs" id="secs"></div>
</div></section>`,
  words: {
    ar: { title:"الخصوصية · 3A", h:"سياسة الخصوصية", upd:"آخر تحديث: 11 ديسمبر 2026",
      s1:"ملاحظاتك على جهازك فقط", s2:"لا إعلانات ولا تتبّع", s3:"تحذف حسابك متى شئت", secs:P_AR },
    en: { title:"Privacy · 3A", h:"Privacy policy", upd:"Last updated: 11 December 2026",
      s1:"Your notes stay on your device", s2:"No ads, no tracking", s3:"Delete your account any time", secs:P_EN },
  },
  js: `
window.onLang = (t) => {
  $("#secs").innerHTML = t.secs.map((s) => '<div class="sec"><h3>' + esc(s[0]) + "</h3><p>" + esc(s[1]) + "</p></div>").join("");
};
`,
});

// ------------------------------------------------------------------ 404
export const notFound = page({
  title: "404 · 3A", on: "",
  desc: "Page not found.",
  css: `
.nf { min-height:calc(100svh - 64px - 90px); display:grid; place-items:center; text-align:center; }
.big { font:700 clamp(110px,22vw,260px)/1 "Space Grotesk", sans-serif; letter-spacing:-.06em; direction:ltr; position:relative; display:inline-block; }
.big span { color:var(--acc); display:inline-block; animation:wob 2.4s ease-in-out infinite; }
@keyframes wob { 0%,100% { transform:translateY(0) rotate(0); } 50% { transform:translateY(-10px) rotate(-6deg); } }
.nf p { color:var(--sub); margin-top:10px; }
.nf .row { justify-content:center; }
`,
  body: `
<section class="band dots nf"><div>
  <div class="big">4<span>0</span>4</div>
  <h2 data-t="h" style="margin-top:12px"></h2>
  <p data-t="p"></p>
  <div class="row"><a class="btn acc" href="/" data-t="home"></a><a class="btn" href="/contact" data-t="nContact"></a></div>
</div></section>`,
  words: {
    ar: { title:"الصفحة غير موجودة · 3A", h:"الصفحة غير موجودة", p:"ربما تغيّر الرابط أو حُذفت الصفحة.", home:"العودة للرئيسية" },
    en: { title:"Page not found · 3A", h:"Page not found", p:"The link may have changed or the page was removed.", home:"Back to home" },
  },
  js: "",
});

export const SITE: Record<string, string> = { "/inkstreamly": INK, "/contact": CONTACT, "/privacy": PRIVACY };
