/*
 * ENGSE300 ข้อมูลของหน้า places.html (ศูนย์รวมที่ฝึก SE) · เปิดตรวจทุกประกาศวันที่ในช่อง checked
 * n = ชื่อ · p = จังหวัด · a = พื้นที่ (รหัสเดียวกับ REG ใน compass.html, other = จังหวัดอื่น)
 * also = พื้นที่อื่นที่ทำงานได้ตามประกาศ (เช่น WFH และมีออฟฟิศอีกแห่ง)
 * t = แบบสถานประกอบการ (รหัสเดียวกับ TYPE ใน compass.html, ว่าง = ธุรกิจอื่น) · w = เว็บไซต์บริษัท
 * j = ประกาศ: t ชื่อในประกาศ · pos ตำแหน่ง 7 แบบของสมุดงาน · k intern ฝึกงาน/สหกิจ, fresh รับจบใหม่หรือประสบการณ์ 0–1 ปี, work งานประจำ
 *     d ระยะเวลาฝึกตามประกาศ · e งานและเทคโนโลยี (สรุปจากประกาศ) · u ลิงก์ประกาศ
 * ห้ามใส่ชื่อ เบอร์โทร หรืออีเมลส่วนตัวของผู้ติดต่อ · ตรวจใหม่แล้วแก้ checked และ it (จำนวนงานไอทีบน JobThai) ให้เป็นวันเดียวกัน
 */
window.ENGSE300_PLACES = {
  ver: "1.0", updated: "2026-12-07", checked: "2026-12-07",
  /* จำนวนงานหมวดคอมพิวเตอร์/ไอทีบน JobThai ณ วันที่ checked */
  it: { all: 1462, north: 34, ne: 21, central: 46, east: 193, south: 19, bkk: 1146, cm: 23, lamphun: 5, spk: 79, eec: 135 },
  list: [
    { n: "บริษัท อินเทอร์เน็ตประเทศไทย (INET)", p: "เชียงใหม่", a: "cm", t: ["digital"], w: "https://www.inet.co.th/", j: [
      { t: "Programmer / Developer ประจำสาขาเชียงใหม่", pos: ["web"], k: "fresh", d: "", e: "พัฒนาเว็บและ API · Node.js, Golang, Python, MySQL, Docker",
        u: "https://www.jobthai.com/th/company/job/1082395" },
      { t: "UX/UI Designer (ประจำศูนย์เชียงใหม่)", pos: ["ux"], k: "fresh", d: "", e: "ออกแบบหน้าจอเว็บและแอป ทำต้นแบบ",
        u: "https://www.jobthai.com/th/company/job/1714139" }] },
    { n: "Proalpha Solutions (Thailand)", p: "เชียงใหม่", a: "cm", t: ["house", "bigtech"], w: "https://www.proalpha.com/en/", j: [
      { t: "Software Developer - Chiang Mai", pos: ["web"], k: "fresh", d: "", e: "ซอฟต์แวร์ ERP จากเยอรมนี · Java, SQL, Git, Jira · รับ 10 อัตรา",
        u: "https://www.jobthai.com/th/company/job/1883159" }] },
    { n: "บริษัท ไปด้วยกันมั๊ย (PDKM)", p: "เชียงใหม่", a: "cm", t: ["house"], w: "", j: [
      { t: "Software Tester/QA", pos: ["qa"], k: "work", d: "", e: "ทดสอบเว็บและแอป · Postman, SQL, Cypress, Selenium, Robot Framework",
        u: "https://www.jobthai.com/th/company/job/1888034" },
      { t: "Business Analyst", pos: ["ba"], k: "work", d: "", e: "เก็บความต้องการ เขียน User Story ทำ Wireframe · Jira, Figma · ขอประสบการณ์ 1 ปี",
        u: "https://www.jobthai.com/th/company/job/1822486" },
      { t: "UX/UI Designer", pos: ["ux"], k: "work", d: "", e: "ออกแบบ UX/UI · Figma, HTML, CSS",
        u: "https://www.jobthai.com/th/company/job/1955338" }] },
    { n: "V BREATHE AIRCARE MARKETING", p: "เชียงใหม่", a: "cm", t: [], w: "", j: [
      { t: "Web Developer", pos: ["web"], k: "work", d: "", e: "เว็บของสินค้าเครื่องฟอกอากาศ · WordPress, PHP, CSS, Figma",
        u: "https://www.jobthai.com/th/company/job/1993686" }] },
    { n: "บริษัท มิราน่า ดีเวลลอปเม้นท์", p: "เชียงใหม่", a: "cm", t: [], w: "https://www.facebook.com/MiranaDevelopment", j: [
      { t: "Full Stack Developer", pos: ["web"], k: "work", d: "", e: "ระบบภายในบริษัทอสังหาริมทรัพย์ · React, Next.js, Vue, Node.js, PostgreSQL, Docker",
        u: "https://www.jobthai.com/th/company/job/1974201" }] },
    { n: "บริษัท ลานนาเกษตรอุตสาหกรรม (LACO)", p: "เชียงใหม่", a: "cm", t: ["factory"], w: "http://www.lannaagro.com", j: [
      { t: "IT Developer", pos: ["web"], k: "work", d: "", e: "พัฒนาระบบภายในโรงงานอาหารแช่แข็ง · PHP, Java, Python, SQL Server, ERP · ขอประสบการณ์ 2 ปี",
        u: "https://www.jobthai.com/th/company/job/1986238" },
      { t: "เจ้าหน้าที่ IT SAP Support", pos: ["ba"], k: "work", d: "", e: "ดูแลและปรับระบบ SAP ERP ร่วมกับผู้ใช้ในโรงงาน · ใกล้เคียง BA",
        u: "https://www.jobthai.com/th/company/job/1873351" }] },
    { n: "บริษัท ลี่โฟน 2019", p: "เชียงใหม่", a: "cm", t: [], w: "https://leephone2019.humansoft.co.th/application", j: [
      { t: "เจ้าหน้าที่ทดสอบโปรแกรมคอมพิวเตอร์ (Software Tester)", pos: ["qa"], k: "work", d: "", e: "ทดสอบเว็บ แอป และฐานข้อมูลของร้านค้าปลีก เขียน Test Case",
        u: "https://www.jobthai.com/th/company/job/1990993" }] },
    { n: "บริษัท อินโนเว็ก โฮลดิ้ง", p: "เชียงใหม่", a: "cm", t: [], w: "https://www.innovex.co.th/", j: [
      { t: "System Engineer ประจำพื้นที่ภาคเหนือ", pos: ["devops"], k: "work", d: "", e: "ดูแลและแก้ปัญหาระบบให้ลูกค้าในภาคเหนือ · งานระบบ ใกล้เคียง DevOps",
        u: "https://www.jobthai.com/th/company/job/1616591" }] },
    { n: "HOYA LAMPHUN", p: "ลำพูน", a: "lamphun", t: ["factory"], w: "", j: [
      { t: "Junior IT Infrastructure & Security Engineer", pos: ["devops"], k: "fresh", d: "", e: "ดูแล server เครือข่าย และความปลอดภัยในโรงงานเลนส์ · งานระบบ ใกล้เคียง DevOps",
        u: "https://www.jobthai.com/th/company/job/1987284" },
      { t: "Data & AI Professionals", pos: ["data"], k: "work", d: "", e: "งานข้อมูล AI และ Automation ในโรงงาน · ขอประสบการณ์",
        u: "https://www.jobthai.com/th/company/job/1980655" }] },
    { n: "บริษัท ฟูจิคูระ อิเล็กทรอนิกส์ คอมโพเน้นส์", p: "ลำพูน", a: "lamphun", t: ["factory"], w: "", j: [
      { t: "Computer Engineer (สาขาลำพูน)", pos: ["data"], k: "fresh", d: "", e: "Machine Vision, IoT, AI ในสายการผลิต · Python, C/C++, Raspberry Pi, Linux",
        u: "https://www.jobthai.com/th/company/job/1977478" }] },
    { n: "บริษัท ซีพี ออลล์", p: "ลำปาง", a: "north", t: [], w: "http://job.cpall.co.th", j: [
      { t: "เจ้าหน้าที่วิเคราะห์ข้อมูล (จ.ลำปาง)", pos: ["data"], k: "work", d: "", e: "วิเคราะห์ยอดขายและทำรายงาน · Excel, Power BI, SQL",
        u: "https://www.jobthai.com/th/company/job/1968886" }] },
    { n: "Panasonic Solutions (Thailand)", p: "สมุทรปราการ", a: "spk", t: ["factory"], w: "", j: [
      { t: "Internship DX & IT - Samutprakarn", pos: ["data", "web"], k: "intern", d: "3–6 เดือน · รับสหกิจ", e: "พัฒนาเครื่องมือดิจิทัลให้สายการผลิต · Power BI, Power Apps, Python, SQL",
        u: "https://th.jobsdb.com/th/job/96122225" }] },
    { n: "Decathlon (Thailand)", p: "สมุทรปราการ", a: "spk", t: ["bigtech"], w: "", j: [
      { t: "[Internship] Backend / Frontend Developer", pos: ["web", "ux"], k: "intern", d: "อย่างน้อย 4 เดือน", e: "ระบบวางแผนงานและ KPI ของคลังสินค้า · REST API, SQL, Python, หน้าเว็บ",
        u: "https://th.jobsdb.com/th/job/94864644" }] },
    { n: "Schneider Electric (Thailand)", p: "สมุทรปราการ", a: "spk", t: ["factory", "bigtech"], w: "", j: [
      { t: "AI Intern", pos: ["data"], k: "intern", d: "ถามบริษัท", e: "เตรียมข้อมูล ทำ dashboard เรียนรู้การพัฒนาโมเดล AI",
        u: "https://th.jobsdb.com/th/job/95733955" }] },
    { n: "บริษัท แอล พี เอ็น เพลทมิล", p: "สมุทรปราการ", a: "spk", t: ["factory"], w: "http://www.lpnpm.co.th/", j: [
      { t: "Programmer", pos: ["web"], k: "fresh", d: "", e: "ระบบสารสนเทศโรงงานเหล็ก · VB.NET, Python, Excel Macro, ฐานข้อมูล",
        u: "https://www.jobthai.com/th/company/job/1917940" }] },
    { n: "บริษัท คอมเปค (ประเทศไทย)", p: "สมุทรปราการ", a: "spk", t: ["factory"], w: "https://www.compeq.com.tw/", j: [
      { t: "Software Engineer", pos: ["web"], k: "work", d: "", e: "ระบบติดตามการผลิตแผงวงจร · Python, Java, JavaScript",
        u: "https://www.jobthai.com/th/company/job/1975218" }] },
    { n: "Toyota Motor Asia (Thailand)", p: "สมุทรปราการ", a: "spk", t: ["factory"], w: "", j: [
      { t: "Full Stack Developer", pos: ["web"], k: "work", d: "", e: "เว็บและ IoT ด้านการเดินทาง · React, Node.js, Python, Docker · TOEIC 600 · Hybrid",
        u: "https://www.jobthai.com/th/company/job/1975214" }] },
    { n: "บริษัท วิงพลัส โซลูชั่น", p: "สมุทรปราการ", a: "spk", t: ["house"], w: "https://www.wingplussolution.com", j: [
      { t: "Programmer (C#, .NET, Python, Flutter)", pos: ["web", "mobile"], k: "work", d: "", e: "รับพัฒนาเว็บและแอป · ASP.NET, Blazor, PHP, Odoo, React, Flutter",
        u: "https://www.jobthai.com/th/company/job/1048738" },
      { t: "นักวิเคราะห์ระบบ / System Analysis", pos: ["ba"], k: "work", d: "", e: "เก็บความต้องการ ออกแบบระบบและฐานข้อมูล · ขอประสบการณ์ 1 ปี",
        u: "https://www.jobthai.com/th/company/job/1486654" }] },
    { n: "Synergy Asia Solution", p: "สมุทรปราการ", a: "spk", t: ["factory"], w: "http://www.synergy-as.com", j: [
      { t: "Android Developer (RFID Handheld / Mobile App)", pos: ["mobile"], k: "work", d: "", e: "แอปเครื่องอ่าน RFID ในคลังสินค้าโรงงาน · Kotlin, Java, REST API · ขอประสบการณ์ 2 ปี",
        u: "https://www.jobthai.com/th/company/job/1964297" }] },
    { n: "บริษัท อินเวนเทค อิเล็กทรอนิกส์ (PSG)", p: "สมุทรปราการ", a: "spk", t: ["factory"], w: "", j: [
      { t: "Testing Engineer", pos: ["qa"], k: "work", d: "", e: "ทดสอบผลิตภัณฑ์ในสายการผลิต ดูแล test server · C, C#, SQL",
        u: "https://www.jobthai.com/th/company/job/1520573" }] },
    { n: "บริษัท เฮลท์ อัพ", p: "สมุทรปราการ", a: "spk", t: [], w: "https://www.healthup.co.th", j: [
      { t: "Software Tester", pos: ["qa"], k: "work", d: "", e: "วางแผนทดสอบ เขียน Test Case และ Test Script · ขอประสบการณ์ 1 ปี",
        u: "https://www.jobthai.com/th/company/job/1987453" }] },
    { n: "Beger", p: "สมุทรปราการ", a: "spk", t: ["factory"], w: "https://www.beger.co.th", j: [
      { t: "SAP Support", pos: ["ba"], k: "fresh", d: "", e: "เก็บความต้องการ ออกแบบ workflow และฐานข้อมูล · SAP, ERP",
        u: "https://www.jobthai.com/th/company/job/1749891" }] },
    { n: "บริษัท แม แม อินดัสเตรียล", p: "สมุทรปราการ", a: "spk", t: ["factory"], w: "http://www.maemae.co.th", j: [
      { t: "IT Infrastructure & Network Engineer", pos: ["devops"], k: "work", d: "", e: "วางระบบ server และเครือข่ายของโรงงาน · Windows Server, Linux, AWS หรือ Azure · ขอประสบการณ์",
        u: "https://www.jobthai.com/th/company/job/1946950" }] },
    { n: "บริษัท ไทยแพ็คเกจจิ้ง แมนูแฟ็กเจอเรอร์", p: "สมุทรปราการ", a: "spk", t: ["factory"], w: "http://www.thaipackaging.com", j: [
      { t: "วิศวกรข้อมูล (Data Engineer)", pos: ["data"], k: "work", d: "", e: "Data Warehouse และ pipeline · PostgreSQL, BigQuery, Python, Odoo · ขอประสบการณ์ 1 ปี",
        u: "https://www.jobthai.com/th/company/job/1977241" }] },
    { n: "บริษัท ไพน์-แปซิฟิค คอร์ปอเรชั่น", p: "สมุทรปราการ", a: "spk", t: [], w: "http://www.pinepacific.com", j: [
      { t: "Front-end Developer (ทำ UX/UI)", pos: ["ux", "web"], k: "work", d: "", e: "ออกแบบและทำหน้าเว็บ แอป · JavaScript, Flutter, React Native · ขอประสบการณ์ 1 ปี",
        u: "https://www.jobthai.com/th/company/job/1975175" }] },
    { n: "Kao Industrial (Thailand)", p: "ชลบุรี", a: "eec", t: ["factory"], w: "", j: [
      { t: "KAO Internship Program 2027 (IT)", pos: ["web", "devops"], k: "intern", d: "ม.ค.–ธ.ค. ตามที่มหาวิทยาลัยกำหนด", e: "งานไอทีของโรงงาน ด้าน Application และ Infrastructure · ประกาศใกล้ปิดรับ",
        u: "https://th.jobsdb.com/th/job/95849292" }] },
    { n: "FORVIA (Clarion Asia Thailand)", p: "ระยอง", a: "eec", t: ["factory", "bigtech"], w: "", j: [
      { t: "FORVIA Internship Program 2027 (FES & Digital Intern)", pos: ["data"], k: "intern", d: "3 เดือนขึ้นไป · รับสหกิจ · เปิดทั้งปี", e: "งานดิจิทัลและ automation ในโรงงานชิ้นส่วนรถยนต์ · เบี้ยเลี้ยง 250 บาท/วัน",
        u: "https://th.jobsdb.com/th/job/96278974" }] },
    { n: "Thai NOK", p: "ชลบุรี", a: "eec", t: ["factory"], w: "https://www.facebook.com/Careers-Thai-NOK-CoLtd-260341571248547/", j: [
      { t: "System Engineer (Web Application)", pos: ["web"], k: "fresh", d: "", e: "พัฒนาเว็บภายในโรงงาน · C#, ASP.NET, JavaScript, SQL · ประสบการณ์ 0–1 ปี",
        u: "https://www.jobthai.com/th/company/job/1882433" }] },
    { n: "DEXON TECHNOLOGY", p: "ระยอง", a: "eec", t: ["factory"], w: "http://www.dexon-technology.com", j: [
      { t: "Programmer", pos: ["web"], k: "fresh", d: "", e: "ซอฟต์แวร์งานตรวจสอบท่อและโรงงาน · Python, C#, TypeScript, React, Git · รับจบใหม่ที่มีผลงาน",
        u: "https://www.jobthai.com/th/company/job/1967670" }] },
    { n: "บริษัท ไทย นิปปอน เซอิกิ", p: "ชลบุรี", a: "eec", t: ["factory"], w: "https://www.thai-ns.co.th", j: [
      { t: "Programmer (ระบบ MES)", pos: ["web"], k: "work", d: "", e: "พัฒนาระบบ MES เชื่อมเครื่องจักรและ AI Vision · ASP.NET, VB.NET",
        u: "https://www.jobthai.com/th/company/job/1857712" }] },
    { n: "AAR Component Services (Thailand)", p: "ชลบุรี", a: "eec", t: ["factory"], w: "https://www.aarcorp.com/en/careers/jobs/thailand/", j: [
      { t: "ERP System Analyst", pos: ["ba"], k: "work", d: "", e: "ดูแลและปรับ ERP ของงานซ่อมชิ้นส่วนอากาศยาน · C#, .NET, SQL Server, PHP · เคยใช้ SyteLine",
        u: "https://www.jobthai.com/th/company/job/1925887" }] },
    { n: "Toyoda Gosei Asia", p: "ชลบุรี", a: "eec", t: ["factory"], w: "http://www.toyoda-gosei.com", j: [
      { t: "IT Staff, Infrastructure (Server / Security)", pos: ["devops"], k: "fresh", d: "", e: "ดูแล server และความปลอดภัย · Oracle, Virtualization · งานระบบ ใกล้เคียง DevOps",
        u: "https://www.jobthai.com/th/company/job/1918313" }] },
    { n: "BYD AUTO (Thailand)", p: "ระยอง", a: "eec", t: ["factory", "bigtech"], w: "https://careers-tha.byd.com", j: [
      { t: "Senior IT Operations Engineer (Private Cloud)", pos: ["devops"], k: "work", d: "", e: "ดูแล cloud และ container ในโรงงานรถยนต์ · Linux, Docker, Python, Go · ขอประสบการณ์ 2 ปี",
        u: "https://www.jobthai.com/th/company/job/1824412" }] },
    { n: "NDC Industrial", p: "ระยอง", a: "eec", t: ["factory"], w: "", j: [
      { t: "AI Engineer", pos: ["data"], k: "work", d: "", e: "AI และข้อมูลการผลิต · Python, SQL, ML, LLM · ขอประสบการณ์ 2 ปี",
        u: "https://www.jobthai.com/th/company/job/1978279" }] },
    { n: "THiNKNET", p: "กรุงเทพฯ", a: "bkk", also: ["cm"], t: ["digital"], w: "https://www.thinknet.co.th", j: [
      { t: "ฝึกงาน Software Engineer", pos: ["web", "mobile"], k: "intern", d: "2 เดือนขึ้นไป", e: "ผู้พัฒนา JobThai · React, React Native, Flutter, Node.js, MongoDB · 400 บาท/วัน · WFH 95% มีออฟฟิศกรุงเทพฯ และเชียงใหม่",
        u: "https://www.jobthai.com/th/company/job/892342" },
      { t: "ฝึกงาน Data Engineer", pos: ["data"], k: "intern", d: "4 เดือนขึ้นไป", e: "ทำ data pipeline · Python, Spark, Airflow · 400 บาท/วัน · WFH 95%",
        u: "https://www.jobthai.com/th/company/job/1813949" },
      { t: "Automation Software Tester", pos: ["qa"], k: "work", d: "", e: "ทดสอบอัตโนมัติ · Cypress, Selenium, Robot Framework, Flutter",
        u: "https://www.jobthai.com/th/company/job/598018" },
      { t: "Business Analyst (BA)", pos: ["ba"], k: "work", d: "", e: "วิเคราะห์ระบบและออกแบบ flow · Figma, Jira",
        u: "https://www.jobthai.com/th/company/job/954850" },
      { t: "Data Engineer", pos: ["data"], k: "work", d: "", e: "ระบบข้อมูลขนาดใหญ่ · Python, Kafka, Docker, Kubernetes, AWS",
        u: "https://www.jobthai.com/th/company/job/563448" }] },
    { n: "LINE Company Thailand", p: "กรุงเทพฯ", a: "bkk", t: ["bigtech"], w: "https://careers.linecorp.com/", j: [
      { t: "Software Engineering Intern (LINE ROOKIE)", pos: ["web"], k: "intern", d: "10 สัปดาห์", e: "ทำฟีเจอร์จริง · Go, Vue.js, TypeScript, Git",
        u: "https://careers.linecorp.com/jobs/2935" },
      { t: "iOS Engineering Intern (LINE ROOKIE)", pos: ["mobile"], k: "intern", d: "10 สัปดาห์", e: "ทำฟีเจอร์แอป iOS · Swift",
        u: "https://careers.linecorp.com/jobs/2934" }] },
    { n: "Agoda", p: "กรุงเทพฯ", a: "bkk", t: ["bigtech"], w: "https://careersatagoda.com/", j: [
      { t: "[Summer Internship 2027] CEG Data Analytics Intern", pos: ["data"], k: "intern", d: "ภาคฤดูร้อน 2570", e: "วิเคราะห์ข้อมูลบริการลูกค้า",
        u: "https://job-boards.greenhouse.io/agoda/jobs/8335899" }] },
    { n: "Cyber Kings Consulting", p: "นนทบุรี", a: "bkk", t: ["house"], w: "", j: [
      { t: "นักศึกษาฝึกงาน/สหกิจศึกษา", pos: ["web", "ba", "qa", "ux"], k: "intern", d: "อย่างน้อย 3 เดือน · รับสหกิจ", e: "เลือกได้: Developer, System Analyst, BA, UX/UI, Software Tester · 360 บาท/วัน",
        u: "https://www.jobthai.com/th/company/job/1638185" }] },
    { n: "CDG GROUP", p: "กรุงเทพฯ", a: "bkk", t: ["house"], w: "http://www.cdg.co.th", j: [
      { t: "Web Application Developer Trainee", pos: ["web"], k: "intern", d: "ถามบริษัท", e: "พัฒนาเว็บ front-end และ back-end · React, Vue, Node.js, Java, SQL · รับ 10 อัตรา · Hybrid",
        u: "https://www.jobthai.com/th/company/job/1974311" }] },
    { n: "G-Able", p: "กรุงเทพฯ", a: "bkk", t: ["house"], w: "https://www.g-able.com/", j: [
      { t: "G-Able Internship Program (Full Stack Developer)", pos: ["web"], k: "intern", d: "อย่างน้อย 3 เดือน · ม.ค.–ธ.ค.", e: "เว็บแอปองค์กร · Angular, React, Java, Spring Boot · Hybrid",
        u: "https://th.jobsdb.com/th/job/95859978" }] },
    { n: "Pantavanij (พันธวณิช)", p: "กรุงเทพฯ", a: "bkk", t: ["digital"], w: "https://www.pantavanij.com/", j: [
      { t: "AI-Augmented and Full Stack Engineer Internship", pos: ["web", "data"], k: "intern", d: "ถามบริษัท", e: "ระบบจัดซื้อออนไลน์ · TypeScript, Node.js, Python, PostgreSQL · 8,000–9,000 บาท · Hybrid",
        u: "https://www.jobthai.com/th/company/job/1975208" },
      { t: "DevOps Engineer (Junior and Internship)", pos: ["devops"], k: "intern", d: "ถามบริษัท", e: "CI/CD และ cloud · Docker, Kubernetes, Terraform, AWS · ประกาศรวมพนักงาน ถามก่อนว่ารับฝึกงานไหม",
        u: "https://www.jobthai.com/th/company/job/1975220" }] },
    { n: "SILKSPAN", p: "กรุงเทพฯ", a: "bkk", t: ["digital"], w: "https://www.silkspan.com/", j: [
      { t: "Programmer Intern — AI Coding", pos: ["web"], k: "intern", d: "ถามบริษัท", e: "พัฒนาเว็บประกันออนไลน์ร่วมกับ AI · รับปี 4 · 600 บาท/วัน · 3 อัตรา",
        u: "https://www.jobthai.com/th/company/job/1908802" }] },
    { n: "freshket (Polar Bear Mission)", p: "กรุงเทพฯ", a: "bkk", t: ["digital"], w: "https://freshket.co/", j: [
      { t: "(ฝึกงาน) Software Engineer", pos: ["web"], k: "intern", d: "3 เดือน", e: "แพลตฟอร์มวัตถุดิบร้านอาหาร · Golang, PHP, TypeScript, SQL · Hybrid",
        u: "https://www.jobthai.com/th/company/job/1754481" }] },
    { n: "PRIMO World", p: "กรุงเทพฯ", a: "bkk", t: ["house"], w: "https://www.primo.mobi/", j: [
      { t: "Software Developer (Fulltime & Intern)", pos: ["web", "mobile"], k: "intern", d: "ถามบริษัท", e: "ระบบสะสมแต้ม · React Native, Angular, Node.js, SQL, AWS · Hybrid",
        u: "https://www.jobthai.com/th/company/job/1974336" },
      { t: "Software Tester (Intern)", pos: ["qa"], k: "intern", d: "ถามบริษัท", e: "ออกแบบ Test Case ทดสอบเว็บและแอป · 400–500 บาท/วัน · Hybrid",
        u: "https://www.jobthai.com/th/company/job/1974337" },
      { t: "Product Manager (Fulltime & Intern)", pos: ["ba"], k: "intern", d: "ถามบริษัท", e: "เก็บความต้องการ เขียน User Story ทำ Workflow · ใกล้เคียง BA",
        u: "https://www.jobthai.com/th/company/job/1974338" }] },
    { n: "Smart Shift Solutions", p: "กรุงเทพฯ", a: "bkk", t: ["house"], w: "https://www.smartshiftsolution.com/", j: [
      { t: "Full-Stack Developers (Interns)", pos: ["web"], k: "intern", d: "ถามบริษัท", e: "พัฒนาเว็บและ API มี code review · Git · Hybrid",
        u: "https://www.jobthai.com/th/company/job/1975425" }] },
    { n: "Manatal", p: "กรุงเทพฯ", a: "bkk", t: ["digital", "bigtech"], w: "https://www.manatal.com/", j: [
      { t: "Software Engineering Internship", pos: ["web"], k: "intern", d: "ถามบริษัท", e: "ซอฟต์แวร์สรรหาบุคลากร · Vue, React, TypeScript, Python, Django, PostgreSQL · ใช้ภาษาอังกฤษ",
        u: "https://th.jobsdb.com/th/job/95946496" }] },
    { n: "Shopee (Thailand)", p: "กรุงเทพฯ", a: "bkk", t: ["digital", "bigtech"], w: "https://careers.shopee.co.th/", j: [
      { t: "AI & Analytics Engineering Internship, Business Intelligence", pos: ["data", "web"], k: "intern", d: "อย่างน้อย 12 สัปดาห์ · รับสหกิจ", e: "เว็บภายในและเครื่องมือ AI · SQL, Python",
        u: "https://th.jobsdb.com/th/job/96307775" }] },
    { n: "Huawei Technologies (Thailand)", p: "กรุงเทพฯ", a: "bkk", t: ["bigtech"], w: "", j: [
      { t: "Data Analytic Engineer (Internship)", pos: ["data"], k: "intern", d: "ถามบริษัท", e: "วิเคราะห์ข้อมูลเครือข่าย · SQL, Python, Power BI, Tableau · GPA 3.00 · 500 บาท/วัน",
        u: "https://www.jobthai.com/th/company/job/1812492" },
      { t: "IT Engineer (Internship)", pos: ["devops"], k: "intern", d: "ถามบริษัท", e: "ดูแล server และ storage ให้ลูกค้า · GPA 3.00 · 500 บาท/วัน · งานระบบ ใกล้เคียง DevOps",
        u: "https://www.jobthai.com/th/company/job/1812511" }] },
    { n: "SUNMI TH", p: "กรุงเทพฯ", a: "bkk", t: ["bigtech"], w: "", j: [
      { t: "Business Analyst Intern (BA Intern)", pos: ["ba"], k: "intern", d: "ถามบริษัท", e: "เขียน BRD, User Story ช่วยพัฒนา ERP และเว็บบริษัท · Hybrid",
        u: "https://th.jobsdb.com/th/job/96271744" }] },
    { n: "Regal Jewelry Manufacture", p: "สมุทรสาคร", a: "bkk", t: ["factory"], w: "http://www.regal-jewelry.com", j: [
      { t: "นักศึกษาฝึกงาน IT (Software)", pos: ["ux", "web"], k: "intern", d: "ถามบริษัท", e: "ออกแบบ UX/UI และหน้าเว็บของโรงงานเครื่องประดับ · Figma, HTML, CSS, React",
        u: "https://www.jobthai.com/th/company/job/1965109" }] },
    { n: "บริษัท ดี.ที.ซี. เอ็นเตอร์ไพรส์ (DTC)", p: "กรุงเทพฯ", a: "bkk", t: ["digital"], w: "https://dtc.co.th/", j: [
      { t: "Software Developer", pos: ["web"], k: "work", d: "", e: "ระบบ GPS Tracking · PHP, Node, Vue, Angular, Flutter, Python",
        u: "https://www.jobthai.com/th/company/job/1993455" }] },
    { n: "บริษัท เอ็ม อินเตอร์ คอร์ป โลจิกติกส์", p: "กรุงเทพฯ", a: "bkk", t: [], w: "http://www.mintercorp.co.th", j: [
      { t: "Junior Mobile Developer", pos: ["mobile"], k: "fresh", d: "", e: "แอปงานขนส่ง · Flutter, React Native, Swift, Kotlin · รับจบใหม่ที่มีผลงาน",
        u: "https://www.jobthai.com/th/company/job/1990660" }] },
    { n: "บริษัท โสมาภา อินฟอร์เมชั่น เทคโนโลยี", p: "กรุงเทพฯ", a: "bkk", t: ["house"], w: "http://www.somapait.com", j: [
      { t: "Software Tester", pos: ["qa"], k: "work", d: "", e: "ทดสอบโปรแกรมและรายงานข้อผิดพลาด",
        u: "https://www.jobthai.com/th/company/job/1616218" }] },
    { n: "QAi Consulting and Services", p: "กรุงเทพฯ", a: "bkk", t: ["house"], w: "http://www.qaiconsulting.com", j: [
      { t: "Software Tester / Test Engineer", pos: ["qa"], k: "work", d: "", e: "ทดสอบ SIT และ UAT ทั้งเว็บและแอป",
        u: "https://www.jobthai.com/th/company/job/1151354" }] },
    { n: "มหาวิทยาลัยเทคโนโลยีพระจอมเกล้าธนบุรี", p: "กรุงเทพฯ", a: "bkk", t: [], w: "https://www.kmutt.ac.th/", j: [
      { t: "IT Business Analyst", pos: ["ba"], k: "work", d: "", e: "วิเคราะห์กระบวนการและระบบสารสนเทศของมหาวิทยาลัย",
        u: "https://www.jobthai.com/th/company/job/1973865" }] },
    { n: "Changan Auto Southeast Asia", p: "กรุงเทพฯ", a: "bkk", t: ["factory", "bigtech"], w: "https://www.changan.co.th/", j: [
      { t: "IT Business Analyst ERP", pos: ["ba"], k: "work", d: "", e: "เก็บความต้องการระบบ ERP ธุรกิจรถยนต์ไฟฟ้า · ขอประสบการณ์ 3 ปี",
        u: "https://www.jobthai.com/th/company/job/1981982" }] },
    { n: "คลิกนิก เฮลท์ (Clicknic Health)", p: "กรุงเทพฯ", a: "bkk", t: ["digital"], w: "https://www.clicknic.co/", j: [
      { t: "DevOps Engineer", pos: ["devops"], k: "work", d: "", e: "ระบบพบแพทย์ออนไลน์ · Docker, Kubernetes, Terraform, AWS, Linux",
        u: "https://www.jobthai.com/th/company/job/1992099" }] },
    { n: "บริษัท คลิกเน็กซ์", p: "กรุงเทพฯ", a: "bkk", t: ["house"], w: "https://www.clicknext.com/", j: [
      { t: "DevOps Engineer", pos: ["devops"], k: "work", d: "", e: "Linux, Kubernetes, Jenkins, Kafka · ระดับกลางขึ้นไป",
        u: "https://www.jobthai.com/th/company/job/1930700" }] },
    { n: "บริษัท เอลล์บา บางกอก (Herba Bangkok)", p: "สระบุรี", a: "other", t: ["factory"], w: "", j: [
      { t: "นักศึกษาฝึกงาน (Production Automation)", pos: ["data"], k: "intern", d: "ถามบริษัท", e: "ระบบ IoT นับชิ้นงานและ OEE ในโรงงานข้าว · Python, MQTT, MySQL, Raspberry Pi",
        u: "https://www.jobthai.com/th/company/job/1953165" }] }
  ]
};
