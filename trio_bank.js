/* บัญญัติไตรยางศ์ (ป.5 บทที่ 4)
   unit  รู้หลายหน่วย หา 1 หน่วย (หาร) · total รู้ 1 หน่วย หาหลายหน่วย (คูณ) · group รู้ 1 หน่วยกับทั้งหมด หาจำนวน (หาร)
   trio  บัญญัติไตรยางศ์เต็ม 2 ขั้น (หารหา 1 หน่วย แล้วคูณ) · op เลือกว่าต้องคูณหรือหาร
   P = { c: ลำดับในเรื่อง, u: ค่าของ 1 หน่วย, n: จำนวน, b: จำนวนที่ถาม(trio), who, text?: โจทย์จากหนังสือ } */
const Trio = (() => {
const mkR = seed => {
  let a = seed >>> 0;
  const nx = () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  return { nx, int: (x, y) => x + Math.floor(nx() * (y - x + 1)), pick: arr => arr[Math.floor(nx() * arr.length)],
    shuf: arr => { arr = arr.slice(); for (let i = arr.length - 1; i > 0; i--) { const j = Math.floor(nx() * (i + 1)); [arr[i], arr[j]] = [arr[j], arr[i]]; } return arr; } };
};
const r6 = v => Math.round(v * 1e6) / 1e6;
const fmt = v => { const [i, d] = String(r6(v)).split('.'); return i.replace(/\B(?=(\d{3})+(?!\d))/g, ',') + (d ? '.' + d : ''); };
const dec = v => (String(r6(v)).split('.')[1] || '').length;
const B = t => `<b>${t}</b>`;

/* ----- เรื่องราว: s สิ่งของ, e ภาพ, cu หน่วยนับ, vu หน่วยของค่า, us ค่าต่อ 1 หน่วยที่ใช้, nr ช่วงจำนวน
   U/T/G/R = ประโยคโจทย์ของ unit/total/group/trio (n,t,u,b เป็นข้อความตัวเลขแล้ว) ----- */
const rg = (a, b, s = 1) => { const o = []; for (let v = a; v <= b + 1e-9; v += s) o.push(r6(v)); return o; };
const buy = (s, e, cu, us, nr = [3, 12], same = 'ชนิดเดียวกัน ') => ({ s, e, cu, vu: 'บาท', us, nr,
  U: (w, n, t) => `${w}ซื้อ${s}${same}${n} ${cu} จ่ายเงิน ${t} บาท ${s}ราคา${cu}ละกี่บาท`,
  T: (w, n, u) => `${s}ราคา${cu}ละ ${u} บาท ${w}ซื้อ ${n} ${cu} ต้องจ่ายเงินกี่บาท`,
  G: (w, t, u) => `${s}ราคา${cu}ละ ${u} บาท ${w}มีเงิน ${t} บาท ซื้อได้กี่${cu}`,
  R: (w, n, t, b) => `${w}ซื้อ${s} ${n} ${cu} จ่ายเงิน ${t} บาท ถ้าซื้อ ${b} ${cu} ต้องจ่ายเงินกี่บาท` });
const C = [
  buy('ปากกา', '🖊️', 'ด้าม', rg(6, 25)),
  buy('สมุด', '📒', 'เล่ม', rg(8, 30)),
  buy('ดินสอ', '✏️', 'แท่ง', rg(3, 12)),
  buy('ปลากระป๋อง', '🥫', 'กระป๋อง', rg(14, 25)),
  buy('นมกล่อง', '🥛', 'กล่อง', rg(8, 15)),
  buy('ส้ม', '🍊', 'กิโลกรัม', rg(25, 60, 5), [2, 9], ' '),
  buy('ขนมปัง', '🍞', 'ก้อน', rg(12, 35)),
  buy('ลูกบอล', '⚽', 'ลูก', rg(45, 120, 5), [2, 9]),
  { s: 'เวลา', e: '🚲', cu: 'ชั่วโมง', vu: 'กิโลเมตร', us: rg(9, 18), nr: [2, 6],
    U: (w, n, t) => `${w}ปั่นจักรยาน ${n} ชั่วโมง ได้ระยะทาง ${t} กิโลเมตร เฉลี่ยชั่วโมงละกี่กิโลเมตร`,
    T: (w, n, u) => `${w}ปั่นจักรยานเฉลี่ยชั่วโมงละ ${u} กิโลเมตร ปั่น ${n} ชั่วโมง ได้ระยะทางกี่กิโลเมตร`,
    G: (w, t, u) => `${w}ปั่นจักรยานเฉลี่ยชั่วโมงละ ${u} กิโลเมตร ระยะทาง ${t} กิโลเมตร ใช้เวลากี่ชั่วโมง`,
    R: (w, n, t, b) => `${w}ปั่นจักรยาน ${n} ชั่วโมง ได้ระยะทาง ${t} กิโลเมตร ถ้าปั่นเร็วเท่าเดิม ${b} ชั่วโมง ได้ระยะทางกี่กิโลเมตร` },
  { s: 'วิ่ง', e: '🏃', cu: 'รอบ', vu: 'เมตร', us: rg(150, 400, 50), nr: [3, 9],
    U: (w, n, t) => `${w}วิ่งรอบสนาม ${n} รอบ ได้ระยะทาง ${t} เมตร สนามรอบละกี่เมตร`,
    T: (w, n, u) => `${w}วิ่งรอบสนาม ${n} รอบ รอบละ ${u} เมตร ได้ระยะทางทั้งหมดกี่เมตร`,
    G: (w, t, u) => `สนามรอบละ ${u} เมตร ${w}ต้องการวิ่งให้ได้ ${t} เมตร ต้องวิ่งกี่รอบ`,
    R: (w, n, t, b) => `${w}วิ่งรอบสนาม ${n} รอบ ได้ระยะทาง ${t} เมตร ถ้าวิ่ง ${b} รอบ ได้ระยะทางกี่เมตร` },
  { s: 'ถั่วเขียว', e: '🫘', cu: 'ถุง', vu: 'กิโลกรัม', us: [2, 3, 4, 5, 1.5, 2.5, 0.5], nr: [4, 12],
    U: (w, n, t) => `${w}แบ่งถั่วเขียว ${t} กิโลกรัม ใส่ถุง ${n} ถุง เท่า ๆ กัน ได้ถุงละกี่กิโลกรัม`,
    T: (w, n, u) => `${w}มีถั่วเขียว ${n} ถุง ถุงละ ${u} กิโลกรัม มีถั่วเขียวทั้งหมดกี่กิโลกรัม`,
    G: (w, t, u) => `${w}แบ่งถั่วเขียว ${t} กิโลกรัม ใส่ถุง ถุงละ ${u} กิโลกรัม ต้องใช้ถุงทั้งหมดกี่ถุง`,
    R: (w, n, t, b) => `ถั่วเขียว ${n} ถุง หนัก ${t} กิโลกรัม ถ้ามี ${b} ถุง ขนาดเท่ากัน จะหนักกี่กิโลกรัม` },
  { s: 'น้ำหวาน', e: '🧃', cu: 'ขวด', vu: 'ลิตร', us: [0.5, 0.75, 1.25, 1.5, 0.6, 0.8, 2], nr: [3, 12],
    U: (w, n, t) => `${w}ซื้อน้ำหวานขนาดเท่ากัน ${n} ขวด รวมได้ ${t} ลิตร น้ำหวานขวดละกี่ลิตร`,
    T: (w, n, u) => `${w}ซื้อน้ำหวาน ${n} ขวด ขวดละ ${u} ลิตร ${w}ซื้อน้ำหวานกี่ลิตร`,
    G: (w, t, u) => `${w}มีน้ำหวาน ${t} ลิตร แบ่งใส่ขวด ขวดละ ${u} ลิตร ได้กี่ขวด`,
    R: (w, n, t, b) => `น้ำหวาน ${n} ขวด มี ${t} ลิตร ถ้ามี ${b} ขวด ขนาดเท่ากัน จะมีน้ำหวานกี่ลิตร` },
  { s: 'น้ำมัน', e: '🚗', cu: 'ลิตร', vu: 'กิโลเมตร', us: rg(10, 20), nr: [3, 12],
    U: (w, n, t) => `รถของ${w}ใช้น้ำมัน ${n} ลิตร แล่นได้ ${t} กิโลเมตร เฉลี่ยลิตรละกี่กิโลเมตร`,
    T: (w, n, u) => `รถของ${w}แล่นได้ลิตรละ ${u} กิโลเมตร ถ้ามีน้ำมัน ${n} ลิตร แล่นได้กี่กิโลเมตร`,
    G: (w, t, u) => `รถของ${w}แล่นได้ลิตรละ ${u} กิโลเมตร ระยะทาง ${t} กิโลเมตร ใช้น้ำมันกี่ลิตร`,
    R: (w, n, t, b) => `รถของ${w}ใช้น้ำมัน ${n} ลิตร แล่นได้ ${t} กิโลเมตร ถ้าใช้น้ำมัน ${b} ลิตร แล่นได้กี่กิโลเมตร` },
  { s: 'ที่ดิน', e: '🏡', cu: 'ตารางวา', vu: 'บาท', us: rg(2000, 9000, 500), nr: [20, 200], ns: 10,
    U: (w, n, t) => `${w}มีที่ดิน ${n} ตารางวา ราคาประเมินรวม ${t} บาท คิดเป็นตารางวาละกี่บาท`,
    T: (w, n, u) => `${w}มีที่ดิน ${n} ตารางวา ราคาประเมินตารางวาละ ${u} บาท ที่ดินผืนนี้ราคากี่บาท`,
    G: (w, t, u) => `ที่ดินราคาประเมินตารางวาละ ${u} บาท ที่ดินของ${w}ราคารวม ${t} บาท มีพื้นที่กี่ตารางวา`,
    R: (w, n, t, b) => `ที่ดิน ${n} ตารางวา ราคาประเมิน ${t} บาท ถ้า${w}มีที่ดิน ${b} ตารางวา ราคาประเมินกี่บาท` }
];
const WHO = ['ต้นกล้า', 'ใบบัว', 'ภูผา', 'น้ำหนึ่ง', 'ก้องภพ', 'มะลิ', 'ธันวา', 'พลอย', 'ขุนเขา', 'ข้าวหอม'];

/* ----- ภาพตาราง: rows [ซ้าย, ขวา, สี, ไฮไลต์(l|r)] , ops [[แถวเริ่ม, แถวจบ, ข้อความ]] ----- */
const VW = 420, VH = 280, INK = '#3b4468', HI = '#d9622b';
const svg = s => `<svg viewBox="-26 0 ${VW + 52} ${VH}" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:100%">${s}</svg>`;
const tx = (x, y, t, sz = 22, fill = INK, a = 'middle') => `<text x="${x}" y="${y}" text-anchor="${a}" font-size="${sz}" font-weight="700" font-family="Kanit,Thonburi,sans-serif" fill="${fill}" stroke="#fff" stroke-width="4" paint-order="stroke" dominant-baseline="middle">${t}</text>`;
function table(e, top, rows, ops = []) {
  const three = rows.length > 2, h = three ? 54 : 62, y0 = three ? 74 : 92, gap = three ? 68 : 96, mid = i => y0 + i * gap + h / 2;
  const cell = (x, w, y, t, hi, col) => { const sz = Math.min(26, Math.floor((w - 14) / (t.length * .56)));
    return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14" fill="${hi ? '#ffe9a8' : col}" stroke="${hi ? HI : INK}" stroke-width="${hi ? 4 : 3}"/><text x="${x + w / 2}" y="${y + h / 2 + 1}" text-anchor="middle" dominant-baseline="middle" font-size="${sz}" font-weight="800" font-family="Kanit,Thonburi,sans-serif" fill="${hi ? HI : INK}">${t}</text>`; };
  let s = top ? tx(52, 36, e, 40) + `<rect x="86" y="14" width="290" height="44" rx="22" fill="#e4f6e9" stroke="#2f9a5d" stroke-width="2.5"/><text x="231" y="37" text-anchor="middle" dominant-baseline="middle" font-size="${top.length > 24 ? 18 : 23}" font-weight="800" font-family="Kanit,Thonburi,sans-serif" fill="#1f7a45">${top}</text>` : tx(210, 38, e, 46);
  rows.forEach((r, i) => { const y = y0 + i * gap, m = y + h / 2;
    s += cell(58, 130, y, r[0], r[3] === 'l', r[2] || '#d6effb') + cell(222, 140, y, r[1], r[3] === 'r', r[2] || '#d6effb') +
      `<path d="M193 ${m} H214 M206 ${m - 7} L215 ${m} L206 ${m + 7}" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`; });
  ops.forEach(([a, b, t]) => { const p = mid(a) + 6, q = mid(b) - 6, m = (p + q) / 2, big = t.length > 4;
    s += `<path d="M54 ${p} C30 ${p} 30 ${q} 50 ${q} M43 ${q - 7} L51 ${q} L43 ${q + 7}" fill="none" stroke="${HI}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>` + tx(30, m, t, big ? 18 : 21, HI, 'end') +
      `<path d="M366 ${p} C390 ${p} 390 ${q} 370 ${q} M377 ${q - 7} L369 ${q} L377 ${q + 7}" fill="none" stroke="${HI}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>` + tx(390, m, t, big ? 18 : 21, HI, 'start'); });
  return svg(s);
}

const NAME = { unit: 'หาค่าของ 1 หน่วย', total: 'หาค่าทั้งหมด', group: 'หาจำนวน', trio: 'บัญญัติไตรยางศ์ 2 ขั้น', op: 'เลือกคูณหรือหาร' };
function make(type, P) {
  if (type === 'op') { const q = make(P.k, P), [x, y] = P.k === 'total' ? [Math.max(P.u, P.n), Math.min(P.u, P.n)] : [r6(P.u * P.n), P.k === 'unit' ? P.n : P.u];
    const E = o => `${fmt(x)} ${o} ${fmt(y)}`, o = P.k === 'total' ? '×' : '÷';
    return Object.assign(q, { type, ask: q.ask + '<br><u>ต้องคิดแบบไหน</u>', unitHint: 'เลือกวิธีคิด', ops: ['×', '÷', '+', '−'].map(E), opOk: E(o), ansText: E(o) }); }
  const c = C[P.c], { u, n } = P, t = r6(u * n), F = fmt, w = P.who, cu = c.cu, vu = c.vu;
  const L = v => `${F(v)} ${cu}`, V = v => `${F(v)} ${vu}`, Q = '?', G = '#fff', chk = (a, b) => `ตรวจคำตอบ: ${a} ${B('✔')}` ;
  if (type === 'unit') return { type, ans: u, u: vu, ansText: V(u), unitHint: 'ตอบเป็น' + vu, bad: [t - n, t * n, t + n, u + 1, u - 1, u * 2],
    ask: P.text || c.U(w, F(n), F(t)),
    svg: s => table(c.e, s && `${F(t)} ÷ ${F(n)} = ${F(u)}`, [[L(n), V(t)], [L(1), s ? V(u) : Q + ' ' + vu, G, 'r']], s ? [[0, 1, '÷ ' + F(n)]] : []),
    steps: [`รู้ว่า ${L(n)} คือ ${B(V(t))}`, `ถาม 1 ${cu} ซึ่งน้อยลง ให้ ${B('หาร')}`, `${F(t)} ÷ ${F(n)} = ${B(V(u))}`, chk(`${F(u)} × ${F(n)} = ${F(t)}`)] };
  if (type === 'total') return { type, ans: t, u: vu, ansText: V(t), unitHint: 'ตอบเป็น' + vu, bad: [u + n, t + u, t - u, t * 10, t / 10, t + n],
    ask: P.text || c.T(w, F(n), F(u)),
    svg: s => table(c.e, s && `${F(u)} × ${F(n)} = ${F(t)}`, [[L(1), V(u)], [L(n), s ? V(t) : Q + ' ' + vu, G, 'r']], s ? [[0, 1, '× ' + F(n)]] : []),
    steps: [`รู้ว่า 1 ${cu} คือ ${B(V(u))}`, `ถาม ${L(n)} ซึ่งมากขึ้น ให้ ${B('คูณ')}`, `${F(u)} × ${F(n)} = ${B(V(t))}`, chk(`${F(t)} ÷ ${F(n)} = ${F(u)}`)] };
  if (type === 'group') return { type, ans: n, u: cu, ansText: L(n), unitHint: 'ตอบเป็น' + cu, bad: [t - u, n + 1, n - 1, n + 2, n * 2, t + u],
    ask: P.text || c.G(w, F(t), F(u)),
    svg: s => table(c.e, s && `${F(t)} ÷ ${F(u)} = ${F(n)}`, [[L(1), V(u)], [s ? L(n) : Q + ' ' + cu, V(t), G, 'l']], s ? [[0, 1, '× ' + F(n)]] : []),
    steps: [`รู้ว่า 1 ${cu} คือ ${B(V(u))}`, `มีทั้งหมด ${V(t)} อยากรู้ว่ามี ${F(u)} อยู่กี่ชุด ให้ ${B('หาร')}`, `${F(t)} ÷ ${F(u)} = ${B(L(n))}`, chk(`${F(u)} × ${F(n)} = ${F(t)}`)] };
  const b = P.b, a = r6(u * b), row = [[L(n), V(t)], [L(1), V(u), '#e4f6e9'], [L(b), V(a), G, 'r']];
  return { type, ans: a, u: vu, ansText: V(a), unitHint: 'ตอบเป็น' + vu, bad: [t + (b - n), u, r6(t * b), a + u, a - u, a * 2, t],
    ask: P.text || c.R(w, F(n), F(t), F(b)),
    /* fig(k) ใช้ในโหมดสอน: 0 สิ่งที่รู้ 1 หา 1 หน่วย 2 คูณ */
    fig: k => table(c.e, k < 1 ? '' : k < 2 ? `${F(t)} ÷ ${F(n)} = ${F(u)}` : `${F(u)} × ${F(b)} = ${F(a)}`, [row[0], k < 1 ? [L(1), Q + ' ' + vu, '#f1f1f8'] : row[1], k < 2 ? [L(b), Q + ' ' + vu, G, 'r'] : row[2]], k < 1 ? [] : k < 2 ? [[0, 1, '÷ ' + F(n)]] : [[0, 1, '÷ ' + F(n)], [1, 2, '× ' + F(b)]]),
    svg: s => s ? table(c.e, `${F(t)} ÷ ${F(n)} × ${F(b)} = ${F(a)}`, row, [[0, 1, '÷ ' + F(n)], [1, 2, '× ' + F(b)]]) : table(c.e, '', [row[0], [L(b), Q + ' ' + vu, G, 'r']]),
    steps: [`รู้ว่า ${L(n)} คือ ${B(V(t))}`, `หา 1 ${cu} ก่อน: ${F(t)} ÷ ${F(n)} = ${B(V(u))}`, `แล้วหา ${L(b)}: ${F(u)} × ${F(b)} = ${B(V(a))}`] };
}
const pickN = (R, c, max) => { const s = c.ns || 1; return c.nr[0] + s * R.int(0, Math.floor(((max || c.nr[1]) - c.nr[0]) / s)); };
function rand(type, R) {
  const c = R.int(0, C.length - 1), k = C[c], P = { c, who: R.pick(WHO), u: R.pick(k.us), n: pickN(R, k) };
  if (type === 'trio') { do P.b = pickN(R, k); while (P.b === P.n); }
  if (type === 'op') { P.k = R.pick(['unit', 'total', 'group']); }
  /* โจทย์หาร: จำนวนกับค่าต่อหน่วยต้องไม่เท่ากัน จะได้ไม่สับสนว่าตอบตัวไหน */
  if (P.n === P.u) P.n += k.ns || 1;
  if (P.b === P.n) P.b += k.ns || 1;
  return P;
}
function choices(R, x) {
  const set = [x.ans], d = Math.max(dec(x.ans), 2), add = v => { v = r6(v); if (v > 0 && dec(v) <= d && !set.includes(v) && set.length < 4) set.push(v); };
  x.bad.slice(0, 2).forEach(add); R.shuf(x.bad.slice(2)).forEach(add); [2, 3, 5, 4].forEach(m => add(x.ans * m));
  const arr = R.shuf(set); return { arr, correct: arr.indexOf(x.ans) };
}
let last = '';
function build(type) {
  const R = mkR(Math.random() * 4294967296); let P, id, g = 0;
  do { P = rand(type, R); id = type + JSON.stringify(P); } while (id === last && g++ < 9); last = id;
  const x = make(type, P), base = { kind: 'choice', time: type === 'trio' ? 70 : 45, vis: x.svg(false), text: x.ask, exp: { vis: `<div class="exfig">${x.svg(true)}</div>`, steps: x.steps }, aclass: 'two sm' };
  if (x.ops) { const o = R.shuf(x.ops); return Object.assign(base, { choices: o, correct: o.indexOf(x.opOk) }); }
  const ch = choices(R, x); return Object.assign(base, { choices: ch.arr.map(v => fmt(v) + ' ' + x.u), correct: ch.correct });
}
/* ชุดข้อสอบ 5 ข้อ: หา 1 หน่วย, ทั้งหมด, จำนวน, บัญญัติไตรยางศ์ 2 ข้อ — เลขชุดเดิมได้โจทย์เดิมเสมอ */
function makeSet(n) {
  const R = mkR((n * 2654435761 + 4242) >>> 0), used = [];
  return ['unit', 'total', 'group', 'trio', 'trio'].map(k => { let P; do P = rand(k, R); while (used.includes(P.c)); used.push(P.c); return { type: k, P }; });
}
const I = (type, c, u, n, text) => ({ type, P: { c, u, n, who: '', text } });
const books = [{ title: 'แบบฝึกหัด หน้า 3', items: [
  I('unit', 0, 12, 8, 'ณรงค์ซื้อปากกาชนิดเดียวกัน 8 ด้าม จ่ายเงิน 96 บาท ปากการาคาด้ามละเท่าใด'),
  I('unit', 8, 15, 3, 'อารีปั่นจักรยาน 3 ชั่วโมง ได้ระยะทาง 45 กิโลเมตร เฉลี่ยชั่วโมงละกี่กิโลเมตร'),
  I('total', 9, 400, 8, 'เบญวิ่งรอบสนามกีฬา 8 รอบ แต่ละรอบได้ระยะทาง 400 เมตร วิ่งได้ระยะทางทั้งหมดเท่าใด'),
  I('group', 10, 5, 7, 'ปรายแบ่งถั่วเขียว 35 กิโลกรัม ใส่ถุง ถุงละ 5 กิโลกรัม ต้องใช้ถุงทั้งหมดกี่ถุง'),
  I('total', 11, 0.75, 6, 'กอล์ฟซื้อน้ำหวาน 6 ขวด ขวดละ 0.75 ลิตร กอล์ฟซื้อน้ำหวานกี่ลิตร'),
  I('unit', 3, 17, 5, 'ปลากระป๋อง 1 แพ็ค มี 5 กระป๋อง ราคา 85 บาท คิดเป็นราคากระป๋องละกี่บาท'),
  I('total', 13, 4000, 150, 'ป้าติ๋วมีที่ดิน 150 ตารางวา ราคาประเมินตารางวาละ 4,000 บาท ที่ดินผืนนี้มีราคาประเมินเท่าใด')] }];
return { NAME, rand, make, build, makeSet, books, mkR, fmt, C, table };
})();
