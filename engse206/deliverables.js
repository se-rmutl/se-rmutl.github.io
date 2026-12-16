/*
 * ENGSE206 · หน้าสิ่งที่ต้องส่ง (deliverables.html) · ปรับจาก engse207/deliverables.html
 * งานและวันครบกำหนดมาจากกำหนดการ (schedule.js) · รายละเอียดวิธีทำจาก tasks.js
 * ลิงก์ #item-<รหัส> เปิดงานนั้น · #g-<รหัสคาบ> ไปกลุ่มงานของครั้งนั้น · #after-<รหัสคาบ> ไปงานหลังเรียน
 */
document.addEventListener("DOMContentLoaded", () => {
  "use strict";
  const D = window.ENGSE206, X = window.ENGSE206Schedule, I = window.ENGSE206I18n;
  if (!D || !X || !I) return;
  const T = X.T, esc = X.esc, $ = (id) => document.getElementById(id);
  const sec = X.getSec();
  const P = D.plan || {};
  let data = null, source = "", M = null, filter = "all", scrolled = false;

  const scopeChip = (s) => (s ? '<span class="chip ' + (s === "กลุ่ม" ? "g" : "i") + '">' + esc(X.scopeLabel(s)) + "</span>" : "");
  const kindChip = (it) => '<span class="chip ' + it.kindInfo.cls + '">' + esc(X.kindLabel(it)) + "</span>";
  const weightChip = (it) => (it.weight ? '<span class="chip w">' + it.weight + " " + esc(T("คะแนน", "pts")) + "</span>" : "");
  /** ส่วนที่เป็น path แสดงเป็น code */
  /* `โค้ด` ในข้อความแสดงเป็น <code> · นอก backtick ทำ path README และ tag เป็นโค้ดให้เอง */
  const where = (s) => esc(s).split(/`([^`]+)`/).map((p, i) => i % 2 ? "<code>" + p + "</code>"
    : p.replace(/((?:docs|individual|templates|srs|design|diagrams|prototype)\/[^\s,]*|README\.md|tag [\w.\-]+)/g, "<code>$1</code>")).join("");
  const LINK_LABEL = { "register.html": { th: "หน้าลงทะเบียนทีม", en: "Team sign-up page" }, "register.html#repo": { th: "ขั้นตอนสร้าง repo ทีม", en: "How to create the repository" } };

  function linkHtml(it) {
    const u = X.safeLink(it.link);
    if (!u) return "";
    const unit = X.matOf(u);
    if (unit && !X.matOpen(M.data, unit)) return '<p class="it-note">' + esc(T("ใบงานและเอกสารของครั้งนี้จะขึ้นก่อนคาบ", "Materials for this class appear before it starts")) + "</p>";
    const ext = /^https:/.test(u);
    return '<a class="it-link" href="' + esc(u) + '"' + (ext ? ' target="_blank" rel="noopener"' : "") + ">" + esc(LINK_LABEL[u] ? T(LINK_LABEL[u]) : T("เปิดลิงก์", "Open link")) + " →</a>";
  }
  function whenText(it, long) {
    if (it.pending && it.sess && !it.sess.exam) return (it.kind === "ก่อนคาบ" || it.kind === "ต่อเนื่อง" ? T("ก่อนเริ่ม ", "Before ") : "") + X.sessName(it.sess) + T(" (รอกำหนดวัน)", " (date to be set)");
    return X.due(M, it, long);
  }
  function briefHtml(it) {
    const b = it.brief;
    if (!b || !(b.why || (b.steps && b.steps.length))) return "";
    let html = "<details class=\"brief\"><summary>" + esc(T("ทำอะไร ทำไม ทำอย่างไร", "What, why and how")) + "</summary>";
    if (b.why) html += "<p><b>" + esc(T("ทำเพื่อ", "Why")) + "</b> " + esc(T(b.why)) + "</p>";
    if (b.steps && b.steps.length) html += "<h5>" + esc(T("ขั้นตอน", "Steps")) + "</h5><ol>" + b.steps.map((x) => "<li>" + where(T(x)) + "</li>").join("") + "</ol>";
    const meta = [b.done ? "<b>" + esc(T("ถือว่าเสร็จเมื่อ", "Done when")) + "</b> " + esc(T(b.done)) : "", b.time ? "<b>" + esc(T("เวลาโดยประมาณ", "Time")) + "</b> " + esc(T(b.time)) : ""].filter(Boolean);
    if (meta.length) html += '<p class="meta">' + meta.join("<br>") + "</p>";
    const shut = !!b.assigned && !X.matOpen(M.data, b.assigned);
    const links = (b.links || []).map((l) => {
      const u = X.safeLink(l.href);
      if (!u || (shut && X.matOf(u))) return "";
      const ext = /^https:/.test(u);
      return '<a href="' + esc(u) + '"' + (ext ? ' target="_blank" rel="noopener"' : "") + ">" + esc(T(l.label)) + " →</a>";
    }).join("");
    if (links) html += '<div class="links">' + links + "</div>";
    return html + "</details>";
  }
  function afterHtml(s) {
    const hw = M.items.filter((it) => it.homework && it.assignedSess === s);
    if (!hw.length) return "";
    return '<div class="after" id="after-' + s.id.toLowerCase() + '"><div class="after-h"><b>' + esc(T("งานหลังเรียน ", "After ") + X.sessName(s) + " · " + T(hw.length + " ชิ้น", hw.length + " task" + (hw.length > 1 ? "s" : ""))) + "</b>" +
      '<button type="button" data-copy-class="' + esc(s.id) + '">' + esc(T("คัดลอกข้อความประกาศงาน", "Copy announcement text")) + "</button></div><ul>" +
      hw.map((it) => '<li><span class="it-id">' + esc(it.id) + '</span><a href="#item-' + esc(it.id) + '">' + esc(X.itemTitle(it)) + '</a><span class="w">' + esc(whenText(it)) + "</span></li>").join("") +
      "</ul></div>";
  }
  function dueLine(it) {
    const c = X.countdown(M, it);
    if (it.kind === "ทุกคาบ") return "<span><b>" + esc(X.due(M, it, true)) + "</b></span>";
    const lead = it.kind === "ในคาบ" ? T("ทำในคาบ ส่งภายใน ", "In class, by ") : it.kind === "สอบ" ? T("สอบ ", "Exam: ") : it.kind === "ต่อเนื่อง" ? T("ให้มีใน repo ภายใน ", "In the repository by ") : T("ครบกำหนด ", "Due ");
    return "<span>" + esc(lead) + "<b>" + esc(whenText(it, true)) + "</b></span>" + (c.text ? '<span class="cd ' + c.level + '">' + esc(c.text) + "</span>" : "");
  }

  function renderNow() {
    const pct = M.teachTotal ? Math.round(M.done / M.teachTotal * 100) : 0;
    let html = '<div class="box"><p class="lbl">' + esc(T("ตอนนี้", "Progress")) + '</p><p class="big">' +
      esc(M.before ? T("ยังไม่เริ่มเรียน", "Not started yet") : M.after ? T("จบการเรียนในห้องแล้ว", "Classes finished") : T("เรียนแล้ว " + M.done + " ", M.done + " ")) +
      (M.before || M.after ? "" : "<small>" + esc(T("จาก " + M.teachTotal + " ครั้ง", "of " + M.teachTotal + " classes done")) + "</small>") +
      '</p><div class="bar" role="img" aria-label="' + pct + '%"><i style="width:' + pct + '%"></i></div></div>';
    const s = M.current || M.next;
    if (s) {
      const p = X.place(s);
      html += '<div class="box"><p class="lbl">' + esc(M.current ? T("กำลังเรียน", "In class now") : T("ครั้งถัดไป", "Next class")) + '</p><p class="big">' + esc(X.sessName(s)) + " <small>" + esc(X.sessCodes(s)) + "</small></p>" +
        "<p>" + esc(X.sessTopic(s)) + "</p><p>" + esc(X.sessWhen(M, s)) + (p.text ? " · " + esc(p.text) : "") + '</p><p><a href="#g-' + s.id.toLowerCase() + '">' + esc(T("ดูงานของครั้งนี้ ↓", "Tasks for this class ↓")) + "</a></p></div>";
    }
    const notes = M.offSoon.map((o) => "<li><b>" + esc(X.date(M, o.start)) + " " + esc(T("งดเรียน", "no class")) + "</b> · " + esc(T(P.meetings && P.meetings[o.id] ? P.meetings[o.id].title : o.topic)) + "</li>");
    if (notes.length) html += '<div class="box notice"><p class="lbl">' + esc(T("ประกาศ", "Notice")) + "</p><ul>" + notes.join("") + "</ul></div>";
    $("now").innerHTML = html;
  }

  function renderSoon() {
    const open = M.upcoming.filter((it) => !(it.pending && it.kind === "สอบ"));
    let list = open.filter((it) => it.pending || +it.dueDate - M.t < 14 * 864e5);
    if (list.length < 3) list = open.slice(0, 3);
    list = list.slice(0, 8);
    $("soon-list").innerHTML = list.length ? list.map((it) => {
      const c = X.countdown(M, it);
      return '<li class="lv-' + c.level + '"><div class="s-top"><span class="cd ' + c.level + '">' + esc(c.text) + '</span><span>' + esc(whenText(it)) + "</span></div>" +
        '<h3><a href="#item-' + esc(it.id) + '">' + esc(X.itemTitle(it)) + '</a></h3><div class="tags"><span class="it-id">' + esc(it.id) + "</span>" + kindChip(it) + scopeChip(it.scope) + weightChip(it) + "</div>" +
        (it.where ? '<p class="where">' + where(it.where) + "</p>" : "") + "</li>";
    }).join("") : '<li class="lv-later"><h3>' + esc(T("ไม่มีงานที่ยังไม่ครบกำหนด", "Nothing open")) + "</h3></li>";
  }

  function renderTimeline() {
    const groups = M.sessions.map((s) => ({ s, items: [] }));
    const free = { s: null, items: [] }, gi = {};
    groups.forEach((g) => { gi[g.s.id] = g; });
    M.items.forEach((it) => (gi[it.session] || free).items.push(it));
    if (free.items.length) groups.push(free);
    $("timeline").innerHTML = groups.map((g) => {
      const s = g.s;
      let st = "", cls = "";
      if (s) {
        if (M.current === s) { st = '<span class="st now">' + esc(T("กำลังเรียน", "Now")) + "</span>"; cls = "is-next"; }
        else if (M.next === s && !M.current) { st = '<span class="st next">' + esc(T("ครั้งถัดไป", "Next")) + "</span>"; cls = "is-next"; }
        else if (s.end && s.end <= M.t && !s.off) { st = '<span class="st">' + esc(T("ผ่านแล้ว", "Done")) + "</span>"; cls = "is-done"; }
      }
      const codes = s && !s.off ? '<span class="m-codes">' + X.sessCodes(s).split("+").map((u) => "<span>" + esc(u) + "</span>").join("") + "</span>" : "";
      const head = s ? '<div class="no">' + esc(X.sessName(s)) + codes + st + "</div>" + '<p class="topic">' + esc(X.sessTopic(s)) + "</p>" +
        '<p class="when">' + esc(T("สัปดาห์ที่ ", "Week ") + s.week) + (X.sessWhen(M, s) ? " · " + esc(X.sessWhen(M, s)) : "") + (s.room && !s.exam && !s.off ? " · " + esc(X.place(s).text) : "") + (s.note ? "<br>" + esc(s.note) : "") + "</p>"
        : '<div class="no">' + esc(T("ตลอดภาค", "All semester")) + "</div>";
      let body = g.items.length ? '<ol class="items">' + g.items.map((it) =>
        '<li class="it' + (it.past ? " is-past" : "") + '" id="item-' + esc(it.id) + '" data-scope="' + esc(it.scope) + '" data-score="' + (it.weight ? 1 : 0) + '" data-past="' + (it.past ? 1 : 0) + '">' +
        '<div class="it-top"><span class="it-id">' + esc(it.id) + "</span>" + kindChip(it) + scopeChip(it.scope) + weightChip(it) + "</div>" +
        '<p class="it-t">' + esc(X.itemTitle(it)) + '</p><div class="it-due">' + dueLine(it) + "</div>" +
        (it.where ? '<p class="it-where">' + where(it.where) + "</p>" : "") + (it.note ? '<p class="it-note">' + esc(it.note) + "</p>" : "") +
        (it.homework ? '<p class="it-asg">' + esc(T("สั่งใน ", "Set in ") + X.sessName(it.assignedSess)) + (it.assignedSess.start ? " · " + esc(X.shortDate(M, it.assignedSess.start)) : "") + "</p>" : "") +
        linkHtml(it) + briefHtml(it) + "</li>").join("") + "</ol>"
        : '<p class="none">' + esc(s && s.off ? T("งดเรียน ไม่มีงาน", "No class, no tasks") : T("ไม่มีงานส่งในครั้งนี้", "Nothing due for this class")) + "</p>";
      if (s) body += afterHtml(s);
      return '<section class="grp ' + cls + '" id="g-' + (s ? s.id.toLowerCase() : "all") + '"><div class="grp-h">' + head + "</div><div>" + body + "</div></section>";
    }).join("");
    applyFilter();
  }

  function applyFilter() {
    const hidePast = $("hide-past").checked;
    document.querySelectorAll("#timeline .grp").forEach((g) => {
      let shown = 0;
      g.querySelectorAll(".it").forEach((el) => {
        const ok = (filter === "all" || (filter === "score" ? el.dataset.score === "1" : el.dataset.scope === filter)) && !(hidePast && el.dataset.past === "1");
        el.hidden = !ok; if (ok) shown++;
      });
      g.hidden = (filter !== "all" || hidePast) && shown === 0;
    });
  }

  function renderBooks() {
    const known = {};
    if (M) M.items.forEach((it) => { known[it.id] = it; });
    $("book-map").innerHTML = (P.books || []).map((b) => {
      const c = b.id === "SRS" ? "var(--req)" : "var(--des)";
      const final = known[b.a];
      return '<article class="book" style="--c:' + c + '"><div class="book-head"><h3>' + esc(T(b.t)) + "</h3><span>" +
        (final ? '<a href="#item-' + b.a + '">' + b.a + "</a>" : b.a) + " · <b>" + b.pts + "</b> " + esc(T("คะแนน", "pts")) + '</span></div><ol class="parts">' +
        b.parts.map((p) => {
          const it = known[p.id];
          return "<li><code>" + (it ? '<a href="#item-' + esc(p.id) + '">' + esc(p.id) + "</a>" : esc(p.id)) + "</code><p>" + esc(T(p.t)) + (it ? '<br><small class="where">' + esc(T("ให้มีใน repo ภายใน ", "In the repository by ")) + esc(whenText(it)) + "</small>" : "") + "</p></li>";
        }).join("") + "</ol></article>";
    }).join("");
    const st = (M && M.settings) || {};
    $("rules-list").innerHTML = (D.rules || []).map((r) => "<li>" + esc(T(r).replace("{start}", st.start || "08:00").replace("{end}", st.end || "13:00").replace(/\{cpTime\}/g, st.cpTime || "23:59")).replace(/`([^`]+)`/g, "<code>$1</code>").replace(/(individual\/|\bmain\b)(?![^<]*<\/code>)/g, "<code>$1</code>") + "</li>").join("");
  }

  function openHash(scroll) {
    const el = location.hash && document.getElementById(location.hash.slice(1));
    if (!el) return;
    const d = el.querySelector && el.querySelector("details.brief");
    if (d) d.open = true;
    if (scroll) el.scrollIntoView();
  }

  function render() {
    $("updated").textContent = T("ฉบับ ", "Version ") + D.meta.version + T(" · ปรับปรุง ", " · updated ") + T(D.meta.updated);
    if (!data) { renderBooks(); return; }
    M = X.model(data, X.now());
    $("content").hidden = false;
    renderNow(); renderSoon(); renderTimeline(); renderBooks();
    const t = X.sourceText(M, source);
    $("src").textContent = t.text;
  }

  document.querySelectorAll(".filters button").forEach((b) => b.addEventListener("click", () => {
    filter = b.dataset.f;
    document.querySelectorAll(".filters button").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    applyFilter();
  }));
  $("hide-past").addEventListener("change", applyFilter);
  $("timeline").addEventListener("click", (e) => {
    const b = e.target.closest("button[data-copy-class]");
    if (!b || !M) return;
    const site = location.href.split("#")[0].split("?")[0];
    X.copyText(X.classText(M, M.byId[b.dataset.copyClass], site)).then(() => { b.textContent = T("คัดลอกแล้ว", "Copied"); }, () => { b.textContent = T("คัดลอกไม่ได้ ลองอีกครั้ง", "Copy failed, try again"); });
    setTimeout(() => { b.textContent = T("คัดลอกข้อความประกาศงาน", "Copy announcement text"); }, 2500);
  });
  window.addEventListener("hashchange", () => openHash(true));
  $("print").addEventListener("click", () => window.print());
  $("ics").addEventListener("click", () => { if (M) X.download("ENGSE206-SEC" + M.sec + "-2-2569.ics", X.ics(M)); });

  X.load(sec, (d, s) => {
    if (!d) { $("src").textContent = T("ยังโหลดกำหนดการไม่ได้ ลองเปิดหน้านี้ใหม่อีกครั้ง", "Could not load the schedule. Try reloading the page."); render(); return; }
    data = d; source = s; render();
    openHash(!scrolled); scrolled = true;
  });
  I.on(() => { render(); openHash(false); });
});
