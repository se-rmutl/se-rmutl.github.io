// ทดสอบ lane-check กับ PR จริงในอดีต: node .github/scripts/lane-check.test.js
const assert = require('assert');
const path = require('path');
const { analyze, render, loadConfig, laneOfFile } = require('./lane-check');

const config = loadConfig(path.join(__dirname, '..', '..'));
const kinds = (r) => r.problems.map((p) => p.kind).sort().join(',');
const outsideIds = (r) => {
  const o = r.problems.find((p) => p.kind === 'outside');
  return o ? o.groups.map((g) => (g.lane ? g.lane.id : '(none)')).sort().join(',') : '';
};
let n = 0;
function check(name, fn) { fn(); n++; console.log('ok', name); }

check('ไฟล์แต่ละแบบเข้าเลนถูก', () => {
  const id = (f) => (laneOfFile(config, f) || { id: '(none)' }).id;
  assert.strictEqual(id('engse601/index.html'), 'engse601');
  assert.strictEqual(id('assets/course-art/engse601.webp'), 'engse601');
  assert.strictEqual(id('assets/course-art/engse301.svg'), 'secoop');
  assert.strictEqual(id('assets/course-art/engse305.webp'), 'sewil');
  assert.strictEqual(id('assets/home.js'), 'shared');
  assert.strictEqual(id('index.html'), 'shared');
  assert.strictEqual(id('engse206/portal.js'), 'engse206');
  assert.strictEqual(id('se-coop/teacher/index.html'), 'secoop');
  assert.strictEqual(id('se-ce-compass.html'), 'teacher');
  assert.strictEqual(id('se71/index.html'), 'teacher');
  assert.strictEqual(id('engse214/x.html'), '(none)');
  assert.strictEqual(id('AGENTS.md'), 'shared');
  assert.strictEqual(id('CLAUDE.md'), 'shared');
  assert.strictEqual(id('se-wil/AGENTS.md'), 'sewil');
});

check('#41 ENGSE300 แก้ไฟล์ร่วมและหน้าพาไปของ SE-COOP/SE-WIL', () => {
  const r = analyze(config, { number: 41, head: 'engse300-coop-prep', base: 'main' }, [
    'assets/class-portal.js', 'assets/home.js', 'engse300/company.html', 'engse300/data.js',
    'engse300/index.html', 'engse301/index.html', 'engse304/index.html', 'engse305/index.html', 'index.html',
  ]);
  assert.strictEqual(r.branchLane.id, 'engse300');
  assert.strictEqual(kinds(r), 'outside');
  assert.strictEqual(outsideIds(r), 'secoop,sewil,shared');
});

check('#48 ENGSE601 แก้ไฟล์ร่วม', () => {
  const r = analyze(config, { number: 48, head: 'engse601-course-page', base: 'main' }, [
    'assets/class-portal.js', 'assets/home.js', 'engse601/data.js', 'engse601/index.html', 'index.html',
  ]);
  assert.strictEqual(kinds(r), 'outside');
  assert.strictEqual(outsideIds(r), 'shared');
});

check('#127 base ไม่ใช่ main', () => {
  const r = analyze(config, { number: 127, head: 'engse601-portal-tabs', base: 'engse601-consistency' }, [
    'engse601/index.html', 'engse601/data.js',
  ]);
  assert.strictEqual(kinds(r), 'base');
  assert.match(render(config, { head: 'engse601-portal-tabs' }, r), /ยังไม่ขึ้นเว็บ/);
});

check('#132 ผ่าน', () => {
  const r = analyze(config, { number: 132, head: 'engse601-s3-answers-2', base: 'main' }, [
    'engse601/data.js', 'engse601/notes/session-03.html', 'engse601/slides/session-03-practice-answers.html',
  ]);
  assert.strictEqual(kinds(r), '');
  assert.match(render(config, { head: 'engse601-s3-answers-2' }, r), /^<!-- lane-check -->[\s\S]*ผ่าน/);
});

check('#34 prefix se-coop- ผ่าน', () => {
  const r = analyze(config, { number: 34, head: 'se-coop-followup', base: 'main' }, [
    'se-coop/config.js', 'se-coop/help/index.html', 'se-coop/teacher/visit.html',
  ]);
  assert.strictEqual(r.branchLane.id, 'secoop');
  assert.strictEqual(kinds(r), '');
});

check('ชนกับ PR ที่เปิดอยู่', () => {
  const r = analyze(config, { number: 140, head: 'shared-home-card', base: 'main' }, ['index.html', 'assets/home.css'], [
    { number: 139, head: 'engse300-x', files: ['engse300/index.html', 'index.html'] },
    { number: 138, head: 'engse601-y', files: ['engse601/index.html'] },
  ]);
  assert.strictEqual(r.branchLane.id, 'shared');
  assert.strictEqual(kinds(r), 'clash');
  const clash = r.problems.find((p) => p.kind === 'clash').clashes;
  assert.deepStrictEqual(clash.map((c) => c.number), [139]);
});

check('ชื่อ branch ไม่มี prefix แต่ไฟล์อยู่เลนเดียว', () => {
  const r = analyze(config, { number: 141, head: 'letter-a4-fix', base: 'main' }, ['se-wil/docs/letter.html']);
  assert.strictEqual(kinds(r), 'prefix');
  assert.match(render(config, { head: 'letter-a4-fix' }, r), /`sewil-`/);
});

check('ชื่อ branch ไม่มี prefix และแก้หลายเลน', () => {
  const r = analyze(config, { number: 142, head: 'fix-all', base: 'main' }, ['engse601/index.html', 'engse300/index.html']);
  assert.strictEqual(kinds(r), 'outside,prefix');
  assert.strictEqual(outsideIds(r), 'engse300,engse601');
});

check('งานอื่นของอาจารย์และไฟล์ที่ไม่อยู่ในเลนใด', () => {
  const r = analyze(config, { number: 143, head: 'engse601-z', base: 'main' }, ['engse601/a.html', 'se71/plo.html', 'engse214/x.html']);
  assert.strictEqual(outsideIds(r), '(none),teacher');
  const text = render(config, { head: 'engse601-z' }, r);
  assert.match(text, /อาจารย์สั่ง/);
  assert.match(text, /lanes\.json/);
  assert.match(text, /AGENTS\.md/);
});

console.log(`\n${n} ข้อผ่านทั้งหมด`);
