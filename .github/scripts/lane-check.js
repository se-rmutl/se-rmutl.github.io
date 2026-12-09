// ตรวจเลนของ PR ใน repo se-rmutl.github.io (หลายรายวิชาใช้ repo เดียวกัน)
// เตือนเท่านั้น ไม่บล็อกการ merge · กติกาเต็มอยู่ใน handoff/00-shared-conventions.md (Project "SE Works")
// ทดสอบในเครื่อง: node .github/scripts/lane-check.test.js

const fs = require('fs');
const path = require('path');

const MARKER = '<!-- lane-check -->';

function globToRegExp(glob) {
  const esc = glob.replace(/[.+^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '[^/]*');
  return new RegExp('^' + esc + '$');
}

function matches(pattern, file) {
  if (pattern.endsWith('/')) return file.startsWith(pattern);
  if (pattern.includes('*')) return globToRegExp(pattern).test(file);
  return file === pattern;
}

function laneOfFile(config, file) {
  for (const lane of config.lanes) {
    if (lane.paths.some((p) => matches(p, file))) return lane;
  }
  return null;
}

function laneOfBranch(config, ref) {
  for (const lane of config.lanes) {
    if (lane.prefixes.some((p) => ref.startsWith(p))) return lane;
  }
  return null;
}

// pr: {number, head, base} · files: [filename] · openPrs: [{number, head, files:[filename]}]
function analyze(config, pr, files, openPrs = []) {
  const mainRef = config.main || 'main';
  const branchLane = laneOfBranch(config, pr.head);
  const byLane = new Map();
  for (const f of files) {
    const lane = laneOfFile(config, f);
    const key = lane ? lane.id : '(none)';
    if (!byLane.has(key)) byLane.set(key, { lane, files: [] });
    byLane.get(key).files.push(f);
  }

  const problems = [];
  if (pr.base !== mainRef) {
    problems.push({ kind: 'base', base: pr.base });
  }
  if (!branchLane) {
    problems.push({ kind: 'prefix', lanes: [...byLane.values()].map((g) => g.lane).filter(Boolean) });
  }
  const outside = [];
  for (const [id, g] of byLane) {
    if (branchLane && id === branchLane.id) continue;
    if (!branchLane && byLane.size === 1 && g.lane && g.lane.id !== 'shared' && g.lane.id !== 'teacher') continue;
    outside.push(g);
  }
  if (outside.length) problems.push({ kind: 'outside', groups: outside });

  const mine = new Set(files);
  const clashes = [];
  for (const other of openPrs) {
    if (other.number === pr.number) continue;
    const same = other.files.filter((f) => mine.has(f));
    if (same.length) clashes.push({ number: other.number, head: other.head, files: same });
  }
  if (clashes.length) problems.push({ kind: 'clash', clashes });

  return { branchLane, byLane, problems };
}

function code(list, max = 8) {
  const shown = list.slice(0, max).map((f) => '`' + f + '`').join(', ');
  return list.length > max ? `${shown} และอีก ${list.length - max} ไฟล์` : shown;
}

function render(config, pr, result) {
  const { branchLane, problems } = result;
  const lines = [MARKER, '### ตรวจเลนของ PR', ''];
  if (branchLane) {
    lines.push(`branch \`${pr.head}\` เป็นเลน **${branchLane.name}** แก้ได้เฉพาะ ${code(branchLane.paths)}`);
  } else {
    lines.push(`branch \`${pr.head}\` ไม่ได้ขึ้นต้นด้วยชื่อเลนใด`);
  }
  lines.push('');

  if (!problems.length) {
    lines.push('ผ่าน: ไฟล์ทั้งหมดอยู่ในเลนนี้ base เป็น `' + (config.main || 'main') + '` และไม่ชนกับ PR ที่เปิดอยู่');
    return lines.join('\n');
  }

  for (const p of problems) {
    if (p.kind === 'base') {
      lines.push(`**base เป็น \`${p.base}\` ไม่ใช่ \`${config.main || 'main'}\`**: ถ้า merge ตอนนี้ งานจะเข้า branch \`${p.base}\` และยังไม่ขึ้นเว็บ ให้กด Edit ข้างชื่อ PR เปลี่ยน base เป็น \`${config.main || 'main'}\` ก่อน merge`);
      lines.push('');
    }
    if (p.kind === 'prefix') {
      const hint = p.lanes.length === 1 && p.lanes[0].prefixes.length
        ? ` ไฟล์ทั้งหมดเป็นของเลน ${p.lanes[0].name} ครั้งหน้าให้ตั้งชื่อ branch ขึ้นต้นด้วย \`${p.lanes[0].prefixes[0]}\``
        : '';
      lines.push(`**ชื่อ branch ไม่มี prefix ของเลน**${hint}`);
      lines.push('');
    }
    if (p.kind === 'outside') {
      const count = p.groups.reduce((n, g) => n + g.files.length, 0);
      lines.push(`**แก้ไฟล์นอกเลน ${count} ไฟล์**`);
      lines.push('');
      lines.push('| เป็นของ | ไฟล์ |');
      lines.push('|---|---|');
      for (const g of p.groups) {
        lines.push(`| ${g.lane ? g.lane.name : 'ไม่อยู่ในเลนใด'} | ${code(g.files)} |`);
      }
      lines.push('');
      const ids = p.groups.map((g) => (g.lane ? g.lane.id : '(none)'));
      if (ids.includes('shared')) lines.push('- ไฟล์ร่วม: แยกเป็น PR ของ branch `shared-…` บอกอาจารย์ก่อน และดูว่าไม่มี PR อื่นแก้ไฟล์เดียวกัน');
      if (ids.some((id) => !['shared', 'teacher', '(none)'].includes(id))) lines.push('- ไฟล์ของรายวิชาอื่น: ให้แชทของรายวิชานั้นเป็นคนแก้');
      if (ids.includes('teacher')) lines.push('- งานอื่นของอาจารย์: แก้เมื่ออาจารย์สั่งในแชทนั้นเท่านั้น');
      if (ids.includes('(none)')) lines.push('- ไฟล์ที่ไม่อยู่ในเลนใด: ถามอาจารย์ว่าเป็นของเลนไหน แล้วเพิ่มใน `.github/lanes.json` (PR `shared-…`)');
      lines.push('');
    }
    if (p.kind === 'clash') {
      lines.push('**ชนกับ PR ที่เปิดอยู่**: merge ทีละ PR แล้วให้อีก PR ดึง `main` ใหม่ก่อน merge');
      lines.push('');
      for (const c of p.clashes) lines.push(`- #${c.number} (\`${c.head}\`) แก้ ${code(c.files, 5)}`);
      lines.push('');
    }
  }
  lines.push(`ความเห็นนี้เตือนเท่านั้น ไม่บล็อกการ merge · กติกาเต็ม: ${config.rules}`);
  return lines.join('\n');
}

function loadConfig(root) {
  return JSON.parse(fs.readFileSync(path.join(root, '.github', 'lanes.json'), 'utf8'));
}

async function listFiles(github, owner, repo, number) {
  const files = await github.paginate(github.rest.pulls.listFiles, { owner, repo, pull_number: number, per_page: 100 });
  return files.map((f) => f.filename);
}

async function run({ github, context, core }) {
  const config = loadConfig(process.env.GITHUB_WORKSPACE || process.cwd());
  const { owner, repo } = context.repo;
  const p = context.payload.pull_request;
  const pr = { number: p.number, head: p.head.ref, base: p.base.ref };
  const files = await listFiles(github, owner, repo, pr.number);

  const open = await github.paginate(github.rest.pulls.list, { owner, repo, state: 'open', per_page: 100 });
  const openPrs = [];
  for (const o of open) {
    if (o.number === pr.number) continue;
    openPrs.push({ number: o.number, head: o.head.ref, files: await listFiles(github, owner, repo, o.number) });
  }

  const result = analyze(config, pr, files, openPrs);
  const body = render(config, pr, result);
  await core.summary.addRaw(body.replace(MARKER, '')).write();
  for (const prob of result.problems) core.warning(`lane-check: ${prob.kind}`);

  try {
    const comments = await github.paginate(github.rest.issues.listComments, { owner, repo, issue_number: pr.number, per_page: 100 });
    const mineComment = comments.find((c) => c.body && c.body.includes(MARKER));
    if (mineComment) {
      if (mineComment.body !== body) {
        await github.rest.issues.updateComment({ owner, repo, comment_id: mineComment.id, body });
      }
    } else if (result.problems.length) {
      await github.rest.issues.createComment({ owner, repo, issue_number: pr.number, body });
    }
  } catch (err) {
    core.warning(`lane-check: เขียนความเห็นใน PR ไม่ได้ (${err.message}) ดูผลในสรุปของ job แทน`);
  }
}

module.exports = { analyze, render, loadConfig, laneOfFile, laneOfBranch, run, MARKER };
