/*
 * ENGSE206 · สคริปต์ของหน้าหลัก (index.html)
 * วาดแผนรายครั้งจาก plan.js แล้วเติมวันเรียน ป้ายครั้งถัดไป และลิงก์สื่อจากกำหนดการ (schedule.js)
 * แท็บ 3 หน้า: ภาพรวม · แผนรายครั้ง · ผลงานและคะแนน · ลิงก์ #plan #work #w03 #w04 #project #stage-srs ใช้ได้
 * จำแท็บล่าสุดไว้ในเครื่อง (engse206.tab) · ครั้งแรกเปิดภาพรวม
 */
document.addEventListener("DOMContentLoaded", () => {
  "use strict";
  const D = window.ENGSE206, P = D && D.plan, X = window.ENGSE206Schedule, I = window.ENGSE206I18n;
  if (!P || !X || !I) return;
  const T = X.T, esc = X.esc, $ = (id) => document.getElementById(id);
  const sec = X.getSec();
  let data = null, source = "";
  const phaseOf = {};
  P.phases.forEach((ph) => ph.ids.forEach((id) => { phaseOf[id] = ph; }));
  const color = (id) => "var(--" + ((phaseOf[id] || {}).c || "req") + ")";

  /* ---------- ส่วนที่ไม่ขึ้นกับวัน */
  function renderStatic() {
    $("lead").textContent = T(P.summary);
    $("updated").textContent = T("ฉบับ ", "Version ") + D.meta.version + T(" · ปรับปรุง ", " · updated ") + T(D.meta.updated);
    $("ruler").innerHTML = P.week.map((w, i) =>
      '<div class="beat" style="--c:' + ["var(--req)", "var(--des)", "var(--gold)"][i] + '"><b>' + w.h + "<small>" + T("ชม.", "h") + "</small></b><strong>" + esc(T(w.k)) + "</strong><span>" + esc(T(w.d)) + "</span><em>" + esc(T(w.where)) + "</em></div>").join("");

    $("phases").innerHTML = P.phases.map((ph) =>
      '<div class="phase" id="plan-' + ph.id + '" style="--c:var(--' + ph.c + ')"><div class="phase-head"><span class="phase-tag">' + esc(T(ph.name)) + "</span><h3>" + esc(T(ph.title)) + "<small>" + esc(T(ph.sub)) + "</small></h3><p>" + esc(T(ph.d)) + '</p></div><div class="meetings">' +
      ph.ids.map(card).join("") + "</div></div>").join("");
    $("cal-legend").innerHTML = P.phases.map((ph) => '<span style="--c:var(--' + ph.c + ')">' + esc(T(ph.title)) + "</span>").join("") +
      '<span style="--c:#d9d6c8">' + esc(T("งดเรียน", "No class")) + "</span>";

    $("book-list").innerHTML = P.books.map((b) => {
      const c = b.id === "SRS" ? "var(--req)" : "var(--des)";
      return '<article class="book" style="--c:' + c + '"><div class="book-head"><h3>' + esc(T(b.t)) + "</h3><span>" + esc(b.a) + " · <b>" + b.pts + "</b> " + esc(T("คะแนน", "pts")) + " · " + esc(T(b.due)) + '</span></div><ol class="parts">' +
        b.parts.map((p) => '<li><code>' + esc(p.id) + "</code><p>" + esc(T(p.t)) + '</p><span class="span-bar" aria-hidden="true"><i style="left:' + ((p.from - 1) / 12 * 100) + "%;width:" + ((p.to - p.from + 1) / 12 * 100) + '%"></i></span><span class="span-cap">' +
          esc(T("ครั้งที่ ", "Class ") + (p.from === p.to ? p.from : p.from + "–" + p.to)) + "</span></li>").join("") + "</ol></article>";
    }).join("");

    $("score-bar").innerHTML = P.assess.map((a) => '<div class="' + (a.scope === "ทีม" ? "team" : "ind" + (a.id === "A3" || a.id === "A4" ? " exam" : "")) + '" style="flex:' + a.pts + '">' + a.id + "<small>" + a.pts + "</small></div>").join("");
    $("assess-table").innerHTML = "<thead><tr><th>" + [T("รหัส", "Code"), T("งาน", "Task"), T("ประเภท", "Type"), T("เมื่อไร", "When"), "CLO", T("คะแนน", "Points")].map(esc).join("</th><th>") + "</th></tr></thead><tbody>" +
      P.assess.map((a) => '<tr><td class="n">' + a.id + "</td><td>" + esc(T(a.t)) + '</td><td><span class="scope-tag ' + (a.scope === "ทีม" ? "team" : "ind") + '">' + esc(X.scopeLabel(a.scope === "ทีม" ? "ทีม" : "เดี่ยว")) + "</span></td><td>" + esc(T(a.when)) + "</td><td>" + esc(a.clo) + '</td><td class="pt">' + a.pts + "</td></tr>").join("") + "</tbody>";
    $("grades").textContent = T("เกรด: ", "Grades: ") + P.grades + T(" · วันสอบตามประกาศมหาวิทยาลัย · เวลาเรียนอย่างน้อย 80%", " · exam dates follow the university timetable · at least 80% attendance");
    $("clo-list").innerHTML = P.clo.map((c) => "<li><b>CLO" + c.n + "</b><span>" + esc(T(c.t)) + "<small>" + c.by.map((a) => "<i>" + a + "</i>").join("") + "</small></span></li>").join("");
    $("rules").innerHTML = P.rules.map((r) => "<li><strong>" + esc(T(r.t)) + "</strong>" + esc(T(r.d)) + "</li>").join("");

    const tpl = D.course.template;
    const tl = $("tpl-link");
    if (tpl && tpl.ready) { tl.classList.remove("off"); tl.href = "https://github.com/" + tpl.repo; tl.querySelector("span").textContent = tpl.repo; }
  }

  function card(id) {
    const m = P.meetings[id], c = color(id);
    if (!m) return "";
    if (m.off) {
      return '<div class="meeting off" id="' + id.toLowerCase() + '" style="--c:' + c + '"><div class="m-row"><span class="m-no">–</span>' +
        '<span class="m-top"><span class="m-date" data-date="' + id + '"></span><span class="badge off">' + esc(T("งดเรียน", "No class")) + "</span></span>" +
        '<span class="m-head"><h4>' + esc(T(m.title)) + "</h4></span></div></div>";
    }
    const codes = '<span class="m-codes">' + m.units.map((u) => "<span>" + esc(u) + "</span>").join("") + "</span>";
    const kv = '<dl class="kv">' +
      (m.lab ? "<dt>" + esc(m.exam ? T("ขอบเขต", "Scope") : T("ในห้อง", "In class")) + "</dt><dd>" + esc(T(m.lab)) + "</dd>" : "") +
      (m.self ? "<dt>" + esc(T("หลังเรียน", "After class")) + "</dt><dd>" + esc(T(m.self)) + "</dd>" : "") +
      (m.evidence ? "<dt>" + esc(T("หลักฐาน", "Evidence")) + "</dt><dd>" + esc(T(m.evidence)) + "</dd>" : "") + "</dl>";
    return '<details class="meeting' + (m.exam ? " exam" : "") + '" id="' + id.toLowerCase() + '" style="--c:' + c + '">' +
      '<summary><span class="m-no">' + (m.exam ? '<small>' + esc(T("สอบ", "Exam")) + "</small>A4" : "<small>" + esc(T("ครั้งที่", "Class")) + "</small>" + m.no) + "</span>" +
      '<span class="m-top">' + codes + '<span class="m-date" data-date="' + id + '"></span><span class="badge" data-badge="' + id + '" hidden></span></span>' +
      '<span class="m-head"><h4>' + esc(T(m.title)) + '</h4><span class="clos">' + (m.clo || []).map((n) => '<span class="clo">CLO' + n + "</span>").join("") + "</span></span>" +
      (m.lab ? '<span class="m-teaser"><b>' + esc(m.exam ? T("ขอบเขต", "Scope") : T("ในห้อง", "In class")) + "</b>" + esc(T(m.lab)) + "</span>" : "") +
      '<span class="chev" aria-hidden="true"></span></summary>' +
      '<div class="m-body"><div class="m-main"><ul>' + m.topics.map((t) => "<li>" + esc(T(t)) + "</li>").join("") + "</ul>" + kv +
      (m.note ? '<p class="m-note">' + esc(T(m.note)) + "</p>" : "") + "</div>" +
      '<div class="m-side" data-links="' + id + '"></div></div></details>';
  }

  /* ---------- ส่วนที่ขึ้นกับกำหนดการ */
  const KIND_LABEL = { slides: { th: "สไลด์", en: "Slides" }, notes: { th: "เอกสาร", en: "Notes" }, lab: { th: "ใบงานและกิจกรรม", en: "Activity" } };
  function linksHtml(M, s) {
    const m = P.meetings[s.id];
    if (!m || m.off) return "";
    const mats = X.materials(M.data, m.units.filter((u) => /^W\d\d$/.test(u)));
    const two = m.units.filter((u) => /^W/.test(u)).length > 1;
    const lab = (x) => esc(x.kind === "link" ? T(x.label) : T(KIND_LABEL[x.kind])) + (two ? " " + x.unit : "");
    /* หมวดของลิงก์: notes slides = อ่านและทบทวน · lab = ปฏิบัติในห้อง · links ตาม g (read lab home guide) */
    const grp = (x) => (x.kind === "link" ? x.g : x.kind === "lab" ? "lab" : "read");
    const ext = (h) => (/^https?:/.test(h) ? ' target="_blank" rel="noopener"' : "");
    const list = (g) => mats.filter((x) => grp(x) === g).map((x, i) => '<a' + (i === 0 && g !== "guide" ? ' class="main"' : "") + ' href="' + esc(x.href) + '"' + ext(x.href) + ">" + lab(x) + " →</a>").join("");
    const read = list("read"), labs = list("lab"), homeL = list("home"), guide = list("guide");
    const nHw = M.items.filter((it) => it.homework && it.assignedSess === s).length;
    const nDue = M.items.filter((it) => it.sess === s).length;
    const home = (nHw ? '<a class="main" href="deliverables.html#after-' + s.id.toLowerCase() + '">' + esc(T("งานหลังเรียน " + nHw + " ชิ้น", nHw + " after-class task" + (nHw > 1 ? "s" : ""))) + " →</a>" : "") +
      (nDue ? '<a href="deliverables.html#g-' + s.id.toLowerCase() + '">' + esc(T("งานที่ผูกกับครั้งนี้ " + nDue + " ชิ้น", nDue + " task" + (nDue > 1 ? "s" : "") + " for this class")) + " →</a>" : "");
    let html = "";
    if (read) html += '<div class="lgroup"><p>' + esc(T("อ่านและทบทวน", "Read and review")) + "</p><div>" + read + "</div></div>";
    if (labs) html += '<div class="lgroup"><p>' + esc(T("ปฏิบัติในห้อง", "In class")) + "</p><div>" + labs + "</div></div>";
    if (!read && !labs && !m.exam) html += '<p class="pending">' + esc(T("เอกสาร สไลด์ และใบงานขึ้นที่นี่ก่อนคาบ", "Notes, slides and activities appear here before class")) + "</p>";
    if (homeL || home) html += '<div class="lgroup"><p>' + esc(T("งานหลังเรียน", "After class")) + "</p><div>" + homeL.replace(' class="main"', "") + home + "</div></div>";
    if (guide) html += '<div class="lgroup"><p>' + esc(T("คู่มือ", "Guides")) + "</p><div>" + guide + "</div></div>";
    return html;
  }

  /* ---------- โหมดตามลำดับในห้อง (flow ใน materials.js) · จำโหมดไว้ในเครื่อง และจำแถวที่เปิดล่าสุดของแท็บนี้ */
  const MODE = "engse206.mode", LAST = "engse206.flow.last";
  const getMode = () => { try { return localStorage.getItem(MODE) === "type" ? "type" : "flow"; } catch { return "flow"; } };
  const getLast = () => { try { return sessionStorage.getItem(LAST) || ""; } catch { return ""; } };
  function flowOf(M, s) {
    const m = P.meetings[s.id], all = window.engse206Materials || {};
    const u = m && !m.off && m.units.find((x) => all[x] && all[x].flow);
    return u && X.matOpen(M.data, u) ? all[u].flow : null;
  }
  function flowHtml(M, s, flow) {
    const KIND = { L: T("ฟัง", "Listen"), P: T("ลงมือทำ", "Do"), B: T("พัก", "Break") }, last = getLast();
    const link = (l) => {
      const h = X.safeLink(String(l.href || "").replace(/^\.\//, ""));
      return h ? '<a href="' + esc(h) + '"' + (/^https?:/.test(h) ? ' target="_blank" rel="noopener"' : "") + ">" + esc(T(l)) + "</a>" : "";
    };
    const group = (cls, name, arr) => (arr && arr.length ? '<div class="f-open ' + cls + '"><span>' + esc(name) + "</span>" + arr.map(link).join(cls === "scr" ? '<i aria-hidden="true">›</i>' : "") + "</div>" : "");
    let n = 0, html = '<p class="f-lead">' + esc(T("ทำจากบนลงล่าง อาจารย์และนักศึกษาใช้ลำดับเดียวกัน กดปุ่มแล้วเปิดตรงหน้านั้น จบแล้วกด “↩ ลำดับ” ใต้สไลด์เพื่อกลับมา · ปุ่ม “อ่าน” ไว้ทบทวน ไม่ต้องอ่านให้จบในห้อง", "Work from top to bottom; instructor and students follow the same order. Each button opens at the right page. Use “↩ ลำดับ” under the slides to come back. Notes are for review, not required reading in class.")) + "</p><ol class=\"seq-list\">";
    flow.forEach((f) => {
      if (f.part) { html += '<li class="f-part">' + esc(T(f.part)) + "</li>"; return; }
      if (f.k !== "B") n += 1;
      const id = s.id.toLowerCase() + "-" + n;
      html += '<li class="f-row k-' + f.k + (f.k !== "B" && last === id ? " last" : "") + '"' + (f.k !== "B" ? ' data-flow="' + id + '"' : "") + '><span class="f-no">' + (f.k === "B" ? "" : n) + '</span><div class="f-t"><span class="f-k">' + esc(KIND[f.k]) + "</span><b>" + esc(T(f.t)) + '</b><span class="f-m">' + esc(f.m) + " " + esc(T("นาที", "min")) + "</span>" + (f.n ? "<small>" + esc(T(f.n)) + "</small>" : "") + "</div>" +
        '<div class="f-links">' + group("scr", T("ขึ้นจอ", "Screen"), f.s) + group("stu", T("นักศึกษาเปิด", "Students"), f.u) + "</div></li>";
    });
    return html + "</ol>";
  }
  /** วาดปุ่มเลือกโหมดและลำดับลงในการ์ด · ครั้งที่ไม่มี flow แสดงแบบแยกตามชนิดอย่างเดียว */
  function paintFlow(M, s, cardEl) {
    const body = cardEl.querySelector(".m-body"), flow = body && flowOf(M, s);
    if (!body) return;
    let box = cardEl.querySelector(".m-flow"), sw = cardEl.querySelector(".m-mode");
    if (!flow) { if (box) box.remove(); if (sw) sw.remove(); cardEl.classList.remove("by-flow"); return; }
    if (!sw) { body.insertAdjacentHTML("beforebegin", '<div class="m-mode" role="group"></div><div class="m-flow"></div>'); box = cardEl.querySelector(".m-flow"); sw = cardEl.querySelector(".m-mode"); }
    const mode = getMode();
    sw.setAttribute("aria-label", T("วิธีเรียงสื่อ", "How materials are arranged"));
    sw.innerHTML = [["flow", T("ตามลำดับในห้อง", "In class order")], ["type", T("แยกตามชนิด", "By type")]].map((x) => '<button type="button" data-mode="' + x[0] + '" aria-pressed="' + (mode === x[0]) + '">' + esc(x[1]) + "</button>").join("");
    box.innerHTML = flowHtml(M, s, flow);
    cardEl.classList.toggle("by-flow", mode === "flow");
  }
  $("phases").addEventListener("click", (e) => {
    const b = e.target.closest("[data-mode]");
    if (b) {
      const m = b.getAttribute("data-mode"), top = b.getBoundingClientRect().top;
      try { localStorage.setItem(MODE, m); } catch { /* โหมดส่วนตัว */ }
      document.querySelectorAll(".m-mode button").forEach((x) => x.setAttribute("aria-pressed", String(x.getAttribute("data-mode") === m)));
      document.querySelectorAll(".m-mode").forEach((x) => x.parentNode.classList.toggle("by-flow", m === "flow"));
      window.scrollBy(0, b.getBoundingClientRect().top - top);
      return;
    }
    const row = e.target.closest(".f-links a") && e.target.closest("[data-flow]");
    if (!row) return;
    try { sessionStorage.setItem(LAST, row.getAttribute("data-flow")); } catch { /* โหมดส่วนตัว */ }
    document.querySelectorAll(".f-row.last").forEach((x) => x.classList.remove("last"));
    row.classList.add("last");
  });
  /** กลับจากสไลด์มาที่การ์ดเดิม: เลื่อนไปแถวที่เปิดล่าสุด */
  let backed = false;
  function backToRow() {
    if (backed) return;
    const row = document.querySelector("details[open].by-flow .f-row.last"), h = location.hash.slice(1).toUpperCase();
    if (!row || !P.units[h] || row.closest("details").id !== P.units[h].toLowerCase()) return;
    backed = true;
    row.scrollIntoView({ block: "center" });
  }

  /** สองครั้งในวันเดียวกัน: ต่อท้าย "เช้า" หรือ "บ่าย" */
  function half(M, s) {
    if (!s.timed || !M.sessions.some((x) => x !== s && !x.off && x.date === s.date)) return "";
    return " " + (parseInt(X.time(M, s.start), 10) < 12 ? T("เช้า", "am") : T("บ่าย", "pm"));
  }

  function paint() {
    if (!data) return;
    const M = X.model(data, X.now()), info = X.secInfo(sec) || {};
    const target = M.current || M.next;
    $("plan-sec").innerHTML = "<b>" + esc(info.label || "SEC") + "</b> · " + esc(T("วัน", "") + T(info.day || "")) + " " + esc(info.time || "") + " · " + esc(info.room || "");

    M.sessions.forEach((s) => {
      const el = document.querySelector('[data-date="' + s.id + '"]');
      if (el) el.textContent = s.start ? X.shortDate(M, s.start) + half(M, s) + (s.online ? " · " + T("ออนไลน์", "online") : "") : (s.exam ? T("8–21 มี.ค.", "8–21 Mar") : "");
      const badge = document.querySelector('[data-badge="' + s.id + '"]'), cardEl = $(s.id.toLowerCase());
      if (!cardEl) return;
      cardEl.classList.remove("is-next", "is-done");
      let b = "", cls = "";
      if (M.current === s) { b = T("กำลังเรียน", "In class now"); cls = "now"; }
      else if (target === s) { b = T("ครั้งถัดไป", "Next class"); cls = "next"; }
      else if (s.end && s.end <= M.t && !s.off) { b = T("เรียนแล้ว", "Done"); cls = "done"; }
      if (badge) { badge.hidden = !b; badge.textContent = b; badge.className = "badge " + cls; }
      if (cls === "next" || cls === "now") cardEl.classList.add("is-next");
      if (cls === "done") cardEl.classList.add("is-done");
      const side = cardEl.querySelector("[data-links]");
      if (side) side.innerHTML = linksHtml(M, s);
      paintFlow(M, s, cardEl);
    });

    $("cal").innerHTML = M.sessions.map((s) => {
      const cls = [s.off ? "off" : "", s.exam ? "exam" : "", target === s ? "next" : "", s.end && s.end <= M.t && !s.off && target !== s ? "done" : ""].filter(Boolean).join(" ");
      const n = s.off ? "–" : s.exam ? T("สอบ", "Exam") : s.no;
      const d = s.start ? X.dayMonth(M, s.start) + half(M, s) : T("8–21 มี.ค.", "8–21 Mar");
      const u = s.off ? T("งด", "Off") : X.sessCodes(s);
      return '<a class="' + cls + '" href="#' + s.id.toLowerCase() + '" style="--c:' + color(s.id) + '" title="' + esc(X.sessName(s) + " · " + X.sessTopic(s)) + '"><span class="n">' + esc(n) + '</span><span class="d">' + esc(d) + '</span><span class="u">' + esc(u) + "</span></a>";
    }).join("");

    renderNow(M);
    const pill = $("tab-plan-pill");
    if (target && target.no) { pill.hidden = false; pill.textContent = X.sessCodes(target); pill.title = T("ครั้งถัดไป", "Next class"); } else pill.hidden = true;
    autoOpen(target && target.id);
  }

  function renderNow(M) {
    const s = M.current || M.next;
    let cell1;
    if (s) {
      const p = X.place(s), cd = M.current ? { text: T("กำลังเรียน", "In class now"), level: "now" } : s.start ? X.countdown(M, { dueDate: s.start }) : null;
      cell1 = '<div class="now-cell"><p class="now-lbl">' + esc(M.current ? T("กำลังเรียน", "In class now") : T("ครั้งถัดไป", "Next class")) + '</p><div class="now-main"><a href="#' + s.id.toLowerCase() + '">' +
        '<span class="now-no">' + esc(X.sessName(s)) + ' <span class="codes">' + esc(X.sessCodes(s)) + '</span></span><span class="now-title">' + esc(X.sessTopic(s)) + "</span></a>" +
        '<span class="now-when">' + esc(X.sessWhen(M, s)) + (p.text ? " · " + esc(p.text) : "") + (cd && cd.text ? ' · <span class="cd ' + cd.level + '">' + esc(cd.text) + "</span>" : "") + "</span>" +
        (s.note ? '<span class="now-when">' + esc(s.note) + "</span>" : "") + "</div></div>";
    } else {
      cell1 = '<div class="now-cell quiet"><p class="now-lbl">' + esc(T("ครั้งถัดไป", "Next class")) + '</p><div class="now-main"><span class="now-title">' + esc(T("จบการเรียนในห้องแล้ว", "Classes have finished")) + "</span></div></div>";
    }
    const up = M.upcoming.slice(0, 3);
    const cell2 = '<div class="now-cell"><p class="now-lbl">' + esc(T("ใกล้ครบกำหนด", "Due soon")) + '</p><ul class="due-list">' + (up.length ? up.map((it) => {
      const c = X.countdown(M, it);
      return '<li><a href="deliverables.html#item-' + esc(it.id) + '"><b>' + esc(it.id) + '</b><span class="t">' + esc(X.itemTitle(it)) + "</span></a>" + (c.text ? '<span class="cd ' + c.level + '">' + esc(c.text) + "</span>" : "") + "</li>";
    }).join("") : '<li class="none">' + esc(T("ไม่มีงานค้าง", "Nothing due")) + "</li>") + "</ul></div>";
    const st = X.sourceText(M, source);
    const cell3 = '<div class="now-cell quiet shortcut"><p class="now-lbl">' + esc(T("ทางลัด", "Shortcuts")) + '</p><div class="quick-links">' +
      '<a href="deliverables.html">' + esc(T("สิ่งที่ต้องส่งทั้งหมด", "All deliverables")) + " <span>→</span></a>" +
      '<a href="register.html">' + esc(T("ลงทะเบียนทีม", "Team sign-up")) + " <span>→</span></a>" +
      '<a href="#plan">' + esc(T("แผนรายครั้ง", "Class plan")) + " <span>→</span></a></div>" +
      '<p class="src">' + esc(st.text) + "</p></div>";
    $("now").innerHTML = cell1 + cell2 + cell3;
  }

  /* การ์ดที่เปิดเองตามเวลา: ครั้งที่กำลังเรียนหรือครั้งถัดไป · การ์ดที่ผู้ใช้กดเองแล้วไม่เปลี่ยนตาม */
  const cards = () => Array.from(document.querySelectorAll("details.meeting"));
  const touched = new Set();
  let autoId = null;
  function autoOpen(id) {
    autoId = id || autoId;
    const key = autoId ? autoId.toLowerCase() : "";
    cards().forEach((d) => { if (!touched.has(d.id)) d.open = d.id === key; });
  }
  $("phases").addEventListener("click", (e) => { const sm = e.target.closest("details.meeting > summary"); if (sm) touched.add(sm.parentNode.id); });
  document.querySelectorAll("[data-all]").forEach((b) => b.addEventListener("click", () => {
    const open = b.getAttribute("data-all") === "open";
    cards().forEach((d) => { d.open = open; touched.add(d.id); });
  }));
  window.addEventListener("beforeprint", () => cards().forEach((d) => { d.dataset.was = d.open ? "1" : ""; d.open = true; }));
  window.addEventListener("afterprint", () => cards().forEach((d) => { d.open = d.dataset.was === "1"; }));

  /* ---------- ตามรอยเคส */
  const stageBtns = Array.from(document.querySelectorAll("[data-stage]"));
  const stagePanels = Array.from(document.querySelectorAll("[data-stage-panel]"));
  function selectStage(st) {
    stagePanels.forEach((p) => { p.hidden = p.dataset.stagePanel !== st; });
    stageBtns.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.stage === st)));
  }
  document.querySelector("[data-stage-controls]").hidden = false;
  stageBtns.forEach((b) => b.addEventListener("click", () => selectStage(b.dataset.stage)));
  selectStage(stageBtns[0].dataset.stage);

  /* ---------- แท็บ */
  const TABS = ["overview", "plan", "work"], KEY = "engse206.tab";
  const btn = {}, panel = {};
  TABS.forEach((k) => { btn[k] = $("tab-" + k); panel[k] = $("panel-" + k); });
  const bar = document.querySelector(".tabbar");
  const measure = () => document.documentElement.style.setProperty("--stick", (bar ? bar.offsetHeight : 0) + "px");
  measure();
  window.addEventListener("resize", measure);
  function here(a) {
    let u;
    try { u = new URL(a.href, location.href); } catch { return null; }
    const norm = (x) => x.replace(/index\.html$/, "");
    return u.origin === location.origin && norm(u.pathname) === norm(location.pathname) ? u : null;
  }
  function show(k) {
    if (!panel[k]) k = "overview";
    TABS.forEach((x) => { const on = x === k; btn[x].setAttribute("aria-selected", String(on)); btn[x].tabIndex = on ? 0 : -1; panel[x].hidden = !on; });
    try { localStorage.setItem(KEY, k); } catch { /* โหมดส่วนตัว */ }
    document.querySelectorAll(".site-nav a").forEach((a) => {
      const u = here(a), t = u && u.hash ? document.getElementById(u.hash.slice(1)) : null, p = t && t.closest(".panel");
      if (p && p === panel[k]) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
    });
    return k;
  }
  function toTop() {
    const y = bar.getBoundingClientRect().top + window.pageYOffset;
    if (window.pageYOffset > y + 1) window.scrollTo(0, y);
  }
  /** ไป #แท็บ หรือ #ส่วนใดในหน้า · #w04 ไปการ์ดของครั้งที่มี W04 */
  function go(hash) {
    let id = String(hash || "").replace(/^#/, "");
    try { id = decodeURIComponent(id); } catch { /* ใช้ตามเดิม */ }
    if (TABS.indexOf(id) >= 0) { show(id); const y = bar.getBoundingClientRect().top + window.pageYOffset; window.scrollTo(0, y); return true; }
    const unit = /^w\d\d$/i.test(id) && P.units[id.toUpperCase()];
    if (unit) id = unit.toLowerCase();
    if (/^stage-/.test(id) && document.getElementById(id)) { selectStage(id.replace("stage-", "")); id = "project"; }
    const el = id ? document.getElementById(id) : null, p = el && el.closest(".panel");
    if (!p) return false;
    show(p.id.replace("panel-", ""));
    if (el.tagName === "DETAILS") { el.open = true; touched.add(el.id); }
    el.scrollIntoView({ block: "start" });
    return true;
  }
  TABS.forEach((k, i) => {
    btn[k].addEventListener("click", () => { show(k); toTop(); try { history.replaceState(null, "", "#" + k); } catch { /* file:// */ } });
    btn[k].addEventListener("keydown", (ev) => {
      const j = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: TABS.length - 1 }[ev.key];
      if (j === undefined) return;
      ev.preventDefault();
      const n = TABS[(j + TABS.length) % TABS.length];
      btn[n].click(); btn[n].focus();
    });
  });
  document.addEventListener("click", (ev) => {
    if (ev.defaultPrevented || ev.button !== 0 || ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.altKey) return;
    const a = ev.target.closest && ev.target.closest("a[href]");
    if (!a || a.target || a.hasAttribute("download")) return;
    const u = here(a);
    if (!u) return;
    const h = u.hash;
    if (h === "#main") return;
    if (!h || h === "#") { ev.preventDefault(); window.scrollTo(0, 0); return; }
    if (go(h)) { ev.preventDefault(); try { history.replaceState(null, "", location.pathname + location.search + h); } catch { /* file:// */ } }
  });
  window.addEventListener("hashchange", () => go(location.hash));

  /* ---------- เริ่ม */
  renderStatic();
  X.load(sec, (d, s) => { if (!d) return; data = d; source = s; paint(); });
  I.on(() => {
    const open = new Set(cards().filter((d) => d.open).map((d) => d.id));
    renderStatic(); paint();
    cards().forEach((d) => { d.open = open.has(d.id); });
  });
  let stored = null;
  try { stored = localStorage.getItem(KEY); } catch { stored = null; }
  if (!(location.hash && go(location.hash))) show(TABS.indexOf(stored) >= 0 ? stored : "overview");
  window.addEventListener("load", () => { measure(); if (location.hash) go(location.hash); backToRow(); });
});
