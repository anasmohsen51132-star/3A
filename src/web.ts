// The website (C2): one plain page, Arabic + English, works on a phone. Talks to /api with the session cookie.
// Views (by #hash): sign in, sign up, my account, admin (users, user, plans, settings, admins, log).
export const PAGE = /* html */ `<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>My account · 3A</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;700&family=IBM+Plex+Sans+Arabic:wght@400;600;700&display=swap" rel="stylesheet">
<meta name="theme-color" content="#0b0d10">
<meta name="color-scheme" content="dark">
<meta name="darkreader-lock">
<meta name="robots" content="noindex">
<style>
  :root { color-scheme:dark; --bg:#0b0d10; --card:#12151a; --text:#f3f4f6; --sub:#9aa1ad; --line:#232830; --accent:#ff4d2e; --onAccent:#fff; --danger:#e5484d; --ok:#3ddc84; }
  * { box-sizing:border-box; min-width:0; }
  body { margin:0; background:var(--bg) radial-gradient(circle at 1px 1px, #1a1e24 1px, transparent 1.5px) 0 0/28px 28px; color:var(--text); font:16px/1.6 "IBM Plex Sans Arabic", "Space Grotesk", system-ui, sans-serif; min-height:100vh; }
  html[lang=en] body { font-family:"Space Grotesk", "IBM Plex Sans Arabic", system-ui, sans-serif; }
  header { position:sticky; top:0; z-index:5; display:flex; align-items:center; gap:14px; height:64px; padding:0 max(5vw,16px); border-bottom:1px solid var(--line); background:rgba(11,13,16,.88); backdrop-filter:blur(10px); }
  .mark { display:flex; align-items:center; gap:10px; font:700 22px/1 "Space Grotesk", sans-serif; letter-spacing:-.02em; color:var(--text); text-decoration:none; direction:ltr; }
  .mark i { width:10px; height:10px; background:var(--accent); display:block; }
  header .sp { flex:1; }
  header a.nl { color:var(--sub); text-decoration:none; font-size:15px; }
  header a.nl:hover { color:var(--text); }
  main { max-width:760px; margin:0 auto; padding:clamp(24px,5vw,56px) 16px; }
  main.wide { max-width:1080px; }
  .card { background:var(--card); border:1px solid var(--line); border-radius:18px; padding:clamp(18px,3vw,28px); margin-bottom:16px; }
  .auth { max-width:440px; margin:clamp(0px,4vh,40px) auto 0; }
  .auth h2 { font-size:28px; }
  .auth .sub2 { color:var(--sub); margin:-6px 0 18px; }
  h2 { margin:0 0 14px; font-size:22px; font-weight:700; }
  html[lang=en] h2 { font-family:"Space Grotesk", sans-serif; letter-spacing:-.02em; }
  label { display:block; margin:14px 0 6px; color:var(--sub); font-size:14px; }
  input, select { width:100%; min-height:48px; padding:12px 14px; border:1px solid var(--line); border-radius:10px; background:var(--bg); color:var(--text); font:inherit; font-size:16px; }
  input:hover, select:hover { border-color:#39404b; }
  input:focus-visible, select:focus-visible, button:focus-visible, a:focus-visible { outline:2px solid var(--accent); outline-offset:2px; }
  button { min-height:44px; padding:10px 18px; border:1px solid var(--accent); border-radius:10px; background:var(--accent); color:var(--onAccent); font:inherit; font-weight:600; cursor:pointer; margin:4px 0; }
  button.block { width:100%; min-height:50px; margin-top:8px; }
  button.ghost { background:transparent; color:var(--text); border-color:var(--line); }
  button.ghost:hover { border-color:var(--text); }
  button.danger { background:transparent; color:#ff8a7a; border-color:#4a2a2a; }
  button.danger:hover { background:var(--danger); color:#fff; border-color:var(--danger); }
  button:disabled { opacity:.6; cursor:default; }
  a { color:var(--accent); }
  .row { display:flex; gap:10px; flex-wrap:wrap; align-items:center; }
  .sub { color:var(--sub); font-size:14px; }
  .err { color:#ff8a7a; min-height:1.4em; margin:10px 0 0; }
  .keep { display:flex; gap:10px; align-items:center; color:var(--sub); font-size:14px; margin-top:14px; }
  .keep input { width:18px; min-height:18px; height:18px; accent-color:var(--accent); }
  .tw { overflow-x:auto; }
  table { width:100%; border-collapse:collapse; font-size:14px; }
  td, th { padding:10px 8px; border-bottom:1px solid var(--line); text-align:start; vertical-align:top; }
  th { color:var(--sub); font-weight:600; }
  tr.click { cursor:pointer; }
  tr.click:hover td { background:#161a20; }
  .tabs { display:flex; gap:6px; flex-wrap:wrap; margin-bottom:16px; }
  .tabs a { padding:8px 14px; border-radius:10px; border:1px solid var(--line); text-decoration:none; color:var(--sub); font-size:15px; }
  .tabs a:hover { color:var(--text); }
  .tabs a.on { background:var(--text); color:var(--bg); border-color:var(--text); }
  .tabs b { display:inline-grid; place-items:center; min-width:20px; height:20px; padding:0 6px; margin-inline-start:6px; border-radius:10px; background:var(--accent); color:#fff; font-size:12px; }
  .pill { display:inline-block; padding:2px 10px; border-radius:999px; font-size:13px; border:1px solid var(--line); color:var(--sub); }
  .pill.full { border-color:rgba(61,220,132,.4); color:var(--ok); }
  .kv { display:grid; grid-template-columns:minmax(0,10em) minmax(0,1fr); gap:10px 16px; margin:6px 0 18px; }
  .kv dt { color:var(--sub); }
  .kv dd { margin:0; }
  .msg { border-top:1px solid var(--line); padding:16px 0; }
  .msg.new { border-inline-start:3px solid var(--accent); padding-inline-start:14px; }
  .msg .body { white-space:pre-wrap; margin:8px 0; }
  @media (max-width:560px) { header a.nl { display:none; } .kv { grid-template-columns:minmax(0,1fr); gap:2px; } .kv dd { margin-bottom:10px; } }
</style>
</head>
<body>
<header><a class="mark" href="/"><i></i>3A</a><span class="sp"></span><a class="nl" href="/inkstreamly">Inkstreamly</a><a class="nl" href="/contact" id="ncontact"></a><button class="ghost" id="lang">English</button></header>
<main id="app"></main>
<script>
const T = {
  ar: { signin:"تسجيل الدخول", signup:"إنشاء حساب", email:"البريد الإلكتروني", password:"كلمة المرور", name:"الاسم",
    noacc:"ليس لديك حساب؟", haveacc:"لديك حساب؟", account:"حسابي", signout:"تسجيل الخروج", sub:"الاشتراك",
    fullUntil:"النسخة الكاملة حتى", free:"مجانية", device:"الجهاز المفعّل", lastSeen:"آخر ظهور", none:"لا يوجد",
    signoutDev:"تسجيل خروج هذا الجهاز", delAcc:"حذف حسابي", delConfirm:"سيُحذف حسابك وكل بياناته نهائيًا. اكتب بريدك الإلكتروني للتأكيد:",
    deleted:"تم حذف الحساب.", movesLeft:"مرات النقل المتبقية (30 يومًا)", admin:"لوحة الإدارة", users:"المستخدمون", plans:"الباقات",
    settings:"الإعدادات", admins:"المديرون", log:"السجل", search:"بحث بالبريد", give:"منح أشهر مجانية", months:"عدد الأشهر",
    remove:"إلغاء النسخة الكاملة", reset:"إعادة ضبط الجهاز", save:"حفظ", add:"إضافة", nameAr:"الاسم بالعربية", nameEn:"الاسم بالإنجليزية",
    price:"السعر (جنيه)", active:"مفعّلة", off:"متوقفة", edit:"تعديل", role:"الدور", back:"رجوع", done:"تم", sure:"متأكد؟",
    offline:"أيام العمل بدون إنترنت (OFFLINE_DAYS)", grace:"أيام المهلة (GRACE_DAYS)", moves:"مرات النقل في 30 يومًا",
    minutes:"دقيقة", history:"السجل", ownerOnly:"للمالك فقط", created:"أُنشئ", minPass:"8 أحرف على الأقل",
    welcome:"أهلًا بعودتك. سجّل الدخول لإدارة حسابك.", join:"حساب واحد لكل مشاريع 3A.", keep:"تذكّرني على هذا الجهاز",
    contact:"تواصل معنا", messages:"الرسائل", noMsg:"لا توجد رسائل.", markRead:"تمّت القراءة", markNew:"غير مقروءة", reply:"رد بالبريد",
    del:"حذف", topic:"الموضوع", wait:"لحظة…", badLogin:"البريد أو كلمة المرور غير صحيحة.", taken:"هذا البريد مسجّل بالفعل. سجّل الدخول.",
    signedAs:"مسجّل الدخول باسم", status:"الحالة" },
  en: { signin:"Sign in", signup:"Create account", email:"Email", password:"Password", name:"Name",
    noacc:"No account?", haveacc:"Have an account?", account:"My account", signout:"Sign out", sub:"Subscription",
    fullUntil:"Full version until", free:"Free", device:"Active device", lastSeen:"Last seen", none:"None",
    signoutDev:"Sign out that device", delAcc:"Delete my account", delConfirm:"Your account and all its data will be deleted for good. Type your email to confirm:",
    deleted:"Account deleted.", movesLeft:"Moves left (30 days)", admin:"Admin", users:"Users", plans:"Plans",
    settings:"Settings", admins:"Admins", log:"Log", search:"Search by email", give:"Give free months", months:"Months",
    remove:"Remove full version", reset:"Reset device", save:"Save", add:"Add", nameAr:"Arabic name", nameEn:"English name",
    price:"Price (EGP)", active:"Active", off:"Off", edit:"Edit", role:"Role", back:"Back", done:"Done", sure:"Are you sure?",
    offline:"Offline days (OFFLINE_DAYS)", grace:"Grace days (GRACE_DAYS)", moves:"Moves per 30 days",
    minutes:"min", history:"History", ownerOnly:"Owner only", created:"Created", minPass:"At least 8 characters",
    welcome:"Welcome back. Sign in to manage your account.", join:"One account for every 3A project.", keep:"Remember me on this device",
    contact:"Contact", messages:"Messages", noMsg:"No messages.", markRead:"Mark as read", markNew:"Mark as unread", reply:"Reply by email",
    del:"Delete", topic:"Topic", wait:"One moment…", badLogin:"Wrong email or password.", taken:"This email already has an account. Sign in.",
    signedAs:"Signed in as", status:"Status" },
};
const QL = new URLSearchParams(location.search).get("lang");
if (QL === "ar" || QL === "en") localStorage.setItem("lang", QL);
let L = localStorage.getItem("lang") || "ar";
const t = (k) => T[L][k] || k;
const $ = (s) => document.querySelector(s);
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const date = (v) => v ? new Date(v).toLocaleString(L === "ar" ? "ar-EG" : "en-GB", { dateStyle: "medium", timeStyle: "short" }) : "—";
let ME = null;

function setLang() {
  document.documentElement.lang = L; document.documentElement.dir = L === "ar" ? "rtl" : "ltr";
  $("#lang").textContent = L === "ar" ? "English" : "العربية";
  $("#ncontact").textContent = t("contact");
}
$("#lang").onclick = () => { L = L === "ar" ? "en" : "ar"; localStorage.setItem("lang", L); setLang(); route(); };

async function api(path, opts = {}) {
  const r = await fetch(path, { credentials: "same-origin", headers: { "content-type": "application/json" }, ...opts,
    body: opts.body ? JSON.stringify(opts.body) : undefined });
  let j = null; try { j = await r.json(); } catch {}
  return { ok: r.ok, status: r.status, j: j || {} };
}
const errText = (j) => (j && (j.message || j.error)) || "Error";

function view(html) { $("#app").innerHTML = html; }

// ---------- sign in / up ----------
// A real <form>: Enter submits. Better Auth keeps the session cookie for a year ("remember me"), so the next
// visit opens the account straight away. Already signed in? #signin / #signup go to the account.
async function signedIn() { const r = await api("/api/me"); return r.ok; }
// after signing in, go back to the page that sent you here (only paths on this site)
function goNext() {
  const n = new URLSearchParams(location.search).get("next");
  if (n && n.startsWith("/") && n[1] !== "/" && n.charCodeAt(1) !== 92) { location.href = n; return true; }
  return false;
}
function authForm(kind) {
  const up = kind === "signup";
  view(\`<div class="card auth"><h2>\${t(up ? "signup" : "signin")}</h2><p class="sub2">\${t(up ? "join" : "welcome")}</p>
    <form id="f" novalidate>
      <label for="e">\${t("email")}</label><input id="e" name="email" type="email" autocomplete="\${up ? "email" : "username"}" dir="ltr" required autofocus>
      <label for="p">\${t("password")}\${up ? \` <span class="sub">(\${t("minPass")})</span>\` : ""}</label>
      <input id="p" name="password" type="password" autocomplete="\${up ? "new-password" : "current-password"}" dir="ltr" required>
      <label class="keep"><input type="checkbox" id="keep" checked> \${t("keep")}</label>
      <p class="err" id="err" role="alert"></p>
      <button class="block" id="go" type="submit">\${t(up ? "signup" : "signin")}</button>
    </form>
    <p class="sub">\${t(up ? "haveacc" : "noacc")} <a href="#\${up ? "signin" : "signup"}">\${t(up ? "signin" : "signup")}</a></p></div>\`);
  $("#f").onsubmit = async (ev) => {
    ev.preventDefault();
    const email = $("#e").value.trim(), password = $("#p").value, go = $("#go");
    if (!email || !password) return $("#err").textContent = t(up ? "minPass" : "badLogin");
    go.disabled = true; go.textContent = t("wait");
    const body = up ? { email, password, name: email.split("@")[0], rememberMe: $("#keep").checked }
                    : { email, password, rememberMe: $("#keep").checked };
    const r = await api(up ? "/api/auth/sign-up/email" : "/api/auth/sign-in/email", { method: "POST", body });
    go.disabled = false; go.textContent = t(up ? "signup" : "signin");
    if (!r.ok) return $("#err").textContent = r.status === 401 ? t("badLogin") : r.status === 422 ? t("taken") : errText(r.j);
    if (goNext()) return;
    location.hash = "#account"; route();
  };
}
async function signin() { if (await signedIn()) { if (goNext()) return; location.hash = "#account"; return route(); } authForm("signin"); }
async function signup() { if (await signedIn()) { if (goNext()) return; location.hash = "#account"; return route(); } authForm("signup"); }

// ---------- my account ----------
async function account() {
  const r = await api("/api/me");
  if (r.status === 401) { location.hash = "#signin"; return route(); }
  ME = r.j;
  const full = ME.full ? \`<span class="pill full">\${t("fullUntil")} \${date(ME.fullUntil)}</span>\` : \`<span class="pill">\${t("free")}</span>\`;
  const dev = ME.device ? \`\${esc(ME.device.model)} <span class="sub">· \${t("lastSeen")} \${date(ME.device.lastSeen)}</span>\` : t("none");
  view(\`<div class="card"><h2>\${t("account")}</h2>
    <dl class="kv"><dt>\${t("signedAs")}</dt><dd dir="ltr" style="text-align:start">\${esc(ME.email)}</dd>
    <dt>\${t("sub")}</dt><dd>\${full}</dd>
    <dt>\${t("device")}</dt><dd>\${dev}</dd>
    <dt>\${t("movesLeft")}</dt><dd>\${ME.movesLeft}</dd></dl>
    <div class="row">
      \${ME.device ? \`<button class="ghost" id="sod">\${t("signoutDev")}</button>\` : ""}
      <button class="ghost" id="so">\${t("signout")}</button>
      \${ME.role ? \`<button id="adm">\${t("admin")}</button>\` : ""}
    </div><p class="err" id="err"></p></div>
    <div class="card"><button class="danger" id="del">\${t("delAcc")}</button></div>\`);
  if ($("#sod")) $("#sod").onclick = async () => { if (confirm(t("sure"))) { await api("/api/signout-device", { method: "POST" }); account(); } };
  $("#so").onclick = async () => { await api("/api/auth/sign-out", { method: "POST", body: {} }); location.hash = "#signin"; route(); };
  if ($("#adm")) $("#adm").onclick = () => { location.hash = "#admin/users"; route(); };
  $("#del").onclick = async () => {
    const typed = prompt(t("delConfirm"));
    if (!typed || typed.trim().toLowerCase() !== ME.email.toLowerCase()) return;
    const d = await api("/api/account", { method: "DELETE" });
    if (!d.ok) return $("#err").textContent = errText(d.j);
    view(\`<div class="card"><p>\${t("deleted")}</p><a href="#signup">\${t("signup")}</a></div>\`);
  };
}

// ---------- admin ----------
let UNREAD = 0;
api("/api/admin/messages/unread").then((r) => { if (r.ok) { UNREAD = r.j.n; const b = document.querySelector("#unread"); if (b) { b.textContent = UNREAD; b.hidden = !UNREAD; } } });
function tabs(on) {
  $("#app").parentElement === document.body && ($("#app").className = "wide");
  return \`<div class="tabs"><a href="#account">\${t("back")}</a>\` +
    ["users", "messages", "plans", "settings", "admins", "log"].map((k) => \`<a href="#admin/\${k}" class="\${k === on ? "on" : ""}">\${t(k)}\${k === "messages" ? \`<b id="unread" \${UNREAD ? "" : "hidden"}>\${UNREAD}</b>\` : ""}</a>\`).join("") + "</div>";
}

async function adminMessages() {
  const r = await api("/api/admin/messages");
  if (!r.ok) return view(\`<div class="card err">\${errText(r.j)}</div>\`);
  UNREAD = r.j.filter((m) => !m.read_at).length;
  view(tabs("messages") + \`<div class="card">\` + (r.j.length ? r.j.map((m) => \`<div class="msg \${m.read_at ? "" : "new"}">
      <div class="row" style="justify-content:space-between"><b>\${esc(m.name)}</b><span class="sub">\${date(m.created_at)}</span></div>
      <div class="sub" dir="ltr" style="text-align:start">\${esc(m.email)} · \${esc(m.topic)} · \${esc(m.lang)}</div>
      <div class="body">\${esc(m.message)}</div>
      <div class="row">
        <a href="mailto:\${encodeURIComponent(m.email)}?subject=\${encodeURIComponent("3A")}"><button class="ghost" type="button">\${t("reply")}</button></a>
        <button class="ghost" data-read="\${m.id}" data-to="\${m.read_at ? "0" : "1"}">\${t(m.read_at ? "markNew" : "markRead")}</button>
        <button class="danger" data-del="\${m.id}">\${t("del")}</button>
      </div></div>\`).join("") : \`<p class="sub">\${t("noMsg")}</p>\`) + "</div>");
  document.querySelectorAll("[data-read]").forEach((b) => b.onclick = async () => {
    await api("/api/admin/messages/" + b.dataset.read + "/read", { method: "POST", body: { read: b.dataset.to === "1" } }); adminMessages();
  });
  document.querySelectorAll("[data-del]").forEach((b) => b.onclick = async () => {
    if (!confirm(t("sure"))) return;
    await api("/api/admin/messages/" + b.dataset.del, { method: "DELETE" }); adminMessages();
  });
}

async function adminUsers(q = "") {
  const r = await api("/api/admin/users?q=" + encodeURIComponent(q));
  if (!r.ok) return view(\`<div class="card err">\${errText(r.j)}</div>\`);
  view(tabs("users") + \`<div class="card"><input id="q" placeholder="\${t("search")}" value="\${esc(q)}">
    <table><tr><th>\${t("email")}</th><th>\${t("sub")}</th><th>\${t("device")}</th></tr>\` +
    r.j.map((u) => \`<tr class="click" data-id="\${esc(u.id)}"><td>\${esc(u.email)} \${u.role ? '<span class="pill">' + esc(u.role) + "</span>" : ""}</td>
      <td>\${u.full ? '<span class="pill full">' + date(u.full_until) + "</span>" : t("free")}</td><td>\${esc(u.device || "—")}</td></tr>\`).join("") +
    "</table></div>");
  let timer; $("#q").oninput = (e) => { clearTimeout(timer); timer = setTimeout(() => adminUsers(e.target.value), 300); };
  $("#q").focus(); $("#q").setSelectionRange(q.length, q.length);
  document.querySelectorAll("tr.click").forEach((tr) => tr.onclick = () => { location.hash = "#admin/user/" + tr.dataset.id; route(); });
}

async function adminUser(id) {
  const r = await api("/api/admin/users/" + encodeURIComponent(id));
  if (!r.ok) return view(tabs("users") + \`<div class="card err">\${errText(r.j)}</div>\`);
  const d = r.j;
  const full = d.fullUntil > Date.now();
  view(tabs("users") + \`<div class="card"><h2>\${esc(d.user.email)}</h2>
    <p class="sub">\${t("created")} \${date(d.user.created_at)}</p>
    <p>\${t("sub")}: \${full ? '<span class="pill full">' + t("fullUntil") + " " + date(d.fullUntil) + "</span>" : t("free")}</p>
    <div class="row"><input id="m" type="number" min="1" max="120" value="1" style="width:90px"><button id="give">\${t("give")}</button>
      <button class="ghost" id="rem">\${t("remove")}</button><button class="ghost" id="rst">\${t("reset")}</button></div>
    <p class="err" id="err"></p></div>
    <div class="card"><h2>\${t("device")}</h2><table>\` +
      d.devices.map((v) => \`<tr><td>\${esc(v.model)}</td><td>\${date(v.last_seen)}</td><td>\${v.revoked_at ? esc(v.revoke_reason) + " " + date(v.revoked_at) : '<span class="pill full">' + t("active") + "</span>"}</td></tr>\`).join("") +
    \`</table></div><div class="card"><h2>\${t("history")}</h2><table>\` +
      d.entitlements.map((e) => \`<tr><td>\${date(e.full_until)}</td><td>\${esc(e.source)}</td><td>\${esc(e.note || "")}</td><td>\${e.removed_at ? t("off") : ""}</td></tr>\`).join("") +
    "</table></div>");
  const act = async (path, body) => {
    const x = await api("/api/admin/users/" + encodeURIComponent(id) + path, { method: "POST", body: body || {} });
    if (!x.ok) return $("#err").textContent = errText(x.j);
    adminUser(id);
  };
  $("#give").onclick = () => act("/give", { months: Number($("#m").value) });
  $("#rem").onclick = () => confirm(t("sure")) && act("/remove");
  $("#rst").onclick = () => confirm(t("sure")) && act("/reset-device");
}

async function adminPlans() {
  const r = await api("/api/admin/plans");
  if (!r.ok) return view(\`<div class="card err">\${errText(r.j)}</div>\`);
  const form = (p) => \`<div class="card" data-id="\${p.id || ""}">
    <div class="row"><div style="flex:1"><label>\${t("nameAr")}</label><input class="na" value="\${esc(p.name_ar)}"></div>
      <div style="flex:1"><label>\${t("nameEn")}</label><input class="ne" value="\${esc(p.name_en)}"></div></div>
    <div class="row"><div><label>\${t("months")}</label><input class="mo" type="number" min="1" value="\${esc(p.months || 1)}" style="width:100px"></div>
      <div><label>\${t("price")}</label><input class="pr" type="number" min="0" step="0.01" value="\${esc(p.price_egp ?? "")}" style="width:120px"></div>
      <div><label>&nbsp;</label><label style="color:var(--text)"><input class="ac" type="checkbox" style="width:auto" \${p.active === false ? "" : "checked"}> \${t("active")}</label></div></div>
    <button class="sv">\${p.id ? t("save") : t("add")}</button> <span class="err"></span></div>\`;
  view(tabs("plans") + r.j.map(form).join("") + form({}));
  document.querySelectorAll("[data-id]").forEach((c) => c.querySelector(".sv").onclick = async () => {
    const x = await api("/api/admin/plans", { method: "POST", body: { id: c.dataset.id ? Number(c.dataset.id) : undefined,
      name_ar: c.querySelector(".na").value, name_en: c.querySelector(".ne").value, months: Number(c.querySelector(".mo").value),
      price_egp: Number(c.querySelector(".pr").value), active: c.querySelector(".ac").checked } });
    if (!x.ok) return c.querySelector(".err").textContent = errText(x.j);
    adminPlans();
  });
}

async function adminSettings() {
  const r = await api("/api/admin/settings");
  if (!r.ok) return view(\`<div class="card err">\${errText(r.j)}</div>\`);
  const s = r.j;
  const mins = (d) => Math.round(d * 1440 * 10) / 10;
  view(tabs("settings") + \`<div class="card">
    <label>\${t("offline")}</label><input id="o" type="number" step="any" value="\${s.OFFLINE_DAYS}"><span class="sub" id="om"></span>
    <label>\${t("grace")}</label><input id="g" type="number" step="any" value="\${s.GRACE_DAYS}"><span class="sub" id="gm"></span>
    <label>\${t("moves")}</label><input id="mv" type="number" min="0" value="\${s.MOVES_PER_30_DAYS}">
    <p class="err" id="err"></p><button id="sv">\${t("save")}</button></div>\`);
  const upd = () => { $("#om").textContent = "= " + mins(Number($("#o").value)) + " " + t("minutes"); $("#gm").textContent = "= " + mins(Number($("#g").value)) + " " + t("minutes"); };
  $("#o").oninput = upd; $("#g").oninput = upd; upd();
  $("#sv").onclick = async () => {
    const x = await api("/api/admin/settings", { method: "POST", body: { OFFLINE_DAYS: Number($("#o").value), GRACE_DAYS: Number($("#g").value), MOVES_PER_30_DAYS: Number($("#mv").value) } });
    $("#err").textContent = x.ok ? t("done") : errText(x.j);
  };
}

async function adminAdmins() {
  const r = await api("/api/admin/admins");
  if (!r.ok) return view(\`<div class="card err">\${errText(r.j)}</div>\`);
  view(tabs("admins") + \`<div class="card tw"><table>\` +
    r.j.map((a) => \`<tr><td>\${esc(a.email)}</td><td><span class="pill">\${esc(a.role)}</span></td><td><button class="ghost rm" data-id="\${esc(a.user_id)}">✕</button></td></tr>\`).join("") +
    \`</table></div><div class="card"><p class="sub">\${t("ownerOnly")}</p><label>\${t("email")}</label><input id="ae" type="email">
    <label>\${t("role")}</label><select id="ar"><option value="admin">admin</option><option value="owner">owner</option></select>
    <p class="err" id="err"></p><button id="add">\${t("add")}</button></div>\`);
  $("#add").onclick = async () => {
    const x = await api("/api/admin/admins", { method: "POST", body: { email: $("#ae").value, role: $("#ar").value } });
    if (!x.ok) return $("#err").textContent = errText(x.j);
    adminAdmins();
  };
  document.querySelectorAll(".rm").forEach((b) => b.onclick = async () => {
    if (!confirm(t("sure"))) return;
    const x = await api("/api/admin/admins/" + encodeURIComponent(b.dataset.id), { method: "DELETE" });
    if (!x.ok) return $("#err").textContent = errText(x.j);
    adminAdmins();
  });
}

async function adminLog() {
  const r = await api("/api/admin/log");
  if (!r.ok) return view(\`<div class="card err">\${errText(r.j)}</div>\`);
  view(tabs("log") + \`<div class="card tw"><table>\` + r.j.map((l) => \`<tr><td>\${date(l.at)}</td><td>\${esc(l.admin || "—")}</td><td>\${esc(l.action)}</td>
    <td>\${esc(l.target || "")}</td><td class="sub">\${esc(JSON.stringify(l.details))}</td></tr>\`).join("") + "</table></div>");
}

function route() {
  setLang();
  $("#app").className = location.hash.startsWith("#admin") || (location.pathname === "/admin" && !location.hash) ? "wide" : "";
  const h = location.hash.replace(/^#/, "") || (location.pathname === "/admin" ? "admin/users" : "account");
  const [a, b, c] = h.split("/");
  if (a === "signin") return signin();
  if (a === "signup") return signup();
  if (a === "admin") {
    if (b === "user" && c) return adminUser(decodeURIComponent(c));
    if (b === "plans") return adminPlans();
    if (b === "settings") return adminSettings();
    if (b === "admins") return adminAdmins();
    if (b === "log") return adminLog();
    if (b === "messages") return adminMessages();
    return adminUsers();
  }
  return account();
}
window.onhashchange = route;
route();
</script>
</body>
</html>`;
