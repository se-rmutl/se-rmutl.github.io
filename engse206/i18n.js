/*
 * ENGSE206 · ภาษาไทย/อังกฤษของพอร์ทัล (ใช้ทุกหน้า โหลดก่อนสคริปต์อื่น)
 *
 * ข้อความคงที่ใน HTML: เขียนภาษาไทยเป็นเนื้อหา และใส่ภาษาอังกฤษใน data-en="..."
 *   ใช้กับ element ที่มีแต่ข้อความ (ไม่มีแท็กข้างใน) เพราะสลับด้วย textContent
 *   แอตทริบิวต์: data-en-aria-label · data-en-title · data-en-placeholder · data-en-alt · data-en-content
 * ข้อความจากข้อมูล: T({ th, en }) หรือ T("ไทย", "English") · ไม่มีภาษาอังกฤษ = ใช้ภาษาไทย
 * ปุ่มเลือกภาษา: [data-language="th|en"] ในกลุ่ม [data-languages] · จำไว้ใน localStorage "se-portal-lang"
 * หน้าที่สร้างเนื้อหาด้วยสคริปต์: ENGSE206I18n.on(fn) แล้ววาดใหม่เมื่อเปลี่ยนภาษา
 */
(() => {
  "use strict";
  const KEY = "se-portal-lang";
  const ATTRS = ["aria-label", "title", "placeholder", "alt", "content"];
  const subs = [];
  let lang = "th";
  try { if (localStorage.getItem(KEY) === "en") lang = "en"; } catch { /* โหมดส่วนตัว */ }

  function T(a, b) {
    if (a && typeof a === "object") return lang === "en" && a.en ? a.en : (a.th != null ? a.th : a.en || "");
    return lang === "en" && b != null ? b : a;
  }

  function apply(root) {
    const scope = root || document;
    scope.querySelectorAll("[data-en]").forEach((el) => {
      if (!el.hasAttribute("data-th")) el.setAttribute("data-th", el.textContent);
      el.textContent = lang === "en" ? el.getAttribute("data-en") : el.getAttribute("data-th");
      if (lang === "en") el.setAttribute("lang", "en"); else el.removeAttribute("lang");
    });
    ATTRS.forEach((a) => {
      scope.querySelectorAll("[data-en-" + a + "]").forEach((el) => {
        const keep = "data-th-" + a;
        if (!el.hasAttribute(keep)) el.setAttribute(keep, el.getAttribute(a) || "");
        el.setAttribute(a, lang === "en" ? el.getAttribute("data-en-" + a) : el.getAttribute(keep));
      });
    });
    if (!root) {
      document.documentElement.lang = lang;
      document.querySelectorAll("[data-language]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.language === lang)));
    }
  }

  function set(next) {
    lang = next === "en" ? "en" : "th";
    try { localStorage.setItem(KEY, lang); } catch { /* ครั้งหน้าใช้ภาษาไทย */ }
    apply();
    subs.forEach((fn) => { try { fn(lang); } catch (e) { console.error(e); } });
  }

  function init() {
    apply();
    document.querySelectorAll("[data-languages]").forEach((g) => { g.hidden = false; });
    document.querySelectorAll("[data-language]").forEach((b) => b.addEventListener("click", () => set(b.dataset.language)));
  }

  /* เมนูมือถือ: ปุ่ม .menu-btn ใน .site-header เปิด/ปิดเมนู */
  function initMenu() {
    const top = document.querySelector(".site-header"), btn = top && top.querySelector(".menu-btn");
    if (!btn) return;
    const setOpen = (open) => { top.classList.toggle("menu-open", open); btn.setAttribute("aria-expanded", String(open)); };
    btn.addEventListener("click", (ev) => { ev.stopPropagation(); setOpen(!top.classList.contains("menu-open")); });
    top.querySelector(".site-nav").addEventListener("click", (ev) => { if (ev.target.closest("a")) setOpen(false); });
    document.addEventListener("click", (ev) => { if (!top.contains(ev.target)) setOpen(false); });
    document.addEventListener("keydown", (ev) => { if (ev.key === "Escape" && top.classList.contains("menu-open")) { setOpen(false); btn.focus(); } });
    window.addEventListener("resize", () => { if (window.innerWidth > 1000) setOpen(false); });
  }

  window.ENGSE206I18n = { T, lang: () => lang, set, on: (fn) => subs.push(fn), apply };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => { init(); initMenu(); });
  else { init(); initMenu(); }
})();
