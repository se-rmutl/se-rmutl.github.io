# กติการ่วมของ repo se-rmutl.github.io

ฉบับ 1.3 · ปรับปรุง 27 ธ.ค. 2569 · ผู้ดูแล: อาจารย์ธนิต เกตุแก้ว หลักสูตรวิศวกรรมซอฟต์แวร์ มทร.ล้านนา

repo นี้เป็นเว็บ GitHub Pages ที่หลายรายวิชาใช้ร่วมกัน แต่ละรายวิชาทำงานในแชทหรือ Project ของตัวเอง แต่ทุกแชทใช้ repo เดียวกันและโฟลเดอร์เดียวกันบน Mac ของอาจารย์ (`~/class/se/2569/2-69/se-rmutl.github.io`) ไฟล์นี้ใช้กับผู้ช่วย AI ทุกตัว (แชท Claude ทุก Project, Claude Code, Gemini) และทุกคนที่แก้ repo นี้ **อ่านก่อนทำงาน git ทุกครั้ง** · `CLAUDE.md` และ `GEMINI.md` ชี้มาที่ไฟล์นี้

ไฟล์นี้ขึ้นเว็บสาธารณะ ห้ามเพิ่มอีเมล รหัสนักศึกษา ID ของชีต token หรือความลับ รายละเอียดเฉพาะของแต่ละวิชาอยู่ในเอกสาร hand-off ของวิชานั้น

## 1. เลนของแต่ละงาน

| เลน | โฟลเดอร์ใน repo | ชื่อ branch ขึ้นต้น | บน Mac (ไม่ขึ้น git) |
|---|---|---|---|
| ENGSE601 | `engse601/` | `engse601-` | `engse601/resources/` |
| ENGSE300 | `engse300/` | `engse300-` | `resources/engse300/`, `engse300/resources/` |
| ENGSE206 | `engse206/` | `engse206-` | `engse206/resources/` (ถ้ามี) |
| ENGSE207 | `engse207/` | `engse207-` | `engse207/resources/` (ถ้ามี) |
| SE-COOP (ระบบสหกิจ และ ENGSE301) | `se-coop/`, `engse301/` | `secoop-` (เดิมใช้ `se-coop-` ด้วย) | `se-coop/resources/` |
| SE-WIL (ENGSE304 + ENGSE305) | `se-wil/`, `engse304/`, `engse305/` | `sewil-` (เดิมใช้ `se-wil-` ด้วย) | `se-wil/resources/` |
| SE-CWIE (ทะเบียนกลางของ ENGSE300, SE-COOP และ SE-WIL) | `se-cwie/` | `secwie-` | `se-cwie/resources/` |
| ไฟล์ร่วม | `assets/`, `index.html` หน้าแรก, `.gitignore`, `.github/`, `AGENTS.md`, `CLAUDE.md`, `GEMINI.md` | `shared-` | — |
| งานอื่นของอาจารย์ | `se71/`, `icsec2026/`, `se-project/`, `se-project69/`, `se-*.html` ที่ root | ไม่มีแชทประจำ | — |

- รูปปกวิชา `assets/course-art/<รหัสวิชา>.*` เป็นของเลนรายวิชานั้น (`engse301` เป็นของ SE-COOP · `engse304` และ `engse305` เป็นของ SE-WIL) ส่วนอื่นของ `assets/` เป็นไฟล์ร่วม
- ตารางเดียวกันนี้อยู่ใน `.github/lanes.json` ซึ่ง lane-check ใช้ (ข้อ 4) เพิ่มรายวิชาหรือย้ายโฟลเดอร์ ให้แก้ทั้งสองไฟล์ใน PR `shared-…` เดียวกัน
- งานอื่นของอาจารย์: แชทแก้ได้เฉพาะเมื่ออาจารย์สั่งในแชทนั้น
- เลน SE-CWIE อ่านโฟลเดอร์ของ ENGSE300, SE-COOP และ SE-WIL ได้ แต่ไม่แก้ ถ้าต้องแก้ให้เขียนรายการให้อาจารย์นำไปแชทของเลนนั้น · ตอนนี้ยังไม่มีหน้าเว็บ มีเฉพาะ `resources/` บน Mac จึงยังไม่เห็นโฟลเดอร์นี้ใน repo

## 2. กติกากันชน

1. **แก้เฉพาะโฟลเดอร์ของเลนตัวเอง** ถ้าเห็นปัญหาในเลนอื่น ให้บอกอาจารย์ ไม่แก้เอง
2. **ไฟล์ร่วม** แก้ใน PR แยกที่ใช้ branch `shared-<เรื่อง>` บอกอาจารย์ก่อนเริ่ม และดูว่าไม่มี PR อื่นที่เปิดอยู่แก้ไฟล์เดียวกัน
3. **แตก branch ใหม่จาก `origin/main` ล่าสุดทุกงาน** ไม่ใช้ branch เก่า ก่อน push ต่อ branch เดิมให้ดูว่า PR นั้นยังไม่ merge (`.merged` เป็น `false`)
4. **PR หนึ่งอันมีงานเลนเดียว** และ base เป็น `main` เสมอ
5. **เลี่ยง PR ซ้อน** ถ้าจำเป็นต้องซ้อน หลังตัวล่าง merge ให้ดูว่าตัวบนเปลี่ยน base เป็น `main` แล้วก่อนบอกอาจารย์ให้ merge (เคยเกิดกับ #127 #129 #130: ขึ้นว่า merge แล้วแต่ไม่ขึ้นเว็บ)
6. **หลังอาจารย์บอกว่า merge แล้ว ให้ตรวจว่างานอยู่ใน `main` จริงทุกครั้ง** (คำสั่งในข้อ 3)
7. ห้าม push เข้า `main` ตรง ห้าม force push ห้าม amend หลัง push · ผู้ช่วย AI ไม่ merge PR เอง ให้อาจารย์ merge
8. ผู้ช่วย AI ไม่ลบ branch · GitHub ลบ branch ให้เองหลัง merge
9. **สำเนาบน Mac อยู่ที่ `main` เสมอ** แชทไม่ checkout ไม่ commit ไม่ pull ในสำเนาบน Mac ใช้ Mac เฉพาะโฟลเดอร์ "บน Mac" ของเลนตัวเอง ให้อาจารย์ `git pull` เอง ถ้าอาจารย์แก้เองบน Mac: pull ก่อน แล้วแก้ผ่าน branch และ PR
10. ถ้า lane-check มีความเห็นเตือนใน PR ให้แก้ หรืออธิบายให้อาจารย์ทราบ ก่อนบอกให้ merge
11. ห้าม commit `resources/` ทุกระดับ ไฟล์ `*.xlsx` `*.csv` และความลับ (มีใน `.gitignore` แล้ว อย่าใช้ `git add -f`)

## 3. คำสั่งมาตรฐาน

ทำงานใน clone บน cloud (ตัวอย่างใช้เลน ENGSE601 เปลี่ยน prefix ตามเลน)
```
cd /home/claude/se-rmutl.github.io
git rev-parse --is-shallow-repository    # ต้องได้ false ถ้าได้ true ให้รัน git fetch --unshallow origin ก่อน
git fetch origin --prune
git switch -c engse601-<เรื่อง> origin/main
# แก้งาน แล้วตรวจว่าทุกไฟล์อยู่ในโฟลเดอร์ของเลน
git diff --name-only origin/main...HEAD
# ดู PR ที่เปิดอยู่ (ไฟล์ร่วมต้องไม่ชนกับใคร)
gh api 'repos/se-rmutl/se-rmutl.github.io/pulls?state=open' --jq '.[] | [.number, .head.ref, .base.ref] | @tsv'
git -c push.negotiate=true push -u origin HEAD
gh api repos/se-rmutl/se-rmutl.github.io/pulls -f title='…' -f head=engse601-<เรื่อง> -f base=main -F body=@/tmp/pr.md
```

หลังอาจารย์บอกว่า merge แล้ว
```
cd /home/claude/se-rmutl.github.io
gh api repos/se-rmutl/se-rmutl.github.io/pulls/<เลข PR> --jq '[.merged, .base.ref] | @tsv'    # ต้องได้ true และ main
git fetch origin --prune
git merge-base --is-ancestor <commit สุดท้ายของ branch> origin/main && echo "อยู่ใน main แล้ว"
```

คำสั่งให้อาจารย์รันบน Mac หลัง merge (ในแชทให้เขียน path เต็มตาม hand-off ของวิชา)
```
cd ~/class/se/2569/2-69/se-rmutl.github.io
git checkout main && git pull
```

## 4. lane-check และการตั้งค่า repo

- **lane-check** (`.github/workflows/lane-check.yml`): ทุก PR ที่เปิดหรือ push เพิ่ม จะมีความเห็นเตือนใน PR ถ้าแก้ไฟล์นอกเลนตามชื่อ branch, base ไม่ใช่ `main`, ชื่อ branch ไม่มี prefix ของเลน หรือ PR อื่นที่เปิดอยู่แก้ไฟล์เดียวกัน เตือนเท่านั้น ไม่บล็อกการ merge · ไม่มีปัญหาจะไม่โพสต์ · ดูความเห็นด้วย `gh api repos/se-rmutl/se-rmutl.github.io/issues/<เลข PR>/comments` · ทดสอบตัวตรวจด้วย `node .github/scripts/lane-check.test.js`
- **Automatically delete head branches เปิดอยู่**: branch ถูกลบหลัง merge และ PR ที่ซ้อนอยู่จะย้าย base มาเป็น `main` ให้เอง

## 5. ข้อมูลส่วนบุคคล (PDPA)

- หน้าเว็บและ repo ไม่มีรหัสนักศึกษา อีเมล เบอร์โทร หรือข้อมูลรายคน · ตัวอย่างและภาพหน้าจอใช้ข้อมูลสมมติ
- ไฟล์ที่มีชื่อจริงใช้ดูโครงเท่านั้น ไม่คัดลอกข้อมูลรายคนลง repo
- แต่ละวิชามีกติกาเพิ่มเติมใน hand-off ของตัวเอง

## 6. เริ่มแชทใหม่หรือรับงานต่อ

ตรวจเลนของตัวเองก่อนลงมือ แล้วรายงานอาจารย์เป็นตาราง (ไม่ลบหรือ merge อะไรเอง) ตรวจใน clone ที่ดึงประวัติครบแล้ว (ข้อ 3 บรรทัด `--is-shallow-repository`) clone แบบตื้นจะทำให้ branch ที่ merge แล้วดูเหมือนยังไม่อยู่ใน `main`:
1. PR ของเลนที่ยังเปิดอยู่
2. PR ที่ merge แล้วแต่ commit ยังไม่อยู่ใน `main` (base ไม่ใช่ `main`)
3. branch ของเลนที่อยู่ใน `main` แล้ว
4. branch ที่ยังไม่เข้า `main` และเหตุผล
5. ไฟล์นอกโฟลเดอร์ของเลนที่ PR หรือ branch ของเลนแก้

## 7. ประวัติ git ถูกเขียนใหม่ (9 ธ.ค. 2569)

อาจารย์เขียนประวัติของ repo ใหม่เมื่อ 9 ธ.ค. 2569 ราว 09:45 เพื่อเอาไฟล์ที่ commit ผิดออก (ข้อยกเว้นครั้งเดียวของข้อ 2.7 อาจารย์ทำเอง) เนื้อหาไฟล์บนเว็บไม่เปลี่ยน แต่รหัส commit ตั้งแต่ 14 พ.ย. 2569 เปลี่ยนทั้งหมด สำเนาบน Mac ปรับแล้ว

แชทที่มี clone บน cloud ตั้งแต่ก่อนเวลานั้น ให้ทำครั้งเดียวก่อนงาน git ครั้งถัดไป (ไม่ลบหรือ merge อะไรบน GitHub เอง)
```
cd /home/claude/se-rmutl.github.io
git fetch origin --prune
git merge-base --is-ancestor main origin/main || git switch -C main origin/main
git branch
```
- branch ในเครื่องที่สร้างก่อนเวลานั้นมีประวัติเก่า **ห้าม push** · ถ้ามีงานที่ยังไม่ push ให้แตก branch ใหม่จาก `origin/main` แล้ว `git cherry-pick` เฉพาะ commit ของงานนั้น
- clone ที่สร้างหลังเวลานั้น หรือ clone ใหม่ ใช้ได้เลย
- บอกอาจารย์สั้น ๆ ว่าปรับ clone แล้ว และมีงานค้างที่ต้องย้ายหรือไม่

## ประวัติการปรับปรุง

- **1.3 (27 ธ.ค. 2569)**: ข้อ 1 เพิ่มเลน SE-CWIE (`se-cwie/` · `secwie-`)
- **1.2 (9 ธ.ค. 2569)**: ข้อ 7 ประวัติ git ถูกเขียนใหม่ และสิ่งที่แชทที่มี clone เก่าต้องทำ
- **1.1 (9 ธ.ค. 2569)**: ข้อ 3 และ 6 ให้ตรวจว่า clone บน cloud ไม่ใช่แบบตื้นก่อนทำงานและก่อนตรวจเลน (แชท SE-WIL พบว่า clone แบบตื้นทำให้ผลตรวจข้อ 6 ผิด)
- **1.0 (9 ธ.ค. 2569)**: ฉบับแรก ย้ายกติการ่วมจากเอกสารใน Project หนึ่งมาไว้ใน repo ให้ทุกแชททุก Project อ่านได้
