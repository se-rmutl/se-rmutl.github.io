/*
 * ENGSE206 · แผนรายครั้งของหน้าหลัก ภาค 2/2569
 * แผนแบบ A (12 ครั้ง) จากร่างแผน 0.2 · เนื้อหาตาม มคอ.3 v1.2 และแผนเชื่อม มคอ.3 v1.2
 * รหัสหน่วยเรียนคง W01–W15 ตาม มคอ.3 v1.2 · ครั้งที่ควบมีสองรหัส (ครั้งที่ 3 = W03+W04)
 * คีย์ของ meetings = id ของแถวคาบในแท็บ "กำหนดการ" ของชีต (รหัสหน่วยแรกของครั้งนั้น)
 * วันเรียนจริงมาจากชีต (schedule.js) ไม่ได้อยู่ในไฟล์นี้
 *
 * links: g = read (อ่านและสไลด์) · lab (ปฏิบัติในห้อง) · home (งานหลังเรียน) · guide (คู่มือ)
 *   ลิงก์สื่อของแต่ละหน่วยมาจาก materials.js (คีย์ W01–W15) ไม่ต้องใส่ซ้ำที่นี่
 */
window.ENGSE206 = window.ENGSE206 || {};
window.ENGSE206.plan = {
  summary: {
    th: "เริ่มจากหาว่าปัญหาเกิดกับใคร เขียนเอกสารข้อกำหนด (SRS) ให้ตรวจได้ แล้วใช้ข้อกำหนดเดิมออกแบบ ทดลองต้นแบบกับผู้ใช้ และส่งต่องานให้ทีมพัฒนา ทีมทำเคสเดียวตลอดภาคใน repo เดียว",
    en: "Find out who is affected, write a verifiable software requirements specification (SRS), then use those requirements to design, test a prototype with users and hand the work over. Each team follows one case all semester in one repository."
  },

  week: [
    { k: { th: "บรรยาย", en: "Lecture" }, h: 2, d: { th: "หลักการ ตัวอย่างจากเคสสาธิต และคำถามก่อนลงมือ", en: "Principles, a worked example and questions before you start" }, where: { th: "ในห้อง", en: "In class" } },
    { k: { th: "ปฏิบัติ", en: "Practice" }, h: 3, d: { th: "ทีมทำส่วนของเล่ม SRS หรือ Design ของเคสตัวเอง แล้วให้เพื่อนตรวจ", en: "Teams build part of their SRS or Design and swap it for a peer check" }, where: { th: "ในห้อง · โน้ตบุ๊ก", en: "In class · laptop" } },
    { k: { th: "ศึกษาเอง", en: "Self-study" }, h: 5, d: { th: "อ่านสื่อ ทำงานต่อจากคาบให้เสร็จ และเตรียมข้อมูลสำหรับครั้งหน้า", en: "Read, finish what you started in class and prepare for next time" }, where: { th: "นอกห้อง", en: "Outside class" } }
  ],

  phases: [
    { id: "req", name: { th: "ส่วนที่ 1", en: "Part 1" }, title: { th: "กำหนดความต้องการ", en: "Requirements" }, sub: { th: "ครั้งที่ 1–6 · W01–W07", en: "Classes 1–6 · W01–W07" },
      ids: ["W01", "W02", "W03", "W04", "H01", "W05", "W06", "W07"], c: "req",
      d: { th: "ฟังและเก็บหลักฐาน เขียนข้อกำหนดที่ตรวจได้ ใช้ Use Case และ Activity แล้วทวนกับทีมอื่นก่อนส่งเล่ม SRS · สอบกลางภาคในครั้งที่ 6",
        en: "Gather evidence, write verifiable requirements, model them with Use Case and Activity diagrams and review with another team before submitting the SRS. The midterm is in class 6." } },
    { id: "des", name: { th: "ส่วนที่ 2", en: "Part 2" }, title: { th: "ออกแบบซอฟต์แวร์", en: "Software design" }, sub: { th: "ครั้งที่ 7–12 · W08–W15", en: "Classes 7–12 · W08–W15" },
      ids: ["W08", "W10", "W11", "W12", "W13", "W15"], c: "des",
      d: { th: "รับคำขอเปลี่ยนแล้วตามผลกระทบ ออกแบบด้วย C4 และ UML ทดลองต้นแบบกับผู้ใช้ ตรวจแบบข้ามทีม แล้วนำเสนอและส่งต่องาน",
        en: "Handle a change request and trace its impact, design with C4 and UML, test a prototype with users, review across teams, then present and hand over." } },
    { id: "exam", name: { th: "สอบ", en: "Exam" }, title: { th: "สอบปลายภาค", en: "Final exam" }, sub: { th: "8–21 มี.ค. 2570", en: "8–21 Mar 2027" },
      ids: ["FIN"], c: "exam",
      d: { th: "วัน เวลา และห้องสอบตามตารางสอบของมหาวิทยาลัย", en: "Date, time and room follow the university exam timetable." } }
  ],

  /* หน่วยเรียนตาม มคอ.3 v1.2 → ครั้งที่ (ใช้หาการ์ดเมื่อลิงก์มาที่ #w04 หรือสื่อของ W04) */
  units: { W01: "W01", W02: "W02", W03: "W03", W04: "W04", W05: "W05", W06: "W06", W07: "W07", W08: "W08", W09: "W08",
    W10: "W10", W11: "W11", W12: "W12", W13: "W13", W14: "W13", W15: "W15" },

  meetings: {
    W01: { no: 1, units: ["W01"], clo: [1], online: true,
      title: { th: "ภาพรวมรายวิชาและพื้นฐานวิศวกรรมความต้องการ", en: "Course overview and requirements engineering basics" },
      topics: [
        { th: "ผลลัพธ์การเรียนรู้ เล่ม SRS และเล่ม Design แผนการเรียน คะแนน และกติกาการใช้ AI", en: "Learning outcomes, the SRS and Design documents, the plan, marking and AI rules" },
        { th: "ปัญหา ความต้องการ และทางแก้ต่างกันอย่างไร", en: "How problems, needs and solutions differ" },
        { th: "กิจกรรมของวิศวกรรมความต้องการ 6 อย่างที่วนหลายรอบ", en: "Six requirements engineering activities that repeat" }
      ],
      lab: { th: "กิจกรรม “แยกก่อนสร้าง” ในห้องย่อยออนไลน์ แยกบัตร 12 ใบเป็นสิ่งที่รู้แล้ว ต้องถามต่อ หรือทางแก้ แล้วบอกว่าอยู่ในเล่มใด · ทำ Pre-test และกรอกข้อมูลรายคน · จับทีม อ่านชุดกรณีศึกษา เลือกเคสอันดับ 1 และเคสสำรอง ตัวแทนทีมกรอกแบบลงทะเบียนทีม แล้วใช้หลัก “แยกก่อนสร้าง” กับเคสของทีม",
        en: "“Separate before you build” in online breakout rooms: sort 12 cards into known facts, open questions or solutions, and say which document each belongs to. Complete the pre-test and personal details form. Form teams, read the case set, choose a first-choice and a backup case, have a representative fill in the team form, then apply “separate before you build” to your own case." },
      self: { th: "อ่านการ์ดเคสของทีมให้จบ ทำงานแรกหลังเลือกเคสให้เสร็จ (ปัญหาหนึ่งประโยค ผู้ได้รับผลกระทบ แยกข้อความในการ์ด และคำถาม 5 ข้อ) · เตรียมบัญชี GitHub ติดตั้ง Git แล้วสร้าง repo จากแม่แบบ · แก้สมาชิกหรือเคสได้ถึง พ. 23 ธ.ค.",
        en: "Read your team's case card in full and finish the first task (a one-sentence problem, who is affected, sorting the card's statements and five questions). Get your GitHub account ready, install Git and create the repository from the template. Members or case can be changed until Wed 23 Dec." },
      evidence: { th: "IND-W01 และ Pre-test ไม่คิดคะแนน ใช้ดูความพร้อม · ทีมและเคสในแบบลงทะเบียนทีม", en: "IND-W01 and the pre-test are not marked; they show readiness. Team and case are in the team form." } },

    W02: { no: 2, units: ["W02"], clo: [1],
      title: { th: "ปัญหา ผู้เกี่ยวข้อง และขอบเขต", en: "Problem, stakeholders and scope" },
      topics: [
        { th: "ผลกระทบ ผู้ใช้ ผู้ตัดสินใจ และสิ่งที่อยู่ในขอบเขต", en: "Impact, users, decision makers and what is in scope" },
        { th: "Problem Brief ของเคสสาธิต SE-LabBook (ทีมตัวอย่าง T00) และเกณฑ์ตรวจ", en: "A Problem Brief for the SE-LabBook worked example (example team T00) and how it is checked" }
      ],
      lab: { th: "ตรวจว่า repo ทีมพร้อมและลิงก์อยู่ในแบบลงทะเบียนทีม คัดลอกแม่แบบ SRS-01 ไปที่ srs/ เติมจากงานแรกของเคสที่ทำไว้ในครั้งที่ 1 แล้ว commit ครั้งแรก",
        en: "Check that the team repository is ready and its link is in the team form, copy the SRS-01 template into srs/, fill it in from the first case task you did in class 1, and make a first commit." },
      self: { th: "เติม Problem Brief และแผนคำถามสำหรับการสัมภาษณ์ในครั้งที่ 3", en: "Complete the Problem Brief and the interview plan for class 3." },
      evidence: { th: "SRS-01", en: "SRS-01" } },

    /* ครั้งที่ 3 มีสองหน่วย การ์ดละหน่วย · เรียนวันเดียว (แถว W03 ป้าย "W03+W04") หรือแยกวัน (มีแถว W04) ก็ได้ cont = ต่อจากครั้งเดิม */
    W03: { no: 3, units: ["W03"], clo: [1, 7],
      title: { th: "สัมภาษณ์และหลักฐาน", en: "Interviews and evidence" },
      topics: [
        { th: "คำถามปลายเปิดและคำถามติดตามที่ไม่ชี้นำ", en: "Open, non-leading questions and follow-ups" },
        { th: "จดคำพูดจริง ติดป้ายที่มา แล้วสรุปเป็นหลักฐาน", en: "Record real words, label the source and turn notes into evidence" }
      ],
      lab: { th: "เก็บแผนสัมภาษณ์ให้ครบ · สัมภาษณ์สองรอบ รอบแรกเพื่อนตอบ รอบที่สอง AI ตอบ · สรุปหลักฐานลง SRS-02 ส่วน ก. และแก้ SRS-01 ตามที่รู้เพิ่ม",
        en: "Finish the interview plan, run two interview rounds (a classmate, then an AI playing the role), write the evidence in SRS-02 part A and update SRS-01." },
      self: { th: "ก่อนเริ่ม W04 ให้ SRS-02 ส่วน ก. มีหลักฐานอย่างน้อย 6 แถวใน main ทุกแถวบอกบทบาทและป้ายที่มา แล้วเขียน IND-W03 ให้เสร็จ", en: "Before W04, have at least six evidence rows in SRS-02 part A on main, each with a role and a source label, and finish IND-W03." },
      evidence: { th: "SRS-02 ส่วน ก. · IND-W03 (ฝึก ไม่คิดคะแนน)", en: "SRS-02 part A · IND-W03 (practice, not marked)" } },

    W04: { no: 3, cont: true, units: ["W04"], clo: [1, 2],
      title: { th: "การต่อรองและข้อกำหนดร่าง", en: "Negotiation and candidate requirements" },
      topics: [
        { th: "ผู้เกี่ยวข้องที่ต้องการต่างกัน ใครเป็นผู้ตัดสิน และการจัดลำดับ", en: "Conflicting stakeholders, who decides, and prioritising" },
        { th: "ข้อกำหนดกำกวมกับข้อที่ตรวจได้", en: "Ambiguous versus verifiable requirements" }
      ],
      lab: { th: "เช็กหลักฐานจาก W03 · ต่อรองสองประเด็น บันทึกอย่างน้อยหนึ่งพร้อมผู้ตัดสินและเหตุผล · แต่ละคนร่างข้อกำหนดหนึ่งข้อพร้อมที่มา แลกกันตรวจ แล้วแก้ เป็นการฝึกก่อน A6",
        en: "Check the W03 evidence, negotiate two issues and record at least one with the decision maker and reason. Each person drafts one requirement with its source, swaps it for review and revises it, as practice for A6." },
      self: { th: "แก้ข้อกำหนดร่างตามความเห็นของเพื่อน และทำ SRS-01 ให้ครบแปดส่วน", en: "Revise your draft from peer feedback and complete all eight parts of SRS-01." },
      evidence: { th: "SRS-02 ส่วน ข. จ. ฉ. · IND-W04 ร่างข้อกำหนด (ฝึก ไม่คิดคะแนน)", en: "SRS-02 parts B, E and F · IND-W04 (practice, not marked)" } },

    H01: { off: true, title: { th: "วันหยุดสิ้นปี", en: "New Year's Eve holiday" } },

    W05: { no: 4, units: ["W05"], clo: [1, 2, 7],
      title: { th: "ข้อกำหนดและแผนภาพ Use Case", en: "Requirements and Use Case diagrams" },
      topics: [
        { th: "ข้อกำหนดเชิงหน้าที่ (FR) คุณภาพ (NFR) ข้อจำกัด และกติกา", en: "Functional (FR) and quality (NFR) requirements, constraints and rules" },
        { th: "บทบาท เป้าหมาย และขอบเขตของ Use Case", en: "Actors, goals and boundaries in a Use Case diagram" }
      ],
      lab: { th: "เขียน FR/NFR และวาด Use Case ใน draw.io จากงานหลักหนึ่งเรื่อง ปรับ SRS-02 และ SRS-03 · ทำ A6 แบบฝึกเขียนข้อกำหนดพร้อมที่มา รายคน ในไฟล์ของตัวเองใน individual/",
        en: "Write FRs and NFRs and draw a Use Case diagram in draw.io for one key task, updating SRS-02 and SRS-03. Complete A6, the individual requirements exercise, in your own file in individual/." },
      self: { th: "ตรวจเงื่อนไขของ NFR ให้วัดได้ และเติมคำอธิบาย Use Case สั้น ๆ", en: "Make the NFR conditions measurable and add short Use Case descriptions." },
      evidence: { th: "SRS-02/03 · A6 (5 คะแนน)", en: "SRS-02/03 · A6 (5 points)" } },

    W06: { no: 5, units: ["W06"], clo: [2],
      title: { th: "แผนภาพ Activity และเกณฑ์ยอมรับ", en: "Activity diagrams and acceptance criteria" },
      topics: [
        { th: "จาก Use Case สู่ขั้นตอนและจุดตัดสินใจ", en: "From a use case to steps and decision points" },
        { th: "ทางปกติ ทางผิดปกติ และเกณฑ์ยอมรับแบบ Given–When–Then", en: "Normal and exception paths, and Given–When–Then acceptance criteria" }
      ],
      lab: { th: "วาด Activity ของงานเดิม ให้เพื่อนใช้เกณฑ์ยอมรับตัดสินทั้งสองเส้นทาง แล้วแก้ชื่อและเงื่อนไขให้ตรงกับ SRS-02/03 · รับชุดซ้อมสอบกลางภาค",
        en: "Draw an Activity diagram for the same task, ask a peer to judge both paths with your acceptance criteria, then align names and conditions with SRS-02/03. Collect the midterm practice set." },
      self: { th: "ทำชุดซ้อมสอบ และเตรียม SRS ให้เพื่อนทีมอื่นตรวจในครั้งหน้า", en: "Work through the practice set and get your SRS ready for another team to review." },
      evidence: { th: "SRS-03 · IND-W06", en: "SRS-03 · IND-W06" },
      note: { th: "ตรงกับสัปดาห์สอบกลางภาคของมหาวิทยาลัย วิชานี้เรียนตามปกติ", en: "Falls in the university midterm week; this course meets as usual." } },

    W07: { no: 6, units: ["A3", "W07"], clo: [1, 2, 3, 7],
      title: { th: "สอบกลางภาค และทวนเล่ม SRS ข้ามทีม", en: "Midterm exam and cross-team SRS review" },
      topics: [
        { th: "A3 สอบกลางภาครายบุคคลในช่วงบรรยาย: หลักฐาน ข้อกำหนด เกณฑ์ยอมรับ และ UML ที่ฝึกแล้ว", en: "A3 individual midterm during the lecture slot: evidence, requirements, acceptance criteria and the UML you practised" },
        { th: "ข้อกำหนดกำกวม ขัดกัน ตกหล่น หรือทำไม่ได้ และการระบุรุ่นด้วย Git", en: "Ambiguous, conflicting, missing or infeasible requirements, and identifying a version with Git" }
      ],
      lab: { th: "ทีมตรวจ SRS ของทีมอื่นด้วยรายการเดียวกัน แล้วจดสิ่งที่ต้องแก้ของเล่มตัวเอง",
        en: "Review another team's SRS with a shared checklist and note what your own document needs to fix." },
      self: { th: "แก้ SRS ตามข้อเสนอแนะ แล้วติด tag A1 ที่รุ่นที่ส่งภายใน จ. 25 ม.ค. · อ่านแหล่งเทคโนโลยีสองทางที่คัดให้ก่อนครั้งที่ 7", en: "Revise the SRS from feedback, then tag the submitted version A1 by Mon 25 Jan. Read the two technology sources provided before class 7." },
      evidence: { th: "A3 สอบกลางภาค (20) · A1 เล่ม SRS (20)", en: "A3 midterm (20) · A1 SRS document (20)" } },

    W08: { no: 7, units: ["W08", "W09"], clo: [3, 4],
      title: { th: "คำขอเปลี่ยน ผลกระทบ และเริ่มออกแบบภาพรวม", en: "Change requests, impact and high-level design" },
      topics: [
        { th: "คำขอเปลี่ยนหนึ่งข้อ ผู้พิจารณา และผลที่ตามมา เทียบรุ่นด้วย Git", en: "One change request, who decides and what follows, comparing versions with Git" },
        { th: "ข้อกำหนดที่กำหนดแนวออกแบบ การแบ่งหน้าที่ และการลดการพึ่งพา", en: "Requirements that drive the design, separation of responsibilities and reducing coupling" },
        { th: "C4 System Context (C1)", en: "C4 System Context (C1)" }
      ],
      lab: { th: "เรียนเต็มวัน · เช้า (W08) วิเคราะห์ข้อกำหนดและเกณฑ์ที่เปลี่ยนใน SRS-04 · บ่าย (W09) วาด C1 เปรียบเทียบเทคโนโลยีสองทางจากแหล่งที่คัดให้ และบันทึกเหตุผลใน DES-01",
        en: "Full day. Morning (W08): analyse the changed requirements and criteria in SRS-04. Afternoon (W09): draw C1, compare two technologies from the given sources and record the rationale in DES-01." },
      self: { th: "เติมตารางผลกระทบ และระบุรุ่นหรือวันที่ของแหล่งที่อ่าน", en: "Complete the impact table and note the version or date of each source you read." },
      evidence: { th: "SRS-04 · DES-01 · IND-W08 และ IND-W09", en: "SRS-04 · DES-01 · IND-W08 and IND-W09" } },

    W10: { no: 8, units: ["W10"], clo: [4, 6],
      title: { th: "ส่วนประกอบระบบและข้อมูลหลัก", en: "System components and core data" },
      topics: [
        { th: "C4 Container (C2) ส่วนรับผิดชอบและการเชื่อมต่อ", en: "C4 Container (C2): responsibilities and connections" },
        { th: "Class Diagram ระดับแนวคิด ความสัมพันธ์ และจำนวน", en: "Conceptual Class diagrams, associations and multiplicity" }
      ],
      lab: { th: "วาด C2 และ Class จากเส้นทางหลักเดียวกัน ให้เพื่อนตามข้อมูลจากข้อกำหนดและชี้จุดที่ต้องแก้ บันทึกการทวนรอบแรกใน DES-04",
        en: "Draw C2 and a Class diagram for the same main path, ask a peer to trace the data from the requirements and point out gaps, and log the first review in DES-04." },
      self: { th: "แก้แบบตามข้อค้นพบ และโยงกลับถึงรหัสข้อกำหนด", en: "Fix the design from the findings and link each change back to a requirement ID." },
      evidence: { th: "DES-01/02 · DES-04 · IND-W10", en: "DES-01/02 · DES-04 · IND-W10" } },

    W11: { no: 9, units: ["W11"], clo: [5, 7],
      title: { th: "ต้นแบบ UI และการทดลองกับผู้ใช้หรือผู้แทน", en: "UI prototypes and testing with users" },
      topics: [
        { th: "wireframe จากภารกิจเดียว feedback หน้าเปล่า และข้อความผิดพลาด", en: "Wireframes for one task, feedback, empty states and error messages" },
        { th: "โจทย์ทดลองที่ไม่ชี้คำตอบ และแยกสิ่งที่สังเกตจากความเห็น", en: "Test tasks that don't give away the answer, and separating observations from opinions" }
      ],
      lab: { th: "ทำต้นแบบกระดาษหรือ Figma ให้ผู้ใช้หรือเพื่อนผู้แทนลองหนึ่งงาน ปรับหนึ่งจุด และเก็บหลักฐานก่อน–หลังใน DES-03",
        en: "Build a paper or Figma prototype, have a user or peer try one task, change one thing and record before/after evidence in DES-03." },
      self: { th: "สรุปสิ่งที่สังเกต จำนวนและบทบาทของผู้ทดลองตามจริง", en: "Summarise what you observed and report the number and roles of participants truthfully." },
      evidence: { th: "DES-03 · IND-W11", en: "DES-03 · IND-W11" } },

    W12: { no: 10, units: ["W12"], clo: [3, 4, 6, 7],
      title: { th: "ปฏิสัมพันธ์ระหว่างส่วนและอินเทอร์เฟซ", en: "Interactions and interfaces" },
      topics: [
        { th: "Sequence Diagram ข้อความ ทางเลือก และทางผิดปกติ", en: "Sequence diagrams: messages, alternatives and exception paths" },
        { th: "ข้อตกลงข้อมูลเข้า–ออก การตรวจข้อมูล และผลเมื่อผิดเงื่อนไข", en: "Input/output contracts, validation and what happens when conditions fail" }
      ],
      lab: { th: "เติม Sequence ทางปกติและผิดปกติ ตรวจให้ภาพ ข้อมูล และรหัสข้อกำหนดตรงกัน · ท้ายคาบทุกคนส่งหลักฐานสั้นสำหรับ A5 ในไฟล์ของตัวเองใน individual/",
        en: "Complete normal and exception Sequence diagrams and check that diagrams, data and requirement IDs agree. At the end of class, everyone submits a short A5 evidence snapshot in their own file in individual/." },
      self: { th: "เตรียมอธิบายงานของตัวเอง ผลทดลอง และเหตุผลที่แก้แบบ สำหรับสัมภาษณ์ A5 · เริ่มโครง DES-05 (งานรุ่นแรก ความเสี่ยง สิ่งที่ต้องหาเพิ่ม)", en: "Prepare to explain your own work, test results and design changes for the A5 interview. Start a DES-05 outline (first release, risks, what still needs finding out)." },
      evidence: { th: "DES-02 · หลักฐานรายคนสำหรับ A5", en: "DES-02 · individual A5 evidence snapshot" } },

    W13: { no: 11, units: ["W13", "W14"], clo: [3, 4, 5, 6, 7],
      title: { th: "ตรวจแบบข้ามทีม ทดลองซ้ำ และบทต่อยอด", en: "Cross-team design review, retesting and next steps" },
      topics: [
        { th: "ตรวจ NFR ความสอดคล้อง และจัดลำดับข้อค้นพบตามผลกระทบ", en: "Checking NFRs and consistency, and prioritising findings by impact" },
        { th: "เทียบผลก่อน–หลัง จำนวนผู้ทดลอง และข้อจำกัด", en: "Before/after results, number of participants and limitations" },
        { th: "ขอบเขตงานรุ่นแรกและความเสี่ยง สำหรับต่อยอดโครงงานปี 3", en: "First-release scope and risks for a year-three project" }
      ],
      lab: { th: "เรียนเต็มวัน · เช้า (W13) ทีมตรวจ SRS, C4, UML และต้นแบบของทีมอื่น เลือกจุดสำคัญหนึ่งจุดมาแก้ · สัมภาษณ์ A5 รอบแรกราวครึ่งห้อง · บ่าย (W14) ทดลองซ้ำเฉพาะจุดที่แก้ และเติม DES-05 ที่เริ่มโครงไว้",
        en: "Full day. Morning (W13): review another team's SRS, C4, UML and prototype and pick one important finding to fix. A5 interviews, first round (about half the class). Afternoon (W14): retest only what changed and fill in the DES-05 draft you started." },
      self: { th: "ปิดรายการที่ต้องแก้ และตรวจลิงก์รุ่นทั้งสองเล่ม", en: "Close the fix list and check the version links in both documents." },
      evidence: { th: "DES-03/04/05 · A5 รอบแรก", en: "DES-03/04/05 · A5 first round" } },

    W15: { no: 12, units: ["W15"], clo: [4, 5, 6, 7],
      title: { th: "นำเสนอ รับข้อเสนอแนะ และส่งต่องาน", en: "Presentation, feedback and handover" },
      topics: [
        { th: "เส้นทางจากปัญหา ข้อกำหนด แบบ ถึงผลทดลอง", en: "The path from problem and requirements to design and test results" },
        { th: "การส่งต่องานและการสื่อสารไทย/อังกฤษ", en: "Handing over and communicating in Thai and English" }
      ],
      lab: { th: "นำเสนอทีมละ 4 นาที ถามและให้ข้อเสนอแนะ 2 นาที บันทึกว่าจะปรับหรือคงแบบพร้อมเหตุผล แล้วแก้ ตรวจลิงก์ และติด tag A2 ภายในวันเดียวกัน · สัมภาษณ์ A5 ที่เหลือ",
        en: "Four-minute team presentations with two minutes of questions and feedback. Record what you will change or keep and why, then fix, check links and tag A2 the same day. Remaining A5 interviews." },
      self: { th: "ทบทวนเพื่อสอบปลายภาค: ผลกระทบของการเปลี่ยนข้อกำหนด Sequence และความสอดคล้องของแบบ", en: "Revise for the final: the impact of requirement changes, Sequence diagrams and design consistency." },
      evidence: { th: "A2 เล่ม Design ต้นแบบ และการนำเสนอ (30) · A5", en: "A2 Design document, prototype and presentation (30) · A5" } },

    FIN: { exam: true, units: ["A4"], clo: [3, 4],
      title: { th: "สอบปลายภาค", en: "Final exam" },
      topics: [
        { th: "A4 รายบุคคล 15 คะแนน: ผลกระทบของการเปลี่ยนข้อกำหนด และสร้างหรือเติม Sequence พร้อมอธิบายความสอดคล้องกับ Class หรือ C2", en: "A4, individual, 15 points: the impact of requirement changes, and building or completing a Sequence diagram that is consistent with the Class diagram or C2" }
      ],
      lab: { th: "วัน เวลา ห้อง และเครื่องมือที่อนุญาตตามประกาศสอบ", en: "Date, time, room and permitted tools follow the exam announcement." } }
  },

  /* ส่วนของสองเล่ม · from/to = ครั้งที่ที่ทำ (1–12) */
  books: [
    { id: "SRS", t: { th: "เล่ม SRS", en: "SRS document" }, a: "A1", pts: 20, due: { th: "tag A1 ภายใน 25 ม.ค. · ให้คะแนน SRS-01 ถึง 03", en: "Tag A1 by 25 Jan · marks SRS-01 to 03" },
      parts: [
        { id: "SRS-01", t: { th: "ปัญหา ผู้ใช้ เป้าหมาย วิธีเดิม ขอบเขต ข้อจำกัด และข้อสมมติ", en: "Problem, users, goals, current practice, scope, constraints and assumptions" }, from: 2, to: 3 },
        { id: "SRS-02", t: { th: "ใบบันทึกหลักฐานและการต่อรอง ตาราง FR/NFR พร้อมรหัส ที่มา ลำดับ และเกณฑ์ยอมรับ", en: "Evidence and negotiation log; FR/NFR table with IDs, sources, priority and acceptance criteria" }, from: 3, to: 6 },
        { id: "SRS-03", t: { th: "Use Case ภาพรวมพร้อมคำอธิบายสั้น และ Activity ของงานสำคัญ", en: "Use Case overview with short descriptions, and Activity diagrams for key tasks" }, from: 4, to: 6 },
        { id: "SRS-04", t: { th: "baseline รุ่น บันทึกการเปลี่ยน ผลกระทบ และตารางเชื่อมโยง (ทำหลังส่ง A1 ไม่อยู่ในคะแนน A1)", en: "Baseline version, change log, impact and traceability table (after A1; not part of A1)" }, from: 6, to: 7 }
      ] },
    { id: "DES", t: { th: "เล่ม Design", en: "Design document" }, a: "A2", pts: 30, due: { th: "tag A2 ในครั้งที่ 12 · 4 มี.ค.", en: "Tag A2 in class 12 · 4 Mar" },
      parts: [
        { id: "DES-01", t: { th: "design drivers ทางเลือกและเหตุผล C4 Context และ Container", en: "Design drivers, options and rationale; C4 Context and Container" }, from: 7, to: 8 },
        { id: "DES-02", t: { th: "Class, Sequence ข้อมูล กติกา และอินเทอร์เฟซของเส้นทางตัวแทน", en: "Class, Sequence, data, rules and interfaces for a representative path" }, from: 8, to: 10 },
        { id: "DES-03", t: { th: "ต้นแบบ UI งานทดลอง ผลที่สังเกต ข้อจำกัด และก่อน–หลังแก้", en: "UI prototype, test tasks, observations, limitations and before/after" }, from: 9, to: 11 },
        { id: "DES-04", t: { th: "การทวนแบบ ข้อเสนอแนะที่ให้และรับ เหตุผลปรับหรือคง และการนำเสนอ", en: "Design review, feedback given and received, reasons to change or keep, and the presentation" }, from: 8, to: 12 },
        { id: "DES-05", t: { th: "บทสรุปต่อยอด 1–2 หน้า: ความเป็นไปได้ ความเสี่ยง งานรุ่นแรก และข้อมูลที่ต้องหาเพิ่ม", en: "One- to two-page next-steps summary: feasibility, risks, first release and what still needs finding out" }, from: 10, to: 12 }
      ] }
  ],

  /* การประเมิน 100 คะแนน · ทีม 50 เดี่ยว 50 */
  assess: [
    { id: "A1", t: { th: "เล่ม SRS", en: "SRS document" }, scope: "ทีม", pts: 20, when: { th: "หลังครั้งที่ 6 · ภายใน 25 ม.ค.", en: "After class 6 · by 25 Jan" }, clo: "CLO1–2" },
    { id: "A2", t: { th: "เล่ม Design ต้นแบบ และการนำเสนอ", en: "Design document, prototype and presentation" }, scope: "ทีม", pts: 30, when: { th: "ครั้งที่ 12 · 4 มี.ค.", en: "Class 12 · 4 Mar" }, clo: "CLO4–7" },
    { id: "A3", t: { th: "สอบกลางภาค", en: "Midterm exam" }, scope: "เดี่ยว", pts: 20, when: { th: "ครั้งที่ 6 · 21 ม.ค. ในคาบ", en: "Class 6 · 21 Jan, in class" }, clo: "CLO1–2" },
    { id: "A4", t: { th: "สอบปลายภาค", en: "Final exam" }, scope: "เดี่ยว", pts: 15, when: { th: "8–21 มี.ค. ตามตารางสอบ", en: "8–21 Mar, exam timetable" }, clo: "CLO3–4" },
    { id: "A5", t: { th: "สัมภาษณ์รายคนพร้อมหลักฐานงานของตน", en: "Individual interview with evidence of your own work" }, scope: "เดี่ยว", pts: 10, when: { th: "ครั้งที่ 11–12", en: "Classes 11–12" }, clo: "CLO5–7" },
    { id: "A6", t: { th: "แบบฝึกเขียนข้อกำหนดพร้อมที่มา", en: "Requirements-writing exercise with sources" }, scope: "เดี่ยว", pts: 5, when: { th: "ครั้งที่ 4 · 7 ม.ค.", en: "Class 4 · 7 Jan" }, clo: "CLO2, 7" }
  ],

  clo: [
    { n: 1, t: { th: "วิเคราะห์ปัญหาและความต้องการจากผู้มีส่วนได้ส่วนเสีย เลือกวิธีเก็บข้อมูล ระบุความขัดแย้ง และเสนอการจัดลำดับที่มีหลักฐานรองรับ", en: "Analyse stakeholder problems and needs using suitable elicitation methods, and justify negotiated priorities with evidence." }, by: ["A3"] },
    { n: 2, t: { th: "จัดทำและตรวจสอบข้อกำหนดให้ชัดเจน สอดคล้อง และทดสอบได้ โดยเชื่อมกับแหล่งที่มาและเกณฑ์ยอมรับ", en: "Produce and validate clear, consistent and testable requirements linked to sources and acceptance criteria." }, by: ["A3", "A6"] },
    { n: 3, t: { th: "จัดการการเปลี่ยนแปลงความต้องการ วิเคราะห์ผลกระทบ และรักษาประวัติรุ่นกับการตรวจสอบย้อนกลับถึงแบบ", en: "Manage requirement changes by analysing impact and keeping version history and traceability to the design." }, by: ["A4"] },
    { n: 4, t: { th: "ออกแบบโครงสร้าง ส่วนประกอบ อินเทอร์เฟซ และข้อมูลให้สอดคล้องกับข้อกำหนด พร้อมอธิบายเหตุผล", en: "Design structures, components, interfaces and data consistent with the requirements, and justify the decisions." }, by: ["A4"] },
    { n: 5, t: { th: "ออกแบบต้นแบบการปฏิสัมพันธ์ และปรับปรุงจากหลักฐานการทดลองกับผู้ใช้หรือผู้แทน", en: "Design interaction prototypes and improve them using evidence from testing with users or representatives." }, by: ["A5"] },
    { n: 6, t: { th: "ประเมินแบบเทียบกับข้อกำหนดและเกณฑ์คุณภาพ ระบุข้อจำกัด และเสนอการปรับปรุงที่ตรวจย้อนกลับได้", en: "Evaluate designs against requirements and quality criteria, identify limitations and propose traceable improvements." }, by: ["A5"] },
    { n: 7, t: { th: "สื่อสารข้อกำหนด เหตุผลการออกแบบ และผลกระทบ ด้วยเอกสารและการนำเสนอไทย/อังกฤษ อ้างอิงแหล่งข้อมูลและรายงานหลักฐานอย่างซื่อสัตย์", en: "Communicate requirements, design rationale and impact in Thai and English documents and presentations, with attribution and honest evidence." }, by: ["A5", "A6"] }
  ],

  rules: [
    { t: { th: "งานทีมดี ไม่ได้แปลว่าทุกคนผ่าน CLO", en: "A good team result does not mean everyone meets the CLOs" },
      d: { th: "ผล CLO รายคนดูจากงานเดี่ยว A3–A6 เท่านั้น ทุกคนต้องอธิบายงานที่ตัวเองทำได้", en: "Individual CLO results come from individual work A3–A6 only. Everyone must be able to explain their own work." } },
    { t: { th: "หลักฐานต้องบอกที่มาตามจริง", en: "Label evidence honestly" },
      d: { th: "ระบุว่าข้อมูลมาจากผู้ใช้จริง บทบาทสมมติ หรือข้อสมมติ บทสนทนาจาก AI ไม่ใช่เสียงของผู้ใช้", en: "Say whether evidence comes from real users, role-play or assumptions. An AI conversation is not a user's voice." } },
    { t: { th: "ทุกงานที่มีคะแนน ได้ฝึกก่อนเสมอ", en: "Every marked task is practised first" },
      d: { th: "แบบฝึก IND-Wxx ใช้รับข้อเสนอแนะ ไม่คิดคะแนน", en: "IND-Wxx exercises are for feedback and are not marked." } },
    { t: { th: "ส่งผ่าน repo ทีมเสมอ", en: "Always submit through the team repository" },
      d: { th: "ระบุรุ่นที่ส่งด้วย tag (A1 และ A2) และตรวจว่าอาจารย์เปิดลิงก์ในเล่มได้", en: "Mark the submitted version with a tag (A1 and A2) and check that the instructor can open the links in your documents." } }
  ],

  grades: "A 80 · B+ 75 · B 70 · C+ 65 · C 60 · D+ 55 · D 50 · F < 50"
};
