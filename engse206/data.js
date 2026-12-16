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
    version: "2.0",
    term: "2/2569",
    updated: { th: "16 ธันวาคม 2569", en: "16 December 2026" },
    history: [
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
    template: { repo: "se-rmutl/engse206-team-template", ready: false },
    repoName: "engse206-2569-s{SEC}-<ชื่อทีม>",
    archive: "https://github.com/se-rmutl/engse206-lab"
  },

  /* ---------- กลุ่มเรียน: scheduleUrl = เว็บแอปของชีตผู้สอน SEC นั้น (Deploy > Manage deployments ลงท้าย /exec) */
  secs: {
    "1": { label: "SEC 1", day: { th: "พฤหัสบดี", en: "Thursday" }, time: "08:00–13:00", room: "C3-405",
      scheduleUrl: "https://script.google.com/macros/s/AKfycbwoAa4RiSykoLX0c0w76MIoD3jFxwsJliM-ObBeVxoEDkgIJWU_F_PKoneKj8XXwiUtSw/exec" }
  },

  /* ---------- กติกาการส่ง (deliverables.html) · {start} {end} {cpTime} แทนด้วยค่าจากชีต */
  rules: [
    { th: "ส่ง = commit แล้ว push ขึ้น branch main ของ repo ทีม อาจารย์ตรวจจากสิ่งที่อยู่ใน main ณ เวลาครบกำหนด และระบุรุ่นที่ส่งด้วยลิงก์ commit หรือ tag ตามที่งานนั้นกำหนด",
      en: "To submit, commit and push to the main branch of your team repository. Work is checked as it stands on main at the deadline, using the commit or tag link required by each task." },
    { th: "งานส่งก่อนคาบครบกำหนดเวลาเริ่มคาบ ({start} น.) ของครั้งนั้น งานในคาบครบกำหนดเวลาเลิกคาบ ({end} น.) และจุดตรวจครบกำหนด {cpTime} น. ของวันที่ระบุ",
      en: "Pre-class work is due when class starts ({start}). In-class work is due when class ends ({end}). Checkpoints are due at {cpTime} on the stated day." },
    { th: "ส่วนของเล่ม SRS (SRS-01 ถึง 04) และเล่ม Design (DES-01 ถึง 05) ทำสะสมใน repo เดียว ไม่ได้ให้คะแนนแยกทีละส่วน อาจารย์ให้คะแนนเล่ม SRS (A1) จากรุ่นที่ส่งหลังครั้งที่ 6 และเล่ม Design (A2) จากรุ่นที่ส่งในครั้งที่ 12",
      en: "SRS sections (SRS-01 to 04) and Design sections (DES-01 to 05) build up in one repository and are not marked one by one. The SRS (A1) is marked from the version submitted after class 6, and the Design (A2) from the version submitted in class 12." },
    { th: "งานเดี่ยวเก็บในโฟลเดอร์ individual/ ของ repo ทีม ชื่อไฟล์ลงท้ายด้วยรหัสนักศึกษาเต็ม และเจ้าของงาน commit ด้วยบัญชี GitHub ของตัวเอง",
      en: "Individual work goes in the individual/ folder of the team repository. File names end with your full student ID, and you commit them from your own GitHub account." },
    { th: "ใช้ AI ช่วยในงานฝึกและงานทีมได้ ต้องบอกว่าใช้ส่วนไหน ตรวจผลเอง และห้ามรายงานบทบาทสมมติหรือบทสนทนาจาก AI ว่าเป็นหลักฐานจากผู้ใช้จริง · สอบ A3 และ A4 ไม่ใช้ Generative AI เว้นแต่ข้อสอบอนุญาต",
      en: "AI may help with practice and team work if you state where you used it and check the result yourself. Never report role-play or AI-generated conversations as evidence from real users. A3 and A4 exams do not allow generative AI unless the paper says so." },
    { th: "path ของไฟล์ใน repo ประกาศพร้อมแม่แบบ repo ทีม ประกาศแล้วไม่เปลี่ยน เพราะระบบตรวจการส่งอ่านตาม path นั้น",
      en: "File paths are announced with the team repository template and will not change after that, because the submission checker reads those paths." },
    { th: "ส่งไม่ทันหรือมีเหตุจำเป็น แจ้งอาจารย์ทางอีเมลมหาวิทยาลัยก่อนครบกำหนด วิธีส่งช้าและการเก็บหลักฐานเพิ่มเติมอาจารย์ประกาศเป็นครั้ง",
      en: "If you cannot meet a deadline, email the instructor from your university account before it passes. Late submission and make-up arrangements are announced case by case." }
  ],

  /* ---------- ลงทะเบียนทีม (register.html) */
  register: {
    lead: { th: "ทีมละ 3–4 คน ทำ 4 ขั้นนี้ก่อนครั้งที่ 2 (พฤ. 24 ธ.ค.) หรือในคาบช่วงเช้าของวันนั้น ได้รหัสทีม S1-Txx แล้วระบบจึงตรวจงานใน repo ของทีมได้",
      en: "Teams of 3–4 complete these four steps before class 2 (Thu 24 Dec) or during that morning. Once you have a team code (S1-Txx), the system can check your repository." },
    account: [
      { t: { th: "บัญชี GitHub ของตัวเอง", en: "Your own GitHub account" },
        d: { th: "ล็อกอินได้และจำรหัสผ่าน ใช้บัญชีเดียวตลอดภาค username ต้องตรงกับที่กรอกในแบบลงทะเบียนรายวิชา (ครั้งที่ 1)",
          en: "Make sure you can sign in. Use one account all semester, with the same username you gave in the course registration form (class 1)." } },
      { t: { th: "เพิ่มอีเมล @live.rmutl.ac.th ใน GitHub", en: "Add your @live.rmutl.ac.th email to GitHub" },
        d: { th: "GitHub › Settings › Emails › Add email แล้วกดยืนยันในกล่องจดหมายมหาวิทยาลัย อีเมลนี้เป็นอีเมลหลักของวิชา",
          en: "GitHub › Settings › Emails › Add email, then confirm from your university inbox. This is the course's main email address." } },
      { t: { th: "ติดตั้ง Git บนเครื่องที่นำมาเรียน", en: "Install Git on the laptop you bring" },
        d: { th: "ตรวจด้วยคำสั่ง `git --version` ใช้ GitHub Desktop ก็ได้ ถ้าไม่ถนัดบรรทัดคำสั่ง",
          en: "Check with `git --version`. GitHub Desktop is fine if you prefer not to use the command line." } }
    ],
    team: [
      { th: "อาจารย์จัดทีมจากแบบลงทะเบียนรายวิชา โดยพยายามรักษาคนที่ขอกันมา แล้วประกาศรายชื่อทีมก่อนครั้งที่ 2", en: "The instructor forms teams from the course registration form, keeping requested pairings where possible, and announces them before class 2." },
      { th: "ตั้งชื่อทีมภาษาอังกฤษสั้น ๆ ตัวพิมพ์เล็ก ไม่มีเว้นวรรค เช่น `roomfix` ใช้เป็นชื่อ repo", en: "Pick a short lowercase English team name without spaces, such as `roomfix`. It becomes part of the repository name." },
      { th: "เลือกตัวแทนทีมหนึ่งคน สร้าง repo (ขั้นที่ 3) และกรอกแบบลงทะเบียนทีม (ขั้นที่ 4)", en: "Choose one team representative to create the repository (step 3) and fill in the team form (step 4)." },
      { th: "เตรียม GitHub username ของทุกคนไว้ ตัวแทนต้องเพิ่มทุกคนเป็น collaborator", en: "Collect everyone's GitHub username. The representative adds each member as a collaborator." }
    ],
    repo: [
      { t: { th: "สร้างจากแม่แบบ", en: "Create from the template" },
        d: { th: "เปิดแม่แบบ `se-rmutl/engse206-team-template` กด **Use this template › Create a new repository**", en: "Open `se-rmutl/engse206-team-template` and choose **Use this template › Create a new repository**." } },
      { t: { th: "ตั้งชื่อและเลือก Private", en: "Name it and choose Private" },
        d: { th: "ชื่อ `engse206-2569-s{SEC}-<ชื่อทีม>` เช่น `engse206-2569-s1-roomfix` เลือก **Private**", en: "Name it `engse206-2569-s{SEC}-<team>`, for example `engse206-2569-s1-roomfix`, and choose **Private**." } },
      { t: { th: "เพิ่มอาจารย์และเพื่อน", en: "Add the instructor and members" },
        d: { th: "Settings › Collaborators › Add people เพิ่ม `tkeatkaew` และเพื่อนในทีมทุกคน เพื่อนกดรับคำเชิญในอีเมล", en: "Settings › Collaborators › Add people: add `tkeatkaew` and every team member. Members accept the email invitation." } },
      { t: { th: "คัดลอกลิงก์ repo", en: "Copy the repository link" },
        d: { th: "คัดลอกลิงก์จากแถบที่อยู่ของเบราว์เซอร์ ใช้กรอกในขั้นที่ 4", en: "Copy the link from the browser's address bar for step 4." } }
    ],
    form: {
      where: { th: "ลิงก์แบบลงทะเบียนทีมส่งทางอีเมลมหาวิทยาลัยและช่องทางของชั้นเรียน ไม่เผยแพร่บนเว็บนี้ เพราะในฟอร์มมีรายชื่อนักศึกษาให้เลือก",
        en: "The team form link is sent to your university email and the class channel. It is not published here because the form lists students' names to choose from." },
      fields: [
        { t: { th: "ผู้กรอก", en: "Submitted by" }, d: { th: "เลือก “รหัส ชื่อ-นามสกุล” ของตัวเองจากรายชื่อ ไม่ต้องพิมพ์", en: "Choose your own “ID and full name” from the class list. No typing." } },
        { t: { th: "สมาชิกทีม", en: "Team members" }, d: { th: "เลือกสมาชิกทุกคนจากรายชื่อ รวมตัวเอง 3–4 คน", en: "Choose every member from the class list, yourself included (3–4 people)." } },
        { t: { th: "ชื่อทีม (ภาษาอังกฤษ)", en: "Team name (English)" }, d: { th: "ตรงกับชื่อใน repo", en: "Same as in the repository name." } },
        { t: { th: "GitHub username ที่เปลี่ยน (ถ้ามี)", en: "Changed GitHub usernames (if any)" }, d: { th: "ระบบใช้ username จากแบบลงทะเบียนรายวิชา (ครั้งที่ 1) กรอกเฉพาะคนที่เปลี่ยนหรือยังไม่ได้กรอก", en: "The system uses the usernames from the course registration form (class 1). Fill in only those that changed or were missing." } },
        { t: { th: "ลิงก์ repo ของทีม", en: "Team repository link" }, d: { th: "จากขั้นที่ 3", en: "From step 3." } },
        { t: { th: "เพิ่ม tkeatkaew แล้วหรือยัง", en: "Has tkeatkaew been added?" }, d: { th: "ระบบตรวจการส่งเปิด repo ได้เมื่อเพิ่มแล้วเท่านั้น", en: "The checker can only open the repository once added." } }
      ]
    },
    after: [
      { t: { th: "รับรหัสทีมทางอีเมล", en: "Get your team code by email" },
        d: { th: "อาจารย์ซิงก์ทีมแล้วส่งรหัสทีม (เช่น `S{SEC}-T03`) ไปที่อีเมล @live.rmutl.ac.th ของสมาชิก", en: "After syncing teams, the instructor sends the team code (for example `S{SEC}-T03`) to members' @live.rmutl.ac.th addresses." } },
      { t: { th: "แก้ README.md บรรทัดแรก", en: "Edit the first line of README.md" },
        d: { th: "ให้เป็น `# ENGSE206 · <รหัสทีม> · <ชื่อทีม>` แล้ว push ระบบตรวจว่า README มีรหัสทีมของตัวเอง", en: "Change it to `# ENGSE206 · <team code> · <team name>` and push. The checker looks for your team code in the README." } },
      { t: { th: "ดูหน้าสถานะการส่ง", en: "Open the submission status page" },
        d: { th: "เลือกรหัสทีมของคุณ แล้วตรวจว่าระบบเปิด repo ได้", en: "Choose your team code and check that the system can open your repository." } }
    ],
    uses: [
      { t: { th: "รหัสนักศึกษา", en: "Student ID" }, d: { th: "ผูกสมาชิกกับรายชื่อในทะเบียน และใช้ตรวจงานเดี่ยวในโฟลเดอร์ individual/", en: "Links members to the class register and checks individual files in individual/." } },
      { t: { th: "GitHub username", en: "GitHub username" }, d: { th: "ดูว่าใคร commit งานใด ใช้ประกอบงานรายคน ไม่จับคู่ด้วยอีเมลเพราะ GitHub อาจใช้อีเมลแบบ noreply", en: "Shows who committed what for individual evidence. Emails are not used for matching because GitHub may use a noreply address." } },
      { t: { th: "อีเมล @live.rmutl.ac.th", en: "@live.rmutl.ac.th email" }, d: { th: "ส่งรหัสทีม ผลตรวจ และประกาศของวิชา", en: "Receives your team code, check results and course announcements." } },
      { t: { th: "ลิงก์ repo", en: "Repository link" }, d: { th: "ระบบตรวจการส่งเปิดอ่านไฟล์ตาม path ทุกชั่วโมง หน้าสถานะไม่แสดงลิงก์นี้", en: "The checker reads files by path every hour. The status page never shows this link." } }
    ],
    faq: [
      { q: { th: "ยังไม่มีทีม ทำอย่างไร", en: "I don't have a team yet" },
        a: { th: "เลือก “ให้อาจารย์จัด” ในแบบลงทะเบียนรายวิชา อาจารย์จัดให้ลงตัวกับจำนวนนักศึกษาและประกาศก่อนครั้งที่ 2", en: "Choose “let the instructor decide” in the course registration form. Teams are balanced and announced before class 2." } },
      { q: { th: "กรอกผิด แก้ได้ไหม", en: "Can I fix a mistake?" },
        a: { th: "แก้ได้ด้วยลิงก์แก้ไขคำตอบที่ Google ส่งให้หลังกดส่ง ระบบซิงก์คำตอบล่าสุด", en: "Yes. Use the edit link Google sends after you submit. The latest answer is synced." } },
      { q: { th: "สมาชิกเปลี่ยนทีมกลางภาค", en: "A member changes team mid-semester" },
        a: { th: "แจ้งอาจารย์ทางอีเมลก่อน แล้วตัวแทนทั้งสองทีมแก้คำตอบในแบบลงทะเบียน", en: "Email the instructor first, then both team representatives update their form answers." } },
      { q: { th: "ทำไม repo ต้องเป็น Private", en: "Why must the repository be private?" },
        a: { th: "ในงานมีข้อมูลเคสและงานรายคน เปิดให้เฉพาะทีมและอาจารย์", en: "It holds case material and individual work, so only the team and instructor should see it." } }
    ]
  },

  /* ---------- สถานะการส่ง (submissions.html) */
  submissions: {
    lead: { th: "ระบบเปิดอ่าน repo ของแต่ละทีมทุกชั่วโมง แล้วบอกว่างานแต่ละชิ้นมีไฟล์ครบและอยู่ถูก path หรือยัง ไม่ได้ให้คะแนน",
      en: "Each team repository is read every hour to see whether the files for each task are present at the right path. This page does not show marks." },
    privacy: { th: "หน้านี้แสดงเฉพาะรหัสทีมและผลตรวจ ไม่แสดงชื่อ อีเมล ลิงก์ repo หรือคะแนน รหัสนักศึกษาแสดงเฉพาะเลขท้าย",
      en: "Only team codes and check results are shown: no names, emails, repository links or marks. Student IDs show only their last digits." },
    notOpen: { th: "ระบบตรวจการส่งยังไม่เปิด จะเริ่มตรวจหลังทีมลงทะเบียนและสร้าง repo ในครั้งที่ 2 ระหว่างนี้ดูงานที่ต้องส่งได้ที่หน้าสิ่งที่ต้องส่ง",
      en: "The submission checker is not open yet. It starts after teams register and create repositories in class 2. Meanwhile, see the deliverables page." },
    how: [
      { th: "ตรวจว่ามีไฟล์หรือโฟลเดอร์ตาม path ใน branch `main` ชื่อและตำแหน่งต้องตรงทุกตัวอักษร", en: "Checks that files or folders exist at the given path on `main`. Names and locations must match exactly." },
      { th: "งานเดี่ยวในโฟลเดอร์ `individual/` ตรวจไฟล์ของสมาชิกทุกคนตามรหัสในแบบลงทะเบียนทีม", en: "Individual work in `individual/` is checked for every member, using the IDs in the team form." },
      { th: "เวลาที่แสดงคือเวลา commit แรกที่ไฟล์นั้นเข้ามา ถ้าหลังกำหนดจะขึ้นว่าส่งหลังกำหนด", en: "The time shown is the first commit that added the file. If it is after the deadline, it is marked late." },
      { th: "ตรวจเนื้อหาเบื้องต้นด้วย เช่น ไฟล์ว่าง หรือยังเป็นแม่แบบที่ไม่ได้แก้ แต่ไม่ได้ตัดสินคุณภาพ คุณภาพประเมินตามเกณฑ์ของงาน", en: "It also flags empty files or untouched templates, but it does not judge quality. Quality is marked against each task's criteria." }
    ]
  }
};
