// สื่อของแต่ละหน่วย (W01–W15) แสดงในการ์ดแผนรายครั้งและหัวเอกสารประกอบการเรียน · ใส่ลิงก์เมื่อสื่อพร้อมแล้ว
// notes slides lab = ลิงก์หลัก (notes และ slides อยู่หมวดอ่านและทบทวน · lab อยู่หมวดปฏิบัติในห้อง)
// links = ลิงก์เพิ่ม { g: read | lab | home | guide, label: { th, en }, href }
//   หมวด: read อ่านและทบทวน · lab ปฏิบัติในห้อง · home งานหลังเรียน · guide คู่มือ
// start = ปุ่มเริ่มทำใบงานของหน่วยนั้น { href, img, t: ชื่อปุ่ม, s: คำอธิบายสั้น } · มี start แล้วลิงก์อื่นถูกพับไว้ใต้ปุ่ม
window.engse206Materials = {
  W01: {
    notes: "./notes/w01.html", slides: "./slides/w01-course.html", lab: "./handouts/w01-activity.html",
    links: [
      { g: "lab", label: { th: "ชุดกรณีศึกษา C01–C10", en: "Case set C01–C10" }, href: "https://github.com/se-rmutl/ENGSE206-T00-SE-LabBook-Example/tree/main/cases" },
      { g: "home", label: { th: "งานแรกกับเคสของทีม", en: "First task with your case" }, href: "./notes/w01.html#s6-2" },
      { g: "home", label: { th: "ก่อนครั้งที่ 2", en: "Before class 2" }, href: "./notes/w01.html#s6-3" },
      { g: "guide", label: { th: "ลงทะเบียนทีม", en: "Team sign-up" }, href: "./register.html" },
      { g: "guide", label: { th: "แม่แบบ repo ทีม", en: "Team repository template" }, href: "https://github.com/se-rmutl/engse206-team-template" },
      { g: "guide", label: { th: "repo ตัวอย่าง SE-LabBook", en: "SE-LabBook example repository" }, href: "https://github.com/se-rmutl/ENGSE206-T00-SE-LabBook-Example" }
    ]
  },
  W02: {
    notes: "./notes/w02.html", slides: "./slides/w02-problem.html",
    links: [
      { g: "read", label: { th: "ตัวอย่าง SRS-01 ร่างแรกของทีม T00", en: "Team T00 SRS-01 example (first draft)" }, href: "https://github.com/se-rmutl/ENGSE206-T00-SE-LabBook-Example/blob/w02/srs/SRS-01-problem.md" },
      { g: "lab", label: { th: "แม่แบบ SRS-01 (คัดลอกไป srs/)", en: "SRS-01 template (copy into srs/)" }, href: "https://github.com/se-rmutl/engse206-team-template/blob/main/templates/SRS-01-problem.md" },
      { g: "home", label: { th: "เติม Problem Brief ให้ครบ", en: "Complete the Problem Brief" }, href: "./notes/w02.html#s7-2" },
      { g: "home", label: { th: "แผนสัมภาษณ์สำหรับครั้งที่ 3", en: "Interview plan for class 3" }, href: "./notes/w02.html#s6-2" },
      { g: "guide", label: { th: "คำถามที่ใช้อ่าน Brief", en: "Questions for reviewing a Brief" }, href: "./notes/w02.html#s5-2" },
      { g: "read", label: { th: "ตัวอย่างทำไปด้วยกัน ตอนที่ 1: ร้านติ่มซำ (กรณีจำลอง)", en: "Worked example, part 1: a dim sum shop (simulated case)" }, href: "./slides/w02-case-dimsum.html" }
    ]
  },
  W03: {
    start: {
      href: "./handouts/w03-checksheet.html?part=w03", img: "handouts/img/w03-s2.webp",
      t: { th: "ทำใบงาน W03 สัมภาษณ์", en: "Start the W03 worksheet" },
      s: { th: "ขั้น 1–5 บอกว่าไปโต๊ะไหน ใช้บัตรใด จดกระดาษก่อนหรือพิมพ์บนจอก็ได้", en: "Steps 1–5: which table to go to and which card to use. Take notes on paper first or type on screen." }
    },
    notes: "./notes/w03.html", slides: "./slides/w03-interview.html", lab: "./handouts/w03-lab.html",
    links: [
      { g: "lab", label: { th: "Flow เอกสาร กดดูผลลัพธ์ T00", en: "Document flow with T00 results" }, href: "./slides/w03-visual/index.html#flow" },
      { g: "lab", label: { th: "ตัวอย่าง T00 ทีละขั้น (สไลด์)", en: "T00 example, step by step (slides)" }, href: "./slides/w03-lab-steps.html" },
      { g: "lab", label: { th: "ไฟล์ที่ทำเสร็จแล้วของ T00 ทีละขั้น (repo)", en: "T00 finished files, step by step (repo)" }, href: "https://github.com/se-rmutl/ENGSE206-T00-SE-LabBook-Example/blob/main/labs/class-03.md" },
      { g: "read", label: { th: "ตัวอย่างทำไปด้วยกัน ตอนที่ 2: ร้านติ่มซำ (กรณีจำลอง)", en: "Worked example, part 2: a dim sum shop (simulated case)" }, href: "./slides/w03-case-dimsum.html" },
      { g: "read", label: { th: "ตัวอย่าง SRS-02 ของทีม T00", en: "Team T00 SRS-02 example" }, href: "https://github.com/se-rmutl/ENGSE206-T00-SE-LabBook-Example/blob/main/srs/SRS-02-requirements.md" },
      { g: "lab", label: { th: "แผ่นบันทึกสัมภาษณ์ (PDF)", en: "Interview record sheet (PDF)" }, href: "./handouts/pdf/ENGSE206-W03-evidence-sheet.pdf" },
      { g: "lab", label: { th: "แม่แบบ SRS-02 (คัดลอกไป srs/)", en: "SRS-02 template (copy into srs/)" }, href: "https://github.com/se-rmutl/engse206-team-template/blob/main/templates/SRS-02-requirements.md" }
    ]
  },
  W04: {
    start: {
      href: "./handouts/w03-checksheet.html?part=w04", img: "handouts/img/w03-s7.webp",
      t: { th: "ทำใบงาน W04 ต่อรอง", en: "Start the W04 worksheet" },
      s: { th: "เช็กก่อนว่า SRS-02 ส่วน ก. มีหลักฐานอย่างน้อย 6 แถวใน main แล้วทำขั้น 6–10", en: "First check that SRS-02 part A has at least six evidence rows on main, then do steps 6–10." }
    },
    notes: "./notes/w04.html", slides: "./slides/w04-negotiation.html", lab: "./handouts/w04-lab.html",
    links: [
      { g: "lab", label: { th: "ตัวอย่าง T00 ขั้น 6–10 (สไลด์)", en: "T00 example, steps 6–10 (slides)" }, href: "./slides/w03-lab-steps.html#16" },
      { g: "lab", label: { th: "ไฟล์ที่ทำเสร็จแล้วของ T00 ทีละขั้น (repo)", en: "T00 finished files, step by step (repo)" }, href: "https://github.com/se-rmutl/ENGSE206-T00-SE-LabBook-Example/blob/main/labs/class-03.md" },
      { g: "read", label: { th: "ตัวอย่างร้านติ่มซำ ฉาก 6–8 (กรณีจำลอง)", en: "Dim sum shop, scenes 6–8 (simulated case)" }, href: "./slides/w03-case-dimsum.html#23" },
      { g: "read", label: { th: "ตัวอย่าง SRS-02 ของทีม T00", en: "Team T00 SRS-02 example" }, href: "https://github.com/se-rmutl/ENGSE206-T00-SE-LabBook-Example/blob/main/srs/SRS-02-requirements.md" },
      { g: "home", label: { th: "ก่อนครั้งที่ 4", en: "Before class 4" }, href: "./notes/w04.html#s4-2" },
      { g: "guide", label: { th: "ห้าคำถามตรวจข้อกำหนด", en: "Five questions for checking a requirement" }, href: "./notes/w04.html#s3-3" }
    ]
  }
};
