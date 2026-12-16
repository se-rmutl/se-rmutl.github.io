/*
 * ENGSE206 · หน้าสถานะการส่ง (submissions.html) · ปรับจาก engse207/submissions.html
 * ข้อมูลจากเว็บแอปของชีตผู้สอน: <scheduleUrl>?what=submissions (รูปแบบเดียวกับ ENGSE207)
 *   { ok, checked, aheadDays, recheckSec, items: [{ id, title, due, from, paths, tags }],
 *     teams: [{ id, access, def, checked, cells: { <id>: { s, at, cw, br, miss, hint, per } } }], recheck }
 * ยังไม่ตั้ง scheduleUrl = แสดงว่าระบบตรวจยังไม่เปิด
 * ไม่แสดงชื่อ อีเมล ลิงก์ repo หรือคะแนน · รหัสนักศึกษาเป็นแบบปิดบางส่วนจากเว็บแอป
 */
document.addEventListener("DOMContentLoaded", () => {
  "use strict";
  const D = window.ENGSE206, X = window.ENGSE206Schedule, I = window.ENGSE206I18n;
  if (!D || !X || !I) return;
  const S = D.submissions, T = X.T, esc = X.esc, $ = (id) => document.getElementById(id);
  const sec = X.getSec(), info = X.secInfo(sec) || {}, base = info.scheduleUrl || "";
  const MARK = { ok: "✓", late: "✓", warn: "⚠︎", branch: "⚠︎", due: "–", miss: "✗", na: "?", unchecked: "?" };
  const NAME = { ok: { th: "ส่งแล้ว", en: "Submitted" }, late: { th: "ส่งหลังกำหนด", en: "Late" }, warn: { th: "ตรวจเนื้อหา", en: "Check content" },
    branch: { th: "อยู่ใน branch อื่น", en: "On another branch" }, due: { th: "ยังไม่ถึงกำหนด", en: "Not due yet" }, miss: { th: "เลยกำหนด ยังไม่พบ", en: "Overdue, not found" },
    na: { th: "ตรวจไม่ได้", en: "Cannot check" }, unchecked: { th: "ยังไม่ได้ตรวจ", en: "Not checked yet" } };
  const BELL = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>';
  const MON = { th: ["ม.ค.", "ก.พ.", "มี.ค.", "เม.ย.", "พ.ค.", "มิ.ย.", "ก.ค.", "ส.ค.", "ก.ย.", "ต.ค.", "พ.ย.", "ธ.ค."], en: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"] };
  const DAY = { th: ["อา.", "จ.", "อ.", "พ.", "พฤ.", "ศ.", "ส."], en: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"] };
  let data = null, cool = 0, openTeams = {};

  const lang = () => I.lang();
  const bkk = (iso) => { const d = new Date(iso); return new Date(d.getTime() + (7 * 60 + d.getTimezoneOffset()) * 6e4); };
  function when(iso, day) {
    if (!iso) return "";
    const d = bkk(iso), l = lang(), hm = ("0" + d.getHours()).slice(-2) + ":" + ("0" + d.getMinutes()).slice(-2);
    return (day ? DAY[l][d.getDay()] + " " : "") + d.getDate() + " " + MON[l][d.getMonth()] + " " + hm + (l === "th" ? " น." : "");
  }
  const nowMs = () => +X.now();
  const key = () => "engse206.myTeam.S" + sec;
  const safeTeam = (t) => (/^S\d-T\d{2}$/.test(t) ? t : "");
  const myTeam = () => { try { return safeTeam(localStorage.getItem(key()) || ""); } catch { return ""; } };
  const show = (id, on) => { $(id).hidden = !on; };
  const pathText = (p) => String(p).replace(/\{ID\}/g, T("<รหัส>", "<ID>"));
  const tailOf = (v) => { const m = String(v || "").replace(/\s+/g, "").match(/(\d{4})-?(\d)$/); return m ? m[1] + "-" + m[2] : ""; };
  const myTail = () => { try { return tailOf(localStorage.getItem("engse206.myIdTail") || ""); } catch { return ""; } };
  const isIndiv = (it) => (it.paths || []).some((p) => /\{ID\}/.test(p));
  const doneS = (s) => s === "ok" || s === "late";
  const perCount = (c) => { const p = c.per || []; return { n: p.filter((x) => doneS(x.s)).length, all: p.length, w: p.filter((x) => x.s === "warn").length }; };
  const cellOf = (t, id) => { let c = t.cells[id] || { s: "unchecked" }; if (t.access === "unchecked") c = { s: "unchecked" }; return c; };
  const ahead = () => nowMs() + (data.aheadDays || 7) * 864e5;
  /* แสดงงานที่สั่งแล้ว (from = เริ่มคาบที่สั่ง) และงานที่ครบกำหนดภายใน aheadDays วัน */
  const shown = (it) => !it.due || +new Date(it.due) <= ahead() || (!!it.from && +new Date(it.from) <= nowMs());
  const visibleItems = (all) => data.items.filter((it) => all || shown(it) || data.teams.some((t) => { const c = t.cells[it.id]; return c && /ok|late|warn|branch/.test(c.s); }));
  const codes = (list) => list.map((m) => "<code>" + esc(m) + "</code>").join(" ");

  function load(extra) {
    if (!base) return Promise.resolve();
    const url = base + (base.indexOf("?") < 0 ? "?" : "&") + "what=submissions" + (extra || "");
    const ctl = window.AbortController ? new AbortController() : null;
    const to = setTimeout(() => { if (ctl) ctl.abort(); }, extra ? 60000 : 15000);
    return fetch(url, { cache: "no-store", credentials: "omit", signal: ctl ? ctl.signal : undefined })
      .then((r) => r.json())
      .then((d) => {
        clearTimeout(to);
        if (!d || !d.ok || !Array.isArray(d.teams)) throw new Error((d && d.error) || "bad data");
        data = d; render(); return d;
      })
      .catch((e) => {
        clearTimeout(to);
        $("src").textContent = data ? T("เชื่อมต่อไม่ได้ แสดงผลตรวจครั้งก่อน", "Could not connect; showing the previous check") : T("โหลดสถานะไม่ได้ ลองรีเฟรชหน้าอีกครั้ง", "Could not load the status. Try reloading.");
        throw e;
      });
  }

  function fixLinks(it) {
    const links = ['<a href="deliverables.html#item-' + encodeURIComponent(it.id) + '">' + esc(T("ดูวิธีทำ ", "How to do ") + it.id) + "</a>"];
    if (it.id === "D01" || it.id === "REG") links.push('<a href="register.html#repo">' + esc(T("ขั้นตอนสร้าง repo", "Repository steps")) + "</a>");
    return links.join(" · ");
  }

  function teamTodos(t, items) {
    const list = [];
    let lv = "ok";
    const bump = (x) => { const r = { ok: 0, due: 1, wa: 2, no: 3 }; if (r[x] > r[lv]) lv = x; };
    if (t.access === "noaccess" || t.access === "norepo") {
      bump("no");
      list.push({ lv: "no", html: esc(t.access === "norepo" ? T("ยังไม่มีลิงก์ repo ในแบบลงทะเบียนทีม แก้คำตอบแล้วใส่ลิงก์", "No repository link in the team form yet. Edit your answer to add it.")
        : T("อาจารย์ยังเปิด repo ไม่ได้ เพิ่ม tkeatkaew เป็น collaborator และตรวจลิงก์ในแบบลงทะเบียนทีม", "The instructor cannot open the repository. Add tkeatkaew as a collaborator and check the link in the team form.")) +
        ' <span class="det-links"><a href="register.html#repo">' + esc(T("วิธีตั้งค่า repo", "Repository setup")) + "</a></span>" });
      return { lv, list };
    }
    if (t.access === "empty") { bump("wa"); list.push({ lv: "wa", html: esc(T("repo ยังว่าง ยังไม่มี commit", "The repository is empty, no commits yet")) }); }
    items.forEach((it) => {
      const c = cellOf(t, it.id), dueTxt = it.due ? " · " + esc(T("ส่ง ", "due ") + when(it.due, true)) : "";
      const lnk = ' <span class="det-links">' + fixLinks(it) + "</span>";
      const ex = (c.miss && c.miss.length ? " · " + esc(T("ยังขาด ", "missing ")) + codes(c.miss) : "") + (c.hint && c.hint.length ? " · " + esc(T("พบ ", "found ")) + codes(c.hint) + esc(T(" ให้ย้ายหรือเปลี่ยนชื่อ", " — move or rename it")) : "");
      if (c.s === "warn") { bump("wa"); list.push({ lv: "wa", html: "<b>" + esc(it.id) + "</b> " + esc(it.title) + " · ⚠ " + (c.cw || []).map(esc).join(" · ") + lnk }); }
      else if (c.s === "branch") { bump("wa"); list.push({ lv: "wa", html: "<b>" + esc(it.id) + "</b> " + esc(it.title) + " · " + esc(T("อยู่ใน branch ", "on branch ")) + "<code>" + esc(c.br) + "</code> " + esc(T("ยังไม่ merge เข้า ", "not merged into ")) + "<code>" + esc(t.def || "main") + "</code>" + lnk }); }
      else if (c.s === "miss") { bump("no"); list.push({ lv: "no", html: "<b>" + esc(it.id) + "</b> " + esc(it.title) + dueTxt + esc(T(" (เลยกำหนดแล้ว)", " (overdue)")) + ex + lnk }); }
      else if (c.s === "due") { bump("due"); list.push({ lv: "due", html: "<b>" + esc(it.id) + "</b> " + esc(it.title) + dueTxt + ex + lnk }); }
    });
    return { lv, list };
  }

  function myIndivHtml(t, items, tail) {
    const rows = [], indiv = items.filter(isIndiv);
    let found = false;
    indiv.forEach((it) => {
      const c = cellOf(t, it.id);
      const x = c.per ? c.per.find((p) => p.id.slice(-6) === tail) : null;
      if (!x) return;
      found = true;
      rows.push("<li><b>" + esc(it.id) + "</b> " + esc(it.title) + " · <b>" + esc(MARK[x.s] + " " + T(NAME[x.s])) + "</b>" + (x.at ? " " + esc(when(x.at, true)) : "") +
        (x.s === "warn" ? " · " + esc((x.cw || []).join(" · ")) : "") + (doneS(x.s) ? "" : " · " + esc(T("ไฟล์ ", "file ")) + "<code>" + esc(pathText((it.paths || [])[0] || "")) + "</code>") + "</li>");
    });
    if (!indiv.length) return { lv: "", html: esc(T("ยังไม่มีงานเดี่ยวในช่วงนี้", "No individual work in this period yet")) };
    if (!found) return { lv: "wa", html: esc(T("ไม่พบรหัสลงท้าย " + tail + " ใน " + t.id + " ตรวจว่าเลือกทีมถูก", "No ID ending in " + tail + " in " + t.id + ". Check that you picked the right team.")) };
    const lack = rows.filter((r) => /✗|⚠|–/.test(r)).length;
    return { lv: lack ? "wa" : "ok", html: "<b>" + esc(T("งานเดี่ยวของรหัสลงท้าย ", "Individual work for ID ending ") + tail) + '</b><ul style="margin:6px 0 0;padding-left:1.1rem">' + rows.join("") + "</ul>" };
  }

  function render() {
    $("updated").textContent = T("ฉบับ ", "Version ") + D.meta.version + T(" · ปรับปรุง ", " · updated ") + T(D.meta.updated);
    $("lead").textContent = T(S.lead);
    $("privacy").textContent = T(S.privacy);
    $("how").innerHTML = S.how.map((h) => "<li>" + esc(T(h)).replace(/`([^`]+)`/g, "<code>$1</code>") + "</li>").join("");
    $("legend").innerHTML = ["ok", "late", "warn", "due", "miss", "unchecked"].map((k) => '<span><span class="pill-s ' + k + '">' + MARK[k] + "</span> " + esc(T(NAME[k])) + "</span>").join("");
    if (!base) {
      show("none", true); $("none-msg").innerHTML = esc(T(S.notOpen)) + ' <a href="deliverables.html">' + esc(T("ไปหน้าสิ่งที่ต้องส่ง", "Open the deliverables page")) + " →</a>";
      $("src").textContent = "";
      return;
    }
    if (!data) return;
    $("src").textContent = T("ตรวจล่าสุด ", "Last checked ") + (data.checked ? when(data.checked, true) : T("ยังไม่ได้ตรวจ", "not yet")) + T(" · ระบบตรวจทุกชั่วโมง", " · checked every hour");
    const sel = $("team"), me = myTeam();
    sel.innerHTML = '<option value="">' + esc(T("เลือกรหัสทีม", "Choose team code")) + "</option>" + data.teams.map((t) => '<option value="' + esc(t.id) + '">' + esc(t.id) + "</option>").join("");
    sel.value = me;
    show("mine-bar", true); show("all", true); show("none", !data.teams.length);
    if (!data.teams.length) $("none-msg").textContent = T("ยังไม่มีทีมที่ลงทะเบียนใน ", "No teams registered yet in ") + (info.label || "");
    renderMine(me); renderMatrix(me);
  }

  function selectTeam(v) {
    v = safeTeam(v);
    try { if (v) localStorage.setItem(key(), v); else localStorage.removeItem(key()); } catch { /* โหมดส่วนตัว */ }
    $("team").value = v; $("msg").textContent = "";
    if (v) openTeams[v] = true;
    if (data) { renderMine(v); renderMatrix(v); }
  }

  function triggerRecheck(id) {
    id = safeTeam(id);
    if (!id) return;
    if (myTeam() !== id) selectTeam(id);
    const btn = $("recheck"), msg = $("msg");
    btn.disabled = true; msg.className = "msg"; msg.textContent = T("กำลังตรวจ " + id + " ใช้เวลาไม่เกิน 1 นาที…", "Checking " + id + ", up to a minute…");
    load("&recheck=" + encodeURIComponent(id)).then((d) => {
      const r = (d && d.recheck) || {};
      if (r.done) { msg.className = "msg ok"; msg.textContent = T("ตรวจ " + id + " ใหม่แล้ว", id + " re-checked"); cool = Date.now() + (d.recheckSec || 300) * 1000; }
      else if (r.wait) { msg.textContent = T("เพิ่งตรวจทีมนี้ไป ตรวจใหม่ได้อีกครั้งในอีก " + Math.ceil(r.wait / 60) + " นาที", "Checked recently. Try again in " + Math.ceil(r.wait / 60) + " min."); cool = Date.now() + r.wait * 1000; }
      else { msg.className = "msg err"; msg.textContent = T("ตรวจใหม่ไม่สำเร็จ ลองอีกครั้งภายหลัง", "Re-check failed. Try again later."); }
      btn.disabled = cool > Date.now();
      if (cool > Date.now()) setTimeout(() => { btn.disabled = !myTeam(); }, cool - Date.now());
    }).catch(() => { msg.className = "msg err"; msg.textContent = T("เชื่อมต่อไม่ได้ ลองอีกครั้งภายหลัง", "Could not connect. Try again later."); btn.disabled = false; });
  }

  function renderMine(id) {
    $("recheck").disabled = !id || cool > Date.now();
    const t = id && data.teams.find((x) => x.id === id);
    show("mine-sec", !!t);
    if (!t) return;
    const access = { ok: T("เปิด repo ได้ · branch หลัก ", "Repository readable · default branch ") + (t.def || "main"), empty: T("repo ยังว่าง ยังไม่มี commit", "Repository empty, no commits"),
      noaccess: T("ยังเปิด repo ไม่ได้: เพิ่ม tkeatkaew และตรวจลิงก์ในแบบลงทะเบียนทีม", "Cannot open the repository: add tkeatkaew and check the link in the team form"),
      norepo: T("ยังไม่มีลิงก์ repo ในแบบลงทะเบียนทีม", "No repository link in the team form"), unchecked: T("ยังไม่ได้ตรวจ", "Not checked yet") }[t.access] || "";
    $("mine-title").textContent = T("งานของทีม ", "Team ") + t.id;
    $("mine-meta").textContent = access + (t.checked ? T(" · ตรวจทีมนี้ล่าสุด ", " · last checked ") + when(t.checked) : "");
    const items = data.items.filter((it) => cellOf(t, it.id).s !== "due" || shown(it));
    const todo = teamTodos(t, items), sum = $("mine-sum"), tail = myTail(), mi = $("my-indiv");
    show("my-indiv", !!tail);
    if (tail) { const r = myIndivHtml(t, items, tail); mi.className = "mine-sum " + r.lv; mi.innerHTML = r.html; }
    show("mine-sum", true);
    sum.className = "mine-sum " + (todo.lv === "no" ? "no" : todo.lv === "wa" ? "wa" : todo.lv === "ok" ? "ok" : "");
    sum.innerHTML = todo.list.length
      ? "<b>" + esc(T(t.id + " มี " + todo.list.length + " รายการที่ต้องส่งหรือแก้", t.id + " has " + todo.list.length + " item" + (todo.list.length > 1 ? "s" : "") + " to submit or fix")) + "</b> · " + esc(T("แก้แล้ว push ขึ้น main แล้วกด “ตรวจทีมนี้ใหม่”", "fix, push to main, then press “Re-check this team”"))
      : "<b>✓ " + esc(T("งานของ " + t.id + " ในช่วงนี้ส่งครบและผ่านการตรวจเบื้องต้นแล้ว", "Everything for " + t.id + " in this period is in and passes the basic check")) + "</b>";
    $("mine").innerHTML = items.map((it) => {
      const c = cellOf(t, it.id);
      let extra = "";
      if (c.at) extra += '<p class="h">commit ' + esc(when(c.at, true)) + "</p>";
      if (c.s === "branch") extra += '<p class="h warn-note">' + esc(T("พบใน branch ", "Found on branch ")) + "<code>" + esc(c.br) + "</code> " + esc(T("ให้ merge เข้า main ก่อนครบกำหนด", "— merge into main before the deadline")) + "</p>";
      if (c.cw && c.cw.length) extra += '<p class="h warn-note">⚠ ' + c.cw.map(esc).join(" · ") + "</p>";
      if (c.per && c.per.length) extra += '<ul class="pchips">' + c.per.map((x) => '<li class="' + esc(x.s) + (tail && x.id.slice(-6) === tail ? " me" : "") + '"><code>' + esc(x.id.replace(/^•+/, "•••")) + "</code> " + esc(MARK[x.s] + " " + T(NAME[x.s])) + "</li>").join("") + "</ul>";
      else if (c.miss && c.miss.length) extra += '<p class="h">' + esc(T("ยังขาด ", "Missing ")) + codes(c.miss) + "</p>";
      if (c.hint && c.hint.length) extra += '<p class="h">' + esc(T("พบ ", "Found ")) + codes(c.hint) + esc(T(" ให้ย้ายหรือเปลี่ยนชื่อเป็น path ที่กำหนด", " — move or rename it to the required path")) + "</p>";
      if (/warn|branch|miss|due/.test(c.s)) extra += '<p class="h det-links">' + fixLinks(it) + "</p>";
      const paths = (it.paths || []).map((p) => "<code>" + esc(pathText(p)) + "</code>").concat((it.tags || []).map((g) => "tag <code>" + esc(g) + "</code>")).join(" ");
      const pc = perCount(c);
      const label = pc.all && (c.s === "due" || c.s === "miss") ? MARK[c.s] + " " + T("ส่งแล้ว " + pc.n + "/" + pc.all + " คน", pc.n + "/" + pc.all + " submitted") : MARK[c.s] + " " + T(NAME[c.s]);
      return '<li><div><span class="mark ' + esc(c.s) + '">' + esc(label) + '</span></div><div><b><span class="it-id">' + esc(it.id) + "</span> " + esc(it.title) + '</b><p class="h">' +
        esc(T("ครบกำหนด ", "Due ") + (when(it.due, true) || T("ตามที่อาจารย์แจ้ง", "as announced"))) + (paths ? " · " + paths : "") + "</p>" + extra + "</div></li>";
    }).join("") || "<li><div></div><div>" + esc(T("ยังไม่มีงานที่ถึงช่วงตรวจ", "Nothing to check yet")) + "</div></li>";
  }

  function renderMatrix(me) {
    const items = visibleItems($("every").checked), cols = items.length + 2;
    let h = "<thead><tr><th>" + esc(T("ทีม", "Team")) + "</th><th>" + esc(T("ต้องทำ", "To do")) + "</th>" + items.map((it) => '<th title="' + esc(it.title) + '">' + esc(it.id) + "</th>").join("") + "</tr></thead><tbody>";
    h += data.teams.map((t) => {
      const todo = teamTodos(t, items), isOpen = !!openTeams[t.id];
      const bell = '<button type="button" class="bell-btn lv-' + (todo.list.length ? todo.lv : "ok") + '" data-toggle="' + esc(t.id) + '" aria-expanded="' + isOpen + '">' + (todo.list.length ? BELL + todo.list.length : "✓ " + esc(T("ครบ", "Done"))) + "</button>";
      const row = '<tr class="mx-row' + (t.id === me ? " me" : "") + '" data-team="' + esc(t.id) + '"><td>' + esc(t.id) + "</td><td>" + bell + "</td>" + items.map((it) => {
        const c = cellOf(t, it.id), pc = perCount(c), part = pc.all && (c.s === "due" || c.s === "miss") && pc.n > 0;
        const tip = it.id + " · " + T(NAME[c.s]) + (pc.all ? " · " + pc.n + "/" + pc.all : "") + (c.at ? " · " + when(c.at) : "") + (c.cw && c.cw.length ? " · " + c.cw.join("; ") : "");
        return '<td title="' + esc(tip) + '"><span class="pill-s ' + esc(c.s) + '">' + esc(part ? pc.n + "/" + pc.all : MARK[c.s]) + "</span></td>";
      }).join("") + "</tr>";
      if (!isOpen) return row;
      const body = '<ul class="det-list">' + (todo.list.length ? todo.list.map((x) => '<li class="lv-' + x.lv + '">' + x.html + "</li>").join("") : '<li class="lv-ok">' + esc(T("งานในช่วงนี้ส่งครบและผ่านการตรวจเบื้องต้นแล้ว", "Everything in this period is in and passes the basic check")) + "</li>") + "</ul>";
      const foot = '<div class="det-foot"><span>' + esc(T("แก้ไฟล์แล้ว push ขึ้น ", "Fix, push to ")) + "<code>" + esc(t.def || "main") + "</code> " + esc(T("แล้วกดตรวจใหม่ได้เลย", "and re-check")) + '</span><button type="button" data-recheck="' + esc(t.id) + '">' + esc(T("ตรวจ " + t.id + " ใหม่", "Re-check " + t.id)) + "</button></div>";
      return row + '<tr class="mx-det"><td colspan="' + cols + '">' + body + foot + "</td></tr>";
    }).join("") + "</tbody>";
    $("mx").innerHTML = h;
  }

  $("mx").addEventListener("click", (e) => {
    const rc = e.target.closest("button[data-recheck]");
    if (rc) { e.stopPropagation(); triggerRecheck(rc.getAttribute("data-recheck")); return; }
    if (e.target.closest("a")) return;
    const row = e.target.closest("tr.mx-row");
    if (!row) return;
    const id = row.getAttribute("data-team");
    openTeams[id] = !openTeams[id];
    renderMatrix(myTeam());
  });
  $("team").addEventListener("change", (e) => selectTeam(e.target.value));
  $("sid").value = myTail();
  $("sid").addEventListener("input", (e) => {
    const t = tailOf(e.target.value);
    try { if (t) localStorage.setItem("engse206.myIdTail", t); else if (!e.target.value.trim()) localStorage.removeItem("engse206.myIdTail"); } catch { /* โหมดส่วนตัว */ }
    if (data && (t || !e.target.value.trim())) renderMine(myTeam());
  });
  $("sid").addEventListener("blur", (e) => { const t = tailOf(e.target.value); if (t) e.target.value = t; });
  $("every").addEventListener("change", () => { if (data) renderMatrix(myTeam()); });
  $("recheck").addEventListener("click", () => triggerRecheck(myTeam()));

  render();
  I.on(render);
  if (base) {
    $("src").textContent = T("กำลังโหลด…", "Loading…");
    load().catch(() => { /* แสดงข้อความแล้ว */ });
    setInterval(() => { if (!document.hidden && data) load().catch(() => {}); }, 5 * 60 * 1000);
  }
});
