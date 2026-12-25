/*
 * ENGSE206 · กำหนดการและสิ่งที่ต้องส่ง (ใช้ร่วมกันทุกหน้าของรายวิชา) · ปรับจาก engse207/schedule.js
 *
 * ที่มาของข้อมูล:
 *   1. เว็บแอปของชีตผู้สอน (แท็บ "กำหนดการ") ตาม secs[n].scheduleUrl ใน data.js
 *   2. ข้อมูลที่โหลดได้ครั้งล่าสุดในเครื่องนี้ (localStorage "engse206.schedule.v1.S<n>")
 *   3. ข้อมูลสำรองใน schedule-data.js (window.ENGSE206_SCHEDULE.S1)
 * แสดงข้อมูลที่มีในเครื่องก่อน แล้วอัปเดตเมื่อเว็บแอปตอบกลับ
 * ข้อความวันเวลาเป็นภาษาไทยหรืออังกฤษตามภาษาที่เลือก (i18n.js)
 *
 * รหัสคาบ: id = รหัสหน่วยแรกของครั้งนั้น (W01–W15) · label = รหัสหน่วยทั้งหมด เช่น "W03+W04"
 * ทดสอบวันอื่น: เติม ?now=2027-01-07T10:00 ท้าย URL (เวลาไทย)
 */
(() => {
  "use strict";
  const KEY = "engse206.schedule.v1.";
  const DAY = 864e5;
  const I = () => window.ENGSE206I18n;
  const T = (a, b) => (I() ? I().T(a, b) : (a && typeof a === "object" ? a.th : a));
  const en = () => !!I() && I().lang() === "en";
  const DAYS = { th: ["อา.", "จ.", "อ.", "พ.", "พฤ.", "ศ.", "ส."], en: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"] };
  const DAYS_LONG = { th: ["อาทิตย์", "จันทร์", "อังคาร", "พุธ", "พฤหัสบดี", "ศุกร์", "เสาร์"], en: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"] };
  const MONTHS = { th: ["ม.ค.", "ก.พ.", "มี.ค.", "เม.ย.", "พ.ค.", "มิ.ย.", "ก.ค.", "ส.ค.", "ก.ย.", "ต.ค.", "พ.ย.", "ธ.ค."], en: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"] };
  const KIND = {
    "ก่อนคาบ": { th: "ส่งก่อนคาบ", en: "Before class", cls: "k-pre" },
    "ในคาบ": { th: "ทำในคาบ", en: "In class", cls: "k-in" },
    "จุดตรวจ": { th: "จุดตรวจ", en: "Checkpoint", cls: "k-cp" },
    "สอบ": { th: "สอบ", en: "Exam", cls: "k-exam" },
    "ประเมินเพื่อน": { th: "ประเมินเพื่อน", en: "Peer review", cls: "k-peer" },
    "ต่อเนื่อง": { th: "งานต่อเนื่อง", en: "Ongoing", cls: "k-cont" },
    "ทุกคาบ": { th: "ทุกคาบ", en: "Every class", cls: "k-all" }
  };
  const SCOPE = { "กลุ่ม": { th: "งานกลุ่ม", en: "Team" }, "เดี่ยว": { th: "งานเดี่ยว", en: "Individual" }, "ทีม": { th: "ทีม", en: "Team" } };

  const D = () => window.ENGSE206 || {};
  const P = () => D().plan || {};
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const valid = (d) => !!(d && d.ok && Array.isArray(d.sessions) && Array.isArray(d.items));
  const offsetMin = (s) => { const m = /^([+-])(\d{2}):?(\d{2})$/.exec(s || "+07:00"); return m ? (m[1] === "-" ? -1 : 1) * (Number(m[2]) * 60 + Number(m[3])) : 420; };

  /** เวลา "ตอนนี้" (หรือค่าจาก ?now= สำหรับทดสอบ) */
  function now() {
    const m = /[?&]now=(\d{4}-\d{2}-\d{2})(?:T(\d{2}:\d{2}))?/.exec(location.search);
    if (m) { const d = new Date(m[1] + "T" + (m[2] || "12:00") + ":00+07:00"); if (!isNaN(d)) return d; }
    return new Date();
  }

  /* ---------- กลุ่มเรียน (ตอนนี้มี SEC เดียว ไม่มีตัวเลือก) */
  function secInfo(n) { return (D().secs || {})[String(n)] || null; }
  function getSec() {
    const m = /[?&]sec=(\d)/.exec(location.search);
    if (m && secInfo(m[1])) return m[1];
    return Object.keys(D().secs || {})[0] || "1";
  }

  /** โหลดข้อมูล เรียก cb(data, source) หนึ่งหรือสองครั้ง · source: live | cache | fallback | none (+ "-offline" ถ้าเว็บแอปไม่ตอบ) */
  function load(sec, cb) {
    const conf = secInfo(sec) || {}, url = conf.scheduleUrl || "", key = KEY + "S" + sec;
    const fb = (window.ENGSE206_SCHEDULE || {})["S" + sec];
    let cached = null, first = null;
    try { cached = JSON.parse(localStorage.getItem(key) || "null"); } catch { cached = null; }
    if (url && cached && valid(cached.data) && (!valid(fb) || String(cached.data.updated) >= String(fb.updated))) first = { d: cached.data, s: "cache" };
    else if (valid(fb)) first = { d: fb, s: "fallback" };
    if (first) cb(first.d, first.s);
    if (!url || !window.fetch) { if (!first) cb(null, "none"); return; }
    const ctl = window.AbortController ? new AbortController() : null;
    const timer = setTimeout(() => { if (ctl) ctl.abort(); }, 9000);
    fetch(url, { cache: "no-store", credentials: "omit", signal: ctl ? ctl.signal : undefined })
      .then((r) => r.json())
      .then((d) => {
        clearTimeout(timer);
        if (!valid(d)) throw new Error("bad data");
        try { localStorage.setItem(key, JSON.stringify({ data: d, at: Date.now() })); } catch { /* โหมดส่วนตัว */ }
        cb(d, "live");
      })
      .catch(() => { clearTimeout(timer); cb(first ? first.d : null, first ? first.s + "-offline" : "none"); });
  }

  /** คาบที่มีหน่วยนี้ (W04 → แถว W03 ที่ label "W03+W04") */
  function sessOfUnit(data, code) {
    const ss = data && Array.isArray(data.sessions) ? data.sessions : [];
    return ss.find((s) => s.id === code) || ss.find((s) => String(s.label || "").split(/[+·,\s]+/).indexOf(code) >= 0) || null;
  }
  /** สื่อของหน่วยนี้เปิดแล้วหรือยัง ตามช่อง "เปิดสื่อ" ในชีต · ไม่พบ = เปิด (ซ่อนแค่ลิงก์ ไฟล์ที่ push แล้วยังเปิดได้ถ้ารู้ URL) */
  function matOpen(data, code) { const s = sessOfUnit(data, code); return s ? s.open !== false : true; }
  /** ลิงก์นี้เป็นสื่อของหน่วยไหน: slides/w01-*.html · handouts/w01-*.html · notes/w01.html → "W01" */
  function matOf(href) {
    const m = /(?:^|\/)(?:notes\/w(\d\d)(?:-[\w-]+)?\.html|(?:slides|handouts)\/w(\d\d)-[\w-]+\.html)/.exec(String(href || ""));
    return m ? "W" + (m[1] || m[2]) : "";
  }

  /** แปลงข้อมูลดิบเป็นโมเดลที่หน้าเว็บใช้ */
  function model(data, t) {
    const off = offsetMin(data.offset), offMs = off * 6e4;
    const at = (date, hm) => new Date(date + "T" + (hm || "00:00") + ":00" + (data.offset || "+07:00"));
    const meet = P().meetings || {};
    const sessions = data.sessions.map((s, i) => {
      const timed = !!(s.date && s.start);
      const start = s.date ? at(s.date, timed ? s.start : "00:00") : null;
      const end = s.date ? (timed && s.end ? at(s.date, s.end) : new Date(+at(s.date, "00:00") + DAY)) : null;
      const link = /^https:\/\/[^\s"'<>]+$/.test(s.link || "") ? s.link : "";
      const m = meet[s.id] || null;
      return Object.assign({}, s, { idx: i, start, end, timed, teach: /^W\d\d$/.test(s.id), link, meet: m, no: m && m.no ? m.no : null, cont: !!(m && m.cont),
        online: !!link || /ออนไลน์|online|teams|zoom|meet/i.test(s.room || ""),
        off: s.status === "งด", exam: s.status === "สอบ", pending: !s.date && s.status !== "งด" });
    });
    sessions.forEach((o) => { if (o.off && o.date) o.replacedBy = sessions.find((x) => !x.off && x.date === o.date) || null; });
    const byId = {};
    sessions.forEach((s) => { byId[s.id] = s; });
    const nextDatedAfter = (s) => { for (let i = s.idx + 1; i < sessions.length; i++) if (sessions[i].start && !sessions[i].off) return sessions[i]; return null; };
    const TK = (window.ENGSE206_TASKS && window.ENGSE206_TASKS.items) || {};
    const items = data.items.map((it, i) => {
      const due = it.due ? new Date(it.due) : null, s = byId[it.session] || null;
      const brief = TK[it.id] || null, asg = brief && brief.assigned ? byId[brief.assigned] || null : null;
      const dateOnly = it.kind === "สอบ" || (!!s && s.exam && !!due && !s.timed);
      const deadline = due ? (dateOnly ? new Date(+due + DAY) : due) : null;
      const pending = !due && !!s && s.pending && it.kind !== "ทุกคาบ";
      const after = pending ? nextDatedAfter(s) : null;
      return Object.assign({}, it, { idx: i, sess: s, dueDate: due, deadline, dateOnly, pending, brief, assignedSess: asg,
        homework: !!asg && it.kind !== "สอบ" && !(it.session === asg.id && it.kind === "ในคาบ"),
        past: deadline ? deadline <= t : false, key: due ? +due : after ? +after.start - 1 : Infinity,
        kindInfo: KIND[it.kind] || { th: it.kind || "งาน", en: it.kind || "Task", cls: "k-in" } });
    });
    const teach = sessions.filter((s) => s.teach && !s.off);
    /* W04 ที่แยกวันเป็นส่วนต่อของครั้งที่ 3 จึงไม่นับเป็นครั้งเพิ่ม */
    const count = teach.filter((s) => !s.cont), done = count.filter((s) => s.end && s.end <= t).length;
    const current = sessions.find((s) => s.start && !s.off && s.start <= t && t < s.end) || null;
    const dated = sessions.filter((s) => s.start && !s.off).sort((a, b) => a.start - b.start);
    const next = dated.find((s) => s.start > t) || null;
    const firstDay = dated.length ? dated[0].start : null, lastEnd = dated.length ? dated[dated.length - 1].end : null;
    const offSoon = sessions.filter((s) => s.off && !s.replacedBy && s.end && s.end > t && (!next || s.start < next.start));
    const pendingSess = sessions.filter((s) => s.pending && s.teach);
    const upcoming = items.filter((x) => x.kind !== "ทุกคาบ" && !x.past && (x.dueDate || x.pending)).sort((a, b) => a.key - b.key || a.idx - b.idx);
    return { data, t, offMs, sessions, byId, items, teachTotal: count.length, done, current, next,
      before: firstDay ? t < firstDay : false, after: lastEnd ? t >= lastEnd : false,
      offSoon, pendingSess, upcoming, settings: data.settings || {}, sec: String(data.sec || "") };
  }

  /* ---------- ชื่อที่แสดง */
  /** "ครั้งที่ 3" / "Class 3" · งด = "งดเรียน" · สอบ = ชื่อสอบ */
  function sessName(s) {
    if (!s) return "";
    if (s.off) return T("งดเรียน", "No class");
    if (s.exam) return s.meet ? T(s.meet.title) : s.topic;
    return s.no ? T("ครั้งที่ " + s.no + (s.cont ? " (ต่อ)" : ""), "Class " + s.no + (s.cont ? " (continued)" : "")) : s.label || s.id;
  }
  /** รหัสหน่วยของคาบ เช่น "W03+W04" */
  function sessCodes(s) { return s ? String(s.label || s.id).replace(/\s*\+\s*/g, "+") : ""; }
  function sessTopic(s) { return s && s.meet && s.meet.title ? T(s.meet.title) : s ? s.topic : ""; }
  function itemTitle(it) { return en() && it.brief && it.brief.en ? it.brief.en : it.title; }
  function kindLabel(it) { return T(it.kindInfo); }
  function scopeLabel(scope) { return SCOPE[scope] ? T(SCOPE[scope]) : scope || ""; }

  /* ---------- วันเวลา (คิดตามเขตเวลาของข้อมูล ไม่ขึ้นกับเครื่องผู้ชม) */
  function parts(M, d) {
    const x = new Date(+d + M.offMs);
    return { y: x.getUTCFullYear(), m: x.getUTCMonth(), d: x.getUTCDate(), w: x.getUTCDay(), h: x.getUTCHours(), mi: x.getUTCMinutes() };
  }
  const pad = (n) => (n < 10 ? "0" : "") + n;
  const L = () => (en() ? "en" : "th");
  function date(M, d, long) {
    const p = parts(M, d), l = L();
    return (long ? DAYS_LONG[l][p.w] : DAYS[l][p.w]) + " " + p.d + " " + MONTHS[l][p.m] + " " + (l === "en" ? p.y : p.y + 543);
  }
  function shortDate(M, d) { const p = parts(M, d), l = L(); return DAYS[l][p.w] + " " + p.d + " " + MONTHS[l][p.m]; }
  function dayMonth(M, d) { const p = parts(M, d), l = L(); return p.d + " " + MONTHS[l][p.m]; }
  function time(M, d) { const p = parts(M, d); return pad(p.h) + ":" + pad(p.mi); }
  const unit = () => (en() ? "" : " น.");
  function due(M, it, long) {
    if (it.pending) return it.sess && it.sess.exam ? T("ตามตารางสอบ", "Per exam timetable") : T("รอกำหนดวัน", "Date to be set");
    if (!it.dueDate) return it.kind === "ทุกคาบ" ? T("ทุกคาบตลอดภาค", "Every class") : T("ตามที่อาจารย์แจ้ง", "As announced");
    return (long ? date(M, it.dueDate) : shortDate(M, it.dueDate)) + (it.dateOnly ? "" : " " + time(M, it.dueDate) + unit());
  }
  function sessWhen(M, s) {
    if (!s) return "";
    if (s.pending) return s.exam ? T("ตามตารางสอบของมหาวิทยาลัย", "Per university exam timetable") : T("รอกำหนดวัน", "Date to be set");
    if (!s.start) return "";
    return date(M, s.start) + (s.timed ? " · " + time(M, s.start) + "–" + time(M, s.end) + unit() : "");
  }
  /** นับถอยหลังเป็นวันตามปฏิทิน: { text, level: hot | soon | later | past | wait } */
  function countdown(M, it) {
    if (it.pending) return { text: T("รอกำหนดวัน", "Date TBC"), level: "wait" };
    if (!it.dueDate) return { text: "", level: "later" };
    if (it.past) return { text: T("ครบกำหนดแล้ว", "Closed"), level: "past" };
    const dn = (d) => Math.floor((+d + M.offMs) / DAY);
    const n = dn(it.dueDate) - dn(M.t);
    if (n <= 0) return { text: it.dateOnly ? T("วันนี้", "Today") : T("วันนี้ " + time(M, it.dueDate) + " น.", "Today " + time(M, it.dueDate)), level: "hot" };
    if (n === 1) return { text: T("พรุ่งนี้", "Tomorrow"), level: "hot" };
    return { text: T("อีก " + n + " วัน", "In " + n + " days"), level: n <= 7 ? "soon" : "later" };
  }
  /** ที่เรียน: ห้อง หรือออนไลน์ พร้อมลิงก์ (ถ้ามี) */
  function place(s) {
    if (!s || s.off || s.exam) return { text: "", link: "", online: false };
    const room = s.online && /ออนไลน์/.test(s.room || "") ? T("ออนไลน์", "Online") : s.room || "";
    return { text: room, link: s.link, online: s.online };
  }
  function nextAfter(M, s) {
    const later = M.sessions.filter((x) => !x.off && x.idx > s.idx);
    const dated = later.filter((x) => x.start && (!s.start || x.start > s.start)).sort((a, b) => a.start - b.start);
    const pend = later.find((x) => x.pending);
    return pend && (!dated[0] || pend.idx < dated[0].idx) ? pend : dated[0] || null;
  }
  /** ข้อความงานหลังเรียนของคาบ s สำหรับวางในช่องทางของชั้นเรียน (ภาษาไทย) */
  function classText(M, s, site) {
    const hw = M.items.filter((it) => it.homework && it.assignedSess === s);
    const thDate = (d) => { const p = parts(M, d); return DAYS.th[p.w] + " " + p.d + " " + MONTHS.th[p.m] + " " + (p.y + 543); };
    const thDue = (it) => it.dueDate ? thDate(it.dueDate) + (it.dateOnly ? "" : " " + time(M, it.dueDate) + " น.") : "รอกำหนดวัน";
    const name = (x) => (x.no ? "ครั้งที่ " + x.no + (x.cont ? " (ต่อ)" : "") : x.label);
    const groups = [], seen = {};
    hw.forEach((it) => { const k = thDue(it); if (!seen[k]) { seen[k] = []; groups.push(k); } seen[k].push(it); });
    const out = ["ENGSE206 SEC" + M.sec + " · งานหลังเรียน " + name(s) + (s.start ? " (" + thDate(s.start) + ")" : "")];
    groups.forEach((k) => { out.push("", "ส่ง " + k); seen[k].forEach((it) => out.push("• " + it.id + " " + it.title + " [งาน" + it.scope + "]")); });
    const n = nextAfter(M, s);
    if (n) out.push("", "ครั้งถัดไป: " + name(n) + (n.topic && !n.exam ? " " + n.topic : "") + (n.start ? " · " + thDate(n.start) + (n.timed ? " " + time(M, n.start) + "–" + time(M, n.end) + " น." : "") : "") + (n.room && !n.exam ? " · " + n.room : ""));
    out.push("", "วิธีทำและเหตุผลของแต่ละงาน: " + site + "#after-" + s.id.toLowerCase());
    return out.join("\n");
  }
  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text);
    return new Promise((ok, fail) => {
      const ta = document.createElement("textarea");
      ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      try { if (document.execCommand("copy")) ok(); else fail(new Error("copy")); } catch (e) { fail(e); }
      ta.remove();
    });
  }
  /** ลิงก์จากชีต: รับเฉพาะ https หรือ path ในเว็บนี้ */
  function safeLink(u) {
    u = String(u || "").trim();
    return /^https:\/\/[^\s"'<>]+$/.test(u) || /^[A-Za-z0-9][\w\-./]*(\?[\w=&\-]+)?(#[\w\-]+)?$/.test(u) ? u : "";
  }

  /* ---------- ไฟล์ปฏิทิน .ics */
  const icsText = (s) => String(s || "").replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\r?\n/g, "\\n");
  const icsUtc = (d) => d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  const icsDate = (M, d) => { const p = parts(M, d); return p.y + pad(p.m + 1) + pad(p.d); };
  function fold(line) {
    const out = []; let cur = "", n = 0;
    for (const ch of line) {
      const c = ch.codePointAt(0), b = c < 0x80 ? 1 : c < 0x800 ? 2 : c < 0x10000 ? 3 : 4;
      if (n + b > (out.length ? 74 : 75)) { out.push(cur); cur = ""; n = 0; }
      cur += ch; n += b;
    }
    out.push(cur);
    return out.join("\r\n ");
  }
  function ics(M, opt) {
    opt = opt || {};
    const site = opt.site || "https://se-rmutl.github.io/engse206/deliverables.html", tag = "ENGSE206 SEC" + M.sec;
    const stamp = icsUtc(new Date());
    const out = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//SE RMUTL//ENGSE206 2-2569//TH", "CALSCALE:GREGORIAN", "METHOD:PUBLISH",
      "X-WR-CALNAME:" + tag + T(" ภาค 2/2569", " 2/2026"), "X-WR-TIMEZONE:Asia/Bangkok"];
    const ev = (uid, summary, when, desc, loc, alarm) => {
      out.push("BEGIN:VEVENT", "UID:engse206-2569-2-s" + M.sec + "-" + uid + "@se-rmutl.github.io", "DTSTAMP:" + stamp, ...when, "SUMMARY:" + icsText(summary));
      if (loc) out.push("LOCATION:" + icsText(loc));
      out.push("DESCRIPTION:" + icsText(desc + "\n" + site), "URL:" + site);
      if (alarm) out.push("BEGIN:VALARM", "ACTION:DISPLAY", "DESCRIPTION:" + icsText(summary), "TRIGGER:-P1D", "END:VALARM");
      out.push("END:VEVENT");
    };
    M.sessions.forEach((s) => {
      if (!s.start || s.off) return;
      const when = s.timed ? ["DTSTART:" + icsUtc(s.start), "DTEND:" + icsUtc(s.end)] : ["DTSTART;VALUE=DATE:" + icsDate(M, s.start), "DTEND;VALUE=DATE:" + icsDate(M, s.end)];
      ev("class-" + s.id.toLowerCase(), tag + " " + sessName(s) + " · " + sessTopic(s), when, [sessCodes(s), s.note].filter(Boolean).join("\n"), s.exam ? "" : place(s).text, false);
    });
    M.items.forEach((it) => {
      if (!it.dueDate || it.kind === "สอบ") return;
      const when = ["DTSTART:" + icsUtc(new Date(+it.dueDate - 30 * 6e4)), "DTEND:" + icsUtc(it.dueDate)];
      ev("due-" + it.id.toLowerCase(), "ENGSE206 " + T("ครบกำหนด ", "due: ") + it.id + " · " + itemTitle(it), when, [kindLabel(it) + " · " + scopeLabel(it.scope), it.where, it.note].filter(Boolean).join("\n"), "", true);
    });
    out.push("END:VCALENDAR");
    return out.map(fold).join("\r\n") + "\r\n";
  }
  function download(name, text) {
    const blob = new Blob([text], { type: "text/calendar;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob); a.download = name;
    document.body.appendChild(a); a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
  }

  function sourceText(M, source) {
    const u = M.data.updated ? new Date(M.data.updated) : null;
    const up = u ? date(M, u) + " " + time(M, u) + unit() : "";
    const offline = /offline/.test(source) ? T(" · เชื่อมต่อกำหนดการของอาจารย์ไม่ได้", " · could not reach the instructor's schedule") : "";
    if (source === "live") return { text: T("ข้อมูลล่าสุดจากกำหนดการของอาจารย์", "Live from the instructor's schedule"), cls: "live" };
    if (source === "none") return { text: T("ยังไม่มีกำหนดการ", "No schedule yet"), cls: "fallback" };
    if (/^cache/.test(source)) return { text: T("ข้อมูลที่โหลดไว้ ณ ", "Saved copy from ") + up + offline, cls: "cache" };
    return { text: T("ข้อมูลตามแผน ณ ", "Planned schedule as of ") + up + offline + T(" · ถ้าไม่ตรงกับที่อาจารย์แจ้งในห้อง ให้ยึดตามที่แจ้ง", " · if it differs from what is announced in class, follow the announcement"), cls: "fallback" };
  }

  /** ลิงก์สื่อของหน่วย (materials.js) ที่เปิดแล้ว: [{ unit, kind, href }] */
  function materials(data, units) {
    const M = window.engse206Materials || {};
    const out = [];
    (units || []).forEach((u) => {
      const m = M[u];
      if (!m || (data && !matOpen(data, u))) return;
      ["notes", "slides", "lab"].forEach((k) => { const h = safeLink(String(m[k] || "").replace(/^\.\//, "")); if (h) out.push({ unit: u, kind: k, href: h }); });
      (m.links || []).forEach((l) => {
        const h = safeLink(String(l.href || "").replace(/^\.\//, ""));
        if (h && /^(read|lab|home|guide)$/.test(l.g)) out.push({ unit: u, kind: "link", g: l.g, label: l.label || {}, href: h });
      });
    });
    return out;
  }

  window.ENGSE206Schedule = { load, model, now, secInfo, getSec, sessOfUnit, matOpen, matOf, materials, sessName, sessCodes, sessTopic, itemTitle, kindLabel, scopeLabel,
    date, shortDate, dayMonth, time, due, sessWhen, countdown, place, nextAfter, classText, copyText, safeLink, ics, download, sourceText, KIND, T, esc };
})();
