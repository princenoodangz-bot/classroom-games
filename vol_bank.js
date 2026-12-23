/* แปลงหน่วยปริมาตรและความจุ (ป.5 บทที่ 8): มิลลิลิตร ลิตร ลูกบาศก์เซนติเมตร ลูกบาศก์เมตร
   ปริมาตรทุกค่าเก็บเป็นมิลลิลิตร (จำนวนเต็ม) เพื่อไม่ให้ทศนิยมคลาดเคลื่อน */
const Vol = (() => {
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
const UN = { ml: { f: 1, s: 'มล.', n: 'มิลลิลิตร' }, cc: { f: 1, s: 'ลบ.ซม.', n: 'ลูกบาศก์เซนติเมตร' }, l: { f: 1000, s: 'ลิตร', n: 'ลิตร' }, m3: { f: 1000000, s: 'ลบ.ม.', n: 'ลูกบาศก์เมตร' } };
const q = (ml, u) => fmt(ml / UN[u].f), qs = (ml, u) => q(ml, u) + ' ' + UN[u].s, qn = (ml, u) => q(ml, u) + ' ' + UN[u].n;

/* ----- ภาพ ----- */
const VW = 420, VH = 280, INK = '#3b4468', HI = '#e0743a', WA = '#6cc4ee';
const svg = inner => `<svg viewBox="0 0 ${VW} ${VH}" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:100%">${inner}</svg>`;
const tx = (x, y, t, sz = 22, fill = INK, a = 'middle') => `<text x="${x}" y="${y}" text-anchor="${a}" font-size="${sz}" font-weight="700" font-family="Kanit,Thonburi,sans-serif" fill="${fill}" stroke="#fff" stroke-width="4" paint-order="stroke" dominant-baseline="middle">${t}</text>`;
const card = (x, col, big, small, st = INK) => { const sz = big.length > 9 ? 23 : big.length > 7 ? 27 : big.length > 5 ? 32 : 40;
  return `<rect x="${x}" y="120" width="162" height="116" rx="20" fill="${col}" stroke="${st}" stroke-width="3.5"/>` + `<text x="${x + 81}" y="164" text-anchor="middle" font-size="${sz}" font-weight="800" font-family="Kanit,Thonburi,sans-serif" fill="${st}" dominant-baseline="middle">${big}</text><text x="${x + 81}" y="208" text-anchor="middle" font-size="24" font-weight="700" font-family="Kanit,Thonburi,sans-serif" fill="${INK}" dominant-baseline="middle">${small}</text>`; };
const arrow = (lab, eq) => (eq ? tx(210, 178, '=', 44, INK) : `<path d="M190 178 H224 M214 167 L226 178 L214 189" fill="none" stroke="${lab ? HI : INK}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`) + (lab ? tx(210, 98, lab, 25, HI) : '');
/* กล่องทรงสี่เหลี่ยมมุมฉาก w กว้างตามแนวนอน h สูง d ลึก, water 0–1 */
function cuboid(cx, by, w, h, d, o = {}) {
  const x = cx - (w + d * .6) / 2, dx = d * .6, dy = d * .45, y = by - h, p = a => a.map(v => v.map(n => n.toFixed(1)).join(',')).join(' ');
  const L = (a, b, c, e, ds) => `<line x1="${a}" y1="${b}" x2="${c}" y2="${e}" stroke="${INK}" stroke-width="${ds ? 2 : 3.5}" ${ds ? 'stroke-dasharray="6 5" opacity=".6"' : ''} stroke-linecap="round"/>`;
  let s = ''; const wh = h * (o.water || 0), wy = by - wh;
  if (o.fill) s += `<polygon points="${p([[x, y], [x + w, y], [x + w, by], [x, by]])}" fill="${o.fill}"/><polygon points="${p([[x + w, y], [x + w + dx, y - dy], [x + w + dx, by - dy], [x + w, by]])}" fill="${o.fill}" style="filter:brightness(.88)"/><polygon points="${p([[x, y], [x + dx, y - dy], [x + w + dx, y - dy], [x + w, y]])}" fill="${o.fill}" style="filter:brightness(1.06)"/>`;
  if (wh) s += `<g class="${o.anim ? 'pour' : ''}"><polygon points="${p([[x, wy], [x + w, wy], [x + w, by], [x, by]])}" fill="${WA}" opacity=".85"/><polygon points="${p([[x + w, wy], [x + w + dx, wy - dy], [x + w + dx, by - dy], [x + w, by]])}" fill="#49a9d8" opacity=".85"/><polygon points="${p([[x, wy], [x + dx, wy - dy], [x + w + dx, wy - dy], [x + w, wy]])}" fill="#a6e0f8" opacity=".95"/></g>`;
  if (!o.fill) s += L(x + dx, by - dy, x + w + dx, by - dy, 1) + L(x + dx, by - dy, x + dx, y - dy, 1) + L(x, by, x + dx, by - dy, 1);
  s += `<polygon points="${p([[x, y], [x + w, y], [x + w, by], [x, by]])}" fill="none" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>` + L(x, y, x + dx, y - dy) + L(x + w, y, x + w + dx, y - dy) + L(x + w, by, x + w + dx, by - dy) + L(x + dx, y - dy, x + w + dx, y - dy) + L(x + w + dx, y - dy, x + w + dx, by - dy);
  if (o.lab) s += tx(x + w / 2, by + 20, o.lab[0], 19) + tx(x + w + dx / 2 + 10, by - dy / 2 + 10, o.lab[1], 19, INK, 'start') + tx(x - 10, by - h / 2, o.lab[2], 19, INK, 'end');
  return s;
}

/* ----- โจทย์แปลงหน่วย: [จาก, ไป, ชื่อ, บริบท([สิ่งของ, ภาพ, ค่าต่ำสุด, ค่าสูงสุด, ช่วง] ค่าเป็น มล.), ประโยค] ----- */
const SMALL = [['น้ำหวาน', '🧃', 500, 6000, 50], ['น้ำยาล้างจาน', '🧴', 1000, 9000, 100], ['น้ำมันพืช', '🌻', 1000, 18000, 250], ['น้ำผลไม้', '🍊', 750, 6000, 50], ['น้ำดื่ม', '💧', 1500, 20000, 100], ['น้ำยาซักผ้า', '🧺', 1000, 9000, 50]];
const CUP = [['นมสด', '🥛', 150, 950, 10], ['ยาน้ำแก้ไอ', '🥄', 30, 180, 10], ['แก้วน้ำมีความจุ', '🥤', 180, 600, 10], ['น้ำเชื่อม', '🍯', 60, 700, 5], ['ขวดน้ำมีความจุ', '🍼', 250, 950, 25]];
const TUB = [['ในตู้ปลามีน้ำ', '🐠', 12000, 96000, 1000], ['ในถังมีน้ำ', '🪣', 5000, 30000, 500], ['กล่องใบหนึ่งมีความจุ', '📦', 2000, 30000, 500], ['น้ำแกง', '🍲', 1000, 9000, 250]];
const TANK = [['ถังเก็บน้ำมีความจุ', '🛢️', 1000000, 9000000, 100000], ['น้ำประปา', '🚰', 1000000, 30000000, 500000], ['สระน้ำเป่าลมมีความจุ', '🏊', 1500000, 12000000, 250000], ['ถังบำบัดน้ำเสียมีความจุ', '♻️', 5000000, 40000000, 1000000], ['รถบรรทุกน้ำมีความจุ', '🚚', 4000000, 15000000, 500000]];
const CV = {
  l_ml: ['l', 'ml', 'ลิตร → มล.', SMALL], ml_l: ['ml', 'l', 'มล. → ลิตร', SMALL],
  l_cc: ['l', 'cc', 'ลิตร → ลบ.ซม.', SMALL], cc_l: ['cc', 'l', 'ลบ.ซม. → ลิตร', TUB],
  cc_ml: ['cc', 'ml', 'ลบ.ซม. → มล.', CUP], ml_cc: ['ml', 'cc', 'มล. → ลบ.ซม.', CUP],
  m3_l: ['m3', 'l', 'ลบ.ม. → ลิตร', TANK], l_m3: ['l', 'm3', 'ลิตร → ลบ.ม.', TANK],
  m3_cc: ['m3', 'cc', 'ลบ.ม. → ลบ.ซม.', TANK.slice(0, 1)]
};
const amount = (R, c) => c[2] + c[4] * R.int(0, Math.floor((c[3] - c[2]) / c[4]));
/* ความสัมพันธ์: หน่วยใหญ่ 1 = ratio หน่วยเล็ก */
const rel = (a, b) => { const big = UN[a].f >= UN[b].f ? a : b, sm = big === a ? b : a, r = UN[big].f / UN[sm].f; return { big, sm, r, down: big === a, txt: `1 ${UN[big].n} = ${fmt(r)} ${UN[sm].n}` }; };
function steps(a, b, v) {
  const k = rel(a, b), s = [];
  if (k.r === 1) return [`${B(k.txt)}`, `สองหน่วยนี้ <b>เท่ากันพอดี</b> ตัวเลขจึงไม่เปลี่ยน`, `${qn(v, a)} = ${B(qn(v, b))}`];
  s.push(`จำไว้ว่า ${B(k.txt)}`);
  s.push(k.down ? `จากหน่วยใหญ่ไปหน่วยเล็ก ให้ ${B('คูณ')}` : `จากหน่วยเล็กไปหน่วยใหญ่ ให้ ${B('หาร')}`);
  s.push(`${q(v, a)} ${k.down ? '×' : '÷'} ${fmt(k.r)} = ${B(qn(v, b))}`);
  return s;
}
const opLab = (a, b) => { const k = rel(a, b); return k.r === 1 ? 'เท่ากัน' : (k.down ? '× ' : '÷ ') + fmt(k.r); };
const head = (e, name) => `<text x="210" y="46" text-anchor="middle" font-size="52" dominant-baseline="middle">${e}</text>`;

function conv(type, P) {
  const [a, b] = CV[type], v = P.v, ans = r6(v / UN[b].f), from = v / UN[a].f, k = rel(a, b);
  const bad = k.r === 1 ? [from * 1000, from / 1000, from * 10, from / 10, from * 100] : [k.down ? from / 10 * k.r : from * 10 / k.r, k.down ? from * 10 * k.r : from / 10 / k.r, k.down ? from * 100 : from / 100, from, k.down ? from * k.r / 100 : from * 100 / k.r];
  return { ans, unitHint: 'ตอบเป็น' + UN[b].n, ansText: qn(v, b), bad, u: b,
    ask: `${P.name} ${qn(v, a)}<br>${/ความจุ/.test(P.name) ? 'มีความจุ' : 'คิดเป็น'}กี่${UN[b].n}`.replace(/(มีความจุ .*)<br>มีความจุ/, '$1<br>คิดเป็น'),
    svg: sol => svg(head(P.e) + card(16, '#d6effb', q(v, a), UN[a].s) + arrow(sol ? opLab(a, b) : '') + card(242, sol ? '#ffe9a8' : '#fff', sol ? q(v, b) : '?', UN[b].s, sol ? HI : INK)),
    steps: steps(a, b, v) };
}
/* ถูกหรือผิด */
function tf(P) {
  const { a, b, v, w } = P, ok = v === w, k = rel(a, b);
  return { ans: ok ? 1 : 0, tf: true, unitHint: 'ตอบว่า ถูก หรือ ผิด', ansText: ok ? '✔ ถูก' : `✘ ผิด`,
    ask: `${P.name} ${qn(v, a)}<br>เท่ากับ ${qn(w, b)}<br>ถูกหรือผิด`,
    svg: sol => svg(head(P.e) + card(16, '#d6effb', q(v, a), UN[a].s) + (sol ? arrow(opLab(a, b)) : tx(210, 178, '=', 40) + tx(210, 112, '?', 32, HI)) + card(242, sol ? (ok ? '#d3f5dc' : '#ffdede') : '#d6effb', sol ? q(v, b) : q(w, b), UN[b].s, sol ? HI : INK)),
    steps: steps(a, b, v).concat(ok ? `ตรงกับโจทย์ แสดงว่าข้อความนี้ ${B('ถูก')}` : `โจทย์บอก ${q(w, b)} ไม่ตรงกัน แสดงว่าข้อความนี้ ${B('ผิด')}`) };
}
/* กล่องทรงสี่เหลี่ยมมุมฉาก หาความจุเป็นลิตร */
function boxQ(P) {
  const { w, d, h } = P, v = w * d * h, m = Math.min(190 / (w + d * .6), 165 / (h + d * .45)), H = h * m, D = d * m;
  return { ans: r6(v / 1000), unitHint: 'ตอบเป็นลิตร', ansText: fmt(v / 1000) + ' ลิตร', u: 'l', bad: [v, v / 100, v / 10000, (w + d + h) / 10, v / 10],
    ask: `กล่องทรงสี่เหลี่ยมมุมฉาก วัดภายใน กว้าง ${d} ซม. ยาว ${w} ซม. สูง ${h} ซม. จุน้ำได้กี่ลิตร`,
    svg: sol => svg(cuboid(210, 236, w * m, H, D, { water: sol ? 1 : 0, lab: [w + ' ซม.', d + ' ซม.', h + ' ซม.'] })),
    steps: [`ความจุ = กว้าง × ยาว × สูง = ${d} × ${w} × ${h}`, `= ${B(fmt(v) + ' ลูกบาศก์เซนติเมตร')}`, `1,000 ลูกบาศก์เซนติเมตร = 1 ลิตร`, `${fmt(v)} ÷ 1,000 = ${B(fmt(v / 1000) + ' ลิตร')}`] };
}
const NAME = Object.assign(Object.fromEntries(Object.keys(CV).map(k => [k, CV[k][2]])), { tf: 'ถูกหรือผิด', box: 'ความจุของกล่อง' });
const TFK = ['l_cc', 'l_ml', 'cc_l', 'm3_l', 'l_m3', 'ml_l'];
function rand(type, R) {
  if (type === 'box') { let w, d, h, v; do { w = R.pick([10, 15, 20, 25, 30, 40, 50]); d = R.pick([10, 15, 20, 25, 30]); h = R.pick([10, 12, 15, 20, 25, 30, 40]); v = w * d * h; } while (d > w || h > w * 2 || v % 500 || v > 48000); return { w, d, h }; }
  const cv = type === 'tf' ? CV[R.pick(TFK)] : CV[type], c = R.pick(cv[3]), v = amount(R, c), P = { name: c[0], e: c[1], v };
  if (type === 'tf') Object.assign(P, { a: cv[0], b: cv[1], w: R.nx() < .5 ? v : v * R.pick([10, .1]) });
  return P;
}
const make = (type, P) => Object.assign({ type }, type === 'tf' ? tf(P) : type === 'box' ? boxQ(P) : conv(type, P));
function choices(R, x) {
  const set = [x.ans], add = v => { v = r6(v); if (v > 0 && dec(v) <= 3 && !set.includes(v) && set.length < 4) set.push(v); };
  x.bad.slice(0, 2).forEach(add); R.shuf(x.bad.slice(2)).forEach(add); [2, 5, 3, 4].forEach(m => add(x.ans * m));
  const arr = R.shuf(set); return { arr, correct: arr.indexOf(x.ans) };
}
const MODE = { small: ['l_ml', 'ml_l', 'l_cc', 'cc_l', 'cc_ml', 'ml_cc'], big: ['m3_l', 'l_m3', 'm3_l', 'l_m3', 'm3_cc'], tf: ['tf'], box: ['box'] };
let last = '';
function build(kind) {
  const R = mkR(Math.random() * 4294967296); let type, P, id, g = 0;
  do { type = R.pick(MODE[kind]); P = rand(type, R); id = type + JSON.stringify(P); } while (id === last && g++ < 9); last = id;
  const x = make(type, P), base = { kind: 'choice', vis: x.svg(false), text: x.ask, exp: { vis: `<div class="exfig">${x.svg(true)}</div>`, steps: x.steps } };
  if (x.tf) return Object.assign(base, { time: 35, choices: ['✔ ถูก', '✘ ผิด'], correct: x.ans ? 0 : 1, aclass: 'two' });
  const ch = choices(R, x); return Object.assign(base, { time: type === 'box' ? 70 : 35, choices: ch.arr.map(v => fmt(v) + ' ' + UN[x.u].s), correct: ch.correct, aclass: 'two sm' });
}
/* ชุดข้อสอบ 5 ข้อ: เล็ก↔ลิตร, ลบ.ซม., ลบ.ม., ถูกผิด, กล่อง — เลขชุดเดิมได้โจทย์เดิมเสมอ */
function makeSet(n) {
  const R = mkR((n * 2654435761 + 777) >>> 0), t = [R.pick(['l_ml', 'ml_l']), R.pick(['l_cc', 'cc_l', 'cc_ml', 'ml_cc']), R.pick(['m3_l', 'l_m3']), 'tf', 'box'];
  return t.map(k => ({ type: k, P: rand(k, R) }));
}
const I = (type, name, e, v) => ({ type, P: { name, e, v } });
const books = [
  { title: 'แสดงวิธีหาคำตอบ หน้า 162', items: [I('ml_l', 'น้ำยาล้างจาน', '🧴', 4000), I('l_ml', 'น้ำมัน', '🌻', 18000), I('m3_l', 'น้ำประปา', '🚰', 5e6), I('l_cc', 'น้ำผลไม้', '🍊', 2750), I('cc_ml', 'นมสด', '🥛', 630), I('l_m3', 'ถังเก็บน้ำใบหนึ่งมีความจุ', '🛢️', 5e6)] },
  { title: 'ตรวจสอบความเข้าใจ', items: [I('l_ml', 'น้ำหวาน', '🧃', 1250), I('ml_l', 'น้ำยางดิบ', '🌳', 13600), I('l_m3', 'ถังบำบัดน้ำเสียมีความจุ', '♻️', 27e6), I('cc_l', 'ในตู้ปลามีน้ำ', '🐠', 96000), I('m3_l', 'แท็งก์น้ำใบหนึ่งมีความจุ', '🛢️', 2.5e6), I('l_cc', 'น้ำ', '💧', 1500), I('cc_ml', 'แก้วน้ำมีความจุ', '🥤', 310), I('ml_cc', 'ยาน้ำแก้ไอ', '🥄', 80)] },
  { title: 'สิ่งที่ได้เรียนรู้ (ถูกหรือผิด)', items: [{ type: 'tf', P: { name: 'น้ำดื่ม', e: '💧', a: 'l', b: 'cc', v: 35000, w: 3500 } }, { type: 'tf', P: { name: 'แท็งก์เก็บน้ำมีความจุ', e: '🛢️', a: 'l', b: 'm3', v: 3.2e6, w: 3.2e6 } }] }
];
return { NAME, MODE, rand, make, build, makeSet, books, mkR, fmt, D: { svg, tx, card, arrow, cuboid, INK, HI, WA } };
})();
