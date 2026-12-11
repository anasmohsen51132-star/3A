// The 3A company page ("/"). Dark tech look about 3A itself (Inkstreamly is one project among many).
// Intro: a big laptop shows "3A" (particles); scrolling zooms into its screen until the screen is the page.
// Hero: "3A" built from a field of particles that fly into place and scatter around the pointer / finger.
// Inkstreamly card: a tablet where a pen writes, an eraser wipes part of it, then the pen writes again (loops).
// Colours: graphite + white + one vermilion accent (no purple gradients / glows). Arabic + English ("lang").
export const LANDING = /* html */ `<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>3A</title>
<meta name="description" content="3A builds digital products: apps, tools and services. Projects include Inkstreamly, a pen-first notes app for Android.">
<meta name="theme-color" content="#0b0d10">
<meta name="color-scheme" content="dark">
<meta name="darkreader-lock">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;700&family=IBM+Plex+Sans+Arabic:wght@400;600;700&display=swap" rel="stylesheet">
<style>
:root { color-scheme:dark; --bg:#0b0d10; --bg2:#12151a; --line:#232830; --ink:#f3f4f6; --sub:#9aa1ad; --acc:#ff4d2e; --cool:#8fb3d9; }
* { box-sizing:border-box; min-width:0; margin:0; }
html { scroll-behavior:smooth; scroll-padding-top:72px; }
body { background:var(--bg); color:var(--ink); font:16.5px/1.65 "IBM Plex Sans Arabic", "Space Grotesk", system-ui, sans-serif; overflow-x:clip; }
html[lang=en] body { font-family:"Space Grotesk", "IBM Plex Sans Arabic", system-ui, sans-serif; }
a { color:inherit; text-decoration:none; }
.band { padding:clamp(56px,8vw,120px) max(5vw,16px); }
.max { max-width:1240px; margin:0 auto; }

nav { position:fixed; inset:0 0 auto; z-index:5; transition:background .3s, border-color .3s; border-bottom:1px solid transparent; }
nav.solid { background:rgba(11,13,16,.85); backdrop-filter:blur(10px); border-color:var(--line); }
nav .in { display:flex; align-items:center; gap:22px; height:64px; padding-inline:max(5vw,16px); max-width:1240px; margin:0 auto; box-sizing:content-box; }
.mark { display:flex; align-items:center; gap:10px; font:700 22px/1 "Space Grotesk", sans-serif; letter-spacing:-.02em; direction:ltr; }
.mark i { width:10px; height:10px; background:var(--acc); display:block; }
nav .links { margin-inline-start:auto; display:flex; gap:22px; align-items:center; font-size:15px; color:var(--sub); }
nav .links a:hover { color:var(--ink); }
.lang { font:inherit; font-size:14px; background:none; color:var(--sub); border:1px solid var(--line); border-radius:8px; padding:6px 12px; cursor:pointer; min-height:36px; }
.btn { display:inline-flex; align-items:center; justify-content:center; gap:10px; min-height:48px; padding:0 22px; border-radius:10px; font-weight:600; font-size:16px; border:1px solid var(--line); color:var(--ink); transition:border-color .2s, transform .2s; }
.btn:hover { border-color:var(--ink); transform:translateY(-1px); }
.btn.acc { background:var(--acc); border-color:var(--acc); color:#fff; }
.btn.acc:hover { border-color:#fff; }
.btn.sm { min-height:40px; padding:0 16px; font-size:15px; }
.btn:focus-visible, .lang:focus-visible { outline:2px solid var(--acc); outline-offset:3px; }
@media (max-width:640px) { nav .links .opt { display:none; } }

/* intro + hero: a sticky stage; the laptop's screen is a hole (its huge shadow hides the rest), scroll zooms it */
.intro { position:relative; height:260vh; }
.stage { position:sticky; top:0; height:100vh; height:100dvh; overflow:hidden; display:grid; align-items:end;
  background:radial-gradient(circle at 1px 1px, #1d2128 1px, transparent 1.5px) 0 0/28px 28px; }
#field { position:absolute; inset:0; width:100%; height:100%; display:block; touch-action:pan-y; }
.hint { position:absolute; left:50%; bottom:22px; transform:translateX(-50%); display:grid; justify-items:center; gap:6px; color:var(--sub); font-size:13px; }
.hint i { width:22px; height:34px; border:1.5px solid #39404b; border-radius:12px; position:relative; }
.hint i::after { content:""; position:absolute; left:50%; top:6px; width:3px; height:7px; margin-left:-1.5px; border-radius:2px; background:var(--acc); animation:wheel 1.6s infinite; }
@keyframes wheel { 0% { opacity:0; transform:translateY(0); } 30% { opacity:1; } 100% { opacity:0; transform:translateY(10px); } }
.stage .copy { position:relative; padding:0 max(5vw,16px) clamp(36px,6vw,72px); max-width:calc(1240px + 10vw); width:100%; margin:0 auto; pointer-events:none; opacity:0; }
.stage .copy a { pointer-events:auto; }
@media (min-width:900px) { .stage { align-items:center; } .stage .copy { padding-bottom:0; } .stage .copy h1, .stage .copy .lead { max-width:min(46vw,600px); } }
.who { display:inline-grid; place-items:center; width:26px; height:26px; border-radius:50%; background:var(--acc); color:#fff; font:700 13px/1 "Space Grotesk", sans-serif; text-transform:uppercase; }
nav .btn.in { padding-inline:6px 14px; gap:8px; }
.mine { margin-top:16px; font-size:14px; color:var(--sub); display:flex; gap:8px; align-items:center; flex-wrap:wrap; }
.mine b { color:var(--ink); font-weight:600; }
.mine .ok { color:#3ddc84; }
.mine a { color:var(--acc); }
h1 { font:700 clamp(32px,4.6vw,54px)/1.12 "IBM Plex Sans Arabic", sans-serif; max-width:15em; }
html[lang=en] h1, html[lang=en] h2 { font-family:"Space Grotesk", sans-serif; letter-spacing:-.03em; line-height:1.05; }
h1 em { font-style:normal; color:var(--acc); }
.lead { color:var(--sub); font-size:clamp(17px,1.5vw,19px); margin-top:16px; max-width:36em; }
.row { display:flex; gap:12px; flex-wrap:wrap; margin-top:28px; }


h2 { font:700 clamp(30px,3.8vw,46px)/1.15 "IBM Plex Sans Arabic", sans-serif; }
.head { display:flex; justify-content:space-between; align-items:end; gap:20px; flex-wrap:wrap; }
.head p { color:var(--sub); max-width:30em; }

.play { display:inline-flex; align-items:center; gap:10px; min-height:48px; padding:6px 16px; border:1px solid var(--line); border-radius:10px; color:var(--ink); line-height:1.15; direction:ltr; }
.play svg { width:24px; height:24px; flex:none; }
.play span { display:grid; font-weight:600; font-size:16px; }
.play small { font-size:11px; color:var(--sub); font-weight:400; }
/* projects */
.projects { display:grid; grid-template-columns:minmax(0,1.6fr) minmax(0,1fr); gap:18px; margin-top:36px; }
.card { background:var(--bg2); border:1px solid var(--line); border-radius:18px; padding:clamp(20px,3vw,36px); position:relative; overflow:hidden; }
.card.ink { display:grid; grid-template-columns:minmax(0,1fr) minmax(0,1.1fr); gap:clamp(18px,3vw,36px); align-items:center; }
.tag { display:inline-flex; gap:8px; align-items:center; font-size:13px; color:var(--sub); border:1px solid var(--line); border-radius:999px; padding:3px 12px; }
.tag b { width:7px; height:7px; border-radius:50%; background:#3ddc84; display:block; }
.card h3 { font:700 clamp(26px,2.8vw,36px)/1.1 "Space Grotesk", sans-serif; margin-top:14px; letter-spacing:-.02em; }
.card p { color:var(--sub); margin-top:10px; }
.feats { list-style:none; padding:0; margin-top:18px; display:grid; gap:8px; font-size:15px; }
.feats li { display:flex; gap:10px; }
.feats li::before { content:""; flex:none; width:6px; height:6px; margin-top:10px; background:var(--acc); }

.tab { aspect-ratio:4/3; border-radius:26px; background:#050607; padding:4%; border:1px solid #2b3038; direction:ltr; }
.screen { width:100%; height:100%; border-radius:10px; background:#fbfbf8; position:relative; overflow:hidden; }
.screen .ruled { position:absolute; inset:0; background:repeating-linear-gradient(transparent 0 23px, #e4e8ef 23px 24px); }
.screen svg { position:absolute; inset:0; width:100%; height:100%; }
.w { fill:none; stroke-linecap:round; stroke-linejoin:round; stroke-dasharray:900; stroke-dashoffset:900; }
.erp { fill:none; stroke:#000; stroke-width:66; stroke-linecap:round; stroke-linejoin:round; stroke-dasharray:640; stroke-dashoffset:640; }
.go .w1 { animation:write 2s .2s ease-in-out forwards; }
.go .w2 { animation:write .8s 2.3s ease-out forwards; }
.go .w3 { animation:write 1.4s 3.2s ease-in-out forwards; }
.go .erp { animation:write 1.8s 5s linear forwards; }
.go .w4 { animation:write 1s 7.2s ease-in-out forwards; }
.go .pen { animation:pen 9s linear forwards; }
.go .eraser { animation:ershow 9s linear forwards; }
@keyframes write { to { stroke-dashoffset:0; } }
@keyframes pen { 0%,52% { opacity:1; } 54%,78% { opacity:0; } 80%,100% { opacity:1; } }
@keyframes ershow { 0%,53% { opacity:0; } 55%,74% { opacity:1; } 77%,100% { opacity:0; } }
.eraser, .pen { opacity:0; }

.next { display:flex; flex-direction:column; justify-content:space-between; gap:24px; background:repeating-linear-gradient(135deg, transparent 0 14px, rgba(255,255,255,.025) 14px 15px), var(--bg2); }
.term { font:500 14px/1.7 ui-monospace, "Cascadia Code", Consolas, monospace; color:var(--cool); direction:ltr; text-align:left; background:#0b0d10; border:1px solid var(--line); border-radius:12px; padding:16px; min-height:150px; }
.term .c { display:inline-block; width:8px; height:16px; background:var(--acc); vertical-align:-3px; animation:blink 1s steps(1) infinite; }
@keyframes blink { 50% { opacity:0; } }

/* how we work */
.facts { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:18px; margin-top:36px; }
.fact { border-top:1px solid var(--line); padding-top:22px; }
.fact .ic { width:44px; height:44px; border:1px solid var(--line); border-radius:12px; display:grid; place-items:center; }
.fact .ic svg { width:22px; height:22px; stroke:var(--acc); fill:none; stroke-width:1.8; stroke-linecap:round; stroke-linejoin:round; }
.fact b { display:block; font-size:20px; margin-top:16px; }
.fact p { color:var(--sub); margin-top:6px; }

footer { border-top:1px solid var(--line); }
footer .fl { display:flex; gap:20px; flex-wrap:wrap; }
footer .fl a:hover { color:var(--ink); }
footer .in { display:flex; justify-content:space-between; align-items:center; gap:16px; flex-wrap:wrap; padding:30px max(5vw,16px); max-width:1240px; margin:0 auto; box-sizing:content-box; color:var(--sub); font-size:14px; }

@media (max-width:900px) {
  .projects, .card.ink, .facts { grid-template-columns:minmax(0,1fr); }
}
@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior:auto; }
  .intro { height:auto; } .hint { display:none; } .stage .copy { opacity:1; }
  .w, .erp { animation:none !important; }
  .w { stroke-dashoffset:0; }
  .term .c { animation:none; }
}
</style>
</head>
<body>
<nav id="nav"><div class="in">
  <a class="mark" href="/"><i></i>3A</a>
  <div class="links">
    <a class="opt" href="#projects" data-t="projects"></a>
    <a class="opt" href="#how" data-t="how"></a>
    <a class="opt" href="/contact" data-t="contact"></a>
    <button class="lang" id="lang" type="button"></button>
    <a class="btn sm" id="acct" href="/account" data-t="account"></a>
  </div>
</div></nav>

<header class="intro" id="intro"><div class="stage" id="stage">
  <canvas id="field" aria-label="3A"></canvas>
  <div class="hint" id="hint"><i></i><span data-t="scroll"></span></div>
  <div class="copy" id="copy">
    <h1 data-t="h1"></h1>
    <p class="lead" data-t="lead"></p>
    <div class="row">
      <a class="btn acc" href="#projects" data-t="see"></a>
      <a class="btn" href="#how" data-t="how"></a>
    </div>
  </div>
</div></header>

<section class="band" id="projects"><div class="max">
  <div class="head"><h2 data-t="projects"></h2><p data-t="projLead"></p></div>
  <div class="projects">
    <article class="card ink">
      <div>
        <span class="tag"><b></b><span data-t="live"></span></span>
        <h3>Inkstreamly</h3>
        <p data-t="inkLead"></p>
        <ul class="feats" id="feats"></ul>
        <div class="mine" id="mine" hidden></div>
        <div class="row">
          <a class="btn acc" href="/inkstreamly" data-t="more"></a>
          <span class="play" aria-label="Google Play"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 3.5v17l9.5-8.5z" fill="#3ddc84"/><path d="M4 3.5l12.2 6.9-2.7 2.1z" fill="#4f9cff"/><path d="M4 20.5l12.2-6.9-2.7-2.1z" fill="#ff4d2e"/><path d="M16.2 10.4l3.3 1.9c.7.4.7 1 0 1.4l-3.3 1.9-2.7-2.6z" fill="#ffc83d"/></svg><span><small data-t="playSoon"></small>Google Play</span></span>
        </div>
      </div>
      <div class="tab" id="tab" aria-hidden="true"><div class="screen">
        <div class="ruled"></div>
        <svg viewBox="0 0 400 300">
          <defs><mask id="er" maskUnits="userSpaceOnUse" x="0" y="0" width="400" height="300">
            <rect width="400" height="300" fill="#fff"/>
            <path class="erp" d="M30 180 L300 180 L300 228 L30 228"/>
          </mask></defs>
          <path class="w w1" stroke="#16181d" stroke-width="4" d="M52 64 L52 112 M40 64 L64 64 M40 112 L64 112 M84 112 L84 84 M84 92 C88 78 112 76 112 92 L112 112 M134 60 L134 112 M134 96 L158 72 M140 90 L162 113"/>
          <path class="w w2" stroke="#ff4d2e" stroke-width="5" d="M34 136 C110 128 200 130 270 134"/>
          <g mask="url(#er)"><path class="w w3" stroke="#1f6feb" stroke-width="4" d="M60 204 m-28 0 a28 28 0 1 0 56 0 a28 28 0 1 0 -56 0 M130 232 L210 176 L240 228 Z M262 200 L300 200"/></g>
          <path class="w w4" stroke="#1f6feb" stroke-width="4.5" d="M70 206 L92 228 L140 178 M170 214 C190 196 214 196 230 210 S270 226 290 206"/>
          <g class="eraser"><g><animateMotion id="erm" dur="1.8s" begin="indefinite" fill="freeze" path="M30 180 L300 180 L300 228 L30 228"/>
            <g transform="rotate(-20)"><rect x="-20" y="-34" width="40" height="64" rx="7" fill="#ffffff" stroke="#c9ced8" stroke-width="2"/><rect x="-20" y="-34" width="40" height="26" rx="7" fill="#ff8a7a"/><rect x="-20" y="-14" width="40" height="6" fill="#ff8a7a"/></g></g></g>
          <g class="pen"><g id="penPos" transform="translate(300 90)"><g transform="rotate(30)"><rect x="-6" y="-70" width="12" height="62" rx="5" fill="#16181d"/><path d="M-6 -8 L6 -8 L0 6 Z" fill="#c9ced8"/><rect x="-6" y="-70" width="12" height="10" rx="4" fill="#ff4d2e"/></g></g></g>
        </svg>
      </div></div>
    </article>
    <article class="card next">
      <div><span class="tag" data-t="building"></span><h3 data-t="nextT"></h3><p data-t="nextP"></p></div>
      <div class="term" aria-hidden="true"><div id="term"></div><span class="c"></span></div>
    </article>
  </div>
</div></section>

<section class="band" id="how" style="padding-top:0"><div class="max">
  <h2 data-t="howT"></h2>
  <div class="facts">
    <div class="fact"><div class="ic"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4"/></svg></div><b data-t="f1t"></b><p data-t="f1"></p></div>
    <div class="fact"><div class="ic"><svg viewBox="0 0 24 24"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg></div><b data-t="f2t"></b><p data-t="f2"></p></div>
    <div class="fact"><div class="ic"><svg viewBox="0 0 24 24"><path d="M4 17l6-6 4 4 6-8"/><path d="M14 7h6v6"/></svg></div><b data-t="f3t"></b><p data-t="f3"></p></div>
  </div>
</div></section>

<footer><div class="in"><a class="mark" href="/"><i></i>3A</a>
  <div class="fl"><a href="/inkstreamly">Inkstreamly</a><a href="/contact" data-t="contact"></a><a href="/privacy" data-t="privacy"></a><a href="/account" data-t="account"></a></div>
  <span data-t="foot"></span></div></footer>

<script>
{
const T = {
  ar: { projects:"مشاريعنا", how:"طريقتنا", account:"حسابي", see:"شاهد مشاريعنا",
    h1:"3A تبني منتجات رقمية يستخدمها الناس كل يوم.",
    lead:"فريق تقني يصمم ويبني تطبيقات وأدوات وخدمات. نبدأ كل مشروع بسؤال واحد: كيف نجعله أبسط وأسرع؟",
    projLead:"كل مشروع منتج كامل له فريقه وهويته. وهذه البداية فقط.",
    live:"متاح · أندرويد", inkLead:"تطبيق ملاحظات مصمَّم للقلم: تكتب وتمسح وترسم على الصفحات وملفات PDF وعروض PowerPoint.",
    download:"تحميل لأندرويد", building:"قيد البناء", nextT:"المشروع القادم", nextP:"نعمل عليه الآن. سنعلن عنه هنا قريبًا.",
    howT:"كيف نعمل", f1t:"دقة في التفاصيل", f1:"نهتم بكل تفصيلة حتى يكون المنتج سهلًا من أول استخدام.",
    f2t:"الخصوصية أولًا", f2:"بياناتك ملكك. نجمع أقل قدر ممكن، ونحفظ الباقي على جهازك.",
    f3t:"تحسين مستمر", f3:"نطلق بسرعة، ونسمع من المستخدمين، ونحسّن في كل إصدار.",
    foot:"© 2026 3A. جميع الحقوق محفوظة.", lang:"English", scroll:"مرّر للدخول", contact:"تواصل معنا", privacy:"الخصوصية", more:"صفحة المشروع", playSoon:"قريبًا على", myAcct:"حسابي", youAre:"أنت مسجّل الدخول:", full:"النسخة الكاملة", free:"النسخة المجانية", notIn:"لم تسجّل الدخول بعد.", signIn:"سجّل الدخول",
    feats:["الكتابة على PDF وPowerPoint","وضع عرض بالليزر والحبر المختفي","الرسم فوق أي تطبيق","تصدير PDF وصور"] },
  en: { projects:"Projects", how:"How we work", account:"My account", see:"See our projects",
    h1:"3A builds digital products people use every day.",
    lead:"A technology team designing and building apps, tools and services. Every project starts with one question: how do we make it simpler and faster?",
    projLead:"Each project is a complete product with its own team and identity. This is only the start.",
    live:"Live · Android", inkLead:"A pen-first notes app: write, erase and draw on pages, PDFs and PowerPoint slides.",
    download:"Download for Android", building:"In progress", nextT:"Next project", nextP:"We are working on it now. It will be announced here soon.",
    howT:"How we work", f1t:"Care for detail", f1:"Every detail matters, so the product feels easy from the first use.",
    f2t:"Privacy first", f2:"Your data is yours. We collect as little as possible and keep the rest on your device.",
    f3t:"Always improving", f3:"We ship fast, listen to users and improve with every release.",
    foot:"© 2026 3A. All rights reserved.", lang:"العربية", scroll:"Scroll to enter", contact:"Contact", privacy:"Privacy", more:"Project page", playSoon:"Coming soon on", myAcct:"My account", youAre:"Signed in as", full:"Full version", free:"Free version", notIn:"You are not signed in yet.", signIn:"Sign in",
    feats:["Write on PDF and PowerPoint","Present with laser and disappearing ink","Draw over any app","Export to PDF and pictures"] },
};
const QL = new URLSearchParams(location.search).get("lang");
if (QL === "ar" || QL === "en") localStorage.setItem("lang", QL);
let L = localStorage.getItem("lang") || "ar";
const $ = (s) => document.querySelector(s);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[c]));
const still = matchMedia("(prefers-reduced-motion: reduce)").matches;

function apply() {
  const t = T[L];
  document.documentElement.lang = L; document.documentElement.dir = L === "ar" ? "rtl" : "ltr";
  document.querySelectorAll("[data-t]").forEach((e) => e.textContent = t[e.dataset.t]);
  $("#lang").textContent = t.lang;
  $("#feats").innerHTML = t.feats.map((f) => "<li>" + esc(f) + "</li>").join("");
  paintAcct(); paintMine();
  if (window.reField) window.reField();
}
function paintMine() {
  const m = window.ME, el = $("#mine"), t = T[L];
  if (m === undefined) return;
  el.hidden = false;
  el.innerHTML = m
    ? esc(t.youAre) + ' <b dir="ltr">' + esc(m.email) + "</b> · " + (m.full ? '<span class="ok">' + esc(t.full) + "</span>" : esc(t.free))
    : esc(t.notIn) + ' <a href="/account?next=/%23projects#signin">' + esc(t.signIn) + "</a>";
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
window.onMe = () => { paintAcct(); paintMine(); };
$("#lang").onclick = () => { L = L === "ar" ? "en" : "ar"; localStorage.setItem("lang", L); apply(); };
apply();
addEventListener("scroll", () => $("#nav").classList.toggle("solid", scrollY > 40), { passive: true });

// hero: "3A" made of particles. They fly in from the edges, settle on the letters, and move away from the pointer.
const field = () => {
  const c = $("#field"), x = c.getContext("2d");
  let W = 0, H = 0, P = [], mx = -1e4, my = -1e4, raf = 0, F = [0, 0], fs = 1;
  // The laptop is drawn on the canvas (not CSS): browsers with a forced "dark mode" (Samsung Internet) recolour
  // CSS shadows and gradients, which made the laptop disappear on tablets. Canvas pixels are left alone.
  const intro = $("#intro");
  let G = { sw: 1, sh: 1, b: 1, cx: 0, cy: 0, S: 1, k0: 1 }, Z = { e: 1, k: 1, cx: 0, cy: 0, s: 1, ox: 0, oy: 0 };
  const rr = (X, Y, w, h, r) => { x.moveTo(X + r, Y); x.arcTo(X + w, Y, X + w, Y + h, r); x.arcTo(X + w, Y + h, X, Y + h, r); x.arcTo(X, Y + h, X, Y, r); x.arcTo(X, Y, X + w, Y, r); x.closePath(); };
  const drawLaptop = () => {
    if (Z.e > .995) return;
    const { sw, sh, b } = G, s = Z.s, R = Math.max(4, b * .9), dh = Math.max(12, sw * .024), dw = (sw + 2 * b) * 1.2;
    x.save(); x.translate(Z.ox, Z.oy); x.scale(s, s);
    const L = -Z.ox / s, T = -Z.oy / s, Rr = (W - Z.ox) / s, B = (H - Z.oy) / s;
    // soft light behind the laptop, then the room (everything but the screen) in the page colour
    x.fillStyle = "#0b0d10"; x.beginPath(); x.rect(L, T, Rr - L, B - T); rr(-sw / 2, -sh / 2, sw, sh, 3); x.fill("evenodd");
    const halo = x.createRadialGradient(0, 0, sw * .2, 0, 0, sw * .95);
    halo.addColorStop(0, "rgba(143,179,217,.10)"); halo.addColorStop(1, "rgba(143,179,217,0)");
    x.fillStyle = halo; x.beginPath(); x.rect(L, T, Rr - L, B - T); rr(-sw / 2 - b, -sh / 2 - b, sw + 2 * b, sh + 2 * b, R); x.fill("evenodd");
    // red glow on the "desk" under the laptop
    const gy = sh / 2 + b + dh;
    const glow = x.createRadialGradient(0, gy, 0, 0, gy, dw * .55);
    glow.addColorStop(0, "rgba(255,77,46,.30)"); glow.addColorStop(1, "rgba(255,77,46,0)");
    x.fillStyle = glow; x.save(); x.translate(0, gy); x.scale(1, .16); x.translate(0, -gy); x.beginPath(); x.arc(0, gy, dw * .55, 0, 7); x.fill(); x.restore();
    // lid: dark rim with a lit metal edge
    x.beginPath(); rr(-sw / 2 - b, -sh / 2 - b, sw + 2 * b, sh + 2 * b, R); rr(-sw / 2, -sh / 2, sw, sh, 3);
    x.fillStyle = "#1c2027"; x.fill("evenodd");
    x.lineWidth = 1.6 / s; x.strokeStyle = "#7a838f"; x.beginPath(); rr(-sw / 2 - b, -sh / 2 - b, sw + 2 * b, sh + 2 * b, R); x.stroke();
    x.lineWidth = 1 / s; x.strokeStyle = "#3a414c"; x.beginPath(); rr(-sw / 2, -sh / 2, sw, sh, 3); x.stroke();
    x.fillStyle = "#4a525e"; x.beginPath(); x.arc(0, -sh / 2 - b / 2, Math.max(2, b * .16), 0, 7); x.fill();
    // glass: a faint diagonal sheen
    const sheen = x.createLinearGradient(-sw / 2, -sh / 2, -sw / 6, sh / 3);
    sheen.addColorStop(0, "rgba(255,255,255,.07)"); sheen.addColorStop(1, "rgba(255,255,255,0)");
    x.fillStyle = sheen; x.fillRect(-sw / 2, -sh / 2, sw, sh);
    // base: light aluminium with a notch and a bright front edge
    const by = sh / 2 + b;
    const al = x.createLinearGradient(0, by, 0, by + dh);
    al.addColorStop(0, "#d3d8df"); al.addColorStop(.45, "#959ca6"); al.addColorStop(1, "#4b515a");
    x.fillStyle = al; x.beginPath();
    x.moveTo(-dw / 2, by); x.lineTo(dw / 2, by); x.lineTo(dw / 2, by + dh * .4);
    x.quadraticCurveTo(dw / 2, by + dh, dw / 2 - dh * 1.6, by + dh); x.lineTo(-dw / 2 + dh * 1.6, by + dh);
    x.quadraticCurveTo(-dw / 2, by + dh, -dw / 2, by + dh * .4); x.closePath(); x.fill();
    x.fillStyle = "#6d747e"; x.beginPath(); rr(-dw * .09, by, dw * .18, dh * .38, dh * .18); x.fill();
    x.fillStyle = "rgba(255,255,255,.85)"; x.fillRect(-dw / 2 + dh, by, dw - 2 * dh, 1 / s);
    x.restore();
  };
  const layout = () => {
    // whole laptop (screen + rim + deck, about 0.71 x its width tall) fits between the nav and the scroll hint
    const sw = Math.min(W * (W < 700 ? .88 : .72), 980, (H - 64 - 86) / .71), sh = sw / 1.6, b = Math.max(11, sw * .03);
    const cx = W / 2, cy = 64 + Math.max(12, (H - 64 - 70 - sw * .71) / 2) + b + sh / 2;
    G = { sw, sh, b, cx, cy, S: Math.max(W / sw, H / sh) * 1.25 + .3, k0: Math.min(1, (sw * .62) / (fs * 1.25)) };
    zoom();
  };
  const zoom = () => {
    let p = 1;
    if (!still) { const r = intro.getBoundingClientRect(); p = Math.max(0, Math.min(1, -r.top / Math.max(1, intro.offsetHeight - innerHeight))); }
    const e = p * p * (3 - 2 * p);
    Z = { e, k: Math.pow(G.k0, 1 - e), cx: G.cx + (F[0] - G.cx) * e, cy: G.cy + (F[1] - G.cy) * e,
          s: Math.pow(G.S, e), ox: G.cx + (W / 2 - G.cx) * e, oy: G.cy + (H / 2 - G.cy) * e };
    if (still || !raf) requestAnimationFrame(() => { if (!raf) frame(); });
    $("#copy").style.opacity = Math.max(0, Math.min(1, (p - .78) / .17));
    $("#copy").style.transform = "translateY(" + (1 - Math.max(0, Math.min(1, (p - .78) / .17))) * 24 + "px)";
    $("#hint").style.opacity = Math.max(0, 1 - p * 6);
  };
  addEventListener("scroll", () => requestAnimationFrame(zoom), { passive: true });
  const build = () => {
    const r = Math.min(devicePixelRatio || 1, 2);
    W = c.clientWidth; H = c.clientHeight; c.width = W * r; c.height = H * r; x.setTransform(r, 0, 0, r, 0, 0);
    const o = document.createElement("canvas"), g = o.getContext("2d");
    o.width = W; o.height = H;
    const wide = W >= 900, rtl = document.documentElement.dir === "rtl";
    if (wide) { fs = Math.min(W * .34, H * .5); F = [rtl ? W * .25 : W * .75, H * .5]; }
    else { fs = Math.min(W * .56, H * .3); F = [W / 2, H * .3]; }
    g.font = "700 " + fs + "px 'Space Grotesk', system-ui, sans-serif"; g.textAlign = "center"; g.textBaseline = "middle";
    g.fillText("3A", F[0], F[1]);
    const d = g.getImageData(0, 0, W, H).data, step = W < 700 ? 6 : 8, old = P; P = [];
    for (let yy = 0; yy < H; yy += step) for (let xx = 0; xx < W; xx += step)
      if (d[(yy * W + xx) * 4 + 3] > 128) {
        const p = old[P.length] || { x: Math.random() * W, y: Math.random() < .5 ? -20 : H + 20, vx: 0, vy: 0 };
        p.tx = xx; p.ty = yy; p.hot = Math.random() < .07; P.push(p);
      }
    if (still) P.forEach((p) => { p.x = p.tx; p.y = p.ty; });
    layout();
  };
  const frame = () => {
    x.clearRect(0, 0, W, H);
    const k = Z.k, qx = F[0] + (mx - Z.cx) / k, qy = F[1] + (my - Z.cy) / k, sz = 2.8 * Math.max(.75, k);
    for (const p of P) {
      const dx = p.x - qx, dy = p.y - qy, d2 = dx * dx + dy * dy;
      if (d2 < 9000) { const f = (9000 - d2) / 9000 * 2.4, d = Math.sqrt(d2) || 1; p.vx += dx / d * f; p.vy += dy / d * f; }
      p.vx += (p.tx - p.x) * .045; p.vy += (p.ty - p.y) * .045; p.vx *= .82; p.vy *= .82;
      p.x += p.vx; p.y += p.vy;
      x.fillStyle = p.hot ? "#ff4d2e" : "#e9ebef";
      x.fillRect(Z.cx + (p.x - F[0]) * k - sz / 2, Z.cy + (p.y - F[1]) * k - sz / 2, sz, sz);
    }
    drawLaptop();
    raf = still ? 0 : requestAnimationFrame(frame);
  };
  const pt = (e) => { const b = c.getBoundingClientRect(); mx = e.clientX - b.left; my = e.clientY - b.top; };
  addEventListener("pointermove", pt, { passive: true });
  addEventListener("pointerdown", pt, { passive: true });
  c.addEventListener("pointerleave", () => { mx = my = -1e4; });
  addEventListener("pointerup", (e) => { if (e.pointerType !== "mouse") mx = my = -1e4; });
  const vis = new IntersectionObserver((es) => { if (es[0].isIntersecting) { if (!raf) frame(); } else { cancelAnimationFrame(raf); raf = 0; } });
  vis.observe(c);
  let t; addEventListener("resize", () => { clearTimeout(t); t = setTimeout(build, 150); });
  window.reField = () => { if (W) build(); };
  build(); frame();
};
(document.fonts ? document.fonts.load("700 40px 'Space Grotesk'") : Promise.resolve()).finally(field);

// tablet: pen writes (moving along with each stroke's end), eraser wipes the shapes, pen writes again; repeats
{
  const tab = $("#tab"), pos = $("#penPos"), erm = $("#erm");
  const spots = [[0, 300, 90], [200, 160, 110], [2300, 270, 132], [3200, 90, 200], [3900, 240, 225], [4600, 300, 200], [7200, 92, 225], [7700, 140, 178], [8200, 290, 206]];
  let timers = [];
  const run = () => {
    timers.forEach(clearTimeout); timers = [];
    tab.classList.remove("go"); void tab.offsetWidth; tab.classList.add("go");
    spots.forEach((s) => timers.push(setTimeout(() => pos.setAttribute("transform", "translate(" + s[1] + " " + s[2] + ")"), s[0])));
    timers.push(setTimeout(() => erm.beginElement(), 5000));
  };
  if (still) { tab.classList.add("go"); }
  else {
    let loop = 0;
    const seen = new IntersectionObserver((es) => {
      if (es[0].isIntersecting) { run(); loop = setInterval(run, 11000); } else { clearInterval(loop); }
    }, { threshold: .3 });
    seen.observe(tab);
  }
}

// next project card: a terminal that types build lines
{
  const lines = ["$ 3a new project", "> planning ...", "> designing ...", "> building ...", "> coming soon"];
  const el = $("#term"); let i = 0, j = 0;
  if (still) el.innerHTML = lines.map(esc).join("<br>");
  else {
    const type = () => {
      if (i >= lines.length) { setTimeout(() => { i = 0; j = 0; el.innerHTML = ""; type(); }, 2600); return; }
      j++;
      el.innerHTML = lines.slice(0, i).map(esc).join("<br>") + (i ? "<br>" : "") + esc(lines[i].slice(0, j));
      if (j >= lines[i].length) { i++; j = 0; setTimeout(type, 500); } else setTimeout(type, 45);
    };
    type();
  }
}
}
</script>
</body>
</html>`;
