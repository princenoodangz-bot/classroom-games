/* ธนาคารโจทย์ "อุบัติเหตุในบ้าน/โรงเรียน" (สุขศึกษา) — ภาพทั้งหมดเป็นการ์ตูน SVG
   รูปแบบ: one(1 ภาพ ใช่/ไม่ใช่อุบัติเหตุ) where(เกิดที่ไหน) where2(2 ภาพ ภาพไหนเกิดที่...) prevent(วิธีป้องกัน) hazard(หาจุดอันตราย)
   เพิ่มภาพ: เพิ่มรายการใน SC (acc=true คืออุบัติเหตุ, place=home|school|class) แล้วเขียนฟังก์ชันวาดใน svg */
const Safety = (() => {
const pick = a => a[Math.floor(Math.random() * a.length)];
const shuf = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const t = (e, x, y, s = 40, extra = '') => `<text x="${x}" y="${y}" font-size="${s}" text-anchor="middle" dominant-baseline="central" ${extra}>${e}</text>`;
/* ตัวการ์ตูนเด็ก: ตำแหน่ง ขนาด องศาเอียง สีเสื้อ ผม สีหน้า(ouch=เจ็บ) */
const kid = (x, y, o = {}) => { const { s = 1, rot = 0, shirt = '#ff8fb5', hair = '#5a3b2a', skin = '#ffd9b8', ouch = false } = o;
  const eyes = ouch ? `<path d="M-24 26l10 6-10 6M24 26l-10 6 10 6" stroke="#33385a" stroke-width="4" fill="none" stroke-linecap="round"/><ellipse cx="0" cy="52" rx="8" ry="10" fill="#c0392b"/>`
    : `<ellipse cx="-17" cy="32" rx="6" ry="8" fill="#33385a"/><ellipse cx="17" cy="32" rx="6" ry="8" fill="#33385a"/><path d="M-9 48q9 9 18 0" stroke="#33385a" stroke-width="4" fill="none" stroke-linecap="round"/>`;
  return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})"><rect x="-28" y="64" width="56" height="64" rx="22" fill="${shirt}" stroke="#fff" stroke-width="5"/><rect x="-26" y="118" width="21" height="34" rx="9" fill="#5b7fd6" stroke="#fff" stroke-width="4"/><rect x="5" y="118" width="21" height="34" rx="9" fill="#5b7fd6" stroke="#fff" stroke-width="4"/><circle cx="0" cy="30" r="40" fill="${skin}" stroke="#fff" stroke-width="5"/><path d="M-40 26q2-44 40-44t40 44q-40-20-80 0z" fill="${hair}" stroke="#fff" stroke-width="4"/>${eyes}<ellipse cx="-30" cy="46" rx="6" ry="4" fill="#ff9fbd" opacity=".8"/><ellipse cx="30" cy="46" rx="6" ry="4" fill="#ff9fbd" opacity=".8"/></g>`; };
const R = (x, y, w, h, f, extra = '') => { if (x === 0 && w === 400) { x = -400; w = 1200; } if (y + h === 300) h += 600; if (y === 0 && h >= 300) { y = -300; h += 300; } return `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" ${extra}/>`; };
const star = (x, y) => t('💥', x, y, 46);
/* ฉากพื้นหลัง */
const BG = {
  bath: () => R(0, 0, 400, 300, '#cfe9ff') + R(0, 215, 400, 85, '#e6eff6') + [0, 1, 2, 3, 4, 5, 6, 7].map(i => `<line x1="${i * 57}" y1="0" x2="${i * 57}" y2="215" stroke="#fff" stroke-width="3"/>`).join('') + t('🚿', 330, 70, 54),
  kitchen: () => R(0, 0, 400, 300, '#fff0d6') + R(0, 205, 400, 95, '#e9cfa6') + R(0, 150, 400, 40, '#c9a574') + R(0, 190, 400, 14, '#a88455') + t('🪟', 70, 70, 50),
  living: () => R(0, 0, 400, 300, '#ffe3ec') + R(0, 225, 400, 75, '#d8b48a') + R(250, 120, 140, 90, '#9b86e0', 'rx="22"') + R(250, 90, 140, 50, '#8672d0', 'rx="20"') + t('🖼️', 80, 70, 48),
  bed: () => R(0, 0, 400, 300, '#e6e6ff') + R(0, 225, 400, 75, '#cdb8f0') + t('🌙', 60, 60, 44) + t('🛏️', 320, 160, 72),
  yard: () => R(0, 0, 400, 300, '#bfe6ff') + R(0, 220, 400, 80, '#9be09b') + t('☀️', 350, 50, 46) + t('🏫', 90, 150, 100),
  class: () => R(0, 0, 400, 300, '#fff6d6') + R(0, 225, 400, 75, '#d9bb8d') + R(50, 30, 300, 100, '#2f7a57', 'rx="8" stroke="#a87b4a" stroke-width="8"') + t('A B C', 200, 82, 34, 'fill="#fff" font-weight="800"'),
  stairs: () => R(0, 0, 400, 300, '#ffeacc') + [0, 1, 2, 3, 4].map(i => R(70 + i * 55, 90 + i * 40, 400, 300, '#caa06a', 'stroke="#a37b45" stroke-width="3"')).join('')
};
const mk = body => `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet">${body}</svg>`;
const frame = svg => svg;
/* ฉาก: acc=อุบัติเหตุ place=ที่เกิด */
const SC = [
  { id: 'slipbath', name: 'ลื่นล้มในห้องน้ำ', prompt: 'a Thai child slipping and falling on a wet bathroom floor with a puddle, shower in background, looking surprised', acc: true, place: 'home', svg: () => mk(BG.bath() + `<ellipse cx="210" cy="262" rx="100" ry="20" fill="#9fd6ff" opacity=".8"/>` + kid(200, 175, { rot: -78, ouch: true, s: .8 }) + star(290, 205) + t('💦', 120, 240, 36)),
    prevent: ['เช็ดพื้นให้แห้งและวางแผ่นกันลื่น', 'รีบวิ่งเข้าห้องน้ำให้เร็วที่สุด', 'เทน้ำบนพื้นเพิ่มให้สะอาด'] },
  { id: 'hotwater', name: 'น้ำร้อนลวกมือ', prompt: 'a Thai child pulling their hand back in pain after touching a hot steaming kettle in a home kitchen', acc: true, place: 'home', svg: () => mk(BG.kitchen() + t('🫖', 280, 130, 68) + t('♨️', 285, 80, 34) + kid(150, 90, { ouch: true, s: .9 }) + star(230, 170) + R(80, 215, 0, 0, '#000')),
    prevent: ['ให้ผู้ใหญ่ยกกาน้ำร้อน ไม่เข้าใกล้เองตามลำพัง', 'ถือกาน้ำร้อนเองขณะวิ่ง', 'เอามือจับกาดูว่าร้อนหรือยัง'] },
  { id: 'stairfall', name: 'ตกบันได', prompt: 'a Thai child tumbling down the stairs inside a house, toy teddy bear on the steps', acc: true, place: 'home', svg: () => mk(BG.stairs() + kid(150, 95, { rot: 130, ouch: true, s: .7, shirt: '#6fa8f0' }) + t('💫', 205, 70, 36) + t('🧸', 270, 118, 34)),
    prevent: ['เดินช้า ๆ จับราวบันได และไม่วางของบนบันได', 'วิ่งลงบันไดให้เร็ว', 'ไถลลงตามราวบันได'] },
  { id: 'knife', name: 'มีดบาดนิ้ว', prompt: 'a Thai child in a kitchen who just cut their finger with a kitchen knife while chopping a carrot, wincing, small bandage-free hand held up', acc: true, place: 'home', svg: () => mk(BG.kitchen() + R(120, 150, 170, 18, '#d9a45f', 'rx="6"') + t('🥕', 150, 140, 36) + t('🔪', 250, 135, 50) + kid(110, 70, { ouch: true, s: .8, shirt: '#8fdca8' }) + star(240, 105)),
    prevent: ['ให้ผู้ใหญ่ใช้มีด เด็กไม่หยิบมีดมาเล่นเอง', 'ถือมีดเล่นกับเพื่อน', 'หั่นของโดยหันคมมีดเข้าหาตัว'] },
  { id: 'socket', name: 'ไฟฟ้าช็อต', prompt: 'a Thai child poking a finger at a wall electrical socket in a living room with a lightning spark, shocked face', acc: true, place: 'home', svg: () => mk(BG.living() + R(300, 175, 44, 54, '#fff', 'rx="8" stroke="#aaa" stroke-width="3"') + t('⚡', 322, 150, 48) + kid(190, 95, { ouch: true, s: .85 }) + `<path d="M250 190l50 10" stroke="#ffd9b8" stroke-width="12" stroke-linecap="round"/>` + star(330, 215)),
    prevent: ['ไม่เอานิ้วหรือของแหลมแหย่รูปลั๊ก และใช้ที่ครอบปลั๊ก', 'ใช้ช้อนแหย่รูปปลั๊กดู', 'ดึงปลั๊กด้วยมือเปียก'] },
  { id: 'swing', name: 'ตกจากชิงช้า', prompt: 'a Thai child falling off a swing onto the ground at a school playground, school building in background', acc: true, place: 'school', svg: () => mk(BG.yard() + `<path d="M230 60v160M340 60v160M225 62h120" stroke="#e08a3c" stroke-width="10" stroke-linecap="round"/><path d="M260 62l8 80M310 62l-8 80" stroke="#888" stroke-width="3"/>` + kid(150, 150, { rot: -85, ouch: true, s: .7 }) + t('💫', 200, 190, 36)),
    prevent: ['นั่งให้มั่น จับโซ่ชิงช้าแน่น และรอคิว', 'ยืนบนชิงช้าแล้วแกว่งแรง ๆ', 'กระโดดลงขณะชิงช้ากำลังแกว่ง'] },
  { id: 'collide', name: 'วิ่งชนกัน', prompt: 'two Thai school children running and bumping into each other on a school field, stars around their heads', acc: true, place: 'school', svg: () => mk(BG.yard() + kid(130, 85, { rot: -15, ouch: true, s: .75, shirt: '#ffb36b' }) + kid(270, 85, { rot: 15, ouch: true, s: .75, shirt: '#8fdca8', hair: '#2b2a3d' }) + star(200, 150) + t('💫', 200, 90, 32)),
    prevent: ['มองทางก่อนวิ่ง และวิ่งเล่นในที่ที่กำหนด', 'วิ่งหลับตาให้เร็ว', 'วิ่งไล่กันในทางเดินแคบ ๆ'] },
  { id: 'slipyard', name: 'ลื่นล้มพื้นเปียก', prompt: 'a Thai school child slipping on a wet floor in front of a school building on a rainy day, wet floor warning sign', acc: true, place: 'school', svg: () => mk(BG.yard() + `<ellipse cx="220" cy="255" rx="100" ry="18" fill="#7fc3ee" opacity=".8"/>` + t('⚠️', 340, 215, 40) + kid(210, 180, { rot: 75, ouch: true, s: .75, shirt: '#ffb36b' }) + star(280, 205) + t('🌧️', 60, 40, 40)),
    prevent: ['เดินช้า ๆ เมื่อพื้นเปียก และดูป้ายเตือน', 'วิ่งข้ามพื้นเปียกให้เร็ว', 'เล่นเหยียบน้ำที่พื้น'] },
  { id: 'scissors', name: 'กรรไกรบาด', prompt: 'a Thai child in a classroom cutting paper with scissors and nicking their finger, wincing, blackboard in background', acc: true, place: 'class', svg: () => mk(BG.class() + R(70, 190, 260, 14, '#b88655', 'rx="5"') + R(95, 204, 10, 40, '#8a6238') + R(295, 204, 10, 40, '#8a6238') + t('✂️', 255, 172, 44) + t('📄', 160, 172, 34) + kid(120, 85, { ouch: true, s: .65, shirt: '#8fdca8' }) + star(220, 190)),
    prevent: ['ใช้กรรไกรบนโต๊ะอย่างระวัง และส่งโดยยื่นด้ามให้เพื่อน', 'ถือกรรไกรวิ่งเล่นในห้อง', 'ใช้กรรไกรแหย่เพื่อน'] },
  { id: 'bag', name: 'สะดุดกระเป๋า', prompt: 'a Thai child tripping over a school bag left in a classroom aisle and falling, desks and blackboard in background', acc: true, place: 'class', svg: () => mk(BG.class() + t('🎒', 120, 225, 56) + kid(240, 170, { rot: 78, ouch: true, s: .65, shirt: '#6fa8f0' }) + t('💫', 285, 225, 34) + t('🪑', 340, 235, 40)),
    prevent: ['เก็บกระเป๋าไว้ใต้โต๊ะ ไม่วางกีดขวางทางเดิน', 'วางกระเป๋ากลางทางเดิน', 'โยนกระเป๋าไปให้เพื่อน'] },
  /* ไม่ใช่อุบัติเหตุ */
  { id: 'read', name: 'อ่านหนังสือ (ไม่ใช่อุบัติเหตุ)', prompt: 'a happy Thai child reading a book on a sofa at home, no accident', acc: false, svg: () => mk(BG.living() + kid(150, 85, { s: .8 }) + t('📖', 215, 195, 54) + t('🛋️', 330, 160, 56)) },
  { id: 'eat', name: 'กินข้าว (ไม่ใช่อุบัติเหตุ)', prompt: 'a happy Thai child eating a meal at a kitchen table at home, no accident', acc: false, svg: () => mk(BG.kitchen() + R(70, 150, 260, 16, '#b88655', 'rx="6"') + t('🍚', 140, 135, 44) + t('🥗', 200, 135, 44) + t('🍲', 260, 135, 44) + kid(200, 70, { s: .6 }) + t('😋', 330, 70, 32)) },
  { id: 'brush', name: 'แปรงฟัน (ไม่ใช่อุบัติเหตุ)', prompt: 'a happy Thai child brushing teeth in a bathroom, no accident', acc: false, svg: () => mk(BG.bath() + kid(190, 70, { s: .9, shirt: '#6fa8f0' }) + t('🪥', 250, 150, 50) + t('✨', 120, 120, 30)) },
  { id: 'toys', name: 'เล่นของเล่น (ไม่ใช่อุบัติเหตุ)', prompt: 'a happy Thai child playing with toys and blocks on a living room rug, no accident', acc: false, svg: () => mk(BG.living() + R(40, 230, 200, 42, '#ffd0a0', 'rx="16"') + kid(120, 90, { s: .75, shirt: '#8fdca8' }) + t('🧸', 210, 230, 44) + t('🧩', 70, 235, 36)) },
  { id: 'wash', name: 'ล้างจาน (ไม่ใช่อุบัติเหตุ)', prompt: 'a happy Thai child helping wash dishes safely at a kitchen sink with a sponge, no accident', acc: false, svg: () => mk(BG.kitchen() + kid(190, 60, { s: .8, shirt: '#ffb36b' }) + t('🧽', 190, 175, 44) + t('🍽️', 260, 168, 40) + t('🫧', 130, 130, 32)) },
  { id: 'plant', name: 'รดน้ำต้นไม้ (ไม่ใช่อุบัติเหตุ)', prompt: 'a happy Thai child watering a potted plant in the garden, no accident', acc: false, svg: () => mk(R(0, 0, 400, 300, '#d9f2ff') + R(0, 225, 400, 75, '#9be09b') + kid(130, 85, { s: .8, shirt: '#ff8fb5' }) + t('🪴', 260, 215, 56) + t('💧', 225, 130, 30) + t('🌤️', 340, 50, 42)) }
];
/* ฉากทั้งหมดที่ใช้เล่นได้: ฉากพื้นฐาน (ใช้ภาพที่สร้างไว้ถ้ามี ไม่มีใช้ภาพการ์ตูนโค้ด) + ฉากที่ครูเพิ่มเอง (ต้องมีภาพ) */
const customScenes = () => ((typeof SafetyImg !== 'undefined' && SafetyImg) ? SafetyImg.custom() : []).map(c => ({ ...c, custom: true, svg: () => '' }));
const allScenes = () => [...SC, ...customScenes()].filter(x => !x.custom || ((typeof SafetyImg !== 'undefined' && SafetyImg) && SafetyImg.has(x.id)));
const accList = () => allScenes().filter(x => x.acc), okList = () => allScenes().filter(x => !x.acc);
const PLACE = { home: 'ที่บ้าน', school: 'ที่โรงเรียน', class: 'ในห้องเรียน' };
let lastId = '';
const pickSc = list => { let c, n = 0; do { c = pick(list); } while (c.id === lastId && n++ < 8); lastId = c.id; return c; };
const sceneV = sc => ((typeof SafetyImg !== 'undefined' && SafetyImg) && SafetyImg.has(sc.id)) ? `<img src="${SafetyImg.url(sc.id)}" style="width:100%;height:100%;object-fit:contain" alt="">` : sc.svg();

/* ห้องหาจุดอันตราย: ของ 4 อย่างในห้อง มี 1 อย่างอันตราย */
const ROOMS = [
  { bg: 'kitchen', bad: ['🔪', 'มีดวางไว้ที่ขอบโต๊ะ'], ok: [['🍎', 'ผลไม้ในตะกร้า'], ['🥛', 'แก้วนมบนโต๊ะ'], ['🥣', 'ชามข้าวบนโต๊ะ']] },
  { bg: 'kitchen', bad: ['🫖', 'กาน้ำร้อนวางไว้ที่ขอบโต๊ะ'], ok: [['🍞', 'ขนมปังในจาน'], ['🧃', 'กล่องน้ำผลไม้'], ['🍌', 'กล้วยในตะกร้า']] },
  { bg: 'bath', bad: ['💦', 'พื้นห้องน้ำเปียกและลื่น'], ok: [['🧴', 'สบู่บนชั้น'], ['🪥', 'แปรงสีฟันในแก้ว'], ['🧻', 'ทิชชูบนที่วาง']] },
  { bg: 'living', bad: ['🔌', 'สายไฟระเกะระกะบนพื้น'], ok: [['🧸', 'ตุ๊กตาบนโซฟา'], ['📚', 'หนังสือบนชั้น'], ['🪴', 'ต้นไม้ในกระถาง']] },
  { bg: 'bed', bad: ['💊', 'ยาวางทิ้งไว้ในที่เด็กหยิบได้'], ok: [['🧸', 'ตุ๊กตาบนเตียง'], ['⏰', 'นาฬิกาปลุก'], ['📖', 'หนังสือนิทาน']] },
  { bg: 'living', bad: ['🪜', 'บันไดพาดไว้ไม่มีคนจับ'], ok: [['🧦', 'ถุงเท้าในตะกร้า'], ['🧩', 'ตัวต่อในกล่อง'], ['🪴', 'ต้นไม้ในกระถาง']] },
  { bg: 'kitchen', bad: ['🧴', 'น้ำยาล้างจานวางใกล้อาหารเด็กหยิบได้'], ok: [['🍎', 'ผลไม้ในตะกร้า'], ['🥛', 'นมในแก้ว'], ['🍚', 'ข้าวในหม้อหุงข้าว']] }
];
const SLOTS = [[85, 175], [195, 140], [305, 175], [200, 240]];
function hazardQ() {
  const r = pick(ROOMS), items = shuf([r.bad, ...r.ok]);
  const svg = mk(BG[r.bg]() + items.map((it, i) => t(it[0], SLOTS[i][0], SLOTS[i][1], 58)).join(''));
  return { kind: 'choice', time: 25, vis: svg, text: 'ในภาพนี้ อะไรอาจทำให้เกิดอุบัติเหตุ?', choices: items.map(i => i[1]), correct: items.indexOf(r.bad), aclass: 'long' };
}
function build(type) {
  if (type === 'one') {
    const sc = pickSc(Math.random() < .55 ? accList() : okList()), ch = ['เป็นอุบัติเหตุ', 'ไม่ใช่อุบัติเหตุ'];
    return { kind: 'choice', time: 15, vis: sceneV(sc), text: 'ภาพนี้เป็นอุบัติเหตุไหม?', choices: ch, correct: sc.acc ? 0 : 1, aclass: 'two' };
  }
  if (type === 'where') {
    const sc = pickSc(accList().filter(x => PLACE[x.place])), ch = ['ที่บ้าน', 'ที่โรงเรียน', 'ในห้องเรียน'];
    return { kind: 'choice', time: 20, vis: sceneV(sc), text: 'อุบัติเหตุนี้เกิดขึ้นที่ไหน?', choices: ch, correct: ['home', 'school', 'class'].indexOf(sc.place), aclass: 'three' };
  }
  if (type === 'where2') {    // 2 ภาพ: ภาพไหนเกิดที่...
    const A = accList().filter(x => PLACE[x.place]), a = pickSc(A); let b, n = 0; do { b = pick(A); } while (b.place === a.place && n++ < 30);
    const want = Math.random() < .5 ? a : b, left = Math.random() < .5, L = left ? a : b, Rr = left ? b : a;
    const lab = (txt, x) => `<span style="position:absolute;top:6px;${x}:10px;font-weight:800;font-size:clamp(14px,3vw,26px);color:#fff;-webkit-text-stroke:5px #3a3f8a;paint-order:stroke fill;z-index:2">${txt}</span>`;
    const two = `<div style="display:flex;gap:8px;width:100%;height:100%"><div style="position:relative;flex:1;min-width:0">${lab('ภาพซ้าย', 'left')}${sceneV(L)}</div><div style="position:relative;flex:1;min-width:0">${lab('ภาพขวา', 'left')}${sceneV(Rr)}</div></div>`;
    return { kind: 'choice', time: 25, vis: two, text: `ภาพไหนเป็นอุบัติเหตุที่เกิด${PLACE[want.place]}?`, choices: ['ภาพซ้าย', 'ภาพขวา'], correct: want === L ? 0 : 1, aclass: 'two' };
  }
  if (type === 'prevent') {
    const sc = pickSc(accList().filter(x => x.prevent && x.prevent.length >= 3)), arr = shuf(sc.prevent);
    return { kind: 'choice', time: 30, vis: sceneV(sc), text: 'ทำอย่างไรจึงป้องกันอุบัติเหตุนี้ได้?', choices: arr, correct: arr.indexOf(sc.prevent[0]), aclass: 'long' };
  }
  if (type === 'hazard') return hazardQ();
  return null;
}
return { build, SC, ROOMS, STYLE: 'Cute Thai children\'s cartoon illustration, chibi style, soft pastel colors, clean thick white outlines, bright friendly look, one single scene, landscape 4:3, absolutely no text or letters in the image. Scene: ' };
})();
