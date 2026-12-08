/* พื้นที่รูปสี่เหลี่ยมด้านขนาน คางหมู และรูปประกอบ (ป.5) — โจทย์สร้างจาก seed จึงได้ชุดเดิมทุกครั้ง (ใช้กับชุดข้อสอบ) */
const Area = (() => {
const fmt = v => { let s = (Math.round(v * 100) / 100).toFixed(2); if (s.includes('.')) s = s.replace(/0+$/, '').replace(/\.$/, ''); return s; };
const r2 = v => Math.round(v * 100) / 100;
const mkR = seed => {
  let a = seed >>> 0;
  const nx = () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  return { nx, int: (x, y) => x + Math.floor(nx() * (y - x + 1)), pick: arr => arr[Math.floor(nx() * arr.length)],
    shuf: arr => { arr = arr.slice(); for (let i = arr.length - 1; i > 0; i--) { const j = Math.floor(nx() * (i + 1)); [arr[i], arr[j]] = [arr[j], arr[i]]; } return arr; } };
};
const C = { ink: '#3b4468', blue: '#bfe6f7', org: '#ffd6a8', pur: '#d8c8ff', pink: '#ffc2d9', grn: '#b8e8c8', hi: '#e0743a', rm: '#ffe6ec' };
const VW = 420, VH = 280;
const box = (w, h, mx = 66, my = 46) => { const s = Math.min((VW - 2 * mx) / w, (VH - 2 * my) / h), ox = (VW - w * s) / 2, oy = (VH - h * s) / 2; return { s, X: x => ox + x * s, Y: y => oy + y * s }; };
const svg = inner => `<svg viewBox="0 0 ${VW} ${VH}" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:100%">${inner}</svg>`;
const poly = (pts, fill, o = {}) => `<polygon points="${pts.map(p => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' ')}" fill="${fill}" stroke="${o.stroke || C.ink}" stroke-width="${o.sw || 3}" stroke-linejoin="round"${o.dash ? ` stroke-dasharray="${o.dash}"` : ''}/>`;
const tx = (x, y, t, a = 'middle', sz = 19, fill = C.ink) => `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" text-anchor="${a}" font-size="${sz}" font-weight="700" font-family="Kanit,Thonburi,sans-serif" fill="${fill}" stroke="#fff" stroke-width="4" paint-order="stroke" dominant-baseline="middle">${t}</text>`;
const dash = (x1, y1, x2, y2, col = C.ink) => `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${col}" stroke-width="2.5" stroke-dasharray="6 5"/>`;
const rt = (px, py, dx, dy, z = 11) => `<path d="M${px + dx * z},${py} L${px + dx * z},${py + dy * z} L${px},${py + dy * z}" fill="none" stroke="${C.ink}" stroke-width="2"/>`;
const D = { C, VW, VH, box, svg, poly, tx, dash, rt, fmt };
const U = R => R.pick(['ซม.', 'ซม.', 'ม.', 'วา']);
const L = (v, u) => fmt(v) + ' ' + u;
const B = t => `<b>${t}</b>`;
const TRI = [[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10], [5, 12, 13], [12, 5, 13], [9, 12, 15], [6, 8, 10]];   /* [สูง, เลื่อน, ด้านเอียง] */

const G = {
  par: { name: 'สี่เหลี่ยมด้านขนาน', basic: true,
    rand(R) { const t = R.pick(TRI), k = R.pick([1, 1, 2, 0.5]), kk = t[0] * k > 12 ? 1 : k; const h = t[0] * kk, o = t[1] * kk, s = t[2] * kk; return { b: Math.max(R.int(5, 14), Math.ceil(o) + 2), h, o, s, u: U(R) }; },
    make(P) { const { b, h, o, s, u } = P, ans = r2(b * h);
      const f = sol => { const m = box(o + b, h), X = m.X, Y = m.Y; return svg(
        poly([[X(0), Y(h)], [X(b), Y(h)], [X(o + b), Y(0)], [X(o), Y(0)]], C.blue) + dash(X(o), Y(0), X(o), Y(h), sol ? C.hi : C.ink) + rt(X(o), Y(h), 1, -1) +
        tx(X(b / 2), Y(h) + 22, L(b, u)) + tx(X(o) + 8, Y(h / 2), L(h, u), 'start') + tx(X(o / 2) - 10, Y(h / 2), L(s, u), 'end')); };
      return { svg: f, ask: 'พื้นที่ของรูปนี้เท่าไร', ans, u, bad: [b * s, b * h / 2, (b + h) * 2, o * h, b * h + s],
        steps: [`ฐาน = ${B(L(b, u))} ความสูง = ${B(L(h, u))} (เส้นประที่ตั้งฉากกับฐาน)`, `ด้านเอียง ${L(s, u)} ไม่ใช้หาพื้นที่`, `พื้นที่ = ฐาน × สูง = ${fmt(b)} × ${fmt(h)}`, `= ${B(fmt(ans) + ' ตร.' + u)}`] }; } },

  trap: { name: 'คางหมู', basic: true,
    rand(R) { const t = R.pick(TRI.filter(x => x[0] <= 12)), a = R.int(3, 8), r = R.int(0, 5), h = t[0] * R.pick([1, 1, 0.5]); const k = h / t[0]; return { a, b: a + t[1] * k + r, h, o: t[1] * k, s: t[2] * k, u: U(R) }; },
    make(P) { const { a, b, h, o, s, u } = P, ans = r2((a + b) * h / 2);
      const f = sol => { const m = box(b, h), X = m.X, Y = m.Y; return svg(
        poly([[X(0), Y(h)], [X(b), Y(h)], [X(o + a), Y(0)], [X(o), Y(0)]], C.org) + dash(X(o), Y(0), X(o), Y(h), sol ? C.hi : C.ink) + rt(X(o), Y(h), 1, -1) +
        tx(X(o + a / 2), Y(0) - 18, L(a, u)) + tx(X(b / 2), Y(h) + 22, L(b, u)) + tx(X(o) + 8, Y(h / 2), L(h, u), 'start') + tx(X(o / 2) - 10, Y(h / 2), L(s, u), 'end')); };
      return { svg: f, ask: 'พื้นที่ของรูปนี้เท่าไร', ans, u, bad: [(a + b) * h, a * b, (a + b) * h / 2 + s, a * h / 2 + b * h / 2 + h, b * h / 2],
        steps: [`ด้านคู่ขนานคือด้านบน ${B(L(a, u))} กับด้านล่าง ${B(L(b, u))}`, `ความสูง = ${B(L(h, u))} (ด้านเอียง ${L(s, u)} ไม่ใช้)`, `พื้นที่ = ½ × (${fmt(a)} + ${fmt(b)}) × ${fmt(h)}`, `= ½ × ${fmt(a + b)} × ${fmt(h)} = ${B(fmt(ans) + ' ตร.' + u)}`] }; } },

  rtrap: { name: 'คางหมูมุมฉาก', basic: true,
    rand(R) { const p = R.int(2, 6); return { p, q: p + R.int(1, 5), w: R.int(2, 8), u: U(R) }; },
    make(P) { const { p, q, w, u } = P, ans = r2((p + q) * w / 2);
      const f = sol => { const m = box(w, q, 90, 46), X = m.X, Y = m.Y; return svg(
        poly([[X(0), Y(q)], [X(w), Y(q)], [X(w), Y(0)], [X(0), Y(q - p)]], C.pur) + rt(X(0), Y(q), 1, -1) + rt(X(w), Y(q), -1, -1) +
        (sol ? dash(X(0), Y(q - p), X(w), Y(q - p), C.hi) : '') +
        tx(X(0) - 8, Y(q - p / 2), L(p, u), 'end') + tx(X(w) + 8, Y(q / 2), L(q, u), 'start') + tx(X(w / 2), Y(q) + 22, L(w, u))); };
      return { svg: f, ask: 'พื้นที่ของรูปนี้เท่าไร', ans, u, bad: [(p + q) * w, p * q, p * w + q * w / 2, q * w, (p + q) * w / 2 + w],
        steps: [`ด้านคู่ขนานคือด้านตั้ง ${B(L(p, u))} กับ ${B(L(q, u))}`, `ความสูง (ระยะระหว่างด้านคู่ขนาน) = ${B(L(w, u))}`, `พื้นที่ = ½ × (${fmt(p)} + ${fmt(q)}) × ${fmt(w)}`, `= ½ × ${fmt(p + q)} × ${fmt(w)} = ${B(fmt(ans) + ' ตร.' + u)}`] }; } },

  lshape: { name: 'รูปตัวแอล (เติม-ลบ)',
    rand(R) { const W = R.int(6, 14), H = R.int(6, 12); return { W, H, w: R.int(2, W - 3), h: R.int(2, H - 3), u: U(R) }; },
    make(P) { const { W, H, w, h, u } = P, ans = r2(W * H - w * h);
      const f = sol => { const m = box(W, H, 70, 40), X = m.X, Y = m.Y; return svg(
        (sol ? poly([[X(W - w), Y(0)], [X(W), Y(0)], [X(W), Y(h)], [X(W - w), Y(h)]], C.rm, { dash: '7 5', stroke: C.hi, sw: 2.5 }) + (w * m.s > 54 ? tx(X(W - w / 2), Y(h / 2), 'ตัดออก', 'middle', 14, C.hi) : '') : '') +
        poly([[X(0), Y(0)], [X(W - w), Y(0)], [X(W - w), Y(h)], [X(W), Y(h)], [X(W), Y(H)], [X(0), Y(H)]], C.blue) +
        tx(X(W / 2), Y(H) + 22, L(W, u)) + tx(X(0) - 8, Y(H / 2), L(H, u), 'end') + tx(X(W - w / 2), Y(0) - 16, L(w, u)) + tx(X(W) + 8, Y(h / 2), L(h, u), 'start')); };
      return { svg: f, ask: 'พื้นที่ส่วนที่ระบายสีเท่าไร', ans, u, bad: [W * H, w * h, W * H + w * h, (W - w) * (H - h), (W - w) * H],
        steps: [`คิดแบบ <b>เติมแล้วลบ</b>: เติมมุมที่ขาดให้เป็นสี่เหลี่ยมผืนผ้าใหญ่`, `สี่เหลี่ยมใหญ่ = ${fmt(W)} × ${fmt(H)} = ${fmt(W * H)} ตร.${u}`, `ส่วนที่ตัดออก = ${fmt(w)} × ${fmt(h)} = ${fmt(w * h)} ตร.${u}`, `ส่วนที่ระบายสี = ${fmt(W * H)} − ${fmt(w * h)} = ${B(fmt(ans) + ' ตร.' + u)}`] }; } },

  house: { name: 'บ้าน (แบ่งแล้วบวก)',
    rand(R) { const W = R.pick([4, 6, 8, 10, 12]); return { W, H: R.int(3, 8), t: R.int(2, 6), u: U(R) }; },
    make(P) { const { W, H, t, u } = P, ans = r2(W * H + W * t / 2);
      const f = sol => { const m = box(W, t + H, 70, 40), X = m.X, Y = m.Y; return svg(
        poly([[X(0), Y(t)], [X(W), Y(t)], [X(W / 2), Y(0)]], C.org) + poly([[X(0), Y(t)], [X(W), Y(t)], [X(W), Y(t + H)], [X(0), Y(t + H)]], C.blue) +
        dash(X(W / 2), Y(0), X(W / 2), Y(t), C.ink) + rt(X(W / 2), Y(t), 1, -1, 9) + (sol ? dash(X(0), Y(t), X(W), Y(t), C.hi) : '') +
        tx(X(W * 0.75) + 10, Y(t / 2) + 2, L(t, u), 'start', 17) + tx(X(W / 2), Y(t + H) + 22, L(W, u)) + tx(X(W) + 8, Y(t + H / 2), L(H, u), 'start')); };
      return { svg: f, ask: 'พื้นที่ของรูปนี้เท่าไร', ans, u, bad: [W * H, W * H + W * t, W * (H + t) / 2, W * t / 2, W * H - W * t / 2],
        steps: [`คิดแบบ <b>แบ่งแล้วบวก</b>: แบ่งเป็นสามเหลี่ยม (หลังคา) กับสี่เหลี่ยมผืนผ้า`, `สี่เหลี่ยมผืนผ้า = ${fmt(W)} × ${fmt(H)} = ${fmt(W * H)} ตร.${u}`, `สามเหลี่ยม = ½ × ${fmt(W)} × ${fmt(t)} = ${fmt(W * t / 2)} ตร.${u}`, `รวม = ${fmt(W * H)} + ${fmt(W * t / 2)} = ${B(fmt(ans) + ' ตร.' + u)}`] }; } },

  rect_tri: { name: 'สี่เหลี่ยมเจาะสามเหลี่ยม',
    rand(R) { const W = R.int(6, 14); return { W, H: R.int(4, 10), b: R.int(2, W - 2), u: U(R) }; },
    make(P) { const { W, H, b, u } = P, ans = r2(W * H - b * H / 2), xl = (W - b) / 2;
      const f = sol => { const m = box(W, H, 70, 46), X = m.X, Y = m.Y; return svg(
        poly([[X(0), Y(0)], [X(W), Y(0)], [X(W), Y(H)], [X(0), Y(H)]], C.blue) + poly([[X(xl), Y(H)], [X(xl + b), Y(H)], [X(W / 2), Y(0)]], '#fff', sol ? { dash: '7 5', stroke: C.hi, sw: 2.5 } : {}) +
        (sol ? dash(X(W / 2), Y(0), X(W / 2), Y(H), C.hi) + tx(X(W / 2), Y(H * 0.55), 'ตัดออก', 'middle', 15, C.hi) : '') +
        tx(X(W / 2), Y(0) - 16, L(W, u)) + tx(X(0) - 8, Y(H / 2), L(H, u), 'end') + tx(X(W / 2), Y(H) + 22, L(b, u))); };
      return { svg: f, ask: 'พื้นที่ส่วนที่ระบายสีเท่าไร', ans, u, bad: [W * H, b * H / 2, W * H - b * H, W * H / 2, (W - b) * H],
        steps: [`คิดแบบ <b>เติมแล้วลบ</b>: สี่เหลี่ยมผืนผ้าทั้งรูป ลบสามเหลี่ยมสีขาว`, `สี่เหลี่ยมผืนผ้า = ${fmt(W)} × ${fmt(H)} = ${fmt(W * H)} ตร.${u}`, `สามเหลี่ยม (ฐาน ${fmt(b)} สูง ${fmt(H)}) = ½ × ${fmt(b)} × ${fmt(H)} = ${fmt(b * H / 2)} ตร.${u}`, `ส่วนที่ระบายสี = ${fmt(W * H)} − ${fmt(b * H / 2)} = ${B(fmt(ans) + ' ตร.' + u)}`] }; } },

  band: { name: 'แถบเฉียง (สองสามเหลี่ยม)',
    rand(R) { return { c: R.int(2, 5), d: R.int(2, 8), H: R.int(3, 8), u: U(R) }; },
    make(P) { const { c, d, H, u } = P, W = c + d, ans = r2(d * H);
      const f = sol => { const m = box(W, H, 66, 46), X = m.X, Y = m.Y; return svg(
        poly([[X(0), Y(0)], [X(W), Y(0)], [X(W), Y(H)], [X(0), Y(H)]], '#fff') +
        poly([[X(0), Y(0)], [X(d), Y(0)], [X(0), Y(H)]], C.grn) + poly([[X(W), Y(0)], [X(W), Y(H)], [X(c), Y(H)]], C.grn) +
        rt(X(0), Y(H), 1, -1) + rt(X(W), Y(H), -1, -1) + tx(X(d + c / 2), Y(0) - 16, L(c, u)) + tx(X(c + d / 2), Y(H) + 22, L(d, u)) + tx(X(0) - 8, Y(H / 2), L(H, u), 'end')); };
      return { svg: f, ask: 'พื้นที่ส่วนที่ระบายสีเท่าไร', ans, u, bad: [W * H, c * H, d * H / 2, W * H / 2, (c + d) * H - c * d],
        steps: [`ส่วนที่ระบายสีเป็นสามเหลี่ยม 2 รูป ที่ใหญ่เท่ากัน`, `ฐานของแต่ละรูป = ${B(L(d, u))} สูง = ${B(L(H, u))}`, `สามเหลี่ยม 1 รูป = ½ × ${fmt(d)} × ${fmt(H)} = ${fmt(d * H / 2)} ตร.${u}`, `2 รูป = ${fmt(d * H / 2)} × 2 = ${B(fmt(ans) + ' ตร.' + u)}`] }; } },

  tiles: { name: 'สี่เหลี่ยมขนมเปียกปูน 3 รูป',
    rand(R) { const t = R.pick([[4, 3.46], [5, 4.33], [6, 5.2], [8, 6.93], [10, 8.66], [2, 1.73]]); return { s: t[0], h: t[1], u: U(R) }; },
    make(P) { const { s, h, u } = P, ans = r2(3 * s * h), hh = s * Math.sqrt(3) / 2;
      const f = sol => { const m = box(2 * s, 2 * hh, 70, 40), X = x => m.X(x + s), Y = y => m.Y(y + hh);
        const P0 = [s, 0], P1 = [s / 2, -hh], P2 = [-s / 2, -hh], P3 = [-s, 0], P4 = [-s / 2, hh], P5 = [s / 2, hh], Cc = [0, 0], T = p => [X(p[0]), Y(p[1])];
        return svg(poly([Cc, P0, P1, P2].map(T), C.blue) + poly([Cc, P2, P3, P4].map(T), C.org) + poly([Cc, P4, P5, P0].map(T), C.pur) +
          dash(X(s / 2), Y(-hh), X(s / 2), Y(0), sol ? C.hi : C.ink) + rt(X(s / 2), Y(0), 1, -1, 9) +
          tx(X(0), Y(-hh) - 16, L(s, u)) + tx(X(s / 2) + 6, Y(-hh / 2), L(h, u), 'start', 17)); };
      return { svg: f, ask: 'พื้นที่ของรูปนี้เท่าไร<small>(รูปเล็กเป็นสี่เหลี่ยมขนมเปียกปูนที่เท่ากันทุกรูป)</small>', ans, u, bad: [s * h, 2 * s * h, 3 * s * s, 6 * s * h, 3 * s * h / 2],
        steps: [`รูปนี้ประกอบด้วยสี่เหลี่ยมขนมเปียกปูนที่เท่ากัน ${B('3 รูป')}`, `รูปละ ฐาน ${B(L(s, u))} สูง ${B(L(h, u))}`, `1 รูป = ${fmt(s)} × ${fmt(h)} = ${fmt(s * h)} ตร.${u}`, `3 รูป = ${fmt(s * h)} × 3 = ${B(fmt(ans) + ' ตร.' + u)}`] }; } }
};
const BASIC = Object.keys(G).filter(k => G[k].basic), COMPOSE = Object.keys(G).filter(k => !G[k].basic);
const rand = (t, R) => G[t].rand(R), make = (t, P) => Object.assign({ type: t }, G[t].make(P));
function choices(R, ans, bad) {
  const set = [ans]; R.shuf(bad).map(r2).forEach(v => { if (v > 0 && !set.includes(v) && set.length < 4) set.push(v); });
  let g = 0; while (set.length < 4 && g++ < 50) { const v = r2(ans + (R.nx() < .5 ? -1 : 1) * R.int(1, 6) * (ans > 30 ? 2 : 1)); if (v > 0 && !set.includes(v)) set.push(v); }
  const arr = R.shuf(set); return { arr, correct: arr.indexOf(ans) };
}
function build(kind) {
  const R = mkR(Math.random() * 4294967296), type = kind === 'basic' ? R.pick(BASIC) : kind === 'compose' ? R.pick(COMPOSE) : R.pick(BASIC.concat(COMPOSE));
  const q = make(type, rand(type, R)), ch = choices(R, q.ans, q.bad);
  return { kind: 'choice', time: G[type].basic ? 50 : 80, vis: q.svg(false), text: q.ask, choices: ch.arr.map(v => fmt(v) + ' ตร.' + q.u), correct: ch.correct, aclass: 'two sm',
    exp: { vis: `<div class="exfig">${q.svg(true)}</div>`, steps: q.steps } };
}
/* ชุดข้อสอบ 5 ข้อ: ข้อ 1–2 พื้นฐาน ข้อ 3–5 รูปประกอบ (ชนิดไม่ซ้ำกันในชุด) — ชุดเลขเดิมได้โจทย์เดิมเสมอ */
function makeSet(n) {
  const R = mkR((n * 2654435761 + 12345) >>> 0), b = R.shuf(BASIC), c = R.shuf(COMPOSE);
  return [b[0], b[1], c[0], c[1], c[2]].map(t => ({ type: t, P: rand(t, R) }));
}
return { G, BASIC, COMPOSE, rand, make, choices, build, makeSet, fmt, mkR, D, NAME: Object.fromEntries(Object.keys(G).map(k => [k, G[k].name])) };
})();
