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
    why: { th: "ส่วนนี้ทำสะสมใน" + book.th + " ทีมอื่นและอาจารย์ใช้ส่วนนี้ทวนงานในคาบถัดไป จึงต้องอยู่ใน repo ก่อนเริ่มคาบ",
      en: "This section builds up the " + book.en + ". Other teams and the instructor review it in the next class, so it must be in the repository before class starts." },
    steps: [what,
      { th: "commit และ push ขึ้น main ระบุในข้อความ commit ว่าแก้ส่วนใด", en: "Commit and push to main, naming the section you changed in the commit message." }],
    done: { th: "อยู่ใน main ก่อนเริ่มคาบ และอ้างรหัสข้อกำหนดหรือหลักฐานที่เกี่ยวข้องได้", en: "It is on main before class and cites the related requirement IDs or evidence." },
    time: { th: "ตามที่เหลือจากคาบ ภายในเวลาศึกษาเอง 5 ชม.", en: "Whatever is left from class, within the 5 self-study hours" }
  }, extra || {});

  const items = {
    I01: { en: "Course registration and pre-test", assigned: "W01",
      why: { th: "อาจารย์ใช้ข้อมูลจัดทีม ติดต่อทางอีเมลมหาวิทยาลัย และดูความพร้อมด้านเครื่องมือ Pre-test ไม่คิดคะแนน ใช้วางแผนการสอน",
        en: "Used to form teams, contact you by university email and check tool readiness. The pre-test is not marked; it helps plan teaching." },
      steps: [
        { th: "เปิดลิงก์แบบลงทะเบียนที่อาจารย์ส่งในคาบ เลือก “รหัส ชื่อ-นามสกุล” ของตัวเองจากรายชื่อ", en: "Open the registration link shared in class and choose your own “ID and full name” from the list." },
        { th: "กรอกอีเมล @live.rmutl.ac.th และ GitHub username ให้ถูก", en: "Enter your @live.rmutl.ac.th email and GitHub username correctly." },
        { th: "ทำ Pre-test 20 ข้อ แล้วเลือกเพื่อนที่อยากอยู่ทีมเดียวกันได้สูงสุด 3 คน หรือเลือกให้อาจารย์จัด", en: "Answer the 20 pre-test questions, then choose up to 3 classmates you'd like to team with, or let the instructor decide." }
      ],
      done: { th: "ส่งแล้ว และได้อีเมลยืนยันพร้อมลิงก์แก้คำตอบ", en: "Submitted, with a confirmation email and edit link." },
      time: { th: "20 นาที · ในคาบ", en: "20 minutes · in class" } },

    REG: { en: "Register your team and get a team code", assigned: "W02",
      why: { th: "ระบบต้องรู้ว่าใครอยู่ทีมไหนและ repo อยู่ที่ใด จึงออกรหัสทีมและตรวจงานใน repo ได้", en: "The system needs to know who is in each team and where the repository is before it can issue team codes and check work." },
      steps: [
        { th: "ตัวแทนทีมเปิดแบบลงทะเบียนทีมจากลิงก์ที่ส่งทางอีเมลมหาวิทยาลัย", en: "The team representative opens the team form from the link sent to university email." },
        { th: "เลือกสมาชิกจากรายชื่อ กรอกชื่อทีม GitHub username และลิงก์ repo", en: "Choose members from the class list and enter the team name, GitHub usernames and repository link." },
        { th: "รับรหัสทีมทางอีเมล แล้วแก้ README.md บรรทัดแรกให้มีรหัสทีม", en: "Receive the team code by email and add it to the first line of README.md." }
      ],
      done: { th: "ได้รหัสทีม และหน้าสถานะการส่งเปิด repo ของทีมได้", en: "You have a team code and the status page can open your repository." },
      time: { th: "15 นาที · ในคาบ", en: "15 minutes · in class" },
      links: [{ label: { th: "หน้าลงทะเบียนทีม", en: "Team registration page" }, href: "register.html" }] },

    D01: { en: "Create the team repository from the template and add tkeatkaew", assigned: "W02",
      why: { th: "งานกลุ่มและงานเดี่ยวทุกชิ้นส่งใน repo นี้ ทุกทีมใช้แม่แบบเดียวกัน path จึงตรงกันและระบบตรวจได้", en: "All team and individual work is submitted here. Every team uses the same template, so paths match and can be checked." },
      steps: [
        { th: "สร้าง repo จาก se-rmutl/engse206-team-template ชื่อ engse206-2569-s1-<ชื่อทีม> แบบ Private", en: "Create a private repository from se-rmutl/engse206-team-template named engse206-2569-s1-<team>." },
        { th: "Settings › Collaborators เพิ่ม tkeatkaew และเพื่อนในทีม", en: "Settings › Collaborators: add tkeatkaew and your teammates." }
      ],
      done: { th: "สมาชิกทุกคนรับคำเชิญแล้ว และอาจารย์เปิด repo ได้", en: "Every member has accepted and the instructor can open the repository." },
      time: { th: "15 นาที · ในคาบ", en: "15 minutes · in class" },
      links: [{ label: { th: "ขั้นตอนสร้าง repo", en: "How to create the repository" }, href: "register.html#repo" }] },

    "SRS-01": part(SRS, { th: "เติม Problem Brief: ปัญหา ผลกระทบ ผู้ใช้ ผู้ตัดสินใจ เป้าหมาย วิธีเดิม ขอบเขต ข้อจำกัด และข้อสมมติ", en: "Complete the Problem Brief: problem, impact, users, decision makers, goals, current practice, scope, constraints and assumptions." },
      "W02", "SRS-01 Problem, users and scope (Problem Brief)"),
    "SRS-02": part(SRS, { th: "บันทึกหลักฐานจากการสัมภาษณ์ ระบุที่มาว่าจริง จำลอง หรือข้อสมมติ และเติมตาราง FR/NFR พร้อมรหัส ลำดับ และเกณฑ์ยอมรับ", en: "Record interview evidence labelled real, simulated or assumed, and fill the FR/NFR table with IDs, priority and acceptance criteria." },
      "W03", "SRS-02 Evidence, negotiation and FR/NFR table"),
    "SRS-03": part(SRS, { th: "วาด Use Case ภาพรวมพร้อมคำอธิบายสั้น และ Activity ของงานสำคัญ ทั้งทางปกติและทางผิดปกติ", en: "Draw the Use Case overview with short descriptions, and Activity diagrams for key tasks covering normal and exception paths." },
      "W05", "SRS-03 Use Case and Activity diagrams"),
    "SRS-04": part(SRS, { th: "บันทึกคำขอเปลี่ยน ข้อกำหนดและเกณฑ์ที่กระทบ เปรียบเทียบรุ่นด้วย Git และเติมตารางเชื่อมโยงถึงแบบ", en: "Log the change request and the affected requirements and criteria, compare versions with Git, and extend the traceability table to the design." },
      "W08", "SRS-04 Change request, impact and traceability"),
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
      done: { th: "ส่งในคาบตามที่อาจารย์กำหนด", en: "Handed in during class as instructed." },
      time: { th: "25 นาที · ในคาบ", en: "25 minutes · in class" } },

    A3: { en: "Midterm exam (A3)", assigned: "W06",
      why: { th: "สอบรายบุคคลเรื่องหลักฐาน ข้อกำหนด เกณฑ์ยอมรับ และ UML ที่ฝึกแล้ว รวมการสร้างหรือเติม Use Case หรือ Activity ขนาดเล็ก", en: "An individual exam on evidence, requirements, acceptance criteria and the UML you practised, including building or completing a small Use Case or Activity diagram." },
      steps: [{ th: "ทำชุดซ้อมที่แจกในครั้งที่ 5", en: "Work through the practice set from class 5." }],
      time: { th: "ช่วงบรรยายของครั้งที่ 6", en: "Lecture slot of class 6" } },

    A1: { en: "A1 SRS document (submitted version)", assigned: "W07",
      why: { th: "เล่ม SRS ของทีม 20 คะแนน ให้คะแนนจากรุ่นที่ส่งหลังทวนข้ามทีม", en: "The team SRS, 20 points, marked from the version submitted after the cross-team review." },
      steps: [
        { th: "แก้ตามรายการที่ได้จากการทวนในครั้งที่ 6", en: "Fix the issues found in the class 6 review." },
        { th: "ตรวจว่าทุกข้อกำหนดโยงถึงหลักฐานและเกณฑ์ยอมรับ", en: "Check that every requirement links to evidence and an acceptance criterion." },
        { th: "push ขึ้น main แล้วส่งลิงก์รุ่น (commit หรือ tag) ตามที่อาจารย์แจ้ง", en: "Push to main and submit the version link (commit or tag) as instructed." }
      ],
      done: { th: "ลิงก์รุ่นเปิดได้และตรงกับสิ่งที่อยู่ใน main ณ เวลาครบกำหนด", en: "The version link opens and matches main at the deadline." } },

    A5S: { en: "Individual evidence snapshot for A5", assigned: "W12",
      why: { th: "อาจารย์อ่านประกอบการสัมภาษณ์ A5 ไม่ตัดสินจากการพูด 4 นาทีอย่างเดียว", en: "Read alongside your A5 interview, so the result does not rest on a four-minute conversation alone." },
      steps: [{ th: "อ้างผลทดลองหนึ่งงาน ข้อค้นพบจากการทวนแบบหนึ่งรายการ สิ่งที่แก้ เหตุผล และแหล่งข้อมูล", en: "Cite one test result, one design-review finding, what you changed, why, and your sources." }],
      time: { th: "ท้ายคาบครั้งที่ 10", en: "End of class 10" } },

    A5: { en: "A5 Individual interview with evidence", assigned: "W13",
      why: { th: "ทุกคนอธิบายงานที่ตัวเองทำ ผลทดลอง และเหตุผลที่แก้แบบ (CLO5–7) ใช้หลักฐานสั้นจากครั้งที่ 10", en: "Each person explains their own work, test results and design changes (CLO5–7), using the snapshot from class 10." },
      time: { th: "ประมาณ 4 นาทีต่อคน · ครั้งที่ 11–12", en: "About 4 minutes each · classes 11–12" } },

    A2: { en: "A2 Design document, prototype and presentation", assigned: "W15",
      why: { th: "เล่ม Design ของทีม 30 คะแนน ดูคุณภาพของแบบ ผลการประเมิน และการสื่อสาร ไม่ให้คะแนนคุณภาพ SRS ซ้ำ", en: "The team Design, 30 points: design quality, evaluation and communication. SRS quality is not marked again." },
      steps: [
        { th: "นำเสนอในคาบและบันทึกว่าจะปรับหรือคงแบบพร้อมเหตุผล", en: "Present in class and record what you will change or keep, and why." },
        { th: "แก้ ตรวจลิงก์ แล้ว push ภายในวันเดียวกัน", en: "Fix, check the links and push the same day." }
      ] },

    A4: { en: "Final exam (A4)", assigned: "W15",
      why: { th: "สอบรายบุคคลเรื่องผลกระทบของการเปลี่ยนข้อกำหนด และการสร้างหรือเติม Sequence ให้สอดคล้องกับ Class หรือ C2", en: "An individual exam on the impact of requirement changes and building or completing a Sequence diagram consistent with the Class diagram or C2." } }
  };
  window.ENGSE206_TASKS = { items };
})();
