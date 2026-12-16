// สื่อของแต่ละหน่วย (W01–W15) แสดงในการ์ดแผนรายครั้งและหัวเอกสารประกอบการเรียน · ใส่ลิงก์เมื่อสื่อพร้อมแล้ว
// notes slides lab = ลิงก์หลัก (notes และ slides อยู่หมวดอ่านและทบทวน · lab อยู่หมวดปฏิบัติในห้อง)
// links = ลิงก์เพิ่ม { g: read | lab | home | guide, label: { th, en }, href }
//   หมวด: read อ่านและทบทวน · lab ปฏิบัติในห้อง · home งานหลังเรียน · guide คู่มือ
window.engse206Materials = {
  W01: {
    notes: "./notes/w01.html", slides: "./slides/w01-course.html", lab: "./handouts/w01-activity.html",
    links: [
      { g: "lab", label: { th: "ชุดกรณีศึกษา C01–C10", en: "Case set C01–C10" }, href: "https://github.com/se-rmutl/ENGSE206-T00-SE-LabBook-Example/tree/main/cases" },
      { g: "home", label: { th: "งานแรกกับเคสของทีม", en: "First task with your case" }, href: "./notes/w01.html#s7-2" },
      { g: "home", label: { th: "ก่อนครั้งที่ 2", en: "Before class 2" }, href: "./notes/w01.html#s7-3" },
      { g: "guide", label: { th: "ลงทะเบียนทีม", en: "Team sign-up" }, href: "./register.html" },
      { g: "guide", label: { th: "แม่แบบ repo ทีม", en: "Team repository template" }, href: "https://github.com/se-rmutl/engse206-team-template" },
      { g: "guide", label: { th: "repo ตัวอย่าง SE-LabBook", en: "SE-LabBook example repository" }, href: "https://github.com/se-rmutl/ENGSE206-T00-SE-LabBook-Example" }
    ]
  }
};
