/*
 * ENGSE206 · หน้าลงทะเบียนทีม (register.html) · ปรับจาก engse207/register.html
 * เนื้อหาจาก data.js (register) · สถานะเปิดรับจากช่อง "รับลงทะเบียนทีมใหม่" (regOpen) ในชีต ผ่านเว็บแอป
 * ลิงก์แบบลงทะเบียนทีมไม่แสดงบนหน้านี้ เพราะฟอร์มมีรายชื่อนักศึกษาให้เลือก (ส่งทางอีเมลมหาวิทยาลัยแทน)
 */
document.addEventListener("DOMContentLoaded", () => {
  "use strict";
  const D = window.ENGSE206, X = window.ENGSE206Schedule, I = window.ENGSE206I18n;
  if (!D || !X || !I) return;
  const R = D.register, T = X.T, esc = X.esc, $ = (id) => document.getElementById(id);
  const sec = X.getSec();
  let regOpen = null;
  const rich = (s) => esc(String(s).replace(/\{SEC\}/g, sec)).replace(/`([^`]+)`/g, "<code>$1</code>").replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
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

    const tpl = D.course.template || {}, url = "https://github.com/" + tpl.repo;
    $("tpl-state").innerHTML = '<p class="btn-row">' + (tpl.ready
      ? '<a class="btn main" href="' + esc(url) + '/generate" target="_blank" rel="noopener">' + esc(T("สร้าง repo จากแม่แบบ", "Create a repository from the template")) + ' →</a><a class="btn" href="' + esc(url) + '" target="_blank" rel="noopener">' + esc(T("ดูแม่แบบ ", "View template ")) + esc(tpl.repo) + "</a>"
      : '<span class="btn main" aria-disabled="true">' + esc(T("แม่แบบ repo ทีมเปิดก่อนครั้งที่ 2", "The template opens before class 2")) + "</span>") + "</p>";

    const info = X.secInfo(sec) || {};
    const state = regOpen === true ? T("เปิดรับแล้ว", "Open now") : regOpen === false ? T("ยังไม่เปิดรับ", "Not open yet") : T("เปิดรับในครั้งที่ 2", "Opens in class 2");
    $("form-state").innerHTML = "<h3>" + esc(T("แบบลงทะเบียนทีม ", "Team form · ") + (info.label || "")) + " · " + esc(state) + "</h3><p>" + esc(T(R.form.where)) + "</p>" +
      "<p>" + esc(T("ตัวแทนทีมกรอกคนเดียว ทำขั้นที่ 3 ให้เสร็จก่อน เพราะต้องใช้ลิงก์ repo · ใช้เวลาประมาณ 10 นาที", "One representative fills it in after step 3, because the repository link is needed. It takes about 10 minutes.")) + "</p>";
  }

  render();
  I.on(render);
  /* สถานะเปิดรับจากชีต: เชื่อถือเฉพาะข้อมูลสดจากเว็บแอป */
  const info = X.secInfo(sec);
  if (info && info.scheduleUrl) X.load(sec, (d, source) => {
    if (source !== "live") return;
    regOpen = !!(d && d.settings && d.settings.regOpen);
    render();
  });
});
