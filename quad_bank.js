/* โจทย์รูปสี่เหลี่ยม (ป.5 บทที่ 7) — วาดรูปพร้อมเครื่องหมายแบบในหนังสือ:
   ▷ = ด้านขนาน · ขีดสั้น = ด้านยาวเท่ากัน · สี่เหลี่ยมเล็ก = มุมฉาก · ส่วนโค้ง = มุมเท่ากัน */
const Quad = (() => {
const pick = a => a[Math.floor(Math.random() * a.length)], rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const shuf = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = rnd(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const f1 = v => Math.round(v * 10) / 10, rad = d => d * Math.PI / 180;
const NAME = { square: 'สี่เหลี่ยมจัตุรัส', rect: 'สี่เหลี่ยมผืนผ้า', para: 'สี่เหลี่ยมด้านขนาน', rhombus: 'สี่เหลี่ยมขนมเปียกปูน', trap: 'สี่เหลี่ยมคางหมู', kite: 'สี่เหลี่ยมรูปว่าว' };
const KEYS = Object.keys(NAME);
const PROPS = {   /* ตามหนังสือเรียน ป.5 บทที่ 7 (หน้า 98–99) */
  square: ['มุมทุกมุมเป็นมุมฉาก', 'ด้านทุกด้านยาวเท่ากัน และด้านตรงข้ามขนานกัน 2 คู่', 'เส้นทแยงมุมยาวเท่ากัน แบ่งครึ่งซึ่งกันและกัน และตัดกันเป็นมุมฉาก'],
  rect: ['มุมทุกมุมเป็นมุมฉาก', 'ด้านตรงข้ามยาวเท่ากัน แต่ด้านที่อยู่ติดกันยาวไม่เท่ากัน และด้านตรงข้ามขนานกัน 2 คู่', 'เส้นทแยงมุมยาวเท่ากัน และแบ่งครึ่งซึ่งกันและกัน'],
  para: ['มุมที่อยู่ตรงข้ามกันมีขนาดเท่ากัน', 'ด้านตรงข้ามยาวเท่ากัน และขนานกัน 2 คู่', 'เส้นทแยงมุมแบ่งครึ่งซึ่งกันและกัน'],
  rhombus: ['มุมทุกมุมไม่เป็นมุมฉาก และมุมที่อยู่ตรงข้ามกันมีขนาดเท่ากัน', 'ด้านทุกด้านยาวเท่ากัน และด้านตรงข้ามขนานกัน 2 คู่', 'เส้นทแยงมุมแบ่งครึ่งซึ่งกันและกัน และตัดกันเป็นมุมฉาก'],
  trap: ['ด้านตรงข้ามขนานกัน 1 คู่'],
  kite: ['ด้านที่อยู่ติดกันยาวเท่ากัน 2 คู่', 'มุมที่อยู่ตรงข้ามกันมีขนาดเท่ากัน 1 คู่', 'เส้นทแยงมุมตัดกันเป็นมุมฉาก และมีเส้นทแยงมุมเพียงเส้นเดียวที่ถูกแบ่งครึ่งด้วยเส้นทแยงมุมอีกเส้นหนึ่ง']
};
const WHY = {   /* เหตุผลจากเครื่องหมายในรูป */
  square: ['ด้านทั้ง 4 มีขีดเท่ากัน → ยาวเท่ากัน', 'มีมุมฉากทั้ง 4 มุม'],
  rect: ['มีมุมฉากทั้ง 4 มุม', 'ด้านตรงข้ามยาวเท่ากัน แต่ด้านที่ติดกันยาวไม่เท่ากัน'],
  para: ['ด้านตรงข้ามขนานกัน (หรือยาวเท่ากัน) ทั้ง 2 คู่', 'ไม่มีมุมฉาก และด้านที่ติดกันยาวไม่เท่ากัน'],
  rhombus: ['ด้านทั้ง 4 มีขีดเท่ากัน → ยาวเท่ากัน', 'ไม่มีมุมฉาก (รูปเอียง)'],
  trap: ['มีด้านขนานกันเพียง 1 คู่ (เครื่องหมายลูกศร)', 'อีกคู่หนึ่งไม่ขนานกัน'],
  kite: ['ด้านที่ติดกันยาวเท่ากัน 2 คู่ (ขีดแบบเดียวกัน)', 'ด้านตรงข้ามไม่ขนานกัน']
};
/* สิ่งที่ "เป็นจริง" ของแต่ละรูป (null = ไม่แน่นอน ไม่ใช้ออกข้อสอบ) */
const ST = { par2: 'ด้านตรงข้ามขนานกัน 2 คู่', par1: 'มีด้านขนานกันเพียง 1 คู่', all: 'ด้านทุกด้านยาวเท่ากัน', opp: 'ด้านตรงข้ามยาวเท่ากัน', r4: 'มีมุมฉาก 4 มุม', oang: 'มุมตรงข้ามมีขนาดเท่ากัน', perp: 'เส้นทแยงมุมตั้งฉากกัน', deq: 'เส้นทแยงมุมยาวเท่ากัน', bis: 'เส้นทแยงมุมแบ่งครึ่งซึ่งกันและกัน' };
const TR = {
  square: { par2: 1, par1: 0, all: 1, opp: 1, r4: 1, oang: 1, perp: 1, deq: 1, bis: 1 },
  rect: { par2: 1, par1: 0, all: 0, opp: 1, r4: 1, oang: 1, perp: 0, deq: 1, bis: 1 },
  para: { par2: 1, par1: 0, all: 0, opp: 1, r4: 0, oang: 1, perp: 0, deq: 0, bis: 1 },
  rhombus: { par2: 1, par1: 0, all: 1, opp: 1, r4: 0, oang: 1, perp: 1, deq: 0, bis: 1 },
  trap: { par2: 0, par1: 1, all: 0, opp: 0, r4: null, oang: 0, perp: null, deq: null, bis: 0 },
  kite: { par2: 0, par1: 0, all: 0, opp: 0, r4: 0, oang: null, perp: 1, deq: 0, bis: 0 }
};
const PAIRS = { square: 2, rect: 2, para: 2, rhombus: 2, trap: 1, kite: 0 }, RIGHT = { square: 4, rect: 4, para: 0, rhombus: 0, kite: 0 };
const GEN = { square: ['rect', 'rhombus', 'para'], rect: ['para'], rhombus: ['para'] };   /* รูปที่ "ก็ถูกด้วย" ไม่ใช้เป็นตัวเลือกหลอก */

/* ---------- วาดรูป ---------- */
function shape(t) {
  const th = rad(rnd(55, 72));
  if (t === 'square') { const s = 100; return { V: [[0, 0], [s, 0], [s, s], [0, s]], d: [1, 1, 1], m: [[0, 'tick', 1], [1, 'tick', 1], [2, 'tick', 1], [3, 'tick', 1], [0, 'rt'], [1, 'rt'], [2, 'rt'], [3, 'rt']] }; }
  if (t === 'rect') { const w = rnd(135, 170), h = rnd(75, 100); return { V: [[0, 0], [w, 0], [w, h], [0, h]], d: [1, 1, 0], m: [[0, 'tick', 2], [2, 'tick', 2], [1, 'tick', 1], [3, 'tick', 1], [0, 'rt'], [1, 'rt'], [2, 'rt'], [3, 'rt']] }; }
  if (t === 'para') { const b = rnd(125, 160), c = rnd(70, 90), dx = c * Math.cos(th), h = c * Math.sin(th);
    return { V: [[dx, 0], [dx + b, 0], [b, h], [0, h]], d: [1, 2, 0], m: Math.random() < .5 ? [[0, 'par', 1], [2, 'par', 1], [1, 'par', 2], [3, 'par', 2]] : [[0, 'tick', 1], [2, 'tick', 1], [1, 'tick', 2], [3, 'tick', 2]] }; }
  if (t === 'rhombus') { const s = rnd(88, 105), dx = s * Math.cos(th), h = s * Math.sin(th); return { V: [[dx, 0], [dx + s, 0], [s, h], [0, h]], d: [1, 2, 1], m: [[0, 'tick', 1], [1, 'tick', 1], [2, 'tick', 1], [3, 'tick', 1]] }; }
  if (t === 'trap') { const tp = rnd(80, 110), b = tp + rnd(50, 80), h = rnd(70, 90);
    return Math.random() < .5 ? { V: [[(b - tp) / 2, 0], [(b - tp) / 2 + tp, 0], [b, h], [0, h]], m: [[0, 'par', 1], [2, 'par', 1], [1, 'tick', 1], [3, 'tick', 1]] }
      : { V: [[0, 0], [tp, 0], [b, h], [0, h]], m: [[0, 'par', 1], [2, 'par', 1], [0, 'rt'], [3, 'rt']] }; }
  const p = rnd(60, 80), r = p + rnd(30, 45), q = rnd(58, 78);   /* kite */
  return { V: [[0, 0], [q, p], [0, p + r], [-q, p]], d: [0, 1, 1], m: [[0, 'tick', 1], [3, 'tick', 1], [1, 'tick', 2], [2, 'tick', 2], [1, 'arc', 1], [3, 'arc', 1]] };
}
function drawShape(t, o = {}) {
  const { V, m, d: DG } = shape(t), ang = rad((o.rot !== undefined ? o.rot : (Math.random() < .3 ? 90 : 0) + rnd(-32, 32)));
  const cx = V.reduce((a, p) => a + p[0], 0) / 4, cy = V.reduce((a, p) => a + p[1], 0) / 4;
  let P = V.map(([x, y]) => { const dx = x - cx, dy = y - cy; return [dx * Math.cos(ang) - dy * Math.sin(ang), dx * Math.sin(ang) + dy * Math.cos(ang)]; });
  const xs = P.map(p => p[0]), ys = P.map(p => p[1]), w = Math.max(...xs) - Math.min(...xs), h = Math.max(...ys) - Math.min(...ys), k = Math.min(300 / w, 185 / h, o.big ? 2.3 : 1.5), mx = (Math.max(...xs) + Math.min(...xs)) / 2, my = (Math.max(...ys) + Math.min(...ys)) / 2;
  P = P.map(([x, y]) => [200 + (x - mx) * k, 125 + (y - my) * k]);
  let g = `<polygon points="${P.map(p => f1(p[0]) + ',' + f1(p[1])).join(' ')}" fill="#e6f0ff" stroke="#3b4468" stroke-width="3.4" stroke-linejoin="round"/>`;
  const C = '#e0743a', unit = (a, b) => { const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1; return [dx / l, dy / l]; };
  if (o.diag && DG) {   /* เส้นทแยงมุม: ขีดที่ครึ่งของเส้น = แบ่งครึ่งกัน, สี่เหลี่ยมเล็ก = ตั้งฉากกัน */
    const [a0, a1, a2, a3] = P, den = (a0[0] - a2[0]) * (a1[1] - a3[1]) - (a0[1] - a2[1]) * (a1[0] - a3[0]);
    const tt = ((a0[0] - a1[0]) * (a1[1] - a3[1]) - (a0[1] - a1[1]) * (a1[0] - a3[0])) / den, O = [a0[0] + (a2[0] - a0[0]) * tt, a0[1] + (a2[1] - a0[1]) * tt];
    g += `<line x1="${f1(a0[0])}" y1="${f1(a0[1])}" x2="${f1(a2[0])}" y2="${f1(a2[1])}" stroke="#3b4468" stroke-width="2.6"/><line x1="${f1(a1[0])}" y1="${f1(a1[1])}" x2="${f1(a3[0])}" y2="${f1(a3[1])}" stroke="#3b4468" stroke-width="2.6"/>`;
    [[a0, DG[0]], [a2, DG[0]], [a1, DG[1]], [a3, DG[1]]].forEach(([E, n]) => { if (!n) return; const M = [(O[0] + E[0]) / 2, (O[1] + E[1]) / 2], u = unit(O, E), nr = [-u[1], u[0]];
      for (let j = 0; j < n; j++) { const off = (j - (n - 1) / 2) * 9, c = [M[0] + u[0] * off, M[1] + u[1] * off]; g += `<line x1="${f1(c[0] - nr[0] * 7)}" y1="${f1(c[1] - nr[1] * 7)}" x2="${f1(c[0] + nr[0] * 7)}" y2="${f1(c[1] + nr[1] * 7)}" stroke="${C}" stroke-width="3" stroke-linecap="round"/>`; } });
    if (DG[2]) { const u1 = unit(O, a0), u2 = unit(O, a1), s = 13; g += `<polyline points="${f1(O[0] + u1[0] * s)},${f1(O[1] + u1[1] * s)} ${f1(O[0] + (u1[0] + u2[0]) * s)},${f1(O[1] + (u1[1] + u2[1]) * s)} ${f1(O[0] + u2[0] * s)},${f1(O[1] + u2[1] * s)}" fill="none" stroke="${C}" stroke-width="3"/>`; }
  } else if (o.diag) { /* คางหมู: ไม่มีสมบัติเส้นทแยงมุม */ }
  (o.diag ? [] : m).forEach(([i, kind, n]) => {
    if (kind === 'tick' || kind === 'par') {
      const A = P[i], B = P[(i + 1) % 4], M = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2], d = unit(A, B), nr = [-d[1], d[0]];
      for (let j = 0; j < n; j++) { const off = (j - (n - 1) / 2) * 12, c = [M[0] + d[0] * off, M[1] + d[1] * off];
        g += kind === 'tick' ? `<line x1="${f1(c[0] - nr[0] * 8)}" y1="${f1(c[1] - nr[1] * 8)}" x2="${f1(c[0] + nr[0] * 8)}" y2="${f1(c[1] + nr[1] * 8)}" stroke="${C}" stroke-width="3" stroke-linecap="round"/>`
          : `<polyline points="${f1(c[0] - d[0] * 8 + nr[0] * 8)},${f1(c[1] - d[1] * 8 + nr[1] * 8)} ${f1(c[0] + d[0] * 4)},${f1(c[1] + d[1] * 4)} ${f1(c[0] - d[0] * 8 - nr[0] * 8)},${f1(c[1] - d[1] * 8 - nr[1] * 8)}" fill="none" stroke="${C}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`; }
    } else {
      const Pv = P[i], u1 = unit(Pv, P[(i + 3) % 4]), u2 = unit(Pv, P[(i + 1) % 4]);
      if (kind === 'rt') { const s = 15; g += `<polyline points="${f1(Pv[0] + u1[0] * s)},${f1(Pv[1] + u1[1] * s)} ${f1(Pv[0] + (u1[0] + u2[0]) * s)},${f1(Pv[1] + (u1[1] + u2[1]) * s)} ${f1(Pv[0] + u2[0] * s)},${f1(Pv[1] + u2[1] * s)}" fill="none" stroke="${C}" stroke-width="3"/>`; }
      else { const r = 26, sw = (u1[0] * u2[1] - u1[1] * u2[0]) > 0 ? 1 : 0; g += `<path d="M${f1(Pv[0] + u1[0] * r)} ${f1(Pv[1] + u1[1] * r)}A${r} ${r} 0 0 ${sw} ${f1(Pv[0] + u2[0] * r)} ${f1(Pv[1] + u2[1] * r)}" fill="none" stroke="${C}" stroke-width="3"/>`; }
    }
  });
  return `<svg viewBox="0 0 400 250"><rect x="1" y="1" width="398" height="248" rx="14" fill="#fbfaff" stroke="#e3dcf3" stroke-width="2"/>${g}</svg>`;
}
const exVis = (t, diag) => `<div class="exfig">${drawShape(t, { rot: 0, big: true, diag: !!diag && t !== 'trap' })}</div>`;
const card = (big, h) => `<div class="card"><div class="big">${big}</div>${h}</div>`;
const lines = a => a.join('<br>');

/* ---------- โจทย์ ---------- */
function nameQ() {
  const t = pick(KEYS), bad = shuf(KEYS.filter(k => k !== t && !(GEN[t] || []).includes(k))).slice(0, 3), opts = shuf([t, ...bad]);
  return { kind: 'choice', time: 25, vis: drawShape(t), text: 'รูปสี่เหลี่ยมนี้คือรูปอะไร?<small>ดูเครื่องหมายในรูป</small>', choices: opts.map(k => NAME[k]), correct: opts.indexOf(t), aclass: 'two sm',
    exp: { vis: exVis(t), steps: [...WHY[t], `จึงเป็น <b>${NAME[t]}</b>`] } };
}
function tfQ() {
  const want = Math.random() < .5 ? 1 : 0; let t, k, g = 0;
  do { t = pick(KEYS); k = pick(Object.keys(ST)); } while (TR[t][k] !== want && ++g < 400);
  const ok = TR[t][k] === 1, ch = ['✔ จริง', '✘ ไม่จริง'];
  return { kind: 'choice', time: 20, vis: card('🔷', `<b>${NAME[t]}</b><br>${ST[k]}`), text: 'ข้อความนี้จริงหรือไม่?', choices: ch, correct: ok ? 0 : 1, aclass: 'two',
    exp: { vis: exVis(t, ['perp', 'deq', 'bis'].includes(k)), steps: [ok ? `✔ <b>จริง</b> — ${NAME[t]}${ST[k]}` : `✘ <b>ไม่จริง</b> — ${NAME[t]}ไม่ใช่แบบนี้: ${ST[k]}`, `สมบัติของ${NAME[t]}:<br>${lines(PROPS[t])}`] } };
}
function countQ() {
  if (Math.random() < .55) { const t = pick(KEYS), n = PAIRS[t], ch = ['0 คู่', '1 คู่', '2 คู่', '3 คู่'];
    return { kind: 'choice', time: 20, vis: card('📏', `${NAME[t]}<br>มีด้านขนานกันกี่คู่?`), text: '', choices: ch, correct: n, aclass: 'two',
      exp: { vis: exVis(t), steps: [`${NAME[t]} มีด้านขนานกัน <b>${n} คู่</b>`, `สมบัติของ${NAME[t]}:<br>${lines(PROPS[t])}`] } }; }
  const t = pick(['square', 'rect', 'para', 'rhombus', 'kite']), n = RIGHT[t], ch = ['0 มุม', '1 มุม', '2 มุม', '4 มุม'];
  return { kind: 'choice', time: 20, vis: card('📐', `${NAME[t]}<br>มีมุมฉากกี่มุม?`), text: '', choices: ch, correct: ch.findIndex(c => c.startsWith(n + ' ')), aclass: 'two',
    exp: { vis: exVis(t), steps: [`${NAME[t]} มีมุมฉาก <b>${n} มุม</b>`, `สมบัติของ${NAME[t]}:<br>${lines(PROPS[t])}`] } };
}
return { shape, build: t => t === 'name' ? nameQ() : t === 'tf' ? tfQ() : t === 'count' ? countQ() : null, drawShape, NAME, PROPS, KEYS };
})();
