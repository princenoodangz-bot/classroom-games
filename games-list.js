/* รายชื่อเกมทั้งหมด — แก้ที่ไฟล์นี้ที่เดียว หน้า index.html จะอัปเดตเอง
   เพิ่มเกมใหม่: copy 1 บรรทัดด้านล่าง แล้วแก้ค่า
   - title   ชื่อเกม            - desc    คำอธิบายสั้นๆ
   - subject คณิตศาสตร์ | วิทยาศาสตร์ | ภาษาไทย | ทั่วไป
   - grade   เช่น 'ป.5'          - players 1 = เล่นคนเดียว, 2 = แข่งกันได้ 2–4 คน (เกม _duel)
   - url     ชื่อไฟล์เกมในรีโปนี้  - cover   ไฟล์ภาพใน covers/ (ไม่มีใช้ covers/default.svg)
   - score   true = เกมบันทึกคะแนนลง SchoolQuest (ต้องเข้าผ่านหน้าล็อกอิน) */
const GAMES = [
  { title:'ศึกร้อยละ', desc:'แข่งกันตอบโจทย์ร้อยละ: หาร้อยละ เศษส่วน/ทศนิยม ส่วนลด',
    subject:'คณิตศาสตร์', grade:'ป.5–ป.6', players:2, url:'percent_duel.html', cover:'covers/percent_duel.svg', score:false },
  { title:'ศึกมุม', desc:'แข่งกันรู้จักชนิดของมุม ประมาณมุม และคำนวณหามุม',
    subject:'คณิตศาสตร์', grade:'ป.5–ป.6', players:2, url:'angle_duel.html', cover:'covers/angle_duel.svg', score:false },
  { title:'ศึกอ่านไม้โปรแทรกเตอร์', desc:'แข่งกันอ่านค่ามุมจากไม้โปรแทรกเตอร์ ดูให้ถูกว่านับจากด้านไหน',
    subject:'คณิตศาสตร์', grade:'ป.5–ป.6', players:2, url:'protractor_read_duel.html', cover:'covers/protractor_read_duel.svg', score:false },
  { title:'ศึกวัดมุม', desc:'แข่งกันลากเส้นให้ได้มุมตามโจทย์ด้วยไม้โปรแทรกเตอร์',
    subject:'คณิตศาสตร์', grade:'ป.5–ป.6', players:2, url:'protractor_measure_duel.html', cover:'covers/protractor_measure_duel.svg', score:false },
  { title:'ศึกคณิตศาสตร์ รวมมิตร', desc:'รวมร้อยละ มุม และไม้โปรแทรกเตอร์ในเกมเดียว',
    subject:'คณิตศาสตร์', grade:'ป.5–ป.6', players:2, url:'mathduel.html', cover:'covers/mathduel.svg', score:false },
  { title:'ศึกจิ้มเลข', desc:'แย่งกันจิ้มเลขตามลำดับ ใครจิ้มก่อนได้เลขนั้น ใครได้มากสุดชนะ เลือกถึง 20/50/100 ได้',
    subject:'คณิตศาสตร์', grade:'ป.1–ป.6', players:2, url:'tap_race.html', cover:'covers/tap_race.svg', score:false },
  { title:'ชักเย่อคณิตคิดเร็ว', desc:'สองทีมแข่งตอบสูตรคูณ/บวก-ลบ ตอบถูกดึงเชือกเข้าข้างตัวเอง',
    subject:'คณิตศาสตร์', grade:'ป.2–ป.6', players:2, url:'tug_math.html', tag:'1–2 ผู้เล่น', cover:'covers/tug_math.svg', score:false },
  { title:'บิงโกคณิตคิดเร็ว', desc:'ตอบโจทย์ให้ไวที่สุดเพื่อวางเลขบนกระดานบิงโก ไม่มีเลขก็บล็อกเลขของอีกฝ่าย',
    subject:'คณิตศาสตร์', grade:'ป.2–ป.6', players:2, url:'bingo_math.html', tag:'1–2 ผู้เล่น', cover:'covers/bingo_math.svg', score:false },
  { title:'ศึกวางไม้โปรแทรกเตอร์', desc:'ย้ายและหมุนไม้โปรแทรกเตอร์ไปวัดมุมที่เห็นบนจอ แล้วตอบให้ถูกก่อนเพื่อน',
    subject:'คณิตศาสตร์', grade:'ป.5–ป.6', players:2, url:'protractor_place_duel.html', cover:'covers/protractor_place_duel.svg', score:false },
  { title:'ศึกเส้นตัดขวาง', desc:'ดูภาพเส้นขนานกับเส้นตัดขวาง ตอบมุมภายใน มุมภายนอก มุมแย้ง และมุมภายในข้างเดียวกัน',
    subject:'คณิตศาสตร์', grade:'ป.5', players:2, url:'transversal_duel.html', cover:'covers/transversal_duel.svg', score:false },
];
