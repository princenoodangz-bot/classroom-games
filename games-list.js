/* รายชื่อเกมทั้งหมด — แก้ที่ไฟล์นี้ที่เดียว หน้า index.html จะอัปเดตเอง
   เพิ่มเกมใหม่: copy 1 บรรทัดด้านล่าง แล้วแก้ค่า
   - title   ชื่อเกม            - desc    คำอธิบายสั้นๆ
   - subject คณิตศาสตร์ | วิทยาศาสตร์ | ภาษาไทย | ทั่วไป
   - topic   เรื่องย่อยในหมวดคณิต (แท็บย่อย) ดูรายชื่อที่ TOPICS ใน index.html — ไม่ใส่จะไปอยู่ 'อื่นๆ'
   - grade   เช่น 'ป.5'          - players 1 = เล่นคนเดียว, 2 = แข่งกันได้ 2–4 คน (เกม _duel)
   - url     ชื่อไฟล์เกมในรีโปนี้  - cover   ไฟล์ภาพใน covers/ (ไม่มีใช้ covers/default.svg)
   - score   true = เกมบันทึกคะแนนลง SchoolQuest (ต้องเข้าผ่านหน้าล็อกอิน) */
const GAMES = [
  { title:'ศึกร้อยละ', desc:'แข่งกันตอบโจทย์ร้อยละ: หาร้อยละ เศษส่วน/ทศนิยม ส่วนลด',
    subject:'คณิตศาสตร์', grade:'ป.5–ป.6', players:2, url:'percent_duel.html', topic:'ร้อยละ-โจทย์ปัญหา', cover:'covers/percent_duel.svg', score:false },
  { title:'ศึกมุม', desc:'แข่งกันรู้จักชนิดของมุม ประมาณมุม และคำนวณหามุม',
    subject:'คณิตศาสตร์', grade:'ป.5–ป.6', players:2, url:'angle_duel.html', topic:'มุม', cover:'covers/angle_duel.svg', score:false },
  { title:'ศึกอ่านไม้โปรแทรกเตอร์', desc:'แข่งกันอ่านค่ามุมจากไม้โปรแทรกเตอร์ ดูให้ถูกว่านับจากด้านไหน',
    subject:'คณิตศาสตร์', grade:'ป.5–ป.6', players:2, url:'protractor_read_duel.html', topic:'มุม', cover:'covers/protractor_read_duel.svg', score:false },
  { title:'ศึกวัดมุม', desc:'แข่งกันลากเส้นให้ได้มุมตามโจทย์ด้วยไม้โปรแทรกเตอร์',
    subject:'คณิตศาสตร์', grade:'ป.5–ป.6', players:2, url:'protractor_measure_duel.html', topic:'มุม', cover:'covers/protractor_measure_duel.svg', score:false },
  { title:'ศึกคณิตศาสตร์ รวมมิตร', desc:'รวมร้อยละ มุม และไม้โปรแทรกเตอร์ในเกมเดียว',
    subject:'คณิตศาสตร์', grade:'ป.5–ป.6', players:2, url:'mathduel.html', topic:'คิดเร็ว', cover:'covers/mathduel.svg', score:false },
  { title:'ศึกจิ้มเลข', desc:'แย่งกันจิ้มเลขตามลำดับ ใครจิ้มก่อนได้เลขนั้น ใครได้มากสุดชนะ เลือกถึง 20/50/100 ได้',
    subject:'คณิตศาสตร์', grade:'ป.1–ป.6', players:2, url:'tap_race.html', topic:'คิดเร็ว', cover:'covers/tap_race.svg', score:false },
  { title:'ชักเย่อคณิตคิดเร็ว', desc:'สองทีมแข่งตอบสูตรคูณ/บวก-ลบ ตอบถูกดึงเชือกเข้าข้างตัวเอง',
    subject:'คณิตศาสตร์', grade:'ป.2–ป.6', players:2, url:'tug_math.html', topic:'คิดเร็ว', tag:'1–2 ผู้เล่น', cover:'covers/tug_math.svg', score:false },
  { title:'บิงโกคณิตคิดเร็ว', desc:'ตอบโจทย์ให้ไวที่สุดเพื่อวางเลขบนกระดานบิงโก ไม่มีเลขก็บล็อกเลขของอีกฝ่าย',
    subject:'คณิตศาสตร์', grade:'ป.2–ป.6', players:2, url:'bingo_math.html', topic:'คิดเร็ว', tag:'1–2 ผู้เล่น', cover:'covers/bingo_math.svg', score:false },
  { title:'ศึกวางไม้โปรแทรกเตอร์', desc:'ย้ายและหมุนไม้โปรแทรกเตอร์ไปวัดมุมที่เห็นบนจอ แล้วตอบให้ถูกก่อนเพื่อน',
    subject:'คณิตศาสตร์', grade:'ป.5–ป.6', players:2, url:'protractor_place_duel.html', topic:'มุม', cover:'covers/protractor_place_duel.svg', score:false },
  { title:'ศึกเส้นตัดขวาง', desc:'ดูภาพเส้นขนานกับเส้นตัดขวาง ตอบมุมภายใน มุมภายนอก มุมแย้ง และมุมภายในข้างเดียวกัน',
    subject:'คณิตศาสตร์', grade:'ป.5', players:2, url:'transversal_duel.html', topic:'เส้นขนาน', cover:'covers/transversal_duel.svg', score:false },
  { title:'ศึกเส้นขนาน', desc:'แบบฝึกหัดเส้นขนาน: รู้มุมหนึ่งแล้วหาอีกมุม (∠KPO) และดูมุมภายในข้างเดียวกันว่าเส้นขนานกันหรือไม่ มีโหมดสอบ',
    subject:'คณิตศาสตร์', grade:'ป.5', players:2, url:'parallel_duel.html', topic:'เส้นขนาน', cover:'covers/parallel_duel.svg', score:false },
  { title:'ศึกรูปสี่เหลี่ยม', desc:'จำแนกรูปสี่เหลี่ยม จัตุรัส ผืนผ้า ด้านขนาน ขนมเปียกปูน คางหมู ว่าว มีโหมดเฉลยสมบัติของแต่ละรูป',
    subject:'คณิตศาสตร์', grade:'ป.5', players:2, url:'quad_duel.html', topic:'รูปสี่เหลี่ยม-พื้นที่', cover:'covers/quad_duel.svg', score:false },
  { title:'ศึกพ่อค้าแม่ค้า', desc:'โจทย์ปัญหาแนว O-NET ป.6 แยก 3 เรื่อง (ซื้อ-ขาย-กำไร / เงินทอน-รวมเงิน / หน่วยและการขนส่ง) เรื่องละ 50 ข้อ และโหมดผสม มีโหมดเฉลยวิธีทำ',
    subject:'คณิตศาสตร์', grade:'ป.6', players:2, url:'merchant_duel.html', topic:'ร้อยละ-โจทย์ปัญหา', cover:'covers/merchant_duel.svg', score:false },
  { title:'ศึกพื้นที่รูปประกอบ', desc:'หาพื้นที่สี่เหลี่ยมด้านขนาน สามเหลี่ยม คางหมู และรูปประกอบ 18 แบบ (กรอบรูป กากบาท บันได ดอกไม้ ฯลฯ) 3 โหมด ตอบ 4 ตัวเลือก มีโหมดเฉลยวิธีทำ',
    subject:'คณิตศาสตร์', grade:'ป.5', players:2, url:'area_duel.html', topic:'รูปสี่เหลี่ยม-พื้นที่', cover:'covers/area_duel.svg', score:false },
  { title:'สอนพื้นที่รูปประกอบ', desc:'เครื่องมือสอนฉายทีวี 11 หัวข้อ ทีละขั้น: สูตร ฐาน-สูง ต่อแล้วหาร แบ่งแล้วบวก เติมแล้วลบ',
    subject:'คณิตศาสตร์', grade:'ป.5', players:1, url:'area_teach.html', topic:'รูปสี่เหลี่ยม-พื้นที่', cover:'covers/area_teach.svg', score:false, tag:'เครื่องมือสอน · ฉายทีวี' },
  { title:'ชุดข้อสอบพื้นที่ 5 ข้อ', desc:'ชุดข้อสอบ 5 ข้อ บันทึกเป็นชุดที่ 1, 2, 3… จับเวลา/ไม่จับเวลา แล้วส่งและดูเฉลยทีละข้อบนทีวี',
    subject:'คณิตศาสตร์', grade:'ป.5', players:1, url:'area_set.html', topic:'รูปสี่เหลี่ยม-พื้นที่', cover:'covers/area_set.svg', score:false, tag:'ฉายทีวี · ชุดข้อสอบ' },
  { title:'ศึกแปลงหน่วยปริมาตร', desc:'แปลงหน่วย มล. ลิตร ลบ.ซม. ลบ.ม. ถูกหรือผิด และความจุของกล่อง 5 โหมด มีโหมดเฉลยวิธีทำ',
    subject:'คณิตศาสตร์', grade:'ป.5', players:2, url:'vol_duel.html', topic:'ปริมาตร', cover:'covers/vol_duel.svg', score:false },
  { title:'สอนแปลงหน่วยปริมาตร', desc:'เครื่องมือสอนฉายทีวี 11 หัวข้อ ทีละขั้น: เทน้ำลงกล่อง 1 ลิตร แผนผังคูณ-หาร 1,000 และตัวอย่างโจทย์',
    subject:'คณิตศาสตร์', grade:'ป.5', players:1, url:'vol_teach.html', topic:'ปริมาตร', cover:'covers/vol_teach.svg', score:false, tag:'เครื่องมือสอน · ฉายทีวี' },
  { title:'ชุดข้อสอบแปลงหน่วยปริมาตร', desc:'โจทย์ในหนังสือครบทุกข้อ และชุดที่ 1, 2, 3… ชุดละ 5 ข้อ จับเวลา/ไม่จับเวลา แล้วดูเฉลยทีละข้อบนทีวี',
    subject:'คณิตศาสตร์', grade:'ป.5', players:1, url:'vol_set.html', topic:'ปริมาตร', cover:'covers/vol_set.svg', score:false, tag:'ฉายทีวี · ชุดข้อสอบ' },
  { title:'สร้างเส้นขนาน (มุมแย้ง)', desc:'เครื่องมือสอน: ทำตามขั้นที่ 1–4 ในหนังสือ ลากนิ้วสร้างมุมแย้งให้เท่ากัน แล้วได้เส้นขนาน',
    subject:'คณิตศาสตร์', grade:'ป.5', players:1, url:'parallel_build.html', topic:'เส้นขนาน', cover:'covers/parallel_build.svg', score:false, tag:'เครื่องมือสอน · ลากนิ้ว' },
  /* ---------- วิทยาศาสตร์ (เกม AR: ใช้กล้องจับมือ หรือเมาส์/ทัช เล่นคนเดียว) ---------- */
  { title:'AR แยกสารผสม', desc:'ชกลูกโป่งเลือกวิธีแยกสารผสม: กรอง ร่อน ตกตะกอน แม่เหล็ก ระเหย ระเหิด 10 ข้อ',
    subject:'วิทยาศาสตร์', grade:'ป.6', players:1, url:'sci_mixture.html', tag:'AR กล้อง/มือ · 1 ผู้เล่น', cover:'covers/sci_mixture.svg', score:false },
  { title:'Quiz AR ผจญภัยระบบย่อยอาหาร', desc:'จิ้มเมฆคำตอบที่ลอยมา 15 ข้อ 60 วินาที ดูเฉลยทบทวนได้ท้ายเกม',
    subject:'วิทยาศาสตร์', grade:'ป.6', players:1, url:'sci_digest.html', tag:'AR กล้อง/มือ · 1 ผู้เล่น', cover:'covers/sci_digest.svg', score:false },
  { title:'ภารกิจหินแปลงร่าง', desc:'จำแนกหิน 3 ชนิด จับคู่กระบวนการ และเรียงวัฏจักรหิน 3 ด่าน 100 คะแนน',
    subject:'วิทยาศาสตร์', grade:'ป.6', players:1, url:'sci_rock.html', tag:'AR กล้อง/มือ · 1 ผู้เล่น', cover:'covers/sci_rock.svg', score:false },
  { title:'Project Balloon Punch', desc:'ชกลูกโป่งตอบประเภทโครงงานวิทยาศาสตร์: ทดลอง สำรวจ สิ่งประดิษฐ์ ทฤษฎี',
    subject:'วิทยาศาสตร์', grade:'ป.6', players:1, url:'sci_project.html', tag:'AR กล้อง/มือ · 1 ผู้เล่น', cover:'covers/sci_project.svg', score:false },
  /* ---------- สุขศึกษา-พลศึกษา ---------- */
  { title:'ศึกอุบัติเหตุ', desc:'ดูภาพแล้วตอบ: เป็นอุบัติเหตุไหม เกิดที่บ้าน/โรงเรียน/ห้องเรียน วิธีป้องกัน และหาจุดอันตราย มีโหมดสอบ',
    subject:'สุขศึกษา-พลศึกษา', grade:'ป.5–ป.6', players:2, url:'safety_duel.html', cover:'covers/safety_duel.svg', score:false },
];
