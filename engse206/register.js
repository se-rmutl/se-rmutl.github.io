/*
 * ENGSE206 · หน้าลงทะเบียนทีม (register.html) · ปรับจาก engse207/register.html
 * เนื้อหาจาก data.js (register) · สถานะเปิดรับจากช่อง "รับลงทะเบียนทีมใหม่" (regOpen) ในชีต ผ่านเว็บแอป
 * ลิงก์แบบลงทะเบียนทีมไม่แสดงบนหน้านี้ เพราะฟอร์มมีรายชื่อนักศึกษาให้เลือก (ส่งในกลุ่มของชั้นเรียนแทน)
 * ตารางเคส (#cases): รายการจาก data.js (cases) สถานะจากเว็บแอป (cases: { C03: "S1-T01" } แสดงเฉพาะรหัสทีม)
 */
document.addEventListener("DOMContentLoaded", () => {
  "use strict";
  const D = window.ENGSE206, X = window.ENGSE206Schedule, I = window.ENGSE206I18n;
  if (!D || !X || !I) return;
  const R = D.register, T = X.T, esc = X.esc, $ = (id) => document.getElementById(id);
  const sec = X.getSec();
  let regOpen = null, taken = null;
  const rich = (s) => esc(String(s).replace(/\{SEC\}/g, sec)).replace(/`([^`]+)`/g, "<code>$1</code>").replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>").replace(/\[([^\]]+)\]\(([\w.#\/-]+)\)/g, '<a href="$2">$1</a>');
  const pts = (list) => list.map((p) => "<li><b>" + esc(T(p.t)) + "</b><span>" + rich(T(p.d)) + "</span></li>").join("");

  function render() {
    $("updated").textContent = T("ฉบับ ", "Version ") + D.meta.version + T(" · ปรับปรุง ", " · updated ") + T(D.meta.updated);
    $("lead").textContent = T(R.lead);
    $("account-points").innerHTML = pts(R.account);
    $("team-rules").innerHTML = R.team.map((r) => "<li>" + rich(T(r)) + "</li>").join("");
    $("repo-steps").innerHTML = R.repo.map((s) => "<li><b>" + esc(T(s.t)) + "</b><span>" + rich(T(s.d)) + "</span></li>").join("");
    $("fields").innerHTML = pts(R.form.fields);
    $("after").innerHTML = R.after.map((s) => "<li><b>" + esc(T(s.t)) + "</b><span>" + rich(T(s.d)) + "</span></li>").join("");
    $("uses").innerHTML = pts(R.uses);
    $("faq").innerHTML = R.faq.map((f) => "<details><summary>" + esc(T(f.q)) + "</summary><p>" + rich(T(f.a)) + "</p></details>").join("");

    /* ชุดกรณีศึกษา: เคสที่มีทีมแล้วมาจากเว็บแอปเท่านั้น (taken = null แปลว่ายังไม่มีข้อมูลสด) */
    const ex = D.course.example || {}, cases = D.cases || [];
    const base = "https://github.com/" + ex.repo + "/blob/main/cases/";
    $("case-table").innerHTML = "<thead><tr><th>" + [T("รหัส", "Code"), T("เคส", "Case"), T("สถานะ", "Status")].map(esc).join("</th><th>") + "</th></tr></thead><tbody>" +
      cases.map((c) => {
        const t = taken && taken[c.id];
        const st = taken === null ? '<span style="color:var(--muted)">' + esc(T("ดูได้เมื่อเชื่อมชีต", "Shown when live")) + "</span>"
          : t ? '<span class="scope-tag ind">' + esc(T("มีทีมแล้ว · ", "Taken · ") + t) + "</span>" : '<span class="scope-tag team">' + esc(T("ว่าง", "Free")) + "</span>";
        return '<tr><td class="n">' + esc(c.id) + '</td><td><a href="' + esc(base + c.file) + '" target="_blank" rel="noopener">' + esc(T(c)) + "</a></td><td>" + st + "</td></tr>";
      }).join("") + "</tbody>";
    const nTaken = taken ? Object.keys(taken).length : 0;
    $("case-note").textContent = taken === null
      ? T("สถานะเคสอัปเดตหลังอาจารย์ซิงก์แบบลงทะเบียนทีม ถ้าหน้านี้ยังไม่แสดง ให้ดูที่อาจารย์ประกาศในคาบ", "Case status updates after the instructor syncs the team form. If it does not show here, follow the announcement in class.")
      : T("มีทีมแล้ว " + nTaken + " จาก " + cases.length + " เคส · อัปเดตหลังอาจารย์ซิงก์แบบลงทะเบียนทีม", nTaken + " of " + cases.length + " cases taken · updates after the instructor syncs the team form");
    $("case-links").innerHTML = '<p class="btn-row"><a class="btn main" href="' + esc(ex.cases) + '" target="_blank" rel="noopener">' + esc(T("อ่านชุดกรณีศึกษาและวิธีเลือก", "Read the case set and how to choose")) + ' →</a><a class="btn" href="https://github.com/' + esc(ex.repo) + '" target="_blank" rel="noopener">' + esc(T("repo ตัวอย่าง SE-LabBook (ทีม T00)", "SE-LabBook example repository (team T00)")) + "</a></p>";

    const tpl = D.course.template || {}, url = "https://github.com/" + tpl.repo;
    $("tpl-state").innerHTML = '<p class="btn-row">' + (tpl.ready
      ? '<a class="btn main" href="' + esc(url) + '/generate" target="_blank" rel="noopener">' + esc(T("สร้าง repo จากแม่แบบ", "Create a repository from the template")) + ' →</a><a class="btn" href="' + esc(url) + '" target="_blank" rel="noopener">' + esc(T("ดูแม่แบบ ", "View template ")) + esc(tpl.repo) + "</a>"
      : '<span class="btn main" aria-disabled="true">' + esc(T("แม่แบบ repo ทีมเปิดราว 22 ธ.ค.", "The template opens around 22 Dec")) + "</span>") + "</p>";

    const info = X.secInfo(sec) || {};
    const state = regOpen === true ? T("เปิดรับแล้ว", "Open now") : regOpen === false ? T("ไม่รับทีมใหม่ตอนนี้", "Not taking new teams now") : T("เปิดรับ 16–23 ธ.ค.", "Open 16–23 Dec");
    $("form-state").innerHTML = "<h3>" + esc(T("แบบลงทะเบียนทีม ", "Team form · ") + (info.label || "")) + " · " + esc(state) + "</h3><p>" + esc(T(R.form.where)) + "</p>" +
      "<p>" + esc(T("ตัวแทนทีมกรอกคนเดียว ใช้เวลาประมาณ 5 นาที เลือกเคสก่อนกรอก ยังไม่ต้องมี repo · แก้สมาชิกและเคสได้ถึง พ. 23 ธ.ค. ด้วยลิงก์ “แก้ไขคำตอบ”", "One representative fills it in. It takes about 5 minutes; choose your case first. No repository is needed yet. Members and case can be changed until Wed 23 Dec with the “edit response” link.")) + "</p>" +
      "<p>" + esc(T("หลังส่ง ผู้กรอกได้อีเมลยืนยันรหัสทีมและลิงก์แก้ไขคำตอบ · ทุกคนดูรหัสทีมได้ที่หน้าสถานะการส่ง ", "After submitting, the person who filled it in gets a confirmation email with the team code and edit link. Everyone can see the team code on the ")) +
      '<a href="submissions.html">' + esc(T("หาทีมของฉัน", "submission status page")) + "</a></p>";
  }

  render();
  I.on(render);
  /* สถานะเปิดรับจากชีต: เชื่อถือเฉพาะข้อมูลสดจากเว็บแอป */
  const info = X.secInfo(sec);
  if (info && info.scheduleUrl) X.load(sec, (d, source) => {
    if (source !== "live") return;
    regOpen = !!(d && d.settings && d.settings.regOpen);
    taken = d && d.cases && typeof d.cases === "object" ? d.cases : null;
    render();
  });
});
