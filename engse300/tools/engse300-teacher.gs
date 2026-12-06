/**
 * ENGSE300 · สคริปต์สำหรับ Google Sheet ของอาจารย์ (บันทึกการเรียนและผลประเมิน)
 *
 * ทำ 3 อย่าง:
 *   1. สร้างแบบทดสอบ A1 เป็น Google Form จากคลังข้อสอบบนเว็บรายวิชา (data.js → quizA1)
 *      คำตอบลงแผ่นใหม่ในชีตนี้ และเก็บลิงก์ฟอร์มไว้ที่แผ่น "ภาพรวม" B9:B10
 *   2. สร้างฟอร์มส่งงาน A3 (ลิงก์ Resume อีเมลสมัครงาน GitHub LinkedIn และเช็กลิสต์จาก data.js → rubrics.items.A3)
 *      คำตอบลงแผ่น "ส่งงาน A3" ในชีตนี้ และเก็บลิงก์ฟอร์มไว้ที่แผ่น "ภาพรวม" E9:E10
 *   3. ซิงก์: อ่านคะแนน A1 การส่ง A3 และสมุดงาน A2/A5 ของนักศึกษาแต่ละคน
 *      แล้วเขียนลงแผ่น "ข้อมูลซิงก์" (แผ่น "กิจกรรม" ดึงค่าไปแสดงเอง)
 *
 * ติดตั้งครั้งเดียว:
 *   1. เปิดชีตของอาจารย์ > ส่วนขยาย > Apps Script แล้ววางไฟล์นี้ทั้งไฟล์ บันทึก
 *   2. กลับมาที่ชีต รีเฟรช จะมีเมนู ENGSE300
 *   3. ENGSE300 > สร้างแบบทดสอบ A1 (ครั้งแรกจะขอสิทธิ์ Forms, Sheets, Drive, External requests)
 *   4. นำ "ลิงก์ฟอร์ม A1 สำหรับนักศึกษา" ในแผ่นภาพรวมไปใส่ quizA1.formUrl ใน data.js
 *   5. ENGSE300 > ตั้งซิงก์อัตโนมัติทุกคืน (หรือกดซิงก์เองเมื่อต้องการ)
 *   6. ENGSE300 > สร้างฟอร์มส่งงาน A3 แล้วนำลิงก์ในแผ่นภาพรวมช่อง E10 ไปใส่ใน data.js (กิจกรรม A3)
 *
 * อัปเดตสคริปต์: เปิด Apps Script วางไฟล์นี้ทับทั้งไฟล์ บันทึก แล้วรีเฟรชชีต (ทริกเกอร์ซิงก์เดิมใช้ต่อได้)
 *
 * ติดตั้งและสั่งจากบัญชี software.rmutl@gmail.com (บัญชีที่เปิด Advanced Protection รันสคริปต์ไม่ได้)
 * ถ้าเบราว์เซอร์ล็อกอินหลายบัญชี ให้ใช้หน้าต่างไม่ระบุตัวตนที่ล็อกอินบัญชีนี้บัญชีเดียว
 * นักศึกษาต้องแชร์สมุดงานให้บัญชีที่รันสคริปต์นี้ (สิทธิ์ผู้แสดงความคิดเห็นก็พอ)
 * และสมุดงานต้องเป็นไฟล์ Google Sheets ไม่ใช่ .xlsx ที่อัปโหลดไว้เฉยๆ
 * สคริปต์อ่านสมุดงานอย่างเดียว ไม่แก้ไฟล์ของนักศึกษา
 */

var DATA_URL = 'https://se-rmutl.github.io/engse300/data.js';

var SHEET = { summary: 'ภาพรวม', acts: 'กิจกรรม', sync: 'ข้อมูลซิงก์' };
var CELL = { formEdit: 'B9', formPublic: 'B10', lastSync: 'B11', syncNote: 'B12',
             a3Edit: 'E9', a3Public: 'E10' };                // D9:D10 เป็นป้ายชื่อของฟอร์ม A3
var ACT = { firstRow: 6, idCol: 2, linkCol: 4 };          // แผ่นกิจกรรม: แถวแรกของนักศึกษา, คอลัมน์ B รหัส, D ลิงก์ที่อาจารย์ใส่เอง
var A5_ROUNDS = 3;                                         // รอบสรุป A5: สัปดาห์ 8, 10, 12

// ตำแหน่งในสมุดงานนักศึกษา (แม่แบบ ENGSE300-A2-A5-workbook)
var WB = {
  info:    { sheet: 'วิธีใช้', range: 'B5:B8' },                       // รหัส, ชื่อ, อีเมล, กลุ่ม
  self:    { sheet: 'A2 วิเคราะห์ตนเอง', range: 'B5:B6' },             // ตำแหน่ง 1, 2
  targets: { sheet: 'A2 บริษัทเป้าหมาย', range: 'B6:B15' },            // ชื่อบริษัท 10 แถว
  log:     { sheet: 'A5 บันทึกการสมัคร', range: 'A6:L35' },             // C บริษัท, G สถานะ
  rounds:  { sheet: 'A5 สรุปทุก 2 สัปดาห์', range: 'C18:G20' }        // C วันที่อัปเดต, E สิ่งที่ทำ
};

var Q_ID = 'รหัสนักศึกษา';
var Q_LINK = 'ลิงก์สมุดงาน A2/A5 (Google Sheets)';
var A3_TITLE = 'ENGSE300 ส่งงาน A3 ชุดเอกสารสมัครงาน ภาค 2/2569';
var A3_SHEET = 'ส่งงาน A3';
var A3_COMPANY = 'บริษัทเป้าหมาย';
var SYNC_WIDTH = 24;                                       // A–V เดิม + W A3 ส่งกี่ครั้ง + X A3 ส่งล่าสุด

function onOpen() {
  SpreadsheetApp.getUi().createMenu('ENGSE300')
    .addItem('ซิงก์ข้อมูลตอนนี้', 'syncAll')
    .addSeparator()
    .addItem('สร้างแบบทดสอบ A1', 'createA1Quiz')
    .addItem('สร้างฟอร์มส่งงาน A3', 'createA3Form')
    .addItem('ตั้งซิงก์อัตโนมัติทุกคืน', 'installNightlySync')
    .addItem('ยกเลิกซิงก์อัตโนมัติ', 'removeNightlySync')
    .addToUi();
}

/* ------------------------------------------------------------------ A1 form */

function createA1Quiz() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sum = sheetOrStop_(ss, SHEET.summary);
  if (sum.getRange(CELL.formEdit).getValue()) {
    var ui = ui_();
    if (!ui) { Logger.log('มีฟอร์ม A1 อยู่แล้ว ถ้าต้องการสร้างใหม่ให้สั่งจากเมนู ENGSE300 ในชีต'); return; }
    var ok = ui.alert('มีฟอร์ม A1 อยู่แล้ว', 'สร้างฟอร์มใหม่แทนลิงก์เดิมหรือไม่ (ฟอร์มเดิมยังอยู่ใน Drive)', ui.ButtonSet.YES_NO);
    if (ok !== ui.Button.YES) return;
  }
  var Q = loadQuiz_();
  var form = FormApp.create(Q.formTitle);
  form.setDescription(Q.formDescription);
  form.setIsQuiz(true);
  form.setCollectEmail(true);
  form.setAllowResponseEdits(false);
  form.setLimitOneResponsePerUser(false);
  form.setProgressBar(true);
  form.setConfirmationMessage('ส่งคำตอบแล้ว ดูคะแนนได้จากปุ่ม "ดูคะแนน" ถ้ายังไม่ถึง ' + Q.passScore + ' คะแนน อ่านคำอธิบายแล้วทำใหม่ได้');

  form.addSectionHeaderItem().setTitle('ข้อมูลนักศึกษา');
  form.addTextItem().setTitle(Q_ID).setRequired(true)
    .setValidation(FormApp.createTextValidation()
      .setHelpText('กรอกรหัสนักศึกษา เช่น 67543210003-9')
      .requireTextMatchesPattern('^[0-9-]{8,15}$').build());
  form.addTextItem().setTitle('ชื่อ-นามสกุล').setRequired(true);
  form.addMultipleChoiceItem().setTitle('กลุ่ม').setRequired(true)
    .setChoiceValues(['ภาคปกติ (ม.6 หรือ ปวช.)', 'เทียบโอน (ปวส.)']);
  form.addTextItem().setTitle(Q_LINK)
    .setHelpText('ลิงก์ไฟล์ Google Sheets ที่ทำสำเนาจากแม่แบบและแชร์ให้อาจารย์แล้ว ใส่ครั้งแรกครั้งเดียว ทำแบบทดสอบซ้ำเว้นว่างได้')
    .setValidation(FormApp.createTextValidation().requireTextIsUrl().build());

  form.addPageBreakItem().setTitle('แบบทดสอบ ' + Q.questions.length + ' ข้อ')
    .setHelpText('ผ่านเมื่อได้อย่างน้อย ' + Q.passScore + ' คะแนน');
  Q.questions.forEach(function (q, n) {
    var item = form.addMultipleChoiceItem();
    item.setTitle((n + 1) + '. ' + q.q)
      .setHelpText(q.topic)
      .setPoints(1)
      .setRequired(true)
      .setChoices(q.choices.map(function (c, k) { return item.createChoice(c, k === q.answer); }))
      .setFeedbackForCorrect(FormApp.createFeedback().setText(q.explain).build())
      .setFeedbackForIncorrect(FormApp.createFeedback().setText(q.explain).build());
  });

  form.setDestination(FormApp.DestinationType.SPREADSHEET, ss.getId());
  sum.getRange(CELL.formEdit).setValue(form.getEditUrl());
  sum.getRange(CELL.formPublic).setValue(form.getPublishedUrl());
  alert_('สร้างฟอร์ม A1 แล้ว',
    'ลิงก์สำหรับนักศึกษาอยู่ที่แผ่น "ภาพรวม" ช่อง ' + CELL.formPublic + '\nนำไปใส่ quizA1.formUrl ใน data.js');
}

/* ------------------------------------------------------------------ A3 form */

function createA3Form() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sum = sheetOrStop_(ss, SHEET.summary);
  if (sum.getRange(CELL.a3Edit).getValue()) {
    var ui = ui_();
    if (!ui) { Logger.log('มีฟอร์ม A3 อยู่แล้ว ถ้าต้องการสร้างใหม่ให้สั่งจากเมนู ENGSE300 ในชีต'); return; }
    var ok = ui.alert('มีฟอร์ม A3 อยู่แล้ว', 'สร้างฟอร์มใหม่แทนลิงก์เดิมหรือไม่ (ฟอร์มเดิมยังอยู่ใน Drive)', ui.ButtonSet.YES_NO);
    if (ok !== ui.Button.YES) return;
  }
  var D = loadData_();
  var R = D.rubrics && D.rubrics.items && D.rubrics.items.A3;
  if (!R || !R.checklist || !R.checklist.length) throw new Error('ไม่พบ rubrics.items.A3.checklist ใน ' + DATA_URL);

  var form = FormApp.create(A3_TITLE);
  form.setDescription('ส่งชุดเอกสารสมัครงานที่จะใช้สมัครจริงกับบริษัทเป้าหมาย 1 แห่งจากรายชื่อใน A2\n' +
    'อาจารย์แจ้งผลทางอีเมลที่ใช้ส่งฟอร์มนี้และในคาบ · ส่งได้หลายครั้ง อาจารย์ประเมินจากการส่งครั้งล่าสุด ถ้าผลยังไม่ผ่าน แก้ตามที่ระบุแล้วส่งฟอร์มนี้ใหม่ภายใน 1 สัปดาห์\n' +
    'เกณฑ์ประเมิน: https://se-rmutl.github.io/engse300/rubrics.html#A3');
  form.setCollectEmail(true);
  form.setAllowResponseEdits(false);
  form.setLimitOneResponsePerUser(false);
  form.setConfirmationMessage('ส่ง A3 แล้ว อาจารย์จะประเมินตามเกณฑ์และแจ้งผลทางอีเมลที่ใช้ส่งฟอร์มนี้และในคาบ ถ้ายังไม่ผ่าน แก้ตามที่ระบุแล้วส่งฟอร์มนี้ใหม่');

  var url = function () { return FormApp.createTextValidation().requireTextIsUrl().build(); };
  form.addTextItem().setTitle(Q_ID).setRequired(true)
    .setValidation(FormApp.createTextValidation()
      .setHelpText('กรอกรหัสนักศึกษา เช่น 67543210003-9')
      .requireTextMatchesPattern('^[0-9-]{8,15}$').build());
  form.addTextItem().setTitle('ชื่อ-นามสกุล').setRequired(true);
  form.addMultipleChoiceItem().setTitle('การส่งครั้งนี้').setRequired(true)
    .setChoiceValues(['ส่งครั้งแรก', 'ส่งแก้หลังได้ผลยังไม่ผ่าน', 'ส่งใหม่แทนครั้งก่อน (ยังไม่ได้ผล)']);
  form.addTextItem().setTitle(A3_COMPANY).setRequired(true)
    .setHelpText('1 แห่งจากรายชื่อในแผ่น "A2 บริษัทเป้าหมาย" ของสมุดงาน');
  form.addTextItem().setTitle('ตำแหน่งที่สมัคร').setRequired(true);
  form.addTextItem().setTitle('ลิงก์ Resume (PDF)').setRequired(true)
    .setHelpText('อัปโหลด PDF ไว้ใน Google Drive ตั้งชื่อไฟล์ ชื่อ-นามสกุล-Resume แล้วแชร์ให้ software.rmutl@gmail.com สิทธิ์ผู้มีสิทธิ์อ่าน')
    .setValidation(url());
  form.addParagraphTextItem().setTitle('อีเมลหรือจดหมายสมัครงาน').setRequired(true)
    .setHelpText('วางทั้งฉบับที่จะส่งถึงบริษัทข้างบน: หัวเรื่อง (Subject) และเนื้อความ ระบุตำแหน่ง ระยะเวลาฝึกของกลุ่ม และไฟล์ที่แนบ');
  form.addTextItem().setTitle('GitHub โปรเจกต์ที่ 1').setRequired(true)
    .setHelpText('ลิงก์ repository ที่มี README').setValidation(url());
  form.addTextItem().setTitle('GitHub โปรเจกต์ที่ 2').setRequired(true)
    .setHelpText('ลิงก์ repository ที่มี README').setValidation(url());
  form.addTextItem().setTitle('LinkedIn').setRequired(true)
    .setHelpText('ลิงก์โปรไฟล์ที่เปิดเป็นสาธารณะ และใส่ลิงก์เดียวกันไว้ใน Resume').setValidation(url());
  form.addCheckboxItem().setTitle('ตรวจเช็กลิสต์ A3 ครบแล้ว').setRequired(true)
    .setHelpText('ติ๊กเฉพาะข้อที่ทำครบจริง ต้องครบทุกข้อจึงส่งได้ ถ้ายังไม่ครบ ทำให้ครบก่อน')
    .setChoiceValues(R.checklist)
    .setValidation(FormApp.createCheckboxValidation().requireSelectExactly(R.checklist.length).build());
  form.addParagraphTextItem().setTitle('ข้อความถึงอาจารย์ (ถ้ามี)');

  form.setDestination(FormApp.DestinationType.SPREADSHEET, ss.getId());
  renameResponseSheet_(ss, form, A3_SHEET);
  sum.getRange('D9:D10').setValues([['ลิงก์แก้ไขฟอร์ม A3'], ['ลิงก์ฟอร์ม A3 สำหรับนักศึกษา']]);
  sum.getRange(CELL.a3Edit).setValue(form.getEditUrl());
  sum.getRange(CELL.a3Public).setValue(form.getPublishedUrl());
  alert_('สร้างฟอร์มส่งงาน A3 แล้ว',
    'ลิงก์สำหรับนักศึกษาอยู่ที่แผ่น "ภาพรวม" ช่อง ' + CELL.a3Public + ' คำตอบลงแผ่น "' + A3_SHEET + '"');
}

/** ตั้งชื่อแผ่นคำตอบของฟอร์มให้อ่านง่าย ถ้าหาไม่เจอหรือมีชื่อนี้แล้ว ใช้ชื่อที่ Google ตั้งให้ */
function renameResponseSheet_(ss, form, name) {
  try {
    SpreadsheetApp.flush();
    if (ss.getSheetByName(name)) return;
    var id = form.getId();
    ss.getSheets().some(function (sh) {
      var u = sh.getFormUrl();
      if (u && u.indexOf(id) >= 0) { sh.setName(name); return true; }
      return false;
    });
  } catch (e) { Logger.log('ตั้งชื่อแผ่นคำตอบไม่ได้: ' + e.message); }
}

/* ------------------------------------------------------------------ data.js */

function loadData_() {
  var src = UrlFetchApp.fetch(DATA_URL + '?t=' + Date.now()).getContentText('UTF-8');
  var sandbox = {};
  new Function('window', src)(sandbox);
  if (!sandbox.ENGSE300) throw new Error('อ่าน ' + DATA_URL + ' ไม่ได้');
  return sandbox.ENGSE300;
}

function loadQuiz_() {
  var Q = loadData_().quizA1;
  if (!Q || !Q.questions || !Q.questions.length) throw new Error('ไม่พบ quizA1 ใน ' + DATA_URL);
  Q.questions.forEach(function (q, n) {
    if (!q.choices || q.answer < 0 || q.answer >= q.choices.length) throw new Error('ข้อที่ ' + (n + 1) + ' เฉลยไม่ถูกต้อง');
  });
  return Q;
}

/* ------------------------------------------------------------------ sync */

function syncAll() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sum = sheetOrStop_(ss, SHEET.summary);
  var acts = sheetOrStop_(ss, SHEET.acts);
  var out = sheetOrStop_(ss, SHEET.sync);
  var tz = ss.getSpreadsheetTimeZone();
  var now = new Date();

  var last = acts.getLastRow();
  var roster = last < ACT.firstRow ? [] : acts.getRange(ACT.firstRow, 1, last - ACT.firstRow + 1, 4).getValues()
    .map(function (r) { return { id: String(r[ACT.idCol - 1]).trim(), manual: String(r[ACT.linkCol - 1]).trim() }; })
    .filter(function (s) { return s.id; });

  var a1 = readA1_(sum.getRange(CELL.formEdit).getValue());
  var a3 = readA3_(sum.getRange(CELL.a3Edit).getValue());
  var rows = [], opened = 0, sentA3 = 0;
  roster.forEach(function (s) {
    var k = key_(s.id);
    var q = a1[k] || {};
    var d = a3[k] || {};
    if (d.count) sentA3++;
    var link = s.manual || q.link || '';
    var w = link ? readWorkbook_(link, k) : { status: 'ยังไม่ส่งลิงก์' };
    if (/^เปิดได้/.test(w.status)) opened++;
    rows.push([
      "'" + s.id, link, w.status, w.id || '', w.group || '', w.pos1 || '', w.pos2 || '',
      num_(w.targets), num_(w.applied), num_(w.interview), num_(w.accepted), num_(w.confirmed),
      w.company || '', w.latest || '', w.rounds === undefined ? '' : w.rounds + '/' + A5_ROUNDS,
      w.a2 || '', w.a5 || '',
      q.best === undefined ? '' : q.best, q.tries || '', q.last ? Utilities.formatDate(q.last, tz, 'd/M/yyyy HH:mm') : '',
      q.email || '', Utilities.formatDate(now, tz, 'd/M/yyyy HH:mm'),
      d.count || '', d.last ? Utilities.formatDate(d.last, tz, 'd/M/yyyy HH:mm') + (d.company ? ' · ' + d.company : '') : ''
    ]);
  });

  var width = SYNC_WIDTH;
  if (out.getMaxColumns() < width) out.insertColumnsAfter(out.getMaxColumns(), width - out.getMaxColumns());
  out.getRange(1, 23, 1, 2).setValues([['A3 ส่งกี่ครั้ง', 'A3 ส่งล่าสุด']]);
  if (out.getLastRow() > 1) out.getRange(2, 1, out.getLastRow() - 1, width).clearContent();
  if (rows.length) out.getRange(2, 1, rows.length, width).setValues(rows);

  var responses = Object.keys(a1).reduce(function (n, k) { return n + (a1[k].tries || 0); }, 0);
  sum.getRange(CELL.lastSync).setValue(Utilities.formatDate(now, tz, 'd/M/yyyy HH:mm'));
  sum.getRange(CELL.syncNote).setValue('เปิดสมุดงานได้ ' + opened + '/' + roster.length + ' · คำตอบ A1 ' + responses + ' ครั้ง' +
    (sum.getRange(CELL.a3Edit).getValue() ? ' · ส่ง A3 แล้ว ' + sentA3 + ' คน' : ''));
}

/** การส่ง A3 รายคน: จำนวนครั้ง เวลาและบริษัทของการส่งล่าสุด */
function readA3_(editUrl) {
  var by = {};
  if (!editUrl) return by;
  FormApp.openByUrl(editUrl).getResponses().forEach(function (r) {
    var id = '', company = '';
    r.getItemResponses().forEach(function (ir) {
      var t = ir.getItem().getTitle();
      if (t === Q_ID) id = String(ir.getResponse()).trim();
      if (t === A3_COMPANY) company = String(ir.getResponse() || '').trim();
    });
    if (!id) return;
    var k = key_(id), s = by[k] || (by[k] = { count: 0 });
    s.count++;
    var ts = r.getTimestamp();
    if (!s.last || ts > s.last) { s.last = ts; s.company = company; }
  });
  return by;
}

/** คะแนน A1 รายคน: คะแนนสูงสุด จำนวนครั้ง ครั้งล่าสุด อีเมล และลิงก์สมุดงานล่าสุดที่ส่งมา */
function readA1_(editUrl) {
  var by = {};
  if (!editUrl) return by;
  var form = FormApp.openByUrl(editUrl);
  form.getResponses().forEach(function (r) {
    var id = '', link = '';
    r.getItemResponses().forEach(function (ir) {
      var t = ir.getItem().getTitle();
      if (t === Q_ID) id = String(ir.getResponse()).trim();
      if (t === Q_LINK) link = String(ir.getResponse() || '').trim();
    });
    if (!id) return;
    var score = r.getGradableItemResponses().reduce(function (n, g) { return n + (Number(g.getScore()) || 0); }, 0);
    var k = key_(id), s = by[k] || (by[k] = { tries: 0 });
    s.tries++;
    if (s.best === undefined || score > s.best) s.best = score;
    var ts = r.getTimestamp();
    if (!s.last || ts > s.last) { s.last = ts; s.email = r.getRespondentEmail(); }
    if (link && (!s.linkTs || ts > s.linkTs)) { s.link = link; s.linkTs = ts; }
  });
  return by;
}

/** อ่านสมุดงานของนักศึกษา 1 คน (อ่านอย่างเดียว) */
function readWorkbook_(link, rosterKey) {
  var m = String(link).match(/\/d\/([a-zA-Z0-9_-]{20,})/);
  if (!m) return { status: 'เปิดไม่ได้: ลิงก์ไม่ใช่ Google Sheets' };
  var book;
  try { book = SpreadsheetApp.openById(m[1]); }
  catch (e) { return { status: 'เปิดไม่ได้: ยังไม่แชร์ให้อาจารย์ หรือยังเป็นไฟล์ .xlsx' }; }
  function get(part) {
    var sh = book.getSheetByName(part.sheet);
    if (!sh) throw new Error('ไม่พบแผ่น ' + part.sheet);
    return sh.getRange(part.range).getDisplayValues();
  }
  try {
    var info = get(WB.info), self = get(WB.self), targets = get(WB.targets), log = get(WB.log), rounds = get(WB.rounds);
  } catch (e) {
    return { status: 'เปิดได้แต่ไม่ใช่แม่แบบ ENGSE300 (' + e.message + ')' };
  }
  var w = { id: info[0][0].trim(), group: info[3][0].trim(), pos1: self[0][0].trim(), pos2: self[1][0].trim() };
  w.targets = targets.filter(function (r) { return r[0].trim(); }).length;
  var apps = log.filter(function (r) { return r[2].trim(); });               // C บริษัท
  var st = function (r) { return r[6].trim(); };                               // G สถานะ
  w.applied = apps.length;
  w.interview = apps.filter(function (r) { return /^(นัดสัมภาษณ์|สัมภาษณ์แล้ว)/.test(st(r)); }).length;
  w.accepted = apps.filter(function (r) { return st(r) === 'ได้รับการตอบรับ'; }).length;
  var conf = apps.filter(function (r) { return st(r) === 'ยืนยันที่ฝึกแล้ว'; });
  w.confirmed = conf.length;
  w.company = conf.length ? conf[0][2].trim() : '';
  w.latest = apps.length ? st(apps[apps.length - 1]) : '';
  w.rounds = rounds.filter(function (r) { return r[0].trim() || r[2].trim(); }).length;   // C วันที่ หรือ E สิ่งที่ทำ
  w.status = (w.id && key_(w.id) !== rosterKey) ? 'เปิดได้ (รหัสในไฟล์ไม่ตรง)' : 'เปิดได้';
  w.a2 = (w.pos1 || 'ยังไม่ระบุตำแหน่ง') + ' · ' + w.targets + ' บริษัท';
  w.a5 = 'สมัคร ' + w.applied + ' · สัมภาษณ์ ' + w.interview + ' · รอบ ' + w.rounds + '/' + A5_ROUNDS + (w.latest ? ' · ล่าสุด: ' + w.latest : '');
  return w;
}

/** แผ่นที่สคริปต์ต้องใช้ ถ้าไม่มีแปลว่าติดตั้งผิดไฟล์ */
function sheetOrStop_(ss, name) {
  var sh = ss.getSheetByName(name);
  if (!sh) throw new Error('ไม่พบแผ่น "' + name + '" สคริปต์นี้ใช้กับชีตอาจารย์ ENGSE300 เท่านั้น ตรวจว่าเปิดไฟล์ถูก');
  return sh;
}

/** กล่องข้อความในชีต (สั่งจากหน้า Apps Script หรือทริกเกอร์จะไม่มีหน้าจอ จึงบันทึกลง log แทน) */
function ui_() { try { return SpreadsheetApp.getUi(); } catch (e) { return null; } }
function alert_(title, msg) {
  var ui = ui_();
  if (ui) ui.alert(title, msg, ui.ButtonSet.OK); else Logger.log(title + ': ' + msg);
}

function key_(id) { return String(id).replace(/\D/g, ''); }
function num_(n) { return n === undefined ? '' : n; }

/* ------------------------------------------------------------------ triggers */

function installNightlySync() {
  removeNightlySync();
  ScriptApp.newTrigger('syncAll').timeBased().everyDays(1).atHour(1).create();
  alert_('ตั้งซิงก์อัตโนมัติแล้ว', 'ทุกคืนประมาณ 01:00–02:00 น.');
}

function removeNightlySync() {
  ScriptApp.getProjectTriggers().forEach(function (t) {
    if (t.getHandlerFunction() === 'syncAll') ScriptApp.deleteTrigger(t);
  });
}
