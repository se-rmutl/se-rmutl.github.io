// สื่อของแต่ละหน่วย (W01–W15) แสดงในการ์ดแผนรายครั้งและหัวเอกสารประกอบการเรียน · ใส่ลิงก์เมื่อสื่อพร้อมแล้ว
// notes slides lab = ลิงก์หลัก (notes และ slides อยู่หมวดอ่านและทบทวน · lab อยู่หมวดปฏิบัติในห้อง)
// links = ลิงก์เพิ่ม { g: read | lab | home | guide, label: { th, en }, href }
//   หมวด: read อ่านและทบทวน · lab ปฏิบัติในห้อง · home งานหลังเรียน · guide คู่มือ
// flow = ลำดับการใช้สื่อในห้อง แสดงเป็นโหมด "ตามลำดับในห้อง" · ใส่ที่หน่วยแรกของครั้งนั้น
//   { part } หัวช่วง · { k: L ฟัง | P ลงมือทำ | B พัก, m: นาที, t: ชื่อ, n: หมายเหตุ, s: [ขึ้นจอ], u: [นักศึกษาเปิด] }
//   ลิงก์สไลด์ #6-11 = เปิดหน้า 6 และบอกเมื่อถึงหน้า 11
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
      { g: "read", label: { th: "ตัวอย่าง SRS-01 ของทีม T00", en: "Team T00 SRS-01 example" }, href: "https://github.com/se-rmutl/ENGSE206-T00-SE-LabBook-Example/blob/main/srs/SRS-01-problem.md" },
      { g: "lab", label: { th: "แม่แบบ SRS-01 (คัดลอกไป srs/)", en: "SRS-01 template (copy into srs/)" }, href: "https://github.com/se-rmutl/engse206-team-template/blob/main/templates/SRS-01-problem.md" },
      { g: "home", label: { th: "เติม Problem Brief ให้ครบ", en: "Complete the Problem Brief" }, href: "./notes/w02.html#s7-2" },
      { g: "home", label: { th: "แผนสัมภาษณ์สำหรับครั้งที่ 3", en: "Interview plan for class 3" }, href: "./notes/w02.html#s6-2" },
      { g: "guide", label: { th: "คำถามที่ใช้อ่าน Brief", en: "Questions for reviewing a Brief" }, href: "./notes/w02.html#s5-2" },
      { g: "read", label: { th: "ตัวอย่างทำไปด้วยกัน ตอนที่ 1: ร้านติ่มซำ (กรณีจำลอง)", en: "Worked example, part 1: a dim sum shop (simulated case)" }, href: "./slides/w02-case-dimsum.html" }
    ]
  },
  W03: {
    /* flow:start */
    flow: [
      { part: { th: "ช่วงเช้า · W03 สัมภาษณ์และหลักฐาน", en: "Morning · W03 Interviews and evidence" } },
      { k: "L", m: "15", t: { th: "เปิดวัน ทวนครั้งที่ 2", en: "Opening and class 2 recap" },
        s: [{ th: "สไลด์ W03 หน้า 1–4", en: "W03 slides p. 1–4", href: "./slides/w03-interview.html#1-4" }, { th: "ภาพรวม หน้า 2–4", en: "Steps p. 2–4", href: "./slides/w03-visual/index.html#2-4" }],
        u: [{ th: "Flow เอกสาร", en: "Document flow", href: "./slides/w03-visual/index.html#flow" }, { th: "เช็กชีต ขั้น 1", en: "Check sheet 1", href: "./handouts/w03-checksheet.html#s1" }] },
      { k: "P", m: "30", t: { th: "ขั้น 1 เก็บแผนสัมภาษณ์", en: "Step 1: finish the interview plan" },
        s: [{ th: "ภาพรวม หน้า 5", en: "Steps p. 5", href: "./slides/w03-visual/index.html#5-5" }],
        u: [{ th: "ตัวอย่าง T00", en: "T00 example", href: "./slides/w03-lab-steps.html#5-5" }, { th: "เช็กชีต ขั้น 1", en: "Check sheet 1", href: "./handouts/w03-checksheet.html#s1" }, { th: "ใบงาน W03 ข้อ 1", en: "W03 handout 1", href: "./handouts/w03-lab.html#t1" }] },
      { k: "L", m: "35", t: { th: "เรื่องที่ 1 ถามให้ได้เรื่องจริง", en: "Topic 1: ask for real events" },
        s: [{ th: "สไลด์ W03 หน้า 6–11", en: "W03 slides p. 6–11", href: "./slides/w03-interview.html#6-11" }],
        u: [{ th: "อ่าน W03 เรื่องที่ 1", en: "W03 notes, topic 1", href: "./notes/w03.html#p1" }] },
      { k: "L", m: "25", t: { th: "เรื่องที่ 2 จดและติดป้าย แล้วดูวิธีใช้บัตร", en: "Topic 2: record and label, then how the cards work" },
        s: [{ th: "สไลด์ W03 หน้า 12–16", en: "W03 slides p. 12–16", href: "./slides/w03-interview.html#12-16" }, { th: "ติ่มซำ หน้า 7–13", en: "Dim sum p. 7–13", href: "./slides/w03-case-dimsum.html#7-13" }, { th: "ภาพรวม หน้า 6–11", en: "Steps p. 6–11", href: "./slides/w03-visual/index.html#6-11" }],
        u: [{ th: "อ่าน W03 เรื่องที่ 2", en: "W03 notes, topic 2", href: "./notes/w03.html#p2" }] },
      { k: "P", m: "20 + 10", t: { th: "ขั้น 2 สัมภาษณ์รอบที่ 1 เพื่อนตอบ", en: "Step 2: interview 1, a classmate answers" },
        s: [{ th: "ภาพรวม หน้า 12", en: "Steps p. 12", href: "./slides/w03-visual/index.html#12-12" }],
        u: [{ th: "ตัวอย่าง T00", en: "T00 example", href: "./slides/w03-lab-steps.html#12-12" }, { th: "ใครถามใคร", en: "Who interviews whom", href: "./handouts/w03-lab.html#pair" }, { th: "แผ่นบันทึก (PDF)", en: "Record sheet (PDF)", href: "./handouts/pdf/ENGSE206-W03-evidence-sheet.pdf" }, { th: "เช็กชีต ขั้น 2", en: "Check sheet 2", href: "./handouts/w03-checksheet.html#s2" }, { th: "ใบงาน W03 ข้อ 2", en: "W03 handout 2", href: "./handouts/w03-lab.html#t2" }] },
      { k: "B", m: "10", t: { th: "พัก", en: "Break" }, n: { th: "คนเปิด AI ของแต่ละทีมรับข้อความคำสั่งจากอาจารย์", en: "The AI operator in each team collects the prompt from the instructor" } },
      { k: "L", m: "5", t: { th: "ก่อนคุยกับ AI", en: "Before talking to the AI" },
        s: [{ th: "สไลด์ W03 หน้า 19", en: "W03 slides p. 19", href: "./slides/w03-interview.html#19-19" }] },
      { k: "P", m: "20 + 10", t: { th: "ขั้น 3 สัมภาษณ์รอบที่ 2 AI ตอบ", en: "Step 3: interview 2, an AI answers" },
        s: [{ th: "ภาพรวม หน้า 13", en: "Steps p. 13", href: "./slides/w03-visual/index.html#13-13" }],
        u: [{ th: "ตัวอย่าง T00", en: "T00 example", href: "./slides/w03-lab-steps.html#13-13" }, { th: "แผ่นบันทึก (PDF)", en: "Record sheet (PDF)", href: "./handouts/pdf/ENGSE206-W03-evidence-sheet.pdf" }, { th: "เช็กชีต ขั้น 3", en: "Check sheet 3", href: "./handouts/w03-checksheet.html#s3" }, { th: "ใบงาน W03 ข้อ 2", en: "W03 handout 2", href: "./handouts/w03-lab.html#t2" }] },
      { k: "L", m: "15", t: { th: "เรื่องที่ 3 สรุปเป็นหลักฐาน", en: "Topic 3: turn notes into evidence" },
        s: [{ th: "สไลด์ W03 หน้า 21–24", en: "W03 slides p. 21–24", href: "./slides/w03-interview.html#21-24" }, { th: "ติ่มซำ หน้า 14–17", en: "Dim sum p. 14–17", href: "./slides/w03-case-dimsum.html#14-17" }],
        u: [{ th: "อ่าน W03 เรื่องที่ 3", en: "W03 notes, topic 3", href: "./notes/w03.html#p3" }] },
      { k: "P", m: "30", t: { th: "ขั้น 4 เขียน SRS-02 ส่วน ก.", en: "Step 4: write SRS-02 part A" },
        s: [{ th: "ภาพรวม หน้า 14", en: "Steps p. 14", href: "./slides/w03-visual/index.html#14-14" }],
        u: [{ th: "ตัวอย่าง T00", en: "T00 example", href: "./slides/w03-lab-steps.html#14-14" }, { th: "แม่แบบ SRS-02", en: "SRS-02 template", href: "https://github.com/se-rmutl/engse206-team-template/blob/main/templates/SRS-02-requirements.md" }, { th: "ตัวอย่าง SRS-02 ของ T00", en: "T00 SRS-02 example", href: "https://github.com/se-rmutl/ENGSE206-T00-SE-LabBook-Example/blob/main/srs/SRS-02-requirements.md" }, { th: "เช็กชีต ขั้น 4", en: "Check sheet 4", href: "./handouts/w03-checksheet.html#s4" }, { th: "ใบงาน W03 ข้อ 3", en: "W03 handout 3", href: "./handouts/w03-lab.html#t3" }] },
      { k: "P", m: "15", t: { th: "ขั้น 5 เช็กก่อนพัก แล้วสรุปช่วงเช้า", en: "Step 5: check, then morning summary" },
        s: [{ th: "ภาพรวม หน้า 15", en: "Steps p. 15", href: "./slides/w03-visual/index.html#15-15" }, { th: "สไลด์ W03 หน้า 26–27", en: "W03 slides p. 26–27", href: "./slides/w03-interview.html#26-27" }],
        u: [{ th: "ตัวอย่าง T00", en: "T00 example", href: "./slides/w03-lab-steps.html#15-15" }, { th: "เช็กชีต ขั้น 5", en: "Check sheet 5", href: "./handouts/w03-checksheet.html#s5" }, { th: "ใบงาน W03 ข้อ 4", en: "W03 handout 4", href: "./handouts/w03-lab.html#t4" }] },
      { k: "B", m: "60", t: { th: "พักเที่ยง", en: "Lunch" } },
      { part: { th: "ช่วงบ่าย · W04 ต่อรองและข้อกำหนดร่าง", en: "Afternoon · W04 Negotiation and draft requirements" } },
      { k: "L", m: "10", t: { th: "ทวนช่วงเช้า", en: "Morning recap" },
        s: [{ th: "สไลด์ W04 หน้า 1–2", en: "W04 slides p. 1–2", href: "./slides/w04-negotiation.html#1-2" }] },
      { k: "L", m: "25", t: { th: "เรื่องที่ 1 ข้อขัดแย้งและผู้ตัดสิน", en: "Topic 1: conflicts and who decides" },
        s: [{ th: "สไลด์ W04 หน้า 3–7", en: "W04 slides p. 3–7", href: "./slides/w04-negotiation.html#3-7" }],
        u: [{ th: "อ่าน W04 เรื่องที่ 1", en: "W04 notes, topic 1", href: "./notes/w04.html#p1" }] },
      { k: "L", m: "30", t: { th: "เรื่องที่ 2 ต่อรองและจัดลำดับ", en: "Topic 2: negotiate and prioritise" },
        s: [{ th: "สไลด์ W04 หน้า 8–14", en: "W04 slides p. 8–14", href: "./slides/w04-negotiation.html#8-14" }, { th: "ติ่มซำ หน้า 23–27", en: "Dim sum p. 23–27", href: "./slides/w03-case-dimsum.html#23-27" }],
        u: [{ th: "อ่าน W04 เรื่องที่ 2", en: "W04 notes, topic 2", href: "./notes/w04.html#p2" }] },
      { k: "P", m: "10 + 30 + 10", t: { th: "ขั้น 6–8 เตรียม ต่อรองสองรอบ บันทึกข้อตกลง", en: "Steps 6–8: prepare, negotiate twice, record" },
        s: [{ th: "ภาพรวม หน้า 16–18", en: "Steps p. 16–18", href: "./slides/w03-visual/index.html#16-18" }],
        u: [{ th: "ตัวอย่าง T00", en: "T00 example", href: "./slides/w03-lab-steps.html#16-18" }, { th: "เช็กชีต ขั้น 6–8", en: "Check sheet 6–8", href: "./handouts/w03-checksheet.html#s6" }, { th: "ใบงาน W04 ข้อ 1–3", en: "W04 handout 1–3", href: "./handouts/w04-lab.html#t1" }] },
      { k: "B", m: "15", t: { th: "พัก", en: "Break" }, n: { th: "คืนซองบัตรบทบาทให้อาจารย์", en: "Return the role card envelope" } },
      { k: "L", m: "40", t: { th: "เรื่องที่ 3 ข้อกำหนดที่ตรวจได้", en: "Topic 3: requirements that can be checked" },
        s: [{ th: "สไลด์ W04 หน้า 16–21", en: "W04 slides p. 16–21", href: "./slides/w04-negotiation.html#16-21" }],
        u: [{ th: "อ่าน W04 เรื่องที่ 3", en: "W04 notes, topic 3", href: "./notes/w04.html#p3" }] },
      { k: "P", m: "20 + 15 + 15", t: { th: "ขั้น 9–10 ร่างรายคน แลกกันตรวจ แล้วแก้", en: "Steps 9–10: draft, peer review, revise" },
        s: [{ th: "ภาพรวม หน้า 19–20", en: "Steps p. 19–20", href: "./slides/w03-visual/index.html#19-20" }],
        u: [{ th: "ตัวอย่าง T00", en: "T00 example", href: "./slides/w03-lab-steps.html#19-20" }, { th: "เช็กชีต ขั้น 9–10", en: "Check sheet 9–10", href: "./handouts/w03-checksheet.html#s9" }, { th: "ใบงาน W04 ข้อ 4–5", en: "W04 handout 4–5", href: "./handouts/w04-lab.html#t4" }] },
      { k: "L", m: "15", t: { th: "เทียบตัวอย่างติ่มซำกับของจริง", en: "Compare the dim sum case with the real shop" },
        s: [{ th: "สไลด์ W04 หน้า 23", en: "W04 slides p. 23", href: "./slides/w04-negotiation.html#23-23" }, { th: "ติ่มซำ หน้า 28–39", en: "Dim sum p. 28–39", href: "./slides/w03-case-dimsum.html#28-39" }] },
      { k: "P", m: "20", t: { th: "เล่าย้อนข้อกำหนด ทีมละหนึ่งข้อ", en: "Trace one requirement per team" },
        s: [{ th: "สไลด์ W04 หน้า 24", en: "W04 slides p. 24", href: "./slides/w04-negotiation.html#24-24" }, { th: "ภาพรวม หน้า 21", en: "Steps p. 21", href: "./slides/w03-visual/index.html#21-21" }],
        u: [{ th: "Flow เอกสาร", en: "Document flow", href: "./slides/w03-visual/index.html#flow" }] },
      { k: "L", m: "15", t: { th: "สรุปทั้งวัน และงานก่อนครั้งที่ 4", en: "Summary and work before class 4" },
        s: [{ th: "สไลด์ W04 หน้า 25–26", en: "W04 slides p. 25–26", href: "./slides/w04-negotiation.html#25-26" }, { th: "ภาพรวม หน้า 22", en: "Steps p. 22", href: "./slides/w03-visual/index.html#22-22" }],
        u: [{ th: "คัดลอกบันทึกแล็บ", en: "Copy the lab record", href: "./handouts/w03-checksheet.html" }, { th: "ก่อนครั้งที่ 4", en: "Before class 4", href: "./notes/w04.html#s4-2" }] },
      { k: "P", m: "30", t: { th: "เวลาสำรอง ทำส่วนที่ค้างและ commit", en: "Spare time: finish and commit" },
        u: [{ th: "สถานะการส่ง", en: "Submission status", href: "./submissions.html" }] }
    ],
    /* flow:end */
    notes: "./notes/w03.html", slides: "./slides/w03-interview.html", lab: "./handouts/w03-lab.html",
    links: [
      { g: "lab", label: { th: "ภาพรวม 10 ขั้น (ภาพและตัวจับเวลา)", en: "Ten steps (visual, with timer)" }, href: "./slides/w03-visual/index.html" },
      { g: "lab", label: { th: "Flow เอกสาร กดดูผลลัพธ์ T00", en: "Document flow with T00 results" }, href: "./slides/w03-visual/index.html#flow" },
      { g: "lab", label: { th: "ตัวอย่าง T00 ทีละขั้น (สไลด์)", en: "T00 example, step by step (slides)" }, href: "./slides/w03-lab-steps.html" },
      { g: "lab", label: { th: "เช็กชีต 10 จุดเช็ก (กรอกเองได้)", en: "Ten-checkpoint check sheet (fill in online)" }, href: "./handouts/w03-checksheet.html" },
      { g: "read", label: { th: "ตัวอย่างทำไปด้วยกัน ตอนที่ 2: ร้านติ่มซำ (กรณีจำลอง)", en: "Worked example, part 2: a dim sum shop (simulated case)" }, href: "./slides/w03-case-dimsum.html" },
      { g: "read", label: { th: "ตัวอย่าง SRS-02 ของทีม T00", en: "Team T00 SRS-02 example" }, href: "https://github.com/se-rmutl/ENGSE206-T00-SE-LabBook-Example/blob/main/srs/SRS-02-requirements.md" },
      { g: "lab", label: { th: "แผ่นบันทึกสัมภาษณ์ (PDF)", en: "Interview record sheet (PDF)" }, href: "./handouts/pdf/ENGSE206-W03-evidence-sheet.pdf" },
      { g: "lab", label: { th: "แม่แบบ SRS-02 (คัดลอกไป srs/)", en: "SRS-02 template (copy into srs/)" }, href: "https://github.com/se-rmutl/engse206-team-template/blob/main/templates/SRS-02-requirements.md" }
    ]
  },
  W04: {
    notes: "./notes/w04.html", slides: "./slides/w04-negotiation.html", lab: "./handouts/w04-lab.html",
    links: [
      { g: "home", label: { th: "ก่อนครั้งที่ 4", en: "Before class 4" }, href: "./notes/w04.html#s4-2" },
      { g: "guide", label: { th: "ห้าคำถามตรวจข้อกำหนด", en: "Five questions for checking a requirement" }, href: "./notes/w04.html#s3-3" }
    ]
  }
};
