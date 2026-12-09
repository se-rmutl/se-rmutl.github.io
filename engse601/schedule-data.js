/*
 * ENGSE601 · ข้อมูลสำรองของกำหนดการและสิ่งที่ต้องส่ง
 * สำเนาจากแผ่น "กำหนดการ" ในชีตอาจารย์ ณ 2026-12-09T12:30:00+07:00 รูปแบบเดียวกับที่เว็บแอปของชีตส่ง
 * หน้าเว็บใช้ไฟล์นี้เมื่อยังไม่ได้ตั้ง scheduleUrl ใน data.js หรือเรียกเว็บแอปไม่ได้
 * แก้วันหรืองาน: แก้ในชีต ไม่ต้องแก้ไฟล์นี้ (อัปเดตไฟล์นี้เป็นครั้งคราวเพื่อให้ข้อมูลสำรองไม่เก่าเกินไป)
 */
window.ENGSE601_SCHEDULE = {
  "ok": true,
  "version": 1,
  "updated": "2026-12-09T12:30:00+07:00",
  "offset": "+07:00",
  "settings": {"day":"อังคาร","start":"13:00","end":"16:00","room":"C3-404","cpTime":"23:59","peerUrl":"","regOpen":false},
  "sessions": [
    {"id":"S1","label":"ครั้งที่ 1","week":1,"date":"2026-11-24","start":"13:00","end":"16:00","room":"C3-404","status":"ปกติ","topic":"ปฐมนิเทศและพื้นฐานการทดสอบ","note":"","link":""},
    {"id":"H1","label":"งดเรียน","week":2,"date":"2026-12-01","start":"","end":"","room":"","status":"งด","topic":"หยุดตามประกาศมหาวิทยาลัย","note":"","link":""},
    {"id":"S2","label":"ครั้งที่ 2","week":2,"date":"2026-12-01","start":"13:00","end":"16:00","room":"ออนไลน์ MS Teams","status":"ชดเชย","topic":"V&V และแบบจำลองกระบวนการทดสอบ","note":"ชดเชยวันหยุด 1 ธ.ค. เรียนออนไลน์","link":""},
    {"id":"S3","label":"ครั้งที่ 3","week":3,"date":"2026-12-08","start":"13:00","end":"16:00","room":"C3-404","status":"ปกติ","topic":"เทคนิคการทบทวน","note":"","link":""},
    {"id":"S4","label":"ครั้งที่ 4","week":4,"date":"2026-12-15","start":"13:00","end":"16:00","room":"C3-404","status":"ปกติ","topic":"ทบทวนการออกแบบ โค้ด และ static analysis","note":"คลินิกสถาปัตยกรรม: ทุกทีมร่าง ADR C2 C3 ในห้อง (เริ่ม D08-A) ทีมที่มีโค้ดแล้ววาดจากของจริง · ครึ่งหลัง static analysis · ยังไม่ตรวจแบบไขว้ทีม","link":""},
    {"id":"S5","label":"ครั้งที่ 5","week":5,"date":"2026-12-22","start":"13:00","end":"16:00","room":"C3-404","status":"ปกติ","topic":"วางแผนและประมาณการทดสอบ","note":"","link":""},
    {"id":"S6","label":"ครั้งที่ 6","week":6,"date":"2026-12-29","start":"13:00","end":"16:00","room":"C3-404","status":"ปกติ","topic":"ออกแบบกรณีทดสอบ I: black-box","note":"","link":""},
    {"id":"S7","label":"ครั้งที่ 7","week":7,"date":"2027-01-05","start":"13:00","end":"16:00","room":"C3-404","status":"ปกติ","topic":"ออกแบบกรณีทดสอบ II","note":"ชั่วโมงแรกตรวจแบบไขว้ทีม (D08-B เอกสารออกแบบฉบับ 1.0) ตามวง ใช้รายการ DC1–DC13","link":""},
    {"id":"S8","label":"ครั้งที่ 8","week":8,"date":"2027-01-12","start":"13:00","end":"16:00","room":"C3-404","status":"ปกติ","topic":"Component testing และ white-box","note":"","link":""},
    {"id":"MID","label":"สอบกลางภาค","week":9,"date":"2027-01-19","start":"","end":"","room":"","status":"สอบ","topic":"สอบกลางภาค","note":"วันเวลาตามตารางสอบของมหาวิทยาลัย","link":""},
    {"id":"S9","label":"ครั้งที่ 9","week":10,"date":"2027-01-26","start":"13:00","end":"16:00","room":"C3-404","status":"ปกติ","topic":"สร้างและตรวจสอบข้อมูลทดสอบ","note":"","link":""},
    {"id":"S10","label":"ครั้งที่ 10","week":11,"date":"2027-02-02","start":"13:00","end":"16:00","room":"C3-404","status":"ปกติ","topic":"Integration testing และการรายงานข้อบกพร่อง","note":"","link":""},
    {"id":"S11","label":"ครั้งที่ 11","week":12,"date":"2027-02-09","start":"13:00","end":"16:00","room":"C3-404","status":"ปกติ","topic":"System, regression และ acceptance testing","note":"","link":""},
    {"id":"S12","label":"ครั้งที่ 12","week":13,"date":"2027-02-16","start":"13:00","end":"16:00","room":"C3-404","status":"ปกติ","topic":"การทดสอบเชิงไม่เป็นฟังก์ชัน","note":"","link":""},
    {"id":"S13","label":"ครั้งที่ 13","week":14,"date":"2027-02-23","start":"13:00","end":"16:00","room":"C3-404","status":"ปกติ","topic":"เครื่องมือและระบบอัตโนมัติในการทดสอบ","note":"","link":""},
    {"id":"S14","label":"ครั้งที่ 14","week":15,"date":"2027-03-02","start":"13:00","end":"16:00","room":"C3-404","status":"ปกติ","topic":"ติดตาม ควบคุม และวิเคราะห์ปัญหา","note":"","link":""},
    {"id":"S15","label":"ครั้งที่ 15","week":16,"date":"2027-03-09","start":"13:00","end":"16:00","room":"C3-404","status":"ปกติ","topic":"รายงานสรุปผลและ V&V Showcase","note":"","link":""},
    {"id":"FIN","label":"สอบปลายภาค","week":17,"date":"2027-03-16","start":"","end":"","room":"","status":"สอบ","topic":"สอบปลายภาค","note":"วันเวลาตามตารางสอบของมหาวิทยาลัย","link":""}
  ],
  "items": [
    {"id":"REG","title":"ลงทะเบียนทีมโครงงาน","scope":"กลุ่ม","kind":"ในคาบ","session":"S1","due":"2026-11-24T13:00:00+07:00","weight":null,"where":"แบบลงทะเบียนทีม (Google Form)","link":"register.html","note":""},
    {"id":"W1","title":"ใบงานครั้งที่ 1 วิเคราะห์กรณีซอฟต์แวร์ล้มเหลว","scope":"กลุ่ม","kind":"ในคาบ","session":"S1","due":"2026-11-24T13:00:00+07:00","weight":null,"where":"ส่งในคาบ","link":"handouts/session-01-worksheet.html","note":"นับในคะแนนกิจกรรมในคาบ"},
    {"id":"D01","title":"เพิ่ม tkeatkaew เป็นผู้มีสิทธิ์อ่าน repo","scope":"กลุ่ม","kind":"ก่อนคาบ","session":"S2","due":"2026-12-01T13:00:00+07:00","weight":null,"where":"GitHub > Settings > Collaborators","link":"register.html","note":"repo ที่เป็น public ข้ามข้อนี้ได้"},
    {"id":"D02","title":"V&V Profile","scope":"กลุ่ม","kind":"ก่อนคาบ","session":"S2","due":"2026-12-01T13:00:00+07:00","weight":null,"where":"docs/vv/00-vv-profile.md","link":"handouts/vv-profile-template.md","note":""},
    {"id":"D03","title":"ใบงานครั้งที่ 1 ฉบับ PDF ของทีม","scope":"กลุ่ม","kind":"ก่อนคาบ","session":"S2","due":"2026-12-01T13:00:00+07:00","weight":null,"where":"docs/vv/01-case-analysis.pdf","link":"","note":""},
    {"id":"D04","title":"เปิด issue tracker และสร้างป้าย type:defect, severity:critical / major / minor","scope":"กลุ่ม","kind":"ก่อนคาบ","session":"S2","due":"2026-12-01T13:00:00+07:00","weight":null,"where":"GitHub > Issues > Labels","link":"","note":""},
    {"id":"D05","title":"แบบเสนอโครงงาน หรือ SRS เดิม","scope":"กลุ่ม","kind":"ก่อนคาบ","session":"S2","due":"2026-12-01T13:00:00+07:00","weight":null,"where":"docs/srs/proposal.pdf","link":"srs-guide.html","note":""},
    {"id":"D06","title":"V&V Strategy 1 หน้า","scope":"กลุ่ม","kind":"ก่อนคาบ","session":"S3","due":"2026-12-08T13:00:00+07:00","weight":null,"where":"docs/vv/02-vv-strategy.md","link":"","note":""},
    {"id":"D07","title":"SRS ฉบับ 1.0 และ RTM","scope":"กลุ่ม","kind":"ก่อนคาบ","session":"S3","due":"2026-12-08T13:00:00+07:00","weight":null,"where":"docs/srs/SRS-Txx.docx และ .pdf · tag srs-v1.0","link":"srs-guide.html","note":"ใช้ทบทวนไขว้ทีมในครั้งที่ 3"},
    {"id":"REPO","title":"README.md หน้าแรกของ repo","scope":"กลุ่ม","kind":"ต่อเนื่อง","session":"S3","due":"2026-12-08T13:00:00+07:00","weight":null,"where":"README.md ที่ root ของ repo ครบ 5 หัวข้อตามแม่แบบ","link":"handouts/readme-template.md","note":"ตรวจรวมใน CP1 และต้องเป็นปัจจุบันทุกจุดตรวจ"},{"id":"CP1","title":"CP1 บันทึกผลการทบทวน SRS และ SRS ฉบับแก้","scope":"กลุ่ม","kind":"จุดตรวจ","session":"S3","due":"2026-12-13T23:59:00+07:00","weight":5,"where":"docs/vv/cp1/ README.md · review-given.md · review-received.md · SRS ฉบับ 1.1 พร้อม tag srs-v1.1","link":"handouts/session-03-inspection.html","note":"README.md ในโฟลเดอร์ระบุผู้รับผิดชอบรายส่วน"},
    {"id":"D08-A","title":"ร่างสถาปัตยกรรม: ADR C2 และ C3","scope":"กลุ่ม","kind":"ต่อเนื่อง","session":"S4","due":"2026-12-20T23:59:00+07:00","weight":null,"where":"docs/design/SDD-Txx.docx และ .pdf หัวข้อ 2–3 (ร่าง ยังไม่ต้องสร้าง tag)","link":"design-guide.html#d08-a","note":"เริ่มในคาบครั้งที่ 4 · ใช้เป็นฐานของ CP2 · ทีมที่มีโค้ดแล้ววาดจากของจริง (as-built) และจดจุดที่ไม่ตรงกับ SRS"},
    {"id":"D08-C","title":"เอกสารออกแบบฉบับ 1.1: แก้ตามผลตรวจ แผนภาพคลาส และอัลกอริทึม","scope":"กลุ่ม","kind":"ก่อนคาบ","session":"S8","due":"2027-01-12T13:00:00+07:00","weight":null,"where":"docs/design/SDD-Txx.docx และ .pdf · tag sdd-v1.1","link":"design-guide.html#d08-c","note":"แก้ตามผลตรวจแบบครั้งที่ 7 · ใช้ใน white-box ครั้งที่ 8 และ CP3"},
    {"id":"D08-B","title":"เอกสารออกแบบฉบับ 1.0","scope":"กลุ่ม","kind":"ก่อนคาบ","session":"S6","due":"2026-12-29T13:00:00+07:00","weight":null,"where":"docs/design/SDD-Txx.docx และ .pdf · docs/design/openapi.yaml · tag sdd-v1.0 · SRS ฉบับ 1.2 tag srs-v1.2 ถ้ามีคำขอเปลี่ยน","link":"design-guide.html#d08-b","note":"บท 1–6 ของแม่แบบและ RTM · ใช้ตรวจแบบไขว้ทีมในครั้งที่ 7 · SRS 1.1 เป็น baseline แก้ผ่าน issue type:change"},
    {"id":"D09","title":"ตั้ง linter และใช้ PR review ทุก Sprint","scope":"กลุ่ม","kind":"ต่อเนื่อง","session":"S5","due":"2026-12-22T13:00:00+07:00","weight":null,"where":".github/workflows/ · pull request ที่มีผู้รีวิว","link":"","note":"ตรวจรวมใน CP2 · ทีมคนเดียวให้คู่จากครั้งที่ 3 รีวิว"},
    {"id":"CP2","title":"CP2 Master Test Plan v1.0","scope":"กลุ่ม","kind":"จุดตรวจ","session":"S5","due":"2026-12-27T23:59:00+07:00","weight":5,"where":"docs/vv/cp2/","link":"","note":"แผนการทดสอบหลัก ทะเบียนความเสี่ยง และการประมาณการ"},
    {"id":"PE1","title":"ประเมินเพื่อนรอบที่ 1 (หลัง CP2)","scope":"เดี่ยว","kind":"ประเมินเพื่อน","session":"S5","due":"2027-01-03T23:59:00+07:00","weight":null,"where":"แบบประเมินเพื่อน","link":"","note":"ใช้ปรับคะแนน CP1–CP2 รายคน · ทีมคนเดียวไม่ต้องทำ"},
    {"id":"D10","title":"กรณีทดสอบฟังก์ชันหลัก และ Test Case ID ใน RTM","scope":"กลุ่ม","kind":"ต่อเนื่อง","session":"S7","due":"2027-01-05T13:00:00+07:00","weight":null,"where":"docs/vv/test-cases/ · RTM ใน SRS","link":"","note":"ตรวจรวมใน CP3"},
    {"id":"D11","title":"acceptance criteria ของ Sprint ถัดไป และ state diagram","scope":"กลุ่ม","kind":"ต่อเนื่อง","session":"S8","due":"2027-01-12T13:00:00+07:00","weight":null,"where":"docs/vv/test-cases/","link":"","note":"ตรวจรวมใน CP3"},
    {"id":"CP3","title":"CP3 Test Design Specification","scope":"กลุ่ม","kind":"จุดตรวจ","session":"S8","due":"2027-01-17T23:59:00+07:00","weight":7,"where":"docs/vv/cp3/ · tests/","link":"","note":"กรณีทดสอบ unit test RTM ฉบับขยาย และรายงาน coverage"},
    {"id":"MID","title":"สอบกลางภาค","scope":"เดี่ยว","kind":"สอบ","session":"MID","due":"2027-01-19T00:00:00+07:00","weight":25,"where":"ห้องสอบตามตารางสอบ","link":"","note":""},
    {"id":"D12","title":"test data plan และ seed script","scope":"กลุ่ม","kind":"ต่อเนื่อง","session":"S10","due":"2027-02-02T13:00:00+07:00","weight":null,"where":"docs/vv/test-data-plan.md · seed script ใน repo","link":"","note":"ตรวจรวมใน CP4"},
    {"id":"D13","title":"integration และ API test และบันทึกข้อบกพร่องใน issue tracker","scope":"กลุ่ม","kind":"ต่อเนื่อง","session":"S11","due":"2027-02-09T13:00:00+07:00","weight":null,"where":"tests/integration/ · GitHub Issues","link":"","note":"ตรวจรวมใน CP4"},
    {"id":"D14","title":"system test cases จาก RTM และแผน UAT","scope":"กลุ่ม","kind":"ต่อเนื่อง","session":"S12","due":"2027-02-16T13:00:00+07:00","weight":null,"where":"docs/vv/uat-plan.md","link":"","note":"ตรวจรวมใน CP4"},
    {"id":"CP4","title":"CP4 ผลการทดสอบ integration, system, UAT และ NFR","scope":"กลุ่ม","kind":"จุดตรวจ","session":"S12","due":"2027-02-21T23:59:00+07:00","weight":7,"where":"docs/vv/cp4/","link":"","note":"ผลทดสอบ NFR อย่างน้อย 2 คุณลักษณะ"},
    {"id":"D15","title":"ชุดทดสอบอัตโนมัติรันใน CI ทุก PR","scope":"กลุ่ม","kind":"ต่อเนื่อง","session":"S14","due":"2027-03-02T13:00:00+07:00","weight":null,"where":".github/workflows/","link":"","note":"ตรวจรวมใน CP5"},
    {"id":"D16","title":"V&V dashboard และ RCA ของข้อบกพร่องรุนแรงสุด 3 รายการ","scope":"กลุ่ม","kind":"ต่อเนื่อง","session":"S15","due":"2027-03-09T13:00:00+07:00","weight":null,"where":"docs/vv/rca.md","link":"","note":"ตรวจรวมใน CP5"},
    {"id":"SHOW","title":"V&V Showcase","scope":"กลุ่ม","kind":"ในคาบ","session":"S15","due":"2027-03-09T13:00:00+07:00","weight":5,"where":"docs/vv/showcase/slides.pdf","link":"","note":"นำเสนอ 6 นาที ตอบคำถาม 2 นาที (ถามรายคน) · คะแนนทีม"},
    {"id":"CP5","title":"CP5 Test Completion Report","scope":"กลุ่ม","kind":"จุดตรวจ","session":"S15","due":"2027-03-14T23:59:00+07:00","weight":6,"where":"docs/vv/cp5/","link":"","note":"รายงานสรุปผลการทดสอบ และการวิเคราะห์สาเหตุข้อบกพร่อง"},
    {"id":"PE2","title":"ประเมินเพื่อนรอบที่ 2 (หลัง CP5)","scope":"เดี่ยว","kind":"ประเมินเพื่อน","session":"S15","due":"2027-03-21T23:59:00+07:00","weight":null,"where":"แบบประเมินเพื่อน","link":"","note":"ใช้ปรับคะแนน CP3–CP5 รายคน · ทีมคนเดียวไม่ต้องทำ"},
    {"id":"FIN","title":"สอบปลายภาค","scope":"เดี่ยว","kind":"สอบ","session":"FIN","due":"2027-03-16T00:00:00+07:00","weight":30,"where":"ห้องสอบตามตารางสอบ","link":"","note":""},
    {"id":"ACT","title":"การมีส่วนร่วมในกิจกรรมห้องเรียน","scope":"เดี่ยว","kind":"ทุกคาบ","session":"","due":"","weight":10,"where":"ในคาบ","link":"","note":"inspection ไขว้ทีม แบบฝึกออกแบบ และใบงาน"},
    {"id":"R1","title":"อ่าน ISTQB CTFL v4.0.1 บทที่ 1–2","scope":"เดี่ยว","kind":"ก่อนคาบ","session":"S2","due":"2026-12-01T13:00:00+07:00","weight":null,"where":"ไม่มีไฟล์ส่ง อ่านเตรียมก่อนคาบ","link":"https://www.istqb.org/wp-content/uploads/2024/11/ISTQB_CTFL_Syllabus_v4.0.1.pdf","note":"พื้นของครั้งที่ 2"}
  ]
};
