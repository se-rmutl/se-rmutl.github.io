/*
 * ENGSE207 สถาปัตยกรรมซอฟต์แวร์ · ภาค 2/2569 · แผนรายครั้งสำหรับหน้าหลัก
 * เนื้อหาตาม มคอ.3 ฉบับร่าง v0.3 หมวดที่ 5 (หัวข้อ กิจกรรมปฏิบัติ หลักฐาน การศึกษาด้วยตนเอง)
 * วันเรียนจริงของแต่ละ SEC มาจากแผ่น "กำหนดการ" ในชีตผู้สอน (schedule.js) ไม่ได้อยู่ในไฟล์นี้
 *
 * links ของแต่ละครั้ง: g = read (อ่านและทบทวน) · lab (ปฏิบัติในห้อง) · home (งานหลังเรียน) · guide (คู่มือ)
 *   main: true = ปุ่มหลักของกลุ่ม · ลิงก์ "งานหลังเรียน n ชิ้น" สร้างเองจาก tasks.js (assigned = รหัสครั้ง)
 * week คือลำดับในแถบ 17 ช่องของหน้าเว็บ ไม่ใช่สัปดาห์จริง · สัปดาห์จริงของแต่ละ SEC มาจากแท็บกำหนดการในชีต
 * ver = รุ่นของ Task Board ที่ใช้ในครั้งนั้น ชื่อตรงกับแผนผังรุ่น v1–v6 ใน index.html · Client–Server ไม่ใช่ชื่อรุ่น เป็นวิธีที่ส่วนต่าง ๆ คุยกันซึ่งมีทุกรุ่น
 * ครั้งที่ยังไม่มี links แสดงว่า "เอกสารจะเผยแพร่ก่อนคาบ"
 */
window.ENGSE207 = window.ENGSE207 || {};
window.ENGSE207.plan = {
  summary: "เรียนสถาปัตยกรรมซอฟต์แวร์จากระบบจัดการงานทีม Task Board ระบบเดียวตลอดภาค อ่านโค้ดและตามคำขอจากหน้าจอถึงฐานข้อมูล วาดแบบให้ตรงกับระบบ เลือกทางเลือกด้วยเหตุผล นำขึ้น Cloud ทดลองแยกบริการ แล้วประเมินและส่งมอบให้คนอื่นใช้ต่อได้",

  week: [
    { k: "บรรยาย", h: 2, d: "หลักการ ตัวอย่างที่ทำให้ดู และคำถามให้คาดการณ์ก่อนลงมือ", where: "ในห้อง" },
    { k: "ปฏิบัติ", h: 3, d: "ลงมือกับระบบเดียวกันเป็นทีม ให้เสร็จในคาบ ใช้ iMac ของห้องแล็บ", where: "ในห้อง · iMac" },
    { k: "ศึกษาเอง", h: 5, d: "อ่านเอกสารประกอบการเรียน ทำงานหลังเรียนบนเครื่องตัวเอง ส่งก่อนคาบถัดไป", where: "ที่บ้าน · เครื่องตัวเอง" }
  ],

  phases: [
    { name: "ช่วง 1", title: "อ่านระบบและวางพื้นฐาน", sub: "ครั้งที่ 1–3", ids: ["T01", "T02", "T03"], c: "p1",
      d: "รู้จักรายวิชาและระบบ Task Board ตามคำขอจากหน้าจอถึงฐานข้อมูล และเขียนความต้องการด้านคุณภาพที่วัดได้" },
    { name: "ช่วง 2", title: "จัดโครงสร้างและสื่อสารแบบ", sub: "ครั้งที่ 4–7 และสอบกลางภาค", ids: ["T04", "T05", "T06", "T07", "MID"], c: "p2",
      d: "แบ่งโมดูล วาด C4 ให้ตรงระบบ ตัดสินใจด้วย ADR ทบทวน แล้วสอบกลางภาค" },
    { name: "ช่วง 3", title: "ขยายสู่ Cloud, Data, Service, Event และ Mobile", sub: "ครั้งที่ 8–12", ids: ["T08", "T09", "T10", "T11", "T12"], c: "p3",
      d: "นำระบบขึ้น Cloud ทดลองทางเลือกข้อมูล การแยกบริการ เหตุการณ์ และผู้ใช้บนมือถือ" },
    { name: "ช่วง 4", title: "ประเมิน ปรับปรุง และส่งมอบ", sub: "ครั้งที่ 13–15 และสอบปลายภาค", ids: ["T13", "T14", "T15", "FIN"], c: "p4",
      d: "ประเมินจากหลักฐานจริง ปรับหนึ่งจุด ส่งมอบให้คนอื่นเริ่มตามได้ นำเสนอ แล้วสอบปลายภาค" }
  ],

  sessions: {
    T01: { no: "ครั้งที่ 1", week: 1, title: "ภาพรวมรายวิชาและการมองระบบในเชิงสถาปัตยกรรม", clo: [1, 6],
      topics: ["คำอธิบายรายวิชา CLO ผลงานปลายทาง แผน 17 สัปดาห์ คะแนนและกติกา", "บทบาทสถาปนิกซอฟต์แวร์ใน SDLC",
        "requirements, design และ architecture ต่างกันอย่างไร", "รู้จักระบบ Task Board และชุดเอกสารปลายทาง ARCH-01 ถึง 06"],
      lab: "จัดทีม 3–4 คนและแบ่งบทบาท รับ brief ระบบ Task Board ทำแบบวัดพื้นฐาน (ไม่คิดคะแนน) อ่านโค้ดและตามคำขอหนึ่งเส้นจากหน้าจอถึงฐานข้อมูล สร้าง repo ทีมและ team charter",
      self: "อ่าน brief และทบทวนกติกา 1 ชม. · ฝึกตามคำขอพร้อมตัวอย่าง 2 ชม. · ติดตั้ง Docker บนเครื่องตัวเองและบันทึกปัญหา 2 ชม.",
      evidence: "แบบวัดพื้นฐานรายคนและบันทึกทีม ไม่คิดคะแนน ใช้จัดการช่วยเหลือ",
      links: [
        { label: "เอกสารประกอบการเรียน", href: "notes/t01.html", g: "read", main: true },
        { label: "สไลด์ 1 แนะนำรายวิชา", href: "slides/t01-1-course.html", g: "read" },
        { label: "สไลด์ 2 สถาปัตยกรรมซอฟต์แวร์และ Task Board", href: "slides/t01-2-architecture.html", g: "read" },
        { label: "ใบงาน T01", href: "handouts/t01-worksheet.html", g: "lab", main: true },
        { label: "สไลด์ 3 ขั้นตอนปฏิบัติ", href: "slides/t01-3-lab.html", g: "lab" },
        { label: "ลงทะเบียนทีม", href: "register.html", g: "home", sec: true },
        { label: "Lab 0A รันบนเครื่อง (I02)", href: "notes/lab0a.html", g: "home" },
        { label: "Lab 0B ย้ายเข้า Docker (I02)", href: "notes/lab0b.html", g: "home" },
        { label: "ติดตั้ง Docker (Windows/macOS)", href: "docker.html", g: "guide" }
      ] },
    T02: { no: "ครั้งที่ 2", ver: "v1 Monolith", week: 2, title: "ความรับผิดชอบขององค์ประกอบและเส้นทางข้อมูล", clo: [1, 3, 4, 6],
      topics: ["Task Board v1 Monolith: โครงสร้าง จุดแข็ง และจุดอ่อน", "separation of concerns, cohesion/coupling และ modularity",
        "เส้นทางข้อมูลระหว่าง client กับ server: event/state/fetch, HTTP/JSON/status และ async/await เท่าที่ใช้",
        "C4 Container (หน่วยซอฟต์แวร์) ต่างจาก Docker container อย่างไร"],
      lab: "รัน Task Board v1 (Monolith) ด้วย Compose ที่ให้ไว้ ทายก่อนรันแล้วตามค่าผ่าน Network และ log จากหน้าจอถึงฐานข้อมูล แก้กฎชื่องานให้ครบทุกที่ ฝึก Git diff/commit เป็นคู่",
      self: "ทบทวน request/response 1 ชม. · ทำโจทย์ใกล้เคียงและตรวจผล 3 ชม. · บันทึก diff และคำอธิบาย 1 ชม.",
      evidence: "หลักฐานฝึกก่อน A1: input/output ไฟล์ที่แก้ ผลกรณีปกติและผิดพลาด · เริ่ม ARCH-04",
      links: [
        { label: "เอกสารประกอบการเรียน", href: "notes/t02.html", g: "read", main: true },
        { label: "สไลด์ 1 ความรับผิดชอบและเส้นทางข้อมูล", href: "slides/t02-1-components.html", g: "read" },
        { label: "ใบงาน T02", href: "handouts/t02-worksheet.html", g: "lab", main: true },
        { label: "สไลด์ 2 ปฏิบัติ T02", href: "slides/t02-2-lab.html", g: "lab" },
        { label: "โค้ด Task Board (repo กลาง)", href: "https://github.com/se-rmutl/engse207-taskboard", g: "guide" },
        { label: "ติดตั้ง Docker", href: "docker.html", g: "guide" },
        { label: "คู่มือคำสั่ง Docker", href: "notes/docker-guide.html", g: "guide" },
        { label: "Lab 0 ปูพื้น: 0A รันบนเครื่อง", href: "notes/lab0a.html", g: "guide" },
        { label: "Lab 0 ปูพื้น: 0B ย้ายเข้า Docker", href: "notes/lab0b.html", g: "guide" }
      ] },
    T03: { no: "ครั้งที่ 3", ver: "v1 Monolith", week: 3, title: "คุณลักษณะคุณภาพและการวิเคราะห์ข้อขัดข้อง", clo: [1, 4, 5, 7],
      topics: ["วัดคุณภาพของ v1 Monolith ตัวเดิมเป็นตัวเลข", "functional requirement กับ quality attribute: modifiability, reliability, performance, scalability", "quality scenario: สิ่งกระตุ้น สภาพแวดล้อม ผลตอบสนอง และตัววัด",
        "Docker image/container, port, volume และ network ผ่านระบบที่รันอยู่"],
      lab: "ส่อง Docker ของระบบที่รันอยู่ ทดลองคุณภาพ 5 เรื่องกับ v1 แล้ววัดตัวเลข ใช้ Network panel, API log และฐานข้อมูลไล่หาจุดเสียจากการ์ดข้อขัดข้อง ทีมตั้ง 2 สถานการณ์: เปลี่ยนกฎงาน และเครือข่ายหรือบริการขัดข้อง",
      self: "อ่านตัวอย่าง quality scenario 1 ชม. · ฝึก debug 2 ชม. · ปรับ ARCH-01 และเงื่อนไขทดลอง 2 ชม.",
      evidence: "ARCH-01 รุ่นแรกและบันทึก debug",
      links: [
        { label: "เอกสารประกอบการเรียน", href: "notes/t03.html", g: "read", main: true },
        { label: "สไลด์ 1 คุณภาพและข้อขัดข้อง", href: "slides/t03-1-quality.html", g: "read" },
        { label: "ใบงาน T03", href: "handouts/t03-worksheet.html", g: "lab", main: true },
        { label: "สไลด์ 2 ปฏิบัติ T03", href: "slides/t03-2-lab.html", g: "lab" },
        { label: "โค้ด Task Board (repo กลาง)", href: "https://github.com/se-rmutl/engse207-taskboard", g: "guide" },
        { label: "คู่มือคำสั่ง Docker", href: "notes/docker-guide.html", g: "guide" }
      ] },
    T04: { no: "ครั้งที่ 4", ver: "v2 Layered", week: 4, title: "Layered และ Modular Monolith", clo: [1, 2, 4],
      topics: ["cohesion และ coupling เป็นเกณฑ์เลือกแบบ: แผนที่ความรู้ และผลกระทบของการเปลี่ยน", "เปรียบเทียบ Monolith, Layered, Modular Monolith และ N-Tier ซึ่งทุกแบบคุยกันแบบ Client–Server", "layer คือขอบเขตหน้าที่ในโค้ด · tier คือการแยกการติดตั้ง", "dependency direction, interface และต้นทุนการเปลี่ยน"],
      lab: "เริ่มจากโค้ด v1 ทำตามเอกสารทีละขั้นจนเป็นสามชั้น route · service · repository ตรวจว่าพฤติกรรมเดิมยังผ่านทุกขั้น ทดลองแก้ให้เห็นผล วัดผลของการเปลี่ยนกฎซ้ำด้วยวิธีเดิม แล้วตัดอีกหนึ่ง route เอง",
      labSecs: { "2": "อ่านโค้ด v2 ที่แยกสามชั้นไว้แล้ว ดูผู้สอนย้ายหนึ่ง route แล้วทีมย้าย route ที่เหลือทีละตัวพร้อมรันชุดตรวจ วัดผลของการเปลี่ยนกฎซ้ำด้วยวิธีเดิม · รอบสองนอกคาบ ตัดเองจาก v1" },
      self: "อ่านโครงสร้างก่อน–หลัง 1 ชม. · ปรับ flow พร้อม regression check 3 ชม. · สรุปข้อแลกเปลี่ยน 1 ชม.",
      evidence: "รุ่นแบ่งโมดูลและผลตรวจใน ARCH-04 · เหตุผลหนึ่งย่อหน้าสำหรับ ARCH-03",
      links: [
        { label: "เอกสารประกอบการเรียน", href: "notes/t04.html", g: "read", main: true },
        { label: "สไลด์ 1 Layered และ Modular Monolith", href: "slides/t04-1-layered.html", g: "read" },
        { label: "เอกสารเสริม จาก v1 เป็น v2 ทีละขั้น", href: "notes/t04-steps.html", g: "read" },
        { label: "ใบงาน T04", href: "handouts/t04-worksheet.html", g: "lab", main: true, notSecs: "2" },
        { label: "ใบงาน T04 (ฉบับของ SEC2)", href: "handouts/t04-sec2-lab-worksheet.html", g: "lab", main: true, secs: "2" },
        { label: "สไลด์ 2 ปฏิบัติ T04", href: "slides/t04-2-lab.html", g: "lab", notSecs: "2" },
        { label: "สไลด์ 3 จาก v1 เป็น v2 ทีละขั้น", href: "slides/t04-3-v1-to-v2.html", g: "lab" },
        { label: "โค้ดเริ่มต้นของแล็บ (repo กลาง branch t04-start)", href: "https://github.com/se-rmutl/engse207-taskboard/tree/t04-start", g: "guide" }
      ] },
    T05: { no: "ครั้งที่ 5", ver: "v3 N-Tier", week: 5, title: "กรอบแนวคิดและเอกสารสถาปัตยกรรมด้วย C4", clo: [1, 3, 4],
      topics: ["จาก Layered ไปเป็น N-Tier: แยกส่วนที่รันแล้วได้อะไร แลกอะไร และแต่ละส่วนใครขอใครตอบ (Client–Server)", "หน้าเว็บของ v3 ทำงานที่ใด · origin และ CORS",
        "เลือกวิธีอธิบายระบบ: style, framework, viewpoint, notation · 4+1, TOGAF และ arc42",
        "C4 Context/Container และ Dynamic/Sequence · กี่ tier จึงพอ"],
      lab: "เริ่มจากโค้ด v2 ที่เตรียมให้ แยกเป็น v3 (web + api + db) ด้วยตัวเองทีละขั้น ทดลองหยุด web หยุด api และย้ายพอร์ต แล้ววาด C4 Container จากระบบจริง",
      labSecs: { "2": "อ่าน Task Board v3 (web + api + db) ที่แยกเสร็จแล้ว เติมตารางจับคู่จากระบบที่รันอยู่ วาด C4 Context และ Container ทดลองย้ายพอร์ต หยุด api และเปิดหน้าเว็บจากที่อยู่อื่น · รอบสองนอกคาบ แยกเองจาก v2" },
      self: "อ่านตัวอย่าง C4 1 ชม. · ปรับแผนภาพให้ตรงระบบ 3 ชม. · ฝึกอธิบายรายคน 1 ชม.",
      evidence: "ARCH-02 รุ่นแรก ชื่อ ขอบเขต หน้าที่ ความสัมพันธ์ และโปรโตคอลตรงกับระบบ",
      links: [
        { label: "เอกสารประกอบการเรียน", href: "notes/t05.html", g: "read", main: true },
        { label: "สไลด์ 0 ทบทวน Task Board จาก v1 ถึง v3", href: "slides/t05-0-journey.html", g: "read" },
        { label: "สไลด์ 1 N-Tier และแผนภาพ C4", href: "slides/t05-1-c4.html", g: "read" },
        { label: "เอกสารเสริม จาก v2 เป็น v3 ทีละขั้น", href: "notes/t05-steps.html", g: "read" },
        { label: "ใบงาน T05", href: "handouts/t05-worksheet.html", g: "lab", main: true, notSecs: "2" },
        { label: "ใบงาน T05 (ฉบับของ SEC2)", href: "handouts/t05-sec2-worksheet.html", g: "lab", main: true, secs: "2" },
        { label: "กิจกรรมต้นคาบ T06 (เฉพาะ SEC2)", href: "handouts/t05-sec2-tier-design.html", g: "lab", secs: "2" },
        { label: "สไลด์ 2 ปฏิบัติ T05", href: "slides/t05-2-lab.html", g: "lab", notSecs: "2" },
        { label: "สไลด์ 3 จาก v2 เป็น v3 ทีละขั้น", href: "slides/t05-3-v2-to-v3.html", g: "lab" },
        { label: "โค้ดเริ่มต้นของแล็บ (repo กลาง branch t05-start)", href: "https://github.com/se-rmutl/engse207-taskboard/tree/t05-start", g: "guide", notSecs: "2" },
        { label: "โค้ด Task Board v3 ของผู้สอน (repo กลาง branch t05)", href: "https://github.com/se-rmutl/engse207-taskboard/tree/t05", g: "guide" }
      ] },
    T06: { no: "ครั้งที่ 6", ver: "v3 N-Tier", week: 6, title: "กระบวนการออกแบบและการตัดสินใจอย่างมีเหตุผล", clo: [1, 2, 3, 7],
      topics: ["drivers → ทางเลือก → ข้อแลกเปลี่ยน → การตัดสินใจ → ตรวจผล", "แนวคิด Attribute-Driven Design ด้วยตัวอย่างขนาดเล็ก", "บันทึกการตัดสินใจด้วย ADR"],
      lab: "เปลี่ยนกฎการมอบหมายงานภายใต้ข้อจำกัด เทียบอย่างน้อยสองทางเลือก เขียน ADR เรื่องการแบ่งโมดูล และทำ A2a รายคน",
      self: "ค้นเอกสารต้นทาง 1 ชม. · ปรับ ADR และตรวจโค้ด 3 ชม. · บันทึกคำแนะนำที่ยอมรับหรือปฏิเสธ 1 ชม.",
      evidence: "A2a 2 คะแนน · ARCH-03 ฉบับแรก" },
    T07: { no: "ครั้งที่ 7", ver: "v3 N-Tier", week: 7, title: "ทบทวนสถาปัตยกรรมและจุดตรวจความเข้าใจรอบแรก", clo: [1, 2, 3, 4, 6],
      topics: ["เชื่อม styles/views/drivers กับระบบที่ทำ", "ทบทวนจุดสับสน layer–tier และ C4–Docker", "แก้กรณีผิด และสรุปจุดที่ต้องซ่อมก่อนกลางภาค"],
      lab: "ทีมแลกตรวจ ARCH-01/02/03 ตาม checklist แล้วแก้ตาม feedback ระหว่างนั้นผู้สอนหมุนตรวจ A1a รายคน",
      self: "แก้จุดที่ได้รับ review 2 ชม. · ฝึกวิเคราะห์สถานการณ์ก่อนสอบ 2 ชม. · จัดหลักฐานรายคน 1 ชม.",
      evidence: "A1a 5 คะแนน · A5a 5 คะแนน (tag t07-a5a)" },
    MID: { no: "สอบกลางภาค", week: 8, exam: true, title: "A3 สอบกลางภาครายบุคคล · 20 คะแนน", clo: [1, 2, 3],
      topics: ["วิเคราะห์บริบท หลักการ และ styles 8 คะแนน", "เปรียบเทียบทางเลือก 6 คะแนน", "อ่านหรือแก้แผนภาพและ flow 6 คะแนน"],
      lab: "ใช้สถานการณ์ขนาดเล็กจากเนื้อหา T01–T07 ไม่ต้องสร้างระบบหรือเอกสารเต็มเล่มในเวลาสอบ สอบ 5 ชั่วโมงในคาบเรียนของแต่ละ SEC หลังครั้งที่ 7" },
    T08: { no: "ครั้งที่ 8", ver: "v4 Cloud", week: 9, title: "Cloud และการนำสถาปัตยกรรมขึ้นใช้งาน", clo: [2, 3, 4, 7],
      topics: ["IaaS/PaaS/SaaS และ managed service", "build/runtime, environment, network, storage, secrets, logs และค่าใช้จ่าย", "Railway เป็นเส้นทางฝึกหลัก"],
      lab: "นำระบบฐานขึ้น Cloud ด้วย Git และ Dockerfile ตรวจ UI → API → PostgreSQL และข้อมูลหลัง restart วาด Deployment Diagram",
      self: "อ่านเอกสาร deploy 1 ชม. · ตรวจและแก้ deployment 3 ชม. · บันทึกข้อจำกัดและทักษะที่ต้องพัฒนา 1 ชม.",
      evidence: "หลักฐาน Cloud ใน ARCH-04 และ Deployment ใน ARCH-02" },
    T09: { no: "ครั้งที่ 9", week: 10, title: "สถาปัตยกรรมข้อมูลและการเลือกฐานข้อมูล", clo: [2, 4, 7],
      topics: ["relational กับ document model", "data ownership, consistency และขอบเขต transaction", "PostgreSQL กับ MongoDB ตามรูปข้อมูลและรูปแบบการเข้าถึง"],
      lab: "ใช้ adapter และโมดูลบันทึกกิจกรรมที่เตรียมไว้ ทดลองอ่าน/เขียน MongoDB เทียบกับ PostgreSQL แก้ query/payload เล็กน้อย",
      self: "อ่านตัวอย่าง schema/query 1 ชม. · ทดลองและตรวจผล 3 ชม. · เขียนบันทึกทางเลือกข้อมูล 1 ชม.",
      evidence: "บันทึกการตัดสินใจเรื่องข้อมูลใน ARCH-03 และผลทดลอง MongoDB" },
    T10: { no: "ครั้งที่ 10", ver: "v5 แยกบริการ", week: 11, title: "การแยกบริการและข้อขัดข้องบางส่วน", clo: [1, 2, 4, 5],
      topics: ["Service-Based/Microservices, boundary และ API contract", "independent deployment และต้นทุนเครือข่าย เทียบกับ modular monolith", "timeout และ partial failure"],
      lab: "แยกโมดูลกิจกรรมหนึ่งส่วนด้วยโครงช่วย ทดสอบเมื่อบริการช้าหรือหยุด เขียน ADR เรื่องคงโมดูลหรือแยกบริการ",
      self: "อ่าน API contract 1 ชม. · ทดลองการเชื่อมและ failure 3 ชม. · ปรับ ADR 1 ชม.",
      evidence: "ADR ฉบับที่สองและบันทึกผล failure สำหรับ ARCH-05" },
    T11: { no: "ครั้งที่ 11", ver: "v6 Event-Driven", week: 12, title: "Event-Driven และการสื่อสารแบบไม่พร้อมกัน", clo: [1, 2, 4, 5],
      topics: ["synchronous กับ asynchronous", "producer/consumer, event และ queue", "eventual consistency, duplicate และ retry"],
      lab: "รัน flow task.status.changed ไปยังตัวรับเหตุการณ์ เปลี่ยน payload/handler เล็กน้อย ทดลองส่งซ้ำและหยุด consumer",
      self: "อ่านลำดับเหตุการณ์ 1 ชม. · ทดลอง handler และผลผิดปกติ 2 ชม. · บันทึกเหตุผลเลือกหรือไม่ใช้ event 2 ชม.",
      evidence: "ผลทดลอง event หนึ่ง flow แนบ ARCH-04/05" },
    T12: { no: "ครั้งที่ 12", week: 13, title: "สถาปัตยกรรมสำหรับผู้ใช้บนอุปกรณ์เคลื่อนที่", clo: [2, 3, 4, 5],
      topics: ["ข้อจำกัดเครือข่ายและทรัพยากร stale state การแจ้งผล และ retry", "ความเสี่ยงรายการซ้ำและขอบเขตความเชื่อถือ", "ตรวจสิทธิ์ฝั่ง server และ JWT ที่มีอยู่"],
      lab: "ใช้เว็บเดิมผ่าน mobile viewport และ Network throttling แก้ error/loading/retry หนึ่งจุด ตรวจผู้ไม่มีสิทธิ์",
      self: "อ่านผลการทดลอง 1 ชม. · ปรับการจัดการสถานะ 3 ชม. · บันทึกข้อจำกัด mobile 1 ชม.",
      evidence: "ผลปกติ/ผิดปกติและแผนภาพ flow ใน ARCH-02/05" },
    T13: { no: "ครั้งที่ 13", week: 14, title: "การประเมินสถาปัตยกรรมจากหลักฐาน", clo: [2, 5, 7],
      topics: ["scenario-based evaluation และ ATAM แบบแนะนำ", "sensitivity, trade-off, risk และ technical debt", "เลือกตัววัด เงื่อนไขควบคุม ค่ากลาง อัตราสำเร็จ และข้อจำกัดการสรุป"],
      lab: "ทีมทดลองสองสถานการณ์ด้วยเงื่อนไขเทียบเคียง มีข้อมูลตัวเลขอย่างน้อยหนึ่งเรื่อง ทำ A2b รายคน แล้วเลือกปรับหนึ่งจุด",
      self: "ตรวจข้อมูลและการคำนวณ 1 ชม. · ปรับ ARCH-05 3 ชม. · วางแผนปรับรุ่นส่งมอบ 1 ชม.",
      evidence: "A2b 3 คะแนน · ARCH-05 ฉบับร่าง" },
    T14: { no: "ครั้งที่ 14", week: 15, title: "ปรับปรุงสถาปัตยกรรมและเตรียมส่งมอบ", clo: [2, 3, 4, 5, 6, 7],
      topics: ["architecture evolution และ technical debt", "ความสอดคล้องแบบ–โค้ด–การติดตั้ง", "เหตุผลที่คงหรือเปลี่ยนแบบเมื่อทรัพยากรเปลี่ยน"],
      lab: "ปรับหนึ่งจุดจากผลประเมิน ตรวจ clean start จาก README และ Cloud ผู้สอนตรวจ A1b รายคน",
      self: "เก็บรายละเอียดระบบ 2 ชม. · ทำเอกสารให้ตรงรุ่น 2 ชม. · เตรียมสาธิตและสรุปภาษาอังกฤษสั้น 1 ชม.",
      evidence: "A1b 5 · A5b 10 · A6 10 · A7 10 คะแนน (tag t14-submit)" },
    T15: { no: "ครั้งที่ 15", week: 16, title: "นำเสนอ ทบทวนร่วมกัน และต่อยอดสู่โครงงาน", clo: [2, 3, 5, 6, 7],
      topics: ["สังเคราะห์จากระบบที่อ่านได้สู่แบบที่ให้เหตุผลและประเมินได้", "เชื่อมกับการเสนอหัวข้อโครงงานปี 3", "ทบทวนสิ่งที่ยังไม่รู้และวิธีศึกษาต่อ"],
      lab: "นำเสนอทีม สาธิต flow และข้อแลกเปลี่ยน รับ feedback จากเพื่อน ทุกคนอธิบายส่วนที่ตนรับผิดชอบ และส่ง reflection",
      self: "ปรับบันทึกส่งต่อจาก feedback 2 ชม. · ทบทวนก่อนสอบปลายภาค 2 ชม. · สะท้อนและวางแผนพัฒนาตนเอง 1 ชม.",
      evidence: "A8 ทีม 5 คะแนน · A9 รายคน 10 คะแนน · ARCH-06" },
    FIN: { no: "สอบปลายภาค", week: 17, exam: true, title: "A4 สอบปลายภาครายบุคคล · 15 คะแนน", clo: [2, 3, 4, 5],
      topics: ["ทางเลือกและแผนภาพ 6 คะแนน", "ลงมือเปลี่ยนและตรวจ flow 4 คะแนน", "อ่านผลประเมินและเสนอปรับ 5 คะแนน"],
      lab: "เน้น Cloud, data, service, mobile และการประเมินจาก T08–T14 ใช้โค้ดตั้งต้นที่พร้อมรัน สอบ 5 ชั่วโมง เวลาเดียวกับคาบเรียนของแต่ละ SEC" }
  },

  arch: [
    { id: "ARCH-01", t: "บริบทและความต้องการคุณภาพ", d: "ผู้ใช้ เป้าหมาย ขอบเขต ข้อจำกัด ข้อสมมติ และ quality scenario 2 เรื่อง", from: "T03", to: "T07" },
    { id: "ARCH-02", t: "แผนภาพ C4", d: "Context, Container, Deployment และ Dynamic/Sequence ของหนึ่ง flow พร้อมไฟล์ต้นฉบับที่แก้ได้", from: "T05", to: "T14" },
    { id: "ARCH-03", t: "บันทึกการตัดสินใจ ADR", d: "ADR เต็ม 2 เรื่อง (แบ่งโมดูล · คงหรือแยกบริการ) และบันทึกสั้นเรื่องข้อมูล 1 เรื่อง", from: "T06", to: "T14" },
    { id: "ARCH-04", t: "ระบบที่รันได้", d: "เริ่มจาก v1 Monolith (T02) จนเป็น web + api + db รุ่น local และ Cloud, README/config, ผลทดลอง MongoDB และ event", from: "T02", to: "T14" },
    { id: "ARCH-05", t: "ผลประเมินและการปรับปรุง", d: "สองสถานการณ์ วิธีและผลจริงเชิงตัวเลข ข้อจำกัด และการปรับหนึ่งจุด", from: "T10", to: "T14" },
    { id: "ARCH-06", t: "บทสรุปส่งต่อ", d: "สรุปไทย/อังกฤษ 100–150 คำ ประวัติรุ่น แหล่งอ้างอิง peer review และงานที่ควรทำต่อ", from: "T15", to: "T15" }
  ],

  assess: [
    { id: "A1", scope: "เดี่ยว", pts: 10, t: "จุดตรวจอ่าน แก้ และอธิบายระบบ 2 รอบ", when: "T07 · T14", clo: "CLO3 2 · CLO4 8" },
    { id: "A2", scope: "เดี่ยว", pts: 5, t: "วิเคราะห์ทางเลือก (A2a) และอ่านผลทดลอง (A2b)", when: "T06 · T13", clo: "CLO2 2 · CLO5 3" },
    { id: "A3", scope: "เดี่ยว", pts: 20, t: "สอบกลางภาค", when: "หลัง T07", clo: "CLO1 8 · CLO2 6 · CLO3 6" },
    { id: "A4", scope: "เดี่ยว", pts: 15, t: "สอบปลายภาค", when: "หลัง T15", clo: "CLO2 4 · CLO3 2 · CLO4 4 · CLO5 5" },
    { id: "A9", scope: "เดี่ยว", pts: 10, t: "ความรับผิดชอบและการเรียนรู้จากหลักฐาน", when: "สะสม ส่ง T15", clo: "CLO6 5 · CLO7 5" },
    { id: "A5", scope: "ทีม", pts: 15, t: "ชุดเอกสารสถาปัตยกรรม (A5a · A5b)", when: "T07 · T14", clo: "CLO1 3 · CLO2 6 · CLO3 6" },
    { id: "A6", scope: "ทีม", pts: 10, t: "ระบบและหลักฐานการนำขึ้นใช้งาน", when: "สะสม ส่ง T14", clo: "CLO4 10" },
    { id: "A7", scope: "ทีม", pts: 10, t: "การประเมินและปรับปรุงสถาปัตยกรรม", when: "T13–T14", clo: "CLO5 10" },
    { id: "A8", scope: "ทีม", pts: 5, t: "นำเสนอและทบทวนร่วมกับเพื่อน", when: "T15", clo: "CLO3 3 · CLO6 2" }
  ],

  clo: [
    { n: 1, t: "วิเคราะห์บริบท ความต้องการ และข้อจำกัด เพื่อระบุประเด็นสำคัญทางสถาปัตยกรรม", by: ["A3", "A5"] },
    { n: 2, t: "เสนอและเปรียบเทียบทางเลือกสถาปัตยกรรม พร้อมเหตุผลเรื่องข้อแลกเปลี่ยนและความเสี่ยง", by: ["A2", "A3", "A4", "A5"] },
    { n: 3, t: "จัดทำและสื่อสารแผนภาพและเอกสารที่ตรงกับระบบ ใช้ไทยและอังกฤษในส่วนสำคัญ", by: ["A1", "A3", "A4", "A5", "A8"] },
    { n: 4, t: "ปรับองค์ประกอบของระบบตามแบบ และนำขึ้นใช้งานบน local และ Cloud", by: ["A1", "A4", "A6"] },
    { n: 5, t: "ประเมินสถาปัตยกรรมด้วยสถานการณ์คุณภาพและการทดลองขนาดเล็ก รวมถึงผู้ใช้บนมือถือ", by: ["A2", "A4", "A7"] },
    { n: 6, t: "ทำงานทีมอย่างรับผิดชอบ จัดการงานและรุ่น ให้และรับข้อเสนอแนะ", by: ["A8", "A9"] },
    { n: 7, t: "สืบค้นและตรวจสอบข้อมูลจากเอกสารเทคนิคและเครื่องมือช่วย รวมถึง AI อ้างอิงแหล่งที่มา", by: ["A9"] }
  ],

  rules: [
    { t: "ลงมือทุกครั้ง แล้วค่อยลดตัวช่วย", d: "ทุกคนผลัดกันลงมือในระบบเดียวกัน ตัวช่วยลดลงก่อนถึงจุดตรวจรายคน" },
    { t: "หลักฐานก่อนความเห็น", d: "ตอบด้วย log, diff, ผลทดลอง หรือแผนภาพที่ตรงกับระบบ ไม่สรุปเกินกว่าที่วัดได้" },
    { t: "ใช้ AI ได้ แต่ต้องตรวจและอ้างอิง", d: "บอกว่าใช้ตรงไหน ตรวจกับระบบหรือผลทดลองแล้วยอมรับหรือปฏิเสธเพราะอะไร ห้ามใช้ในเวลาสอบ" },
    { t: "งานเดี่ยวเป็นของตัวเอง", d: "งานเดี่ยวอยู่ใน individual/ ของ repo ทีม commit ด้วยบัญชีของตัวเอง และอธิบายได้เมื่อถูกถาม" }
  ]
};
