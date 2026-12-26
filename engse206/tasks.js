/*
 * ENGSE206 · รายละเอียดของงานแต่ละชิ้น (ส่วนที่ไม่เปลี่ยนตามวัน)
 * วันครบกำหนด ประเภท และที่ส่ง มาจากแท็บ "กำหนดการ" ในชีตผู้สอน (หรือ schedule-data.js)
 * ไฟล์นี้บอก: ชื่อภาษาอังกฤษ (en) สั่งในคาบใด (assigned = id ของคาบ) ทำเพื่ออะไร (why) ขั้นตอน (steps)
 *   ถือว่าเสร็จเมื่อใด (done) เวลาโดยประมาณ (time) และลิงก์ (links)
 * ใบงานและเอกสารไม่มีเฉลย เกณฑ์ละเอียดประกาศพร้อมงาน
 */
(() => {
  const SRS = { th: "เล่ม SRS", en: "SRS document" };
  const DES = { th: "เล่ม Design", en: "Design document" };
  const part = (book, what, assigned, en, extra) => Object.assign({
    en, assigned,
    why: { th: "ส่วนนี้เป็นส่วนหนึ่งของ" + book.th + " ในคาบที่ครบกำหนดจะใช้ต่อ หรือให้ทีมอื่นและอาจารย์เปิดดู จึงต้องอยู่บน main ก่อนคาบเริ่ม",
      en: "This section is part of the " + book.en + ". The class it is due in builds on it or reviews it, so it must be on main before class starts." },
    steps: [what,
      { th: "commit และ push ขึ้น main ระบุในข้อความ commit ว่าแก้ส่วนใด", en: "Commit and push to main, naming the section you changed in the commit message." }],
    done: { th: "อยู่บน main ก่อนคาบเริ่ม และแต่ละข้ออ้างรหัสข้อกำหนดหรือหลักฐานที่เกี่ยวข้องได้", en: "It is on main before class starts, and each point cites the related requirement IDs or evidence." },
    time: { th: "ส่วนที่ทำไม่เสร็จในคาบ ใช้เวลาศึกษาเองของสัปดาห์นั้น (ราว 5 ชม.)", en: "Whatever is unfinished in class, within that week's self-study time (about 5 hours)" }
  }, extra || {});

  const items = {
    I01: { en: "Pre-test and personal details", assigned: "W01",
      why: { th: "อาจารย์ใช้อีเมล @live ติดต่อ และใช้ GitHub username ตรวจงานใน repo ทั้งภาค Pre-test ไม่คิดคะแนน ใช้ดูพื้นฐานเพื่อวางแผนการสอน",
        en: "Your @live email is used to contact you and your GitHub username to check work in the repository all semester. The pre-test is not marked; it helps plan teaching." },
      steps: [
        { th: "เปิดลิงก์แบบ Pre-test ที่อาจารย์ส่งในคาบ เลือก “รหัส ชื่อ-นามสกุล” ของตัวเองจากรายชื่อ", en: "Open the pre-test link shared in class and choose your own “ID and full name” from the list." },
        { th: "กรอกอีเมล @live.rmutl.ac.th และ GitHub username ให้ถูก", en: "Enter your @live.rmutl.ac.th email and GitHub username correctly." },
        { th: "ทำ Pre-test 20 ข้อด้วยตัวเอง ไม่ค้น ไม่ใช้ AI", en: "Answer the 20 pre-test questions on your own, without searching or AI." }
      ],
      done: { th: "ขึ้นหน้า “ส่งแล้ว” ถ้ากรอกอีเมลหรือ GitHub ผิด แจ้งอาจารย์ในแชตของคาบ ไม่ต้องส่งใหม่", en: "You see the “submitted” page. If your email or GitHub username is wrong, tell the instructor in the class chat; do not submit again." },
      time: { th: "20 นาที · ในคาบ", en: "20 minutes · in class" } },

    REG: { en: "Register your team and choose a case (representative)", assigned: "W01",
      why: { th: "อาจารย์ต้องรู้ว่าใครอยู่ทีมไหนและทำเคสอะไรก่อนออกรหัสทีม และต่อมาต้องรู้ว่า repo ของทีมอยู่ที่ไหน ระบบจึงตรวจงานได้ · เลือกเคสในครั้งที่ 1 ทีมจึงอ่านเคสและเริ่มคิดได้ก่อนครั้งที่ 2", en: "The instructor needs to know who is in each team and which case it takes before issuing team codes, and later where the repository is, so work can be checked. Choosing in class 1 lets teams read their case before class 2." },
      steps: [
        { th: "ในคาบครั้งที่ 1 ตกลงสมาชิก 3–4 คน อ่านชุดกรณีศึกษาด้วยกัน แล้วเลือกเคสอันดับ 1 และเคสสำรอง", en: "In class 1, agree on 3–4 members, read the case set together and choose a first-choice case and a backup." },
        { th: "ตัวแทนหนึ่งคนเปิดลิงก์แบบลงทะเบียนทีมจากกลุ่มของชั้นเรียน เลือกตัวเองและสมาชิกจากรายชื่อ ใส่ชื่อทีมและเคส ถ้ายังไม่มี repo ข้ามหน้านั้นแล้วกดส่งได้เลย", en: "One representative opens the team form link from the class group, chooses the members from the list, and enters the team name and cases. If you have no repository yet, skip that page and submit." },
        { th: "คัดลอกลิงก์ “แก้ไขคำตอบ” เก็บไว้และส่งให้เพื่อนในทีม แก้สมาชิกและเคสได้ถึง พ. 23 ธ.ค.", en: "Copy the “edit response” link and share it with your team. Members and case can be changed until Wed 23 Dec." },
        { th: "เริ่มงานแรกของเคสตามหน้า README ของชุดกรณีศึกษา: ปัญหาหนึ่งประโยค ผู้ได้รับผลกระทบ และคำถาม 5 ข้อ", en: "Start the first task in the case set README: a one-sentence problem, who is affected and five questions." }
      ],
      done: { th: "ตัวแทนส่งแล้ว ทุกคนเห็นชื่อตัวเองในคำตอบ ทีมมีลิงก์แก้ไขคำตอบ และเคสของทีมขึ้นในตารางเคสบนหน้าลงทะเบียนทีม", en: "The representative has submitted, everyone's name is in the response, the team has kept the edit link, and the team's case shows in the case table on the sign-up page." },
      time: { th: "15 นาทีเลือกเคส · 5 นาทีกรอกแบบ", en: "15 minutes to choose a case · 5 minutes for the form" },
      links: [{ label: { th: "ชุดกรณีศึกษา", en: "Case set" }, href: "https://github.com/se-rmutl/ENGSE206-T00-SE-LabBook-Example/tree/main/cases" },
        { label: { th: "เคสที่มีทีมแล้ว", en: "Cases taken" }, href: "register.html#cases" }] },

    D01: { en: "Create the team repository, add tkeatkaew and put its link in the team form", assigned: "W01",
      why: { th: "งานกลุ่มและงานเดี่ยวทุกชิ้นส่งใน repo นี้ ทุกทีมใช้แม่แบบเดียวกัน ตำแหน่งไฟล์จึงตรงกันและระบบตรวจได้", en: "All team and individual work is submitted here. Every team uses the same template, so file locations match and can be checked." },
      steps: [
        { th: "สร้าง repo จาก se-rmutl/engse206-team-template ชื่อ engse206-2569-s1-<ชื่อทีม> แบบ Private (สร้างได้ตั้งแต่ครั้งที่ 1)", en: "Create a private repository from se-rmutl/engse206-team-template named engse206-2569-s1-<team> (possible from class 1)." },
        { th: "Settings › Collaborators เพิ่ม tkeatkaew และเพื่อนในทีม", en: "Settings › Collaborators: add tkeatkaew and your teammates." },
        { th: "เปิดลิงก์ “แก้ไขคำตอบ” ของแบบลงทะเบียนทีม ใส่ลิงก์ repo และตอบว่าเพิ่ม tkeatkaew แล้ว", en: "Open the team form's “edit response” link, add the repository link and confirm that tkeatkaew is added." }
      ],
      done: { th: "สมาชิกรับคำเชิญครบ ลิงก์ repo อยู่ในแบบลงทะเบียนทีม และหน้าสถานะการส่งเปิด repo ได้", en: "Every member has accepted, the repository link is in the team form, and the status page can open the repository." },
      time: { th: "15 นาที", en: "15 minutes" },
      links: [{ label: { th: "ขั้นตอนสร้าง repo", en: "How to create the repository" }, href: "register.html#repo" },
        { label: { th: "แม่แบบ repo ทีม", en: "Team repository template" }, href: "https://github.com/se-rmutl/engse206-team-template" },
        { label: { th: "repo ตัวอย่าง SE-LabBook", en: "SE-LabBook example repository" }, href: "https://github.com/se-rmutl/ENGSE206-T00-SE-LabBook-Example" }] },

    "SRS-01": part(SRS, { th: "คัดลอก templates/SRS-01-problem.md ไปที่ srs/ แล้วเติม Problem Brief: ปัญหา ผลกระทบ ผู้ใช้ ผู้ตัดสินใจ เป้าหมาย วิธีเดิม ขอบเขต ข้อจำกัด และข้อสมมติ เริ่มจากงานแรกที่ทำไว้หลังเลือกเคส", en: "Copy templates/SRS-01-problem.md to srs/ and complete the Problem Brief: problem, impact, users, decision makers, goals, current practice, scope, constraints and assumptions, starting from the first task you did after choosing the case." },
      "W02", "SRS-01 Problem, users and scope (Problem Brief)"),
    "SRS-02": part(SRS, { th: "บันทึกหลักฐานจากการสัมภาษณ์ ระบุที่มาว่าจริง จำลอง หรือข้อสมมติ และเติมตาราง FR/NFR พร้อมรหัส ลำดับ และเกณฑ์ยอมรับ", en: "Record interview evidence labelled real, simulated or assumed, and fill the FR/NFR table with IDs, priority and acceptance criteria." },
      "W03", "SRS-02 Evidence, negotiation and FR/NFR table", { steps: [
        { th: "W03: คัดลอกแม่แบบล่าสุดไปที่ srs/SRS-02-requirements.md แล้วเติมส่วน ก. หลักฐานอย่างน้อย 6 แถว ต้องอยู่บน main ก่อนเริ่ม W04 แม้ทั้งไฟล์จะยังไม่ครบกำหนด", en: "W03: copy the latest template to srs/SRS-02-requirements.md and fill in part A with at least six evidence rows. It must be on main before W04 starts, even though the whole file is due later." },
        { th: "W04: เพิ่มหลักฐานจากวงต่อรอง แล้วเขียนส่วน ข. ข้อตกลง จ. กติกา และ ฉ. เรื่องที่ยังต้องยืนยัน", en: "W04: add evidence from the negotiation, then write part B (agreements), E (rules) and F (open questions)." },
        { th: "ครั้งที่ 4–5: รวมข้อกำหนดร่างของสมาชิกเข้าส่วน ค. และเขียนส่วน ง. NFR พร้อมรหัส ลำดับ และเกณฑ์ยอมรับ", en: "Classes 4–5: bring members' draft requirements into part C and write part D (NFRs) with IDs, priority and acceptance criteria." },
        { th: "commit และ push ขึ้น main ระบุในข้อความ commit ว่าแก้ส่วนใด", en: "Commit and push to main, naming the section you changed in the commit message." }] }),
    "SRS-03": part(SRS, { th: "วาด Use Case ภาพรวมพร้อมคำอธิบายสั้น และ Activity ของงานสำคัญ ทั้งทางปกติและทางผิดปกติ", en: "Draw the Use Case overview with short descriptions, and Activity diagrams for key tasks covering normal and exception paths." },
      "W05", "SRS-03 Use Case and Activity diagrams"),
    "SRS-04": part(SRS, { th: "บันทึกคำขอเปลี่ยน ข้อกำหนดและเกณฑ์ที่กระทบ เปรียบเทียบรุ่นด้วย Git และเติมตารางเชื่อมโยงถึงแบบ", en: "Log the change request and the affected requirements and criteria, compare versions with Git, and extend the traceability table to the design." },
      "W08", "SRS-04 Change request, impact and traceability",
      { why: { th: "ทำหลังส่ง A1 จึงไม่อยู่ในคะแนน A1 แต่เล่ม Design ใช้ต่อ และเป็นแบบฝึกเรื่องผลกระทบของการเปลี่ยนข้อกำหนดก่อนสอบปลายภาค",
        en: "This comes after A1, so it is not part of A1. The Design document builds on it, and it is practice for the final exam on the impact of requirement changes." } }),
    "DES-01": part(DES, { th: "บันทึก design drivers ทางเลือกสองทางพร้อมแหล่งอ้างอิงและเหตุผล และวาด C4 Context กับ Container", en: "Record design drivers and two options with sources and rationale, and draw C4 Context and Container diagrams." },
      "W08", "DES-01 Design rationale and C4 Context/Container"),
    "DES-02": part(DES, { th: "วาด Class และ Sequence ของเส้นทางตัวแทน ระบุข้อมูล กติกา และอินเทอร์เฟซ ให้รหัสข้อกำหนดตรงกัน", en: "Draw Class and Sequence diagrams for a representative path, with data, rules and interfaces that match the requirement IDs." },
      "W10", "DES-02 Class, Sequence and interfaces"),
    "DES-03": part(DES, { th: "เก็บต้นแบบ งานทดลอง สิ่งที่สังเกต ข้อจำกัด และหลักฐานก่อน–หลังแก้", en: "Keep the prototype, test tasks, observations, limitations and before/after evidence." },
      "W11", "DES-03 UI prototype and test results"),
    "DES-04": part(DES, { th: "บันทึกข้อเสนอแนะที่ให้และรับจากการทวนแบบ และเหตุผลที่ปรับหรือคงแบบ", en: "Record the feedback given and received in design reviews, and why you changed or kept each part." },
      "W10", "DES-04 Design review and feedback"),
    "DES-05": part(DES, { th: "เขียนบทสรุปต่อยอด 1–2 หน้า: ความเป็นไปได้ ความเสี่ยง งานรุ่นแรก และข้อมูลที่ต้องหาเพิ่ม", en: "Write a one- to two-page next-steps summary: feasibility, risks, first release and what still needs finding out." },
      "W13", "DES-05 Next-steps summary"),

    A6: { en: "A6 Requirements-writing exercise (individual)", assigned: "W05",
      why: { th: "วัดว่าเขียนข้อกำหนดที่ตรวจได้และอ้างที่มาได้ด้วยตัวเอง (CLO2 และ CLO7) หลังฝึกและรับข้อเสนอแนะแล้วในครั้งที่ 3", en: "Checks that you can write a verifiable requirement and cite its source yourself (CLO2 and CLO7), after practice and feedback in class 3." },
      steps: [
        { th: "เขียนในไฟล์ของตัวเองในโฟลเดอร์ individual/ ชื่อไฟล์ตามที่แม่แบบกำหนด ลงท้ายด้วยรหัสนักศึกษาเต็ม", en: "Write in your own file in individual/, named as the template says and ending with your full student ID." },
        { th: "commit และ push จากบัญชี GitHub ของตัวเองก่อนเลิกคาบ", en: "Commit and push from your own GitHub account before class ends." }
      ],
      done: { th: "ไฟล์ของคุณอยู่บน main ก่อนเลิกคาบ และ commit เป็นชื่อบัญชีของคุณ", en: "Your file is on main before class ends, committed from your own account." },
      time: { th: "25 นาที · ในคาบ", en: "25 minutes · in class" } },

    A3: { en: "Midterm exam (A3)", assigned: "W06",
      why: { th: "สอบรายบุคคลเรื่องหลักฐาน ข้อกำหนด เกณฑ์ยอมรับ และ UML ที่ฝึกแล้ว รวมการสร้างหรือเติม Use Case หรือ Activity ขนาดเล็ก", en: "An individual exam on evidence, requirements, acceptance criteria and the UML you practised, including building or completing a small Use Case or Activity diagram." },
      steps: [{ th: "ทำชุดซ้อมที่แจกในครั้งที่ 5", en: "Work through the practice set from class 5." }],
      time: { th: "ช่วงบรรยายของครั้งที่ 6", en: "Lecture slot of class 6" } },

    A1: { en: "A1 SRS document (submitted version)", assigned: "W07",
      why: { th: "เล่ม SRS ของทีม 20 คะแนน ให้คะแนนจาก SRS-01 ถึง 03 รุ่นที่ติด tag A1 หลังทวนข้ามทีม", en: "The team SRS, 20 points, marked from SRS-01 to 03 in the version tagged A1 after the cross-team review." },
      steps: [
        { th: "แก้ตามรายการที่ได้จากการทวนในครั้งที่ 6", en: "Fix the issues found in the class 6 review." },
        { th: "ตรวจว่าทุกข้อกำหนดโยงถึงหลักฐานและเกณฑ์ยอมรับ", en: "Check that every requirement links to evidence and an acceptance criterion." },
        { th: "push ขึ้น main แล้วติด tag A1 ที่ commit ที่จะส่ง: `git tag A1` แล้ว `git push origin A1` หรือบน GitHub ที่ Releases › Draft a new release", en: "Push to main, then tag the commit you are submitting: `git tag A1` and `git push origin A1`, or on GitHub via Releases › Draft a new release." }
      ],
      done: { th: "tag A1 อยู่บน GitHub ก่อนครบกำหนด และชี้ commit ที่มี SRS-01 ถึง 03 ครบ", en: "Tag A1 is on GitHub before the deadline and points to a commit with SRS-01 to 03 complete." } },

    A5S: { en: "Individual evidence snapshot for A5", assigned: "W12",
      why: { th: "อาจารย์อ่านประกอบการสัมภาษณ์ A5 ไม่ตัดสินจากการพูด 4 นาทีอย่างเดียว", en: "Read alongside your A5 interview, so the result does not rest on a four-minute conversation alone." },
      steps: [
        { th: "เขียนในไฟล์ของตัวเองในโฟลเดอร์ individual/ อ้างผลทดลองหนึ่งงาน ข้อค้นพบจากการทวนแบบหนึ่งรายการ สิ่งที่แก้ เหตุผล และแหล่งข้อมูล", en: "In your own file in individual/, cite one test result, one design-review finding, what you changed, why, and your sources." },
        { th: "commit และ push จากบัญชี GitHub ของตัวเองก่อนเลิกคาบ", en: "Commit and push from your own GitHub account before class ends." }
      ],
      time: { th: "ท้ายคาบครั้งที่ 10", en: "End of class 10" } },

    A5: { en: "A5 Individual interview with evidence", assigned: "W13",
      why: { th: "ทุกคนอธิบายงานที่ตัวเองทำ ผลทดลอง และเหตุผลที่แก้แบบ (CLO5–7) ใช้หลักฐานสั้นจากครั้งที่ 10", en: "Each person explains their own work, test results and design changes (CLO5–7), using the snapshot from class 10." },
      time: { th: "ประมาณ 4 นาทีต่อคน · ครั้งที่ 11–12", en: "About 4 minutes each · classes 11–12" } },

    A2: { en: "A2 Design document, prototype and presentation", assigned: "W15",
      why: { th: "เล่ม Design ของทีม 30 คะแนน ดูคุณภาพของแบบ ผลการประเมิน และการสื่อสาร ไม่ให้คะแนนคุณภาพ SRS ซ้ำ", en: "The team Design, 30 points: design quality, evaluation and communication. SRS quality is not marked again." },
      steps: [
        { th: "นำเสนอในคาบและบันทึกว่าจะปรับหรือคงแบบพร้อมเหตุผล", en: "Present in class and record what you will change or keep, and why." },
        { th: "แก้และตรวจลิงก์ push ขึ้น main แล้วติด tag A2 ที่ commit สุดท้าย ภายใน 23:59 วันเดียวกัน", en: "Fix and check the links, push to main, then tag the final commit A2 by 23:59 the same day." }
      ] },

    A4: { en: "Final exam (A4)", assigned: "W15",
      why: { th: "สอบรายบุคคลเรื่องผลกระทบของการเปลี่ยนข้อกำหนด และการสร้างหรือเติม Sequence ให้สอดคล้องกับ Class หรือ C2", en: "An individual exam on the impact of requirement changes and building or completing a Sequence diagram consistent with the Class diagram or C2." } }
  };
  window.ENGSE206_TASKS = { items };
})();
