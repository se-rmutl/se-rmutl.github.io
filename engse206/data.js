/*
 * ENGSE206 การกำหนดความต้องการและการออกแบบทางซอฟต์แวร์ · ภาค 2/2569
 * ข้อมูลกลางของพอร์ทัล (หน้าหลัก สิ่งที่ต้องส่ง ลงทะเบียนทีม สถานะการส่ง)
 * วันเรียนจริงและกำหนดส่ง: แท็บ "กำหนดการ" ในชีตผู้สอนของ SEC ผ่านเว็บแอปใน secs[n].scheduleUrl
 *   ยังไม่ตั้ง หรือเว็บแอปไม่ตอบ = ใช้ข้อมูลสำรองใน schedule-data.js
 * ห้ามใส่ Sheet ID, อีเมลส่วนตัว, ชื่อหรือรหัสนักศึกษา และลิงก์ฟอร์มที่มีรายชื่อนักศึกษา ในไฟล์นี้ (ไฟล์สาธารณะ)
 * ข้อความสองภาษา: { th, en }
 */
window.ENGSE206 = {
  meta: {
    version: "2.6",
    term: "2/2569",
    updated: { th: "26 ธันวาคม 2569", en: "26 December 2026" },
    history: [
      { v: "2.6", date: "26 ธ.ค. 2569", note: "เลขขั้น 1–10 ใช้ชุดเดียวทุกที่ · ครั้งที่ 3 แยกเป็นสองวัน · SRS-01 ของ T00 เปิดร่างแรกที่ tag w02 · ภาพประกอบครั้งที่ 3 ไม่มีวันและเวลา" },
      { v: "2.5", date: "26 ธ.ค. 2569", note: "ครั้งที่ 3 แยกการ์ดและปุ่มเริ่มของ W03 กับ W04 · ใบงานหน้าเดียวเปิดเฉพาะส่วนได้ · W04 เรียน จ. 28 ธ.ค." },
      { v: "2.4", date: "22 ธ.ค. 2569", note: "สื่อครั้งที่ 1–3 (W01–W04) · ครั้งที่ 3 เรียนเต็มวัน พักกลางวัน 12:00–13:00" },
      { v: "2.3", date: "16 ธ.ค. 2569", note: "หน้าสถานะการส่ง: หาทีมจากเลขท้ายรหัสนักศึกษา การ์ดการลงทะเบียนของทีม (รหัสทีม ชื่อทีม สมาชิก เคส repo) และคอลัมน์เคส · ผู้กรอกแบบลงทะเบียนทีมได้อีเมลยืนยันรหัสทีม" },
      { v: "2.2", date: "16 ธ.ค. 2569", note: "ชุดกรณีศึกษา C01–C10 และ repo ตัวอย่าง SE-LabBook (ทีม T00) · แม่แบบ repo ทีมเปิดแล้ว · จับทีมและเลือกเคสในครั้งที่ 1 ตอบในแบบลงทะเบียนทีม หน้าลงทะเบียนแสดงเคสที่มีทีมแล้ว" },
      { v: "2.1", date: "16 ธ.ค. 2569", note: "ลงทะเบียนทีมเปิดก่อนมี repo (แก้สมาชิกได้ถึง 23 ธ.ค.) แยกจาก Pre-test · A1/A2 ระบุรุ่นด้วย tag · A6 และหลักฐาน A5 ส่งใน individual/ · ปรับถ้อยคำทั้งพอร์ทัล" },
      { v: "2.0", date: "16 ธ.ค. 2569", note: "พอร์ทัลแบบหลายหน้า: แผน 12 ครั้งตามวันพฤหัสบดีจริง สิ่งที่ต้องส่ง ลงทะเบียนทีม และสถานะการส่ง ข้อมูลวันเรียนจากชีตผู้สอน" },
      { v: "1.0", date: "พ.ย. 2569", note: "หน้าเดียว แผน 17 สัปดาห์ตาม มคอ.3 v1.2" }
    ]
  },

  course: {
    code: "ENGSE206",
    th: "การกำหนดความต้องการและการออกแบบทางซอฟต์แวร์",
    en: "Software Requirements Specification and Design",
    credits: "3(2-3-5)",
    instructor: { th: "อาจารย์ธนิต เกตุแก้ว", en: "Thanit Keatkaew" },
    email: "thanit@rmutl.ac.th",
    site: "https://se-rmutl.github.io/engse206/",
    /* แม่แบบ repo ทีม · ready: false = ยังไม่เปิด ปุ่มสร้าง repo แสดงว่ายังไม่พร้อม */
    template: { repo: "se-rmutl/engse206-team-template", ready: true },
    /* repo ตัวอย่างของอาจารย์ (ทีม T00 เคส SE-LabBook) และชุดกรณีศึกษาในโฟลเดอร์ cases/ */
    example: { repo: "se-rmutl/ENGSE206-T00-SE-LabBook-Example", cases: "https://github.com/se-rmutl/ENGSE206-T00-SE-LabBook-Example/tree/main/cases" },
    repoName: "engse206-2569-s{SEC}-<ชื่อทีม>",
    archive: "https://github.com/se-rmutl/engse206-lab"
  },

  /* ---------- ชุดกรณีศึกษา (register.html#cases) · รหัสและชื่อตรงกับ CASES ในสคริปต์ชีตผู้สอน และชื่อไฟล์การ์ดใน repo ตัวอย่าง
   * เคสไหนมีทีมแล้ว มาจากเว็บแอป (cases: { C03: "S1-T01" }) แสดงเฉพาะรหัสทีม */
  cases: [
    { id: "C01", file: "C01-student-requests.md", th: "ยื่นและติดตามคำร้องของนักศึกษา", en: "Student request submission and tracking" },
    { id: "C02", file: "C02-room-repair-requests.md", th: "แจ้งซ่อมอุปกรณ์ในห้องเรียนและห้องปฏิบัติการ", en: "Classroom and lab repair requests" },
    { id: "C03", file: "C03-dorm-laundry.md", th: "จองคิวและติดตามสถานะเครื่องซักผ้าหอพัก", en: "Dorm laundry queue and machine status" },
    { id: "C04", file: "C04-canteen-preorder.md", th: "สั่งล่วงหน้าและจัดคิวร้านเครื่องดื่มในโรงอาหาร", en: "Canteen drink pre-orders and queue" },
    { id: "C05", file: "C05-lost-and-found.md", th: "แจ้งของหาย–พบของในมหาวิทยาลัย", en: "Campus lost and found" },
    { id: "C06", file: "C06-event-checkin.md", th: "ลงทะเบียนและเช็กอินกิจกรรมของหลักสูตร", en: "Programme event registration and check-in" },
    { id: "C07", file: "C07-team-task-tracking.md", th: "ติดตามงานกลุ่มและการแบ่งงานของสมาชิก", en: "Team task tracking and work sharing" },
    { id: "C08", file: "C08-recycle-bank.md", th: "ธนาคารขยะรีไซเคิลในมหาวิทยาลัย", en: "Campus recycling bank" },
    { id: "C09", file: "C09-advisor-appointments.md", th: "นัดหมายเข้าพบอาจารย์ที่ปรึกษา", en: "Advisor appointments" },
    { id: "C10", file: "C10-common-area-issues.md", th: "แจ้งปัญหาพื้นที่ส่วนกลางและติดตามการแก้ไข", en: "Common-area issue reports and follow-up" }
  ],

  /* ---------- กลุ่มเรียน: scheduleUrl = เว็บแอปของชีตผู้สอน SEC นั้น (Deploy > Manage deployments ลงท้าย /exec) */
  secs: {
    "1": { label: "SEC 1", day: { th: "พฤหัสบดี", en: "Thursday" }, time: "08:00–13:00", room: "C3-405",
      scheduleUrl: "https://script.google.com/macros/s/AKfycbwoAa4RiSykoLX0c0w76MIoD3jFxwsJliM-ObBeVxoEDkgIJWU_F_PKoneKj8XXwiUtSw/exec" }
  },

  /* ---------- กติกาการส่ง (deliverables.html) · {start} {end} {cpTime} แทนด้วยค่าจากชีต */
  rules: [
    { th: "ส่งงาน = commit แล้ว push ขึ้น branch main ของ repo ทีม อาจารย์ดูงานจากสิ่งที่อยู่บน main ณ เวลาครบกำหนด",
      en: "To submit, commit and push to the main branch of your team repository. Work is checked as it stands on main at the deadline." },
    { th: "งานส่งก่อนคาบและส่วนของเล่มที่ทำต่อเนื่อง ต้องอยู่บน main ก่อนคาบเริ่ม (ปกติ {start} น.) · งานในคาบ ส่งก่อนเลิกคาบ (ปกติ {end} น.) · จุดตรวจ ส่งภายใน {cpTime} น. ของวันที่ระบุ",
      en: "Pre-class work and ongoing document sections must be on main before class starts (usually {start}). In-class work is due before class ends (usually {end}). Checkpoints are due by {cpTime} on the stated day." },
    { th: "เล่ม SRS และเล่ม Design ทำสะสมใน repo เดียว ไม่ได้ให้คะแนนทีละส่วน A1 ให้คะแนนจาก SRS-01 ถึง 03 ส่วน SRS-04 ทำหลังส่ง A1 จึงไม่อยู่ในคะแนน A1 แต่ใช้ต่อในเล่ม Design · A2 ให้คะแนนจาก DES-01 ถึง 05",
      en: "The SRS and the Design document build up in one repository and are not marked section by section. A1 marks SRS-01 to 03. SRS-04 comes after A1, so it is not part of A1, but the Design document builds on it. A2 marks DES-01 to 05." },
    { th: "รุ่นที่ส่ง A1 และ A2 คือ commit ที่ติด tag `A1` และ `A2` ติด tag ก่อนครบกำหนดด้วย `git tag A1` แล้ว `git push origin A1` หรือบน GitHub ที่ Releases › Draft a new release › ตั้ง tag A1 จาก main · ย้าย tag ได้ก่อนครบกำหนดเท่านั้น",
      en: "The submitted version of A1 and A2 is the commit tagged `A1` and `A2`. Tag it before the deadline with `git tag A1` and `git push origin A1`, or on GitHub via Releases › Draft a new release › tag A1 from main. You may move a tag only before the deadline." },
    { th: "งานเดี่ยว (เช่น A6 และหลักฐานสั้นสำหรับ A5) เป็นไฟล์ของแต่ละคนในโฟลเดอร์ individual/ ของ repo ทีม ชื่อไฟล์ลงท้ายด้วยรหัสนักศึกษาเต็ม และเจ้าของงาน commit ด้วยบัญชี GitHub ของตัวเอง",
      en: "Individual work (such as A6 and the A5 evidence snapshot) is a file of your own in the individual/ folder of the team repository. The file name ends with your full student ID, and you commit it from your own GitHub account." },
    { th: "ใช้ AI ช่วยในงานฝึกและงานทีมได้ แต่ต้องบอกว่าใช้ตรงไหน และตรวจผลเอง บทสนทนาจาก AI หรือบทบาทสมมติห้ามรายงานว่าเป็นหลักฐานจากผู้ใช้จริง · สอบ A3 และ A4 ห้ามใช้ Generative AI เว้นแต่ข้อสอบอนุญาต",
      en: "AI may help with practice and team work if you say where you used it and check the result yourself. Never report role-play or AI-generated conversations as evidence from real users. A3 and A4 do not allow generative AI unless the paper says so." },
    { th: "ตำแหน่งไฟล์ของแต่ละงานกำหนดไว้ในแม่แบบ repo ทีม ห้ามย้ายหรือเปลี่ยนชื่อ เพราะระบบตรวจการส่งหาไฟล์จากตำแหน่งนั้น",
      en: "The location of each task's files is set in the team repository template. Do not move or rename them, because the submission checker looks for files there." },
    { th: "ถ้าส่งไม่ทันหรือมีเหตุจำเป็น อีเมลถึงอาจารย์จากบัญชีมหาวิทยาลัยก่อนครบกำหนด วิธีส่งช้าและการเก็บหลักฐานเพิ่ม อาจารย์แจ้งเป็นรายกรณี",
      en: "If you cannot meet a deadline, email the instructor from your university account before it passes. Late submission and make-up arrangements are decided case by case." }
  ],

  /* ---------- ลงทะเบียนทีม (register.html) */
  register: {
    lead: { th: "ทีมละ 3–4 คน จับทีมและเลือกเคสในครั้งที่ 1 (17 ธ.ค.) ตัวแทนทีมกรอกแบบลงทะเบียนทีมพร้อมเคสที่เลือก แก้สมาชิกและเคสได้ถึง พ. 23 ธ.ค. สร้าง repo จากแม่แบบได้เลย แล้วใส่ลิงก์ repo ในแบบลงทะเบียนเดิมภายใน พฤ. 24 ธ.ค. 13:00",
      en: "Teams have 3–4 members. Form your team and choose a case in class 1 (17 Dec). A representative fills in the team form with the chosen case; members and case can be changed until Wed 23 Dec. The template is open now: create the repository and add its link to the same form by Thu 24 Dec, 13:00." },
    account: [
      { t: { th: "บัญชี GitHub ของตัวเอง", en: "Your own GitHub account" },
        d: { th: "ล็อกอินได้และจำรหัสผ่าน ใช้บัญชีเดียวตลอดภาค username ต้องตรงกับที่กรอกในแบบ Pre-test (ครั้งที่ 1)",
          en: "Make sure you can sign in. Use one account all semester, with the same username you gave in the pre-test form (class 1)." } },
      { t: { th: "เพิ่มอีเมล @live.rmutl.ac.th ใน GitHub", en: "Add your @live.rmutl.ac.th email to GitHub" },
        d: { th: "GitHub › Settings › Emails › Add email แล้วกดยืนยันในกล่องจดหมายมหาวิทยาลัย อีเมลนี้เป็นอีเมลหลักของวิชา",
          en: "GitHub › Settings › Emails › Add email, then confirm from your university inbox. This is the course's main email address." } },
      { t: { th: "ติดตั้ง Git บนเครื่องที่นำมาเรียน", en: "Install Git on the laptop you bring" },
        d: { th: "ตรวจด้วยคำสั่ง `git --version` ถ้าไม่ถนัดบรรทัดคำสั่ง ใช้ GitHub Desktop ได้",
          en: "Check with `git --version`. GitHub Desktop is fine if you prefer not to use the command line." } }
    ],
    team: [
      { th: "จับกลุ่มกันเองทีมละ 3–4 คนใน SEC เดียวกัน ในคาบครั้งที่ 1 ใครยังหาทีมไม่ได้ แจ้งอาจารย์ในคาบหรือในกลุ่มของชั้นเรียนก่อน พ. 23 ธ.ค.", en: "Form your own team of 3–4 from the same section in class 1. If you cannot find a team, tell the instructor in class or in the class group before Wed 23 Dec." },
      { th: "อ่านชุดกรณีศึกษาด้วยกัน แล้วเลือกเคสที่อยากทำ (อันดับ 1) และเคสสำรอง ดูรายการและเคสที่มีทีมแล้วในตารางด้านล่าง", en: "Read the case set together, then choose the case you want (first choice) and a backup. See the list and which cases are taken in the table below." },
      { th: "ตั้งชื่อทีมภาษาอังกฤษสั้น ๆ ตัวพิมพ์เล็ก ไม่มีเว้นวรรค เช่น `roomfix` ชื่อนี้จะเป็นส่วนท้ายของชื่อ repo", en: "Pick a short lowercase English team name without spaces, such as `roomfix`. It becomes the end of the repository name." },
      { th: "เลือกตัวแทนทีมหนึ่งคน เป็นคนกรอกแบบลงทะเบียนทีม (ขั้นที่ 3) และสร้าง repo (ขั้นที่ 4)", en: "Choose one representative to fill in the team form (step 3) and create the repository (step 4)." },
      { th: "รวบรวม GitHub username ของทุกคนไว้ ตัวแทนต้องเพิ่มทุกคนเป็น collaborator ของ repo", en: "Collect everyone's GitHub username. The representative adds each member as a collaborator." }
    ],
    repo: [
      { t: { th: "สร้างจากแม่แบบ", en: "Create from the template" },
        d: { th: "เปิดแม่แบบ `se-rmutl/engse206-team-template` กด **Use this template › Create a new repository** สร้างได้ตั้งแต่ครั้งที่ 1", en: "Open `se-rmutl/engse206-team-template` and choose **Use this template › Create a new repository**. You can do this from class 1." } },
      { t: { th: "ตั้งชื่อและเลือก Private", en: "Name it and choose Private" },
        d: { th: "ชื่อ `engse206-2569-s{SEC}-<ชื่อทีม>` เช่น `engse206-2569-s1-roomfix` เลือก **Private**", en: "Name it `engse206-2569-s{SEC}-<team>`, for example `engse206-2569-s1-roomfix`, and choose **Private**." } },
      { t: { th: "เพิ่มอาจารย์และเพื่อน", en: "Add the instructor and members" },
        d: { th: "Settings › Collaborators › Add people เพิ่ม `tkeatkaew` และเพื่อนในทีมทุกคน แล้วให้เพื่อนกดรับคำเชิญในอีเมล", en: "Settings › Collaborators › Add people: add `tkeatkaew` and every team member. Members accept the email invitation." } },
      { t: { th: "ใส่ลิงก์ในแบบลงทะเบียนทีม", en: "Add the link to the team form" },
        d: { th: "คัดลอกลิงก์จากแถบที่อยู่ของเบราว์เซอร์ เปิดลิงก์ “แก้ไขคำตอบ” ของแบบลงทะเบียนทีม ใส่ลิงก์ repo และตอบว่าเพิ่ม tkeatkaew แล้ว ภายใน พฤ. 24 ธ.ค. 13:00", en: "Copy the link from the address bar, open the team form's “edit response” link, add the repository link and confirm that tkeatkaew is added, by Thu 24 Dec, 13:00." } }
    ],
    form: {
      where: { th: "ลิงก์แบบลงทะเบียนทีมส่งในกลุ่มของชั้นเรียน ไม่ได้ลงไว้บนเว็บนี้ เพราะในฟอร์มมีรายชื่อนักศึกษาให้เลือก",
        en: "The team form link is shared in the class group, not on this website, because the form lists students' names to choose from." },
      fields: [
        { t: { th: "ผู้กรอก", en: "Submitted by" }, d: { th: "เลือก “รหัส ชื่อ-นามสกุล” ของตัวเองจากรายชื่อ ไม่ต้องพิมพ์", en: "Choose your own “ID and full name” from the class list. No typing." } },
        { t: { th: "สมาชิกทีม", en: "Team members" }, d: { th: "เลือกสมาชิกทุกคนจากรายชื่อ รวมตัวเองด้วย 3–4 คน", en: "Choose every member from the class list, yourself included (3–4 people)." } },
        { t: { th: "ชื่อทีม (ภาษาอังกฤษ)", en: "Team name (English)" }, d: { th: "ชื่อเดียวกับที่จะใช้ในชื่อ repo", en: "The same name you will use in the repository name." } },
        { t: { th: "เคสที่ทีมเลือก และเคสสำรอง", en: "Chosen case and backup case" }, d: { th: "เลือกจากรายการ C01–C10 คนละเคสกัน หนึ่งเคสต่อหนึ่งทีม ถ้าเคสแรกมีทีมที่ลงทะเบียนก่อนได้ไปแล้ว ทีมจะได้เคสสำรอง", en: "Choose from C01–C10, two different cases. One case per team: if a team that registered earlier already has your first choice, you get your backup." } },
        { t: { th: "GitHub username ที่เปลี่ยน (ถ้ามี)", en: "Changed GitHub usernames (if any)" }, d: { th: "ส่วนใหญ่เว้นว่าง ระบบใช้ username ที่แต่ละคนกรอกในแบบ Pre-test (ครั้งที่ 1) กรอกเฉพาะคนที่เปลี่ยนภายหลัง", en: "Usually left blank. The system uses the usernames each person gave in the pre-test form (class 1). Fill in only those that changed later." } },
        { t: { th: "ลิงก์ repo และการเพิ่ม tkeatkaew", en: "Repository link and adding tkeatkaew" }, d: { th: "อยู่หน้าที่ 2 ยังไม่มี repo ก็ข้ามแล้วกดส่งได้ กลับมาแก้คำตอบใส่ภายหลัง (ขั้นที่ 4)", en: "On page 2. If you have no repository yet, skip it and submit. Add it later by editing your response (step 4)." } },
        { t: { th: "เรื่องที่อยากให้อาจารย์รู้ (ถ้ามี)", en: "Anything the instructor should know (optional)" }, d: { th: "เช่น ยังหาสมาชิกไม่ครบ", en: "For example, the team is not complete yet." } }
      ]
    },
    after: [
      { t: { th: "เก็บลิงก์ “แก้ไขคำตอบ”", en: "Keep the “edit response” link" },
        d: { th: "หน้าหลังกดส่งมีลิงก์นี้ครั้งเดียว คัดลอกเก็บไว้และส่งให้เพื่อนในทีม ใช้แก้สมาชิกและใส่ลิงก์ repo โดยไม่ต้องส่งใหม่ ถ้าทำหาย ขอจากอาจารย์", en: "The page after you submit shows this link once. Copy it and share it with your team. Use it to change members or add the repository link without submitting again. If you lose it, ask the instructor." } },
      { t: { th: "ดูเคสที่ได้", en: "Check your case" },
        d: { th: "อาจารย์ซิงก์แบบลงทะเบียนเป็นระยะ ตารางเคสบนหน้านี้แสดงว่าเคสไหนเป็นของทีมใด ถ้าทีมไม่ได้ทั้งสองเคส แก้คำตอบเลือกเคสที่ยังว่าง", en: "The instructor syncs the form from time to time. The case table on this page shows which team has each case. If you got neither choice, edit your response and pick a free case." } },
      { t: { th: "ดูรหัสทีม", en: "See your team code" },
        d: { th: "ผู้กรอกได้อีเมลยืนยันรหัสทีม เช่น `S{SEC}-T03` เคสที่ได้ และลิงก์แก้ไขคำตอบ ที่อีเมล @live ภายในไม่กี่นาที (ถ้าส่งแบบ Pre-test แล้ว) ส่งต่อให้เพื่อนในทีม · ทุกคนดูเองได้ที่[หน้าสถานะการส่ง](submissions.html) ใส่เลข 5 ตัวท้ายของรหัส แล้วกด **หาทีมของฉัน**", en: "The person who filled in the form gets a confirmation email at their @live address within a few minutes (if they have done the pre-test form), with the team code such as `S{SEC}-T03`, the case and the edit link. Forward it to the team. Anyone can also open the [submission status page](submissions.html), enter the last five digits of their student ID and press **Find my team**." } },
      { t: { th: "แก้ README.md บรรทัดแรก", en: "Edit the first line of README.md" },
        d: { th: "เมื่อมี repo แล้ว แก้เป็น `# ENGSE206 · <รหัสทีม> · <ชื่อทีม>` แล้ว push ระบบตรวจว่า README มีรหัสทีมของตัวเอง", en: "Once you have the repository, change it to `# ENGSE206 · <team code> · <team name>` and push. The checker looks for your team code in the README." } },
      { t: { th: "ดูหน้าสถานะการส่ง", en: "Open the submission status page" },
        d: { th: "เลือกรหัสทีม แล้วดูว่าระบบเปิด repo ของทีมได้", en: "Choose your team code and check that the system can open your repository." } }
    ],
    uses: [
      { t: { th: "รหัสนักศึกษา", en: "Student ID" }, d: { th: "ผูกสมาชิกกับรายชื่อในทะเบียน และใช้ตรวจงานเดี่ยวในโฟลเดอร์ individual/", en: "Links members to the class register and checks individual files in individual/." } },
      { t: { th: "GitHub username", en: "GitHub username" }, d: { th: "ใช้ดูว่าใคร commit อะไร ประกอบการดูงานรายคน ไม่ใช้อีเมลจับคู่ เพราะ GitHub อาจซ่อนอีเมลเป็นแบบ noreply", en: "Shows who committed what, for individual evidence. Emails are not used for matching because GitHub may hide them behind a noreply address." } },
      { t: { th: "อีเมล @live.rmutl.ac.th", en: "@live.rmutl.ac.th email" }, d: { th: "ใช้ส่งรหัสทีมและประกาศของวิชา ผลตรวจการส่งดูที่หน้าสถานะการส่ง", en: "Used for your team code and course announcements. Check results are on the status page." } },
      { t: { th: "ลิงก์ repo", en: "Repository link" }, d: { th: "ระบบตรวจการส่งเปิดอ่านไฟล์ตามตำแหน่งที่กำหนดทุกชั่วโมง หน้าสถานะไม่แสดงลิงก์นี้", en: "The checker reads files at the set locations every hour. The status page never shows this link." } }
    ],
    faq: [
      { q: { th: "ยังไม่มีทีม ทำอย่างไร", en: "I don't have a team yet" },
        a: { th: "แจ้งอาจารย์ในกลุ่มของชั้นเรียนก่อน พ. 23 ธ.ค. อาจารย์ช่วยจัดให้ลงตัวกับจำนวนนักศึกษา", en: "Tell the instructor in the class group before Wed 23 Dec. The instructor will help balance the teams." } },
      { q: { th: "ไม่รู้รหัสทีม หรือทำลิงก์แก้ไขคำตอบหาย", en: "I don't know our team code or lost the edit link" },
        a: { th: "รหัสทีมดูได้ที่หน้าสถานะการส่ง ใส่เลข 5 ตัวท้ายของรหัสนักศึกษา แล้วกด หาทีมของฉัน · ลิงก์แก้ไขคำตอบอยู่ในอีเมลยืนยันที่ส่งถึงผู้กรอก ถ้าหาไม่เจอ ขอจากอาจารย์", en: "Open the submission status page, enter the last five digits of your student ID and press Find my team. The edit link is in the confirmation email sent to the person who filled in the form; if you cannot find it, ask the instructor." } },
      { q: { th: "สองทีมเลือกเคสเดียวกัน ใครได้", en: "Two teams chose the same case. Who gets it?" },
        a: { th: "ทีมที่ลงทะเบียนก่อน (รหัสทีมเลขน้อยกว่า) ได้เคสนั้น อีกทีมได้เคสสำรอง ถ้าเคสสำรองก็มีทีมแล้ว ให้แก้คำตอบเลือกเคสที่ยังว่าง เปลี่ยนเคสได้ถึง พ. 23 ธ.ค.", en: "The team that registered first (lower team number) gets it, and the other team gets its backup. If the backup is taken too, edit your response and pick a free case. You can change case until Wed 23 Dec." } },
      { q: { th: "ยังไม่มี repo กรอกได้ไหม", en: "Can we register before we have a repository?" },
        a: { th: "ได้ ข้ามหน้า Repository แล้วกดส่ง เมื่อสร้าง repo แล้วค่อยกลับมาแก้คำตอบใส่ลิงก์ภายใน พฤ. 24 ธ.ค. 13:00", en: "Yes. Skip the Repository page and submit. Once the repository exists, edit your response to add the link by Thu 24 Dec, 13:00." } },
      { q: { th: "กรอกผิด แก้ได้ไหม", en: "Can I fix a mistake?" },
        a: { th: "แก้ได้ด้วยลิงก์ “แก้ไขคำตอบ” ที่ขึ้นหลังกดส่ง อย่าส่งใหม่ เพราะจะมีสมาชิกซ้ำสองทีม ถ้าทำลิงก์หาย ขอจากอาจารย์", en: "Yes, with the “edit response” link shown after you submit. Do not submit again, or members will appear in two teams. If you lose the link, ask the instructor." } },
      { q: { th: "สมาชิกเปลี่ยนทีมหลัง 23 ธ.ค.", en: "A member changes team after 23 Dec" },
        a: { th: "อีเมลแจ้งอาจารย์ก่อน แล้วตัวแทนของทั้งสองทีมแก้คำตอบในแบบลงทะเบียน", en: "Email the instructor first, then both team representatives update their form answers." } },
      { q: { th: "ทำไม repo ต้องเป็น Private", en: "Why must the repository be private?" },
        a: { th: "ในงานมีข้อมูลเคสและงานรายคน จึงเปิดให้เฉพาะทีมและอาจารย์", en: "It holds case material and individual work, so only the team and instructor should see it." } }
    ]
  },

  /* ---------- สถานะการส่ง (submissions.html) */
  submissions: {
    lead: { th: "ใส่เลขท้ายรหัสนักศึกษาเพื่อหาทีมของคุณ ดูรหัสทีม เคส และสิ่งที่ทีมต้องทำต่อ · ระบบเปิดอ่าน repo ของแต่ละทีมทุกชั่วโมง แล้วบอกว่างานแต่ละชิ้นมีไฟล์ครบและอยู่ถูกที่หรือยัง หน้านี้ไม่ให้คะแนน",
      en: "Enter the last digits of your student ID to find your team, its code, its case and what to do next. Each team repository is read every hour to see whether the files for each task are present at the right path. This page does not show marks." },
    privacy: { th: "หน้านี้แสดงรหัสทีม ชื่อทีม เคส และผลตรวจ ไม่แสดงชื่อคน อีเมล ลิงก์ repo หรือคะแนน รหัสนักศึกษาแสดงเฉพาะเลข 5 ตัวท้าย",
      en: "Only team codes, team names, cases and check results are shown: no personal names, emails, repository links or marks. Student IDs show only their last five digits." },
    notOpen: { th: "ระบบตรวจการส่งยังไม่เปิด จะเริ่มตรวจเมื่อทีมใส่ลิงก์ repo ในแบบลงทะเบียนทีมแล้ว (ภายใน 24 ธ.ค.) ระหว่างนี้ดูงานที่ต้องส่งได้ที่หน้าสิ่งที่ต้องส่ง",
      en: "The submission checker is not open yet. It starts once teams add their repository links to the team form (by 24 Dec). Meanwhile, see the deliverables page." },
    how: [
      { th: "ตรวจว่ามีไฟล์หรือโฟลเดอร์ในตำแหน่งที่กำหนดบน branch `main` ชื่อและตำแหน่งต้องตรงทุกตัวอักษร · A1 และ A2 ตรวจว่ามี tag", en: "Checks that files or folders exist at the set locations on `main`. Names and locations must match exactly. A1 and A2 are checked for their tags." },
      { th: "งานเดี่ยวในโฟลเดอร์ `individual/` ตรวจไฟล์ของสมาชิกทุกคนตามรหัสในแบบลงทะเบียนทีม", en: "Individual work in `individual/` is checked for every member, using the IDs in the team form." },
      { th: "เวลาที่แสดงคือเวลา commit แรกที่ไฟล์นั้นเข้ามา ถ้าหลังกำหนดจะขึ้นว่าส่งหลังกำหนด", en: "The time shown is the first commit that added the file. If it is after the deadline, it is marked late." },
      { th: "ตรวจเนื้อหาเบื้องต้นด้วย เช่น ไฟล์ว่าง หรือยังเป็นแม่แบบที่ไม่ได้แก้ แต่ไม่ได้ตัดสินคุณภาพ คุณภาพอาจารย์ประเมินตามเกณฑ์ของงาน", en: "It also flags empty files or untouched templates, but it does not judge quality. The instructor marks quality against each task's criteria." }
    ]
  }
};
