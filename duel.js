/* duel.js — โครงเกมแข่งกันบน iPad 2–4 คน (แบ่งจอ) ใช้ร่วมกันทุกเกมที่ลงท้าย _duel
   วิธีใช้ในหน้าเกม:  Duel.init({ title, icon, blurb, tiers:[[ชนิดโจทย์ง่าย],[กลาง],[ยาก]] })
   ชนิดโจทย์: of frac dec score whole disc pay | kind estimate calc(:line|right|tri|around|iso) | read(:R|:L) drag(:easy|:easyR) */
(function () {
'use strict';
const $ = (s, e = document) => e.querySelector(s);
const rnd = (a, b) => Math.floor(Math.random() * (b - a + 1)) + a;
const pick = a => a[Math.floor(Math.random() * a.length)];
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const rad = d => d * Math.PI / 180;
const fmt = v => v.toLocaleString('en-US');
const f1 = n => n.toFixed(1);

/* ---------- เสียง / กันท่าทางของ iPad ---------- */
let AC;
function beep(f, d, type = 'sine', v = .12, delay = 0) { try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); const t = AC.currentTime + delay, o = AC.createOscillator(), g = AC.createGain(); o.type = type; o.frequency.value = f; g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.001, t + d); o.connect(g); g.connect(AC.destination); o.start(t); o.stop(t + d); } catch (e) {} }
const sfx = { ok() { beep(660, .12, 'triangle'); beep(880, .2, 'triangle', .12, .1); }, bad() { beep(180, .25, 'sawtooth', .08); }, tap() { beep(520, .05, 'triangle', .06); }, tick() { beep(440, .08, 'square', .05); }, end() { [523, 659, 784, 1047].forEach((f, i) => beep(f, .25, 'triangle', .12, i * .12)); } };
document.addEventListener('pointerdown', () => { try { AC && AC.state === 'suspended' && AC.resume(); } catch (e) {} }, { passive: true });
document.addEventListener('gesturestart', e => e.preventDefault());
['gesturechange', 'gestureend'].forEach(ev => document.addEventListener(ev, e => e.preventDefault()));
document.addEventListener('touchstart', e => { if (e.touches.length > 1) e.preventDefault(); }, { passive: false });
document.addEventListener('contextmenu', e => e.preventDefault());
document.addEventListener('touchmove', e => { if (!e.target.closest('svg')) e.preventDefault(); }, { passive: false });

/* ---------- ไม้โปรแทรกเตอร์ (SVG) ---------- */
const PC = { cx: 200, cy: 210, R: 178, L: 182 };
const pt = (r, phi) => [PC.cx + r * Math.cos(rad(phi)), PC.cy - r * Math.sin(rad(phi))];
const PROT = (() => {
  let tL = '', tM = '', tS = '', lab = '';
  for (let d = 0; d <= 180; d++) {
    const len = d % 10 === 0 ? 16 : d % 5 === 0 ? 11 : 6;
    const [x1, y1] = pt(PC.R, d), [x2, y2] = pt(PC.R - len, d);
    const s = `M${f1(x1)} ${f1(y1)}L${f1(x2)} ${f1(y2)}`;
    if (d % 10 === 0) tL += s; else if (d % 5 === 0) tM += s; else tS += s;
    if (d % 10 === 0) {
      const [ox, oy] = pt(PC.R - 28, d), [ix, iy] = pt(PC.R - 46, d);
      lab += `<text class="so" x="${f1(ox)}" y="${f1(oy)}">${180 - d}</text><text class="si" x="${f1(ix)}" y="${f1(iy)}">${d}</text>`;
    }
  }
  const { cx, cy, R } = PC;
  return `<path d="M${cx - R - 6} ${cy + 18}V${cy}A${R + 6} ${R + 6} 0 0 1 ${cx + R + 6} ${cy}V${cy + 18}Z" fill="#dcecff" stroke="#7aa7e8" stroke-width="2"/>` +
    `<path d="${tS}" stroke="#5b6482" stroke-width=".8" fill="none"/><path d="${tM}" stroke="#5b6482" stroke-width="1.2" fill="none"/><path d="${tL}" stroke="#4b5272" stroke-width="1.6" fill="none"/>` +
    `<line x1="${cx - R - 6}" y1="${cy}" x2="${cx + R + 6}" y2="${cy}" stroke="#7aa7e8" stroke-width="1.5"/>` + lab +
    `<circle cx="${cx}" cy="${cy}" r="4" fill="#4b5272"/>`;
})();
function readSVG(ang, base) {
  const phi = base === 'R' ? ang : 180 - ang, bd = base === 'R' ? 0 : 180, sweep = base === 'R' ? 0 : 1;
  const [bx, by] = pt(PC.L, bd), [rx, ry] = pt(PC.L, phi), [ax, ay] = pt(24, bd), [ex, ey] = pt(24, phi);
  return `<svg viewBox="0 0 400 232">${PROT}<path d="M${f1(ax)} ${f1(ay)}A24 24 0 0 ${sweep} ${f1(ex)} ${f1(ey)}" fill="none" stroke="#ef7b93" stroke-width="3"/>` +
    `<line x1="${PC.cx}" y1="${PC.cy}" x2="${f1(bx)}" y2="${f1(by)}" stroke="#5b6482" stroke-width="4" stroke-linecap="round"/>` +
    `<line x1="${PC.cx}" y1="${PC.cy}" x2="${f1(rx)}" y2="${f1(ry)}" stroke="#ef7b93" stroke-width="4" stroke-linecap="round"/></svg>`;
}
function dragSVG(base) {
  const bd = base === 'R' ? 0 : 180, [bx, by] = pt(PC.L, bd), [rx, ry] = pt(PC.L, 90);
  return `<svg viewBox="0 0 400 232">${PROT}` +
    `<line x1="${PC.cx}" y1="${PC.cy}" x2="${f1(bx)}" y2="${f1(by)}" stroke="#5b6482" stroke-width="4" stroke-linecap="round"/>` +
    `<line class="ray" x1="${PC.cx}" y1="${PC.cy}" x2="${f1(rx)}" y2="${f1(ry)}" stroke="#ef7b93" stroke-width="4" stroke-linecap="round"/>` +
    `<circle class="hd" cx="${f1(rx)}" cy="${f1(ry)}" r="15" fill="#ef7b93" fill-opacity=".85" stroke="#fff" stroke-width="3"/></svg>`;
}
/* ---------- ฉากวางไม้โปรฯ อิสระ (ย้าย/หมุนไม้ได้) ---------- */
const PK = 0.58, PT = PROT.replace('fill="#dcecff"', 'fill="#dcecff" fill-opacity=".62"');
/* แปลงตำแหน่งนิ้ว -> พิกัด SVG โดยไม่พึ่ง getScreenCTM (Safari/iPad พลาดเมื่อแผงถูกหมุน 180°) */
function svgLoc(svg, e) {
  const r = svg.getBoundingClientRect(), vb = svg.viewBox.baseVal, flip = !!svg.closest('.side.flip');
  const sc = Math.min(r.width / vb.width, r.height / vb.height), ox = (r.width - vb.width * sc) / 2, oy = (r.height - vb.height * sc) / 2;
  let x = e.clientX - r.left, y = e.clientY - r.top; if (flip) { x = r.width - x; y = r.height - y; }
  return { x: (x - ox) / sc + vb.x, y: (y - oy) / sc + vb.y };
}
function placeSVG(ang) {
  const vx = rnd(150, 250), vy = rnd(105, 150), t1 = rnd(0, 359), dir = Math.random() < .5 ? 1 : -1, t2 = t1 + dir * ang, L = 118;
  const e = t => [f1(vx + L * Math.cos(rad(t))), f1(vy - L * Math.sin(rad(t)))];
  const [x1, y1] = e(t1), [x2, y2] = e(t2), a1 = e(t1).map(Number), r = 26;
  const p1 = [vx + r * Math.cos(rad(t1)), vy - r * Math.sin(rad(t1))], p2 = [vx + r * Math.cos(rad(t2)), vy - r * Math.sin(rad(t2))];
  const sweep = dir > 0 ? 0 : 1;
  return `<svg viewBox="0 0 400 262"><rect x="1" y="1" width="398" height="260" rx="14" fill="#fbfaff" stroke="#e3dcf3" stroke-width="2"/>` +
    `<line x1="${vx}" y1="${vy}" x2="${x1}" y2="${y1}" stroke="#5b6482" stroke-width="4" stroke-linecap="round"/>` +
    `<line x1="${vx}" y1="${vy}" x2="${x2}" y2="${y2}" stroke="#ef7b93" stroke-width="4" stroke-linecap="round"/>` +
    `<path d="M${f1(p1[0])} ${f1(p1[1])}A${r} ${r} 0 0 ${sweep} ${f1(p2[0])} ${f1(p2[1])}" fill="none" stroke="#ef7b93" stroke-width="3" stroke-dasharray="4 3"/>` +
    `<circle cx="${vx}" cy="${vy}" r="5" fill="#6f9be0"/>` +
    `<g class="pg"><g class="pb">${PT}</g><line class="ra" x1="${PC.cx}" y1="${PC.cy - PC.R - 8}" x2="${PC.cx}" y2="${PC.cy - PC.R - 30}" stroke="#b39ae3" stroke-width="4"/>` +
    `<circle class="rot" cx="${PC.cx}" cy="${PC.cy - PC.R - 42}" r="22" fill="#b39ae3" fill-opacity=".9" stroke="#fff" stroke-width="3"/><text x="${PC.cx}" y="${PC.cy - PC.R - 42}" text-anchor="middle" dominant-baseline="central" font-size="26" fill="#fff" style="pointer-events:none">↻</text></g></svg>`;
}
function initPlace(i) {
  const s = S[i], svg = $('svg', s.v), g = $('.pg', svg), K = PK; if (!svg) return;
  const st = { x: 62, y: 232, r: 0 }, W = 400, H = 262, P = new Map(); let tw = null;
  const set = () => g.setAttribute('transform', `translate(${f1(st.x)} ${f1(st.y)}) rotate(${f1(st.r)}) scale(${K}) translate(${-PC.cx} ${-PC.cy})`);
  const clamp = () => { st.x = Math.max(0, Math.min(W, st.x)); st.y = Math.max(0, Math.min(H, st.y)); };
  const mvs = () => [...P.values()].filter(p => p.mode === 'mv');
  const rebase = () => { tw = null; const m = mvs();
    if (m.length === 1) m[0].off = [st.x - m[0].q.x, st.y - m[0].q.y];
    else if (m.length >= 2) { const [a, b] = m; tw = { a0: Math.atan2(b.q.y - a.q.y, b.q.x - a.q.x), r0: st.r, mx: (a.q.x + b.q.x) / 2, my: (a.q.y + b.q.y) / 2, x0: st.x, y0: st.y }; } };
  set();
  /* หลายนิ้ว: นิ้วหนึ่งลากตัวไม้ + อีกนิ้วลากปุ่ม ↻ พร้อมกัน หรือสองนิ้วบนตัวไม้เพื่อย้ายและบิดหมุน */
  svg.addEventListener('pointerdown', e => {
    if (!G.roundOpen) return; const q = svgLoc(svg, e); let mode;
    if (e.target.closest('.rot')) mode = 'rot'; else if (e.target.closest('.pg')) mode = 'mv'; else return;
    P.set(e.pointerId, { mode, q, off: [0, 0] }); rebase();
    try { svg.setPointerCapture(e.pointerId); } catch (_) {} e.preventDefault();
  });
  svg.addEventListener('pointermove', e => {
    const p = P.get(e.pointerId); if (!p || !G.roundOpen) return; p.q = svgLoc(svg, e);
    if (p.mode === 'rot') st.r = Math.atan2(p.q.y - st.y, p.q.x - st.x) * 180 / Math.PI + 90;
    else if (tw) { const [a, b] = mvs(), an = Math.atan2(b.q.y - a.q.y, b.q.x - a.q.x);
      st.r = tw.r0 + (an - tw.a0) * 180 / Math.PI; st.x = tw.x0 + (a.q.x + b.q.x) / 2 - tw.mx; st.y = tw.y0 + (a.q.y + b.q.y) / 2 - tw.my; clamp(); }
    else { st.x = p.q.x + p.off[0]; st.y = p.q.y + p.off[1]; clamp(); }
    set();
  });
  const end = e => { if (P.delete(e.pointerId)) rebase(); }; svg.addEventListener('pointerup', end); svg.addEventListener('pointercancel', end);
}
/* ---------- เส้นขนาน + เส้นตัดขวาง (มุม 1–8) ---------- */
function transFig() {
  const th = pick([35, 40, 45, 50, 55, 60, 65, 70, 75, 80, 100, 105, 110, 115, 120, 125, 130, 135, 140, 145]);
  const H = Math.random() < .5, W = H ? 100 : 110, c = Math.cos(rad(th)), sn = Math.sin(rad(th)), du = W * c / sn, uc = H ? 200 : 125;
  const M = (u, w) => H ? [u, 65 + w] : [145 + w, u], D = (u, w) => H ? [u, w] : [w, u];
  const V = [M(uc - du / 2, 0), M(uc + du / 2, W)], COL = ['#6f9be0', '#ef7b93'];
  const regs = [];
  for (let v = 0; v < 2; v++) for (const sD of [1, -1]) for (const sW of [1, -1]) {
    const r1 = [sD, 0], r2 = [sW * c, sW * sn]; let b = [r1[0] + r2[0], r1[1] + r2[1]]; const bl = Math.hypot(b[0], b[1]); b = [b[0] / bl, b[1] / bl];
    regs.push({ v, r1, r2, b, interior: (v === 0 && sW === 1) || (v === 1 && sW === -1), side: Math.sign(c * b[1] - sn * b[0]), size: Math.round(Math.acos(sD * sW * c) * 180 / Math.PI) });
  }
  [0, 1].forEach(v => {
    const list = regs.filter(r => r.v === v); list.forEach(r => { const d = D(r.b[0], r.b[1]); r.ang = Math.atan2(d[1], d[0]); });
    list.sort((a, b) => a.ang - b.ang); const k = rnd(0, 3);
    list.forEach((r, i) => { r.n = v * 4 + ((i + k) % 4) + 1; });
  });
  let g = '';
  const arrow = (x, y, dx, dy) => { const l = Math.hypot(dx, dy); dx /= l; dy /= l; return `<polygon points="${f1(x)},${f1(y)} ${f1(x - 11 * dx + 5 * dy)},${f1(y - 11 * dy - 5 * dx)} ${f1(x - 11 * dx - 5 * dy)},${f1(y - 11 * dy + 5 * dx)}" fill="#4b5272"/>`; };
  const ul = H ? [30, 370] : [10, 240];
  [0, 1].forEach(v => { const a = M(ul[0], v * W), b = M(ul[1], v * W), d = D(1, 0);
    g += `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="#4b5272" stroke-width="3"/>` + arrow(a[0], a[1], -d[0], -d[1]) + arrow(b[0], b[1], d[0], d[1]); });
  const e = H ? 50 : 40, ta = M(V[0] && (uc - du / 2) - e * c, -e * sn), tb = M(uc + du / 2 + e * c, W + e * sn), td = D(c, sn);
  g += `<line x1="${f1(ta[0])}" y1="${f1(ta[1])}" x2="${f1(tb[0])}" y2="${f1(tb[1])}" stroke="#8fc9a9" stroke-width="3"/>` + arrow(ta[0], ta[1], -td[0], -td[1]) + arrow(tb[0], tb[1], td[0], td[1]);
  regs.forEach(r => {
    const p = V[r.v], d1 = D(r.r1[0], r.r1[1]), d2 = D(r.r2[0], r.r2[1]), db = D(r.b[0], r.b[1]), R = 19, L = 31;
    const a1 = [p[0] + R * d1[0], p[1] + R * d1[1]], a2 = [p[0] + R * d2[0], p[1] + R * d2[1]], sw = d1[0] * d2[1] - d1[1] * d2[0] > 0 ? 1 : 0;
    g += `<path d="M${f1(a1[0])} ${f1(a1[1])}A${R} ${R} 0 0 ${sw} ${f1(a2[0])} ${f1(a2[1])}" fill="none" stroke="${COL[r.v]}" stroke-width="2.5"/>` +
      `<text x="${f1(p[0] + L * db[0])}" y="${f1(p[1] + L * db[1])}" text-anchor="middle" dominant-baseline="central" font-size="19" font-weight="800" fill="${COL[r.v]}" style="paint-order:stroke;stroke:#fbfaff;stroke-width:3px">${r.n}</text>`;
  });
  g += V.map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="3.5" fill="#4b5272"/>`).join('');
  return { svg: `<svg viewBox="0 0 400 250"><rect x="1" y="1" width="398" height="248" rx="14" fill="#fbfaff" stroke="#e3dcf3" stroke-width="2"/>${g}</svg>`, regs };
}
const byN = (F, n) => F.regs.find(r => r.n === n);
function relOf(a, b) {
  if (a.v === b.v) return 'same';
  if (a.interior && b.interior) return a.side !== b.side ? 'altin' : 'coin';
  if (!a.interior && !b.interior && a.side !== b.side) return 'altout';
  return 'none';
}
const REL_TXT = { altin: 'มุมแย้งภายใน', altout: 'มุมแย้งภายนอก', coin: 'มุมภายในข้างเดียวกัน', none: 'ไม่ใช่ทั้งสามแบบ' };
function pairsOf(F, rel) { const out = []; F.regs.filter(r => r.v === 0).forEach(a => F.regs.filter(r => r.v === 1).forEach(b => { if (relOf(a, b) === rel) out.push([a, b]); })); return out; }
function transQ(kind) {
  const F = transFig(), two = (txt, ok, wrong, text) => { const arr = shuffle([ok, wrong]); return { kind: 'choice', time: 25, vis: F.svg, text, choices: arr, correct: arr.indexOf(ok), aclass: 'two' }; };
  if (kind === 'io') { const r = pick(F.regs); return two('', r.interior ? 'มุมภายใน' : 'มุมภายนอก', r.interior ? 'มุมภายนอก' : 'มุมภายใน', `มุม ${r.n} เป็นมุมภายในหรือมุมภายนอก?<small>มุมภายใน = อยู่ระหว่างเส้นขนานทั้งสอง</small>`); }
  if (kind === 'side') {
    const a = pick(F.regs); let b; do { b = pick(F.regs); } while (b === a);
    const same = a.side === b.side; return two('', same ? 'ข้างเดียวกัน' : 'คนละข้าง', same ? 'คนละข้าง' : 'ข้างเดียวกัน', `มุม ${a.n} กับมุม ${b.n}<br>อยู่ข้างเดียวกันหรือคนละข้างของเส้นตัดขวาง?`);
  }
  if (kind.slice(0, 4) === 'calc') {
    let a, b;
    if (kind === 'calc1') [a, b] = pick(pairsOf(F, pick(['altin', 'altout'])));
    else if (kind === 'calc2') [a, b] = pick(pairsOf(F, 'coin'));
    else do { a = pick(F.regs); b = pick(F.regs); } while (a === b);
    if (Math.random() < .5) [a, b] = [b, a];
    const x = a.size, y = b.size, pool = [180 - y, y === x ? 180 - x : x, y + 10, y - 10, y + 20, y - 20, 90 - (y % 90) + 10].filter(v => v > 0 && v < 180 && v !== y);
    const opts = [y]; shuffle([...new Set(pool)]).forEach(v => { if (opts.length < 4 && !opts.includes(v)) opts.push(v); });
    for (let k = 5; opts.length < 4; k += 5) if (!opts.includes(y + k) && y + k < 180) opts.push(y + k);
    const arr = shuffle(opts);
    return { kind: 'choice', time: 35, vis: F.svg, text: `มุม ${a.n} = ${x}°<br>มุม ${b.n} = กี่องศา?<small>เส้นสองเส้นนี้ขนานกัน</small>`, choices: arr.map(v => v + '°'), correct: arr.indexOf(y) };
  }
  if (kind === 'rel') {
    const rel = pick(['altin', 'altout', 'coin', 'none']), [a, b] = pick(pairsOf(F, rel)), order = shuffle(['altin', 'altout', 'coin', 'none']);
    return { kind: 'choice', time: 30, vis: F.svg, text: `มุม ${a.n} กับมุม ${b.n} เป็นมุมอะไร?`, choices: order.map(k => REL_TXT[k]), correct: order.indexOf(rel), aclass: 'sm' };
  }
  const rel = pick(['altin', 'altout', 'coin']), good = pick(pairsOf(F, rel)), bad = shuffle([].concat(...['altin', 'altout', 'coin', 'none'].filter(k => k !== rel).map(k => pairsOf(F, k)))).slice(0, 3);
  const list = shuffle([good, ...bad]), fm = p => `มุม ${p[0].n} กับ ${p[1].n}`;
  return { kind: 'choice', time: 30, vis: F.svg, text: `คู่ไหนเป็น${REL_TXT[rel]}?`, choices: list.map(fm), correct: list.indexOf(good), aclass: 'sm' };
}
function kindSVG(ang) {
  const cx = 200, cy = 170, L = 140, r = 44, rot = rnd(-20, 20), flip = Math.random() < .5;
  const ex = cx + L * Math.cos(rad(ang)), ey = cy - L * Math.sin(rad(ang));
  const ax = cx + r * Math.cos(rad(ang)), ay = cy - r * Math.sin(rad(ang));
  const mark = ang === 90 ? `<path d="M${cx + 28} ${cy}V${cy - 28}H${cx}" fill="none" stroke="#ef7b93" stroke-width="4"/>`
    : `<path d="M${cx + r} ${cy}A${r} ${r} 0 0 0 ${f1(ax)} ${f1(ay)}" fill="none" stroke="#ef7b93" stroke-width="4"/>`;
  return `<svg viewBox="0 0 400 235"><g transform="${flip ? 'translate(400 0) scale(-1 1) ' : ''}rotate(${rot} ${cx} ${cy})">` +
    `<line x1="${cx}" y1="${cy}" x2="${cx + L}" y2="${cy}" stroke="#4b5272" stroke-width="6" stroke-linecap="round"/>` +
    `<line x1="${cx}" y1="${cy}" x2="${f1(ex)}" y2="${f1(ey)}" stroke="#4b5272" stroke-width="6" stroke-linecap="round"/>${mark}` +
    `<circle cx="${cx}" cy="${cy}" r="7" fill="#6f9be0"/></g></svg>`;
}

/* ---------- สร้างโจทย์ ---------- */
function numChoices(ans, o = {}) {
  const min = o.min ?? 1, max = o.max ?? 1e9, step = o.step || 1;
  const ok = v => Number.isInteger(v) && v >= min && v <= max && v !== ans;
  const set = new Set([ans]); let n = 0;
  for (const c of shuffle(o.extra || [])) { if (n < 2 && ok(c) && !set.has(c)) { set.add(c); n++; } }
  let t = 0; while (set.size < 4 && t++ < 200) { const v = ans + pick([-3, -2, -1, 1, 2, 3]) * step; if (ok(v)) set.add(v); }
  let k = 4; while (set.size < 4 && k < 80) { [ans + k * step, ans - k * step].forEach(v => { if (set.size < 4 && ok(v)) set.add(v); }); k++; }
  return shuffle([...set]);
}
const stepFor = a => a >= 100 ? 10 : a >= 40 ? 5 : a >= 15 ? 2 : 1;
const card = h => `<div class="card">${h}</div>`;
const fr = (a, b) => `<span class="frac"><span>${a}</span><i></i><span>${b}</span></span>`;
function choiceQ(o) {
  const arr = numChoices(o.ans, o.opts || {});
  return { kind: 'choice', time: o.time, vis: o.vis, text: o.text || '', choices: arr.map(o.fmt || String), correct: arr.indexOf(o.ans) };
}
const MULT20 = [40, 60, 80, 100, 120, 140, 160, 200, 240, 300, 400];
const PRICES = [200, 300, 400, 500, 600, 800, 1000, 1200, 1500, 2000];
let EXP = null;
const pgrid = p => `<div class="pg" title="100 ช่อง">${Array.from({ length: 100 }, (_, i) => `<i class="${i < p ? 'on' : ''}" style="--d:${i * 14}ms"></i>`).join('')}</div>`;
const B = t => `<b>${t}</b>`;
function buildQ(type) { EXP = null; const q = buildQ0(type); if (q && EXP) q.exp = EXP; EXP = null; return q; }
function buildQ0(type) {
  if (G.cfg.build) { const cq = G.cfg.build(type); if (cq) return cq; }   /* เกมที่มีโจทย์เอง (เช่น ศึกอุบัติเหตุ) */
  const [t, arg] = type.split(':');
  switch (t) {
    case 'of': {
      const p = pick([5, 10, 20, 25, 30, 40, 50, 60, 75, 80]), n = pick(MULT20), a = n * p / 100;
      EXP = { vis: pgrid(p), steps: [`${p}% คือ ${fr(p, 100)}`, `${p}% ของ ${n} = ${fr(p, 100)} × ${n}`, `= ${p * n} ÷ 100 = ${B(a)}`] };
      return choiceQ({ time: 25, ans: a, vis: card(`<div class="big">💯</div>${p}% ของ ${n}<br>เท่ากับเท่าไร?`),
        opts: { extra: [n - a, a * 2, Math.round(n / p)], step: stepFor(a) } });
    }
    case 'score': {
      let tt, p, a; do { tt = pick([20, 40, 50, 100, 200]); p = pick([10, 20, 25, 30, 40, 50, 60, 75, 80, 90]); a = tt * p / 100; } while (!Number.isInteger(a));
      EXP = { vis: pgrid(p), steps: [`ร้อยละ = ${fr(a, tt)} × 100`, `= ${a * 100} ÷ ${tt}`, `= ${B(p + '%')}`] };
      return choiceQ({ time: 25, ans: p, vis: card(`<div class="big">📝</div>สอบได้ ${a} คะแนน<br>จากคะแนนเต็ม ${tt}<br>คิดเป็นร้อยละเท่าไร?`),
        opts: { extra: [100 - p], step: 5, min: 5, max: 95 }, fmt: v => v + '%' });
    }
    case 'frac': {
      const [a, b, p] = pick([[1, 2, 50], [1, 4, 25], [3, 4, 75], [1, 5, 20], [2, 5, 40], [3, 5, 60], [4, 5, 80], [1, 10, 10], [3, 10, 30], [7, 10, 70], [9, 10, 90], [1, 20, 5]]);
      EXP = { vis: pgrid(p), steps: [`ทำตัวส่วนให้เป็น 100 : ${b} × ${100 / b} = 100`, `${fr(a, b)} = ${fr(a * 100 / b, 100)}  (คูณทั้งบนและล่างด้วย ${100 / b})`, `${fr(a * 100 / b, 100)} คือ ${B(p + '%')}`] };
      return choiceQ({ time: 25, ans: p, vis: card(`<div class="big">🍰</div>${fr(a, b)} คิดเป็น<br>ร้อยละเท่าไร?`),
        opts: { step: 5, min: 5, max: 95 }, fmt: v => v + '%' });
    }
    case 'dec': {
      const p = pick([5, 7, 8, 9, 12, 15, 20, 25, 30, 35, 40, 45, 50, 60, 65, 70, 75, 80, 85, 90]);
      const d = p % 10 === 0 ? (p / 100).toFixed(1) : (p / 100).toFixed(2);
      EXP = { vis: pgrid(p), steps: [`ร้อยละ = นำ 100 ไปคูณ`, `${d} × 100 = ${p}`, `ดังนั้นคือ ${B(p + '%')}`] };
      return choiceQ({ time: 25, ans: p, vis: card(`<div class="big">🔢</div>ทศนิยม ${d}<br>คิดเป็นร้อยละเท่าไร?`),
        opts: { extra: [p * 10, Math.round(p / 10)], step: 5, min: 1, max: 99 }, fmt: v => v + '%' });
    }
    case 'whole': {
      const p = pick([10, 20, 25, 40, 50, 5]), n = pick(MULT20), a = n * p / 100;
      EXP = { vis: pgrid(p), steps: [`${p}% ของจำนวนนั้น = ${a}`, `1% = ${a} ÷ ${p} = ${parseFloat((a / p).toFixed(4))}`, `100% = ${parseFloat((a / p).toFixed(4))} × 100 = ${B(n)}`] };
      return choiceQ({ time: 35, ans: n, vis: card(`<div class="big">🧮</div>${p}% ของจำนวนหนึ่ง<br>เท่ากับ ${a}<br>จำนวนนั้นคือเท่าไร?`),
        opts: { extra: [a * 2, a * 10, a + p], step: stepFor(n) } });
    }
    case 'disc': {
      const p = pick([5, 10, 15, 20, 25, 30, 40, 50]), n = pick(PRICES), a = n * p / 100;
      EXP = { vis: pgrid(p), steps: [`ลด ${p}% คือ ${fr(p, 100)} ของราคา`, `${fr(p, 100)} × ${fmt(n)} = ${fmt(p * n)} ÷ 100`, `ลดไป ${B(fmt(a) + ' บาท')}`] };
      return choiceQ({ time: 35, ans: a, vis: card(`<div class="big">🏷️</div>ขนมราคา ${fmt(n)} บาท<br>ลดราคา ${p}%<br>ลดไปกี่บาท?`),
        opts: { extra: [n - a], step: stepFor(a) * (a >= 100 ? 5 : 1) }, fmt: v => fmt(v) });
    }
    case 'pay': {
      const p = pick([5, 10, 15, 20, 25, 30, 40, 50]), n = pick(PRICES), a = n * p / 100;
      EXP = { vis: pgrid(p), steps: [`ส่วนลด = ${fr(p, 100)} × ${fmt(n)} = ${fmt(a)} บาท`, `จ่ายจริง = ราคาเดิม − ส่วนลด`, `${fmt(n)} − ${fmt(a)} = ${B(fmt(n - a) + ' บาท')}`] };
      return choiceQ({ time: 35, ans: n - a, vis: card(`<div class="big">👕</div>เสื้อราคา ${fmt(n)} บาท<br>ลดราคา ${p}%<br>ต้องจ่ายกี่บาท?`),
        opts: { extra: [a], step: stepFor(a) * (a >= 100 ? 5 : 1) }, fmt: v => fmt(v) });
    }
    case 'kind': {
      const k = pick(['acute', 'acute', 'right', 'obtuse', 'obtuse', 'straight']);
      const ang = k === 'acute' ? rnd(15, 80) : k === 'right' ? 90 : k === 'obtuse' ? rnd(100, 165) : 180;
      return { kind: 'choice', time: 15, vis: kindSVG(ang), text: 'มุมนี้เป็นมุมชนิดใด?', choices: ['มุมแหลม', 'มุมฉาก', 'มุมป้าน', 'มุมตรง'], correct: ['acute', 'right', 'obtuse', 'straight'].indexOf(k) };
    }
    case 'estimate': {
      const ang = pick([20, 30, 45, 60, 75, 120, 135, 150]);
      return choiceQ({ time: 20, ans: ang, vis: kindSVG(ang), text: 'ประมาณกี่องศา?', opts: { step: 30, min: 10, max: 170 }, fmt: v => v + '°' });
    }
    case 'read': {
      const ang = pick([10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80, 85, 95, 100, 105, 110, 115, 120, 125, 130, 135, 140, 145, 150, 155, 160, 165, 170]);
      const base = arg || (Math.random() < .5 ? 'R' : 'L');
      return choiceQ({ time: 25, ans: ang, vis: readSVG(ang, base), text: 'มุมสีแดงกว้างกี่องศา?<small>เริ่มนับจากเส้นสีดำ (เส้นฐาน)</small>',
        opts: { extra: [180 - ang], step: 5, min: 5, max: 175 }, fmt: v => v + '°' });
    }
    case 'place': {
      const easy = arg === 'easy';
      const ang = pick(easy ? [30, 40, 50, 60, 70, 80, 100, 110, 120, 130, 140, 150] : [25, 35, 45, 55, 65, 75, 85, 95, 105, 115, 125, 135, 145, 155, 165]);
      const q = choiceQ({ time: 50, ans: ang, vis: placeSVG(ang), text: 'ย้ายและหมุนไม้โปรแทรกเตอร์ไปวัดมุมสีแดง แล้วตอบ<small>ลากตัวไม้เพื่อย้าย · ลากปุ่ม ↻ เพื่อหมุน · วางจุดกลางที่จุดยอดมุม</small>',
        opts: { extra: [180 - ang, ang + 10, ang - 10], step: 5, min: 5, max: 175 }, fmt: v => v + '°' });
      q.init = i => initPlace(i); return q;
    }
    case 'trans': return transQ(arg || pick(['io', 'side', 'rel', 'find', 'calc1', 'calc2', 'calc']));
    case 'drag': {
      const easy = arg && arg.includes('easy');
      const ang = pick(easy ? [30, 40, 50, 60, 70, 80, 100, 110, 120, 130, 140, 150] : [20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80, 100, 105, 110, 115, 120, 125, 130, 135, 140, 145, 150, 155, 160]);
      const base = arg && arg.includes('R') ? 'R' : Math.random() < .5 ? 'R' : 'L';
      return { kind: 'drag', time: 45, vis: dragSVG(base), base, target: ang,
        text: `ลากเส้นสีแดงให้ได้มุม ${ang}°<small>เส้นฐาน (สีดำ) อยู่ด้าน${base === 'R' ? 'ขวา' : 'ซ้าย'} · ลากเสร็จกด ตกลง</small>` };
    }
    case 'calc': {
      const k = arg || pick(['line', 'right', 'tri', 'around', 'iso']); let ans, text;
      if (k === 'line') { const a = pick([20, 30, 35, 40, 50, 55, 60, 65, 70, 75, 110, 120, 130, 140, 150]); ans = 180 - a; text = `เส้นตรงถูกแบ่งเป็น 2 มุม<br>มุมหนึ่งกว้าง ${a}°<br>อีกมุมกว้างกี่องศา?`; }
      else if (k === 'right') { const a = pick([15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75]); ans = 90 - a; text = `มุมฉากแบ่งเป็น 2 มุม<br>มุมหนึ่งกว้าง ${a}°<br>อีกมุมกว้างกี่องศา?`; }
      else if (k === 'tri') { let a, b; do { a = pick([30, 35, 40, 45, 50, 55, 60, 65, 70, 75]); b = pick([30, 35, 40, 45, 50, 55, 60, 65, 70, 75]); } while (a + b >= 150); ans = 180 - a - b; text = `สามเหลี่ยมมีมุม ${a}° และ ${b}°<br>มุมที่สามกว้างกี่องศา?`; }
      else if (k === 'around') { let a, b; do { a = pick([60, 80, 90, 100, 110, 120, 130, 140]); b = pick([60, 80, 90, 100, 110, 120, 130, 140]); ans = 360 - a - b; } while (ans < 30 || ans > 170); text = `มุมรอบจุดรวมกัน 360°<br>มีมุม ${a}° และ ${b}°<br>อีกมุมกว้างกี่องศา?`; }
      else { const top = pick([20, 30, 40, 50, 60, 80, 100, 120]); ans = (180 - top) / 2; text = `สามเหลี่ยมหน้าจั่ว มุมยอด ${top}°<br>มุมที่ฐานแต่ละมุมกว้างกี่องศา?`; }
      return choiceQ({ time: 30, ans, vis: card(`<div class="big">📐</div>${text}`), opts: { step: 5, min: 5, max: 175 }, fmt: v => v + '°' });
    }
  }
  throw new Error('unknown type ' + type);
}
function makePlan(n, tiers) {
  const out = [];
  for (let i = 0; i < n; i++) {
    const t = Math.min(tiers.length - 1, Math.floor(i / n * tiers.length)); const pool = tiers[t];
    let ty, tries = 0; do { ty = pick(pool); } while (pool.length > 1 && ty === out[i - 1] && tries++ < 10);
    out.push(ty);
  }
  return out;
}

/* ---------- ผู้เล่น / เลย์เอาต์ ---------- */
const COLORS = [{ k: 'blue', n: 'ฟ้า', d: '🔵' }, { k: 'green', n: 'เขียว', d: '🟢' }, { k: 'orange', n: 'ส้ม', d: '🟠' }, { k: 'purple', n: 'ม่วง', d: '🟣' }];
const LAYOUT = {
  1: [{ c: 0, pos: [1, 1], flip: false }],
  2: [{ c: 0, pos: [2, 1], flip: false }, { c: 2, pos: [1, 1], flip: true }],
  4: [{ c: 0, pos: [2, 1], flip: false }, { c: 1, pos: [2, 2], flip: false }, { c: 2, pos: [1, 2], flip: true }, { c: 3, pos: [1, 1], flip: true }]
};
const LOCK_MS = 2000, TOL = 3;
const G = { cfg: null, n: 2, rounds: 10, plan: [], idx: 0, score: [], q: null, roundOpen: false, tok: 0, tm: null, raf: 0, t0: 0, dur: 1, exam: false, wrongs: [], mode: 0, notimer: false, explain: false, waitNext: false };
let S = [], game, fill, mid, setupEl;

const ro = new ResizeObserver(es => es.forEach(e => sizePanel(e.target)));
function sizePanel(el) {
  const w = el.clientWidth, h = el.clientHeight; if (!w || !h) return;
  el.style.setProperty('--u', (Math.min(w, h) / 100).toFixed(3) + 'px');
  el.classList.toggle('wide', w / h > 2.1);
}

function loadCfg() { try { G.mode = +localStorage.getItem('duel_mode_' + G.cfg.title) || 0; if (!G.cfg.modes || G.mode >= G.cfg.modes.length) G.mode = 0; } catch (e) {}
  try { const c = JSON.parse(localStorage.getItem('duel_cfg')); if (c) { if ([1, 2, 4].includes(c.n)) G.n = c.n; if ([5, 10, 15, 20].includes(c.rounds)) G.rounds = c.rounds; G.exam = c.exam === true; G.notimer = c.notimer === true; G.explain = c.explain === true; } } catch (e) {} }
function saveCfg() { try { localStorage.setItem('duel_cfg', JSON.stringify({ n: G.n, rounds: G.rounds, exam: G.exam, notimer: G.notimer, explain: G.explain })); } catch (e) {} }

function init(cfg) {
  G.cfg = cfg; document.title = cfg.title; loadCfg();
  document.body.insertAdjacentHTML('beforeend', '<div id="game"></div><div id="mid"><div id="fill"></div></div><div id="setup"></div>');
  game = $('#game'); fill = $('#fill'); mid = $('#mid'); setupEl = $('#setup');
  setupEl.addEventListener('pointerdown', e => {
    const b = e.target.closest('[data-act]'); if (!b) return; sfx.tap();
    const a = b.dataset.act;
    if (a === 'n') { G.n = +b.dataset.v; if (G.n !== 1) G.exam = false; saveCfg(); showSetup(); }
    else if (a === 'm') { G.mode = +b.dataset.v; try { localStorage.setItem('duel_mode_' + G.cfg.title, G.mode); } catch (e) {} showSetup(); }
    else if (a === 'exam') { G.exam = b.dataset.v === '1'; saveCfg(); showSetup(); }
    else if (a === 'nt') { G.notimer = b.dataset.v === '1'; saveCfg(); showSetup(); }
    else if (a === 'ex') { G.explain = b.dataset.v === '1'; saveCfg(); showSetup(); }
    else if (a === 'r') { G.rounds = +b.dataset.v; saveCfg(); showSetup(); }
    else if (a === 'go') { e.preventDefault(); startGame(); }
  });
  showSetup();
}
function showSetup() {
  clearTimeout(G.tm); cancelAnimationFrame(G.raf); G.tok++; G.roundOpen = false; G.waitNext = false;
  game.innerHTML = ''; game.className = ''; S = []; mid.style.display = 'none'; document.body.classList.remove('multi');
  const chip = (act, v, label, on) => `<button class="chip ${on ? 'on' : ''}" data-act="${act}" data-v="${v}">${label}</button>`;
  setupEl.className = 'show';
  setupEl.innerHTML = `<div class="sbox">${G.cfg.adminUrl ? `<a class="adm" href="${G.cfg.adminUrl}">${G.cfg.adminLabel || '⚙ ตั้งค่า (ครู)'}</a>` : ''}${G.cfg.guideUrl ? `<a class="adm guide" href="${G.cfg.guideUrl}">${G.cfg.guideLabel || '📖 ดูสมบัติรูปสี่เหลี่ยม'}</a>` : ''}<div class="sico">${G.cfg.icon || '⚔️'}</div><h1>${G.cfg.title}</h1><p class="blurb">${G.cfg.blurb || ''}</p>
    ${G.cfg.modes ? `<h3>รูปแบบเกม</h3><div class="chips">${G.cfg.modes.map((m, k) => chip('m', k, m[0], G.mode === k)).join('')}</div>` : ''}
    <h3>จำนวนผู้เล่น</h3><div class="chips">${chip('n', 1, '1 คน (ฝึกเดี่ยว)', G.n === 1)}${chip('n', 2, '2 คน', G.n === 2)}${chip('n', 4, '4 คน', G.n === 4)}</div>
    ${G.n === 1 ? `<h3>โหมด</h3><div class="chips">${chip('exam', 0, 'ฝึกเล่น (ตอบผิดลองใหม่ได้)', !G.exam)}${chip('exam', 1, '📝 โหมดสอบ (ผิดข้ามข้อทันที)', G.exam)}</div>` : ''}
    <h3>เวลา</h3><div class="chips">${chip('nt', 0, '⏱ จับเวลา', !G.notimer)}${chip('nt', 1, '♾ ไม่จับเวลา', G.notimer)}</div>
    ${G.cfg.explain ? `<h3>เฉลย</h3><div class="chips">${chip('ex', 0, 'ไม่มีเฉลย', !G.explain)}${chip('ex', 1, '💡 โหมดเฉลย (ดูวิธีทำทุกข้อ)', G.explain)}</div>` : ''}
    <h3>จำนวนข้อ</h3><div class="chips">${[5, 10, 15, 20].map(r => chip('r', r, r + ' ข้อ', G.rounds === r)).join('')}</div>
    <button class="go" data-act="go">▶ เริ่มแข่ง!</button>
    <a class="back" href="index.html">‹ เลือกเกมอื่น</a></div>`;
}

/* ---------- แผงผู้เล่น ---------- */
function buildPanels() {
  document.body.classList.toggle('solo', G.n === 1); document.body.classList.toggle('multi', G.n > 1); document.body.classList.toggle('notimer', G.notimer); game.innerHTML = ''; game.className = 'p' + G.n; mid.style.display = 'flex';
  S = LAYOUT[G.n].map((L, i) => {
    const el = document.createElement('section');
    el.className = 'side c-' + COLORS[L.c].k + (L.flip ? ' flip' : '');
    el.style.gridRow = L.pos[0]; el.style.gridColumn = L.pos[1];
    el.innerHTML = '<header class="hud"><span class="badge me"></span><span class="lv"></span><span class="opp"></span><button class="skip">ข้ามข้อ ⏭</button></header><div class="q"></div><div class="v"></div><div class="a"></div><div class="toast"></div><div class="ov"></div>';
    game.appendChild(el);
    const s = { i, el, meta: COLORS[L.c], me: $('.me', el), lv: $('.lv', el), opp: $('.opp', el), q: $('.q', el), v: $('.v', el), a: $('.a', el), toastEl: $('.toast', el), ov: $('.ov', el), phi: 90, tt: 0 };
    s.ov.addEventListener('pointerdown', e => { const b = e.target.closest('[data-act]'); if (!b) return; if (b.dataset.act === 'again') { e.preventDefault(); sfx.tap(); showSetup(); } else if (b.dataset.act === 'next' && G.waitNext) { e.preventDefault(); sfx.tap(); G.waitNext = false; hideOv(); afterRound(); } });
    $('.skip', el).addEventListener('pointerdown', e => { e.preventDefault(); skipRound(); });
    sizePanel(el); ro.observe(el);
    return s;
  });
}
function hud() {
  S.forEach((s, i) => {
    s.me.textContent = `${s.meta.d} ${s.meta.n} ${G.score[i]}`;
    s.opp.textContent = S.filter((_, j) => j !== i).map(o => `${o.meta.d}${G.score[o.i]}`).join(' ');
    s.lv.textContent = `${G.exam ? '📝 ' : ''}ข้อ ${Math.min(G.idx + 1, G.rounds)}/${G.rounds}${G.exam ? ' · ✘' + G.wrongs.length : ''}`;
  });
}
function toast(i, msg, cls, ms = 1600) { const s = S[i]; clearTimeout(s.tt); s.toastEl.textContent = msg; s.toastEl.className = 'toast show ' + cls; s.tt = setTimeout(() => s.toastEl.classList.remove('show'), ms); }
function showOv(i, html) { S[i].ov.innerHTML = html; S[i].ov.classList.add('show'); }
function hideOv() { S.forEach(s => { s.ov.classList.remove('show'); s.ov.classList.remove('exp'); }); }

/* ---------- ดำเนินเกม ---------- */
function startGame() {
  G.plan = makePlan(G.rounds, G.cfg.modes ? G.cfg.modes[G.mode][1] : G.cfg.tiers); G.score = Array(G.n).fill(0); G.wrongs = []; G.idx = 0; G.tok++;
  setupEl.className = ''; buildPanels(); hud();
  fill.style.width = '100%'; fill.style.background = '#ffd77a';
  const steps = ['3', '2', '1', 'ลุย!']; let k = 0; const tok = G.tok;
  const tick = () => {
    if (tok !== G.tok) return;
    if (k >= steps.length) { hideOv(); startRound(); return; }
    S.forEach((s, i) => showOv(i, `<div class="cd">${steps[k]}</div>`)); sfx.tick(); k++; G.tm = setTimeout(tick, k === steps.length ? 600 : 800);
  };
  tick();
}
function startRound() {
  G.tok++; G.q = buildQ(G.plan[G.idx]); G.roundOpen = true; hud();
  S.forEach((s, i) => renderSide(i)); startTimer(G.q.time);
}
function renderSide(i) {
  const s = S[i], q = G.q;
  s.toastEl.classList.remove('show');
  s.el.classList.toggle('nq', !q.text);
  s.v.innerHTML = q.vis; s.q.innerHTML = q.text;
  s.a.className = 'a' + (q.kind === 'drag' ? ' one' : '') + (q.aclass ? ' ' + q.aclass : ''); s.a.innerHTML = '';
  if (q.kind === 'choice') {
    if (q.init) q.init(i);
    q.choices.forEach((c, idx) => { const b = document.createElement('button'); b.textContent = c; b.addEventListener('pointerdown', e => { e.preventDefault(); answer(i, idx, b); }); s.a.appendChild(b); });
  } else {
    const b = document.createElement('button'); b.textContent = '✔ ตกลง'; b.addEventListener('pointerdown', e => { e.preventDefault(); submitDrag(i); }); s.a.appendChild(b);
    initDrag(i);
  }
}
function startTimer(sec) {
  cancelAnimationFrame(G.raf);
  if (G.notimer) { fill.style.width = '100%'; fill.style.background = '#c9d6f5'; return; } G.t0 = performance.now(); G.dur = sec * 1000;
  const f = () => { const r = Math.max(0, 1 - (performance.now() - G.t0) / G.dur); fill.style.width = (r * 100) + '%'; fill.style.background = r < .25 ? '#f08a8a' : r < .5 ? '#f5b184' : '#ffd77a';
    if (r <= 0) { timeUp(); return; } G.raf = requestAnimationFrame(f); };
  G.raf = requestAnimationFrame(f);
}
function lockSide(i) { const s = S[i], tok = G.tok; s.a.classList.add('lock'); setTimeout(() => { if (tok === G.tok && G.roundOpen) s.a.classList.remove('lock'); }, LOCK_MS); }
function answer(i, idx, btn) {
  if (!G.roundOpen || S[i].a.classList.contains('lock')) return;
  if (idx === G.q.correct) return win(i);
  if (G.exam) return examWrong('ผิด');
  btn.classList.add('bad'); btn.disabled = true; sfx.bad(); lockSide(i); toast(i, 'ยังไม่ถูก รอ 2 วินาที', 'badc', LOCK_MS - 200);
}
function measured(i) { return G.q.base === 'R' ? S[i].phi : 180 - S[i].phi; }
function submitDrag(i) {
  if (!G.roundOpen || S[i].a.classList.contains('lock')) return;
  const diff = Math.abs(measured(i) - G.q.target);
  if (diff <= TOL) return win(i);
  if (G.exam) return examWrong('ผิด');
  sfx.bad(); lockSide(i); toast(i, diff <= 10 ? 'ใกล้แล้ว! ลองอีกที' : 'ยังไม่ใช่ ลองใหม่', 'badc', LOCK_MS - 200);
}
function win(i) {
  G.roundOpen = false; cancelAnimationFrame(G.raf); G.score[i]++; sfx.ok(); hud(); reveal();
  S.forEach((s, j) => j === i ? toast(j, 'ถูกต้อง! +1 ⭐', 'good', 1900) : toast(j, G.n === 2 ? 'เพื่อนตอบถูกก่อน' : `${S[i].meta.n}ตอบถูกก่อน`, 'info', 1900));
  later(2100);
}
/* โหมดสอบ: ตอบผิด/หมดเวลา = นับเป็นข้อผิด แล้วเปลี่ยนข้อทันที (ไม่ให้ตอบใหม่) */
function examWrong(msg) {
  G.roundOpen = false; cancelAnimationFrame(G.raf); G.wrongs.push(G.idx + 1); sfx.bad(); hud(); reveal();
  toast(0, msg + ' → ข้อถัดไป', 'badc', 1200); later(1300);
}
function timeUp() {
  if (G.exam && G.roundOpen) return examWrong('หมดเวลา');
  if (!G.roundOpen) return; G.roundOpen = false; sfx.bad(); reveal();
  S.forEach((s, j) => toast(j, 'หมดเวลา!', 'info', 2200)); later(2400);
}
function reveal() {
  const q = G.q;
  S.forEach(s => {
    s.a.classList.add('lock');
    if (q.kind === 'choice') { const b = s.a.children[q.correct]; if (b) { b.classList.remove('bad'); b.disabled = false; b.classList.add('ok'); } }
    else {
      const svg = $('svg', s.v); if (!svg) return;
      const [x, y] = pt(PC.L, q.base === 'R' ? q.target : 180 - q.target);
      svg.insertAdjacentHTML('beforeend', `<line x1="${PC.cx}" y1="${PC.cy}" x2="${f1(x)}" y2="${f1(y)}" stroke="#6fc79a" stroke-width="5" stroke-linecap="round"/><text x="200" y="228" text-anchor="middle" font-size="20" font-weight="800" fill="#6fc79a">คำตอบ ${q.target}°</text>`);
    }
  });
}
function later(ms) { clearTimeout(G.tm); const q = G.q, ex = G.explain && q && q.exp; G.tm = setTimeout(() => { if (ex) showExp(q); else afterRound(); }, ex ? Math.min(ms, 1100) : ms); }
function showExp(q) {
  G.waitNext = true; const n = q.exp.steps.length;
  const html = `<h1>💡 วิธีทำ</h1><div class="ex">${q.exp.vis || ''}<ol class="st">${q.exp.steps.map((t, k) => `<li style="--k:${k}">${t}</li>`).join('')}</ol></div><button data-act="next" style="--k:${n}">ข้อถัดไป ›</button>`;
  S.forEach((s, i) => { showOv(i, html); s.ov.classList.add('exp'); });
}
function skipRound() {
  if (!G.roundOpen) return; if (G.exam) return examWrong('ข้าม');
  G.roundOpen = false; cancelAnimationFrame(G.raf); reveal(); S.forEach((s, j) => toast(j, 'ข้ามข้อ', 'info', 1800)); later(1900);
}
function afterRound() { G.idx++; if (G.idx >= G.rounds) endGame(); else startRound(); }

/* ---------- ลากเส้นวัดมุม ---------- */
function initDrag(i) {
  const s = S[i], svg = $('svg', s.v); s.phi = 90;
  const ray = $('.ray', svg), hd = $('.hd', svg); let active = false, pid = null;
  const upd = e => {
    const q = svgLoc(svg, e), dx = q.x - PC.cx, dy = PC.cy - q.y;
    let phi = dy <= 0 ? (dx >= 0 ? 0 : 180) : Math.atan2(dy, dx) * 180 / Math.PI;
    phi = Math.max(0, Math.min(180, Math.round(phi))); s.phi = phi;
    const [x, y] = pt(PC.L, phi); ray.setAttribute('x2', f1(x)); ray.setAttribute('y2', f1(y)); hd.setAttribute('cx', f1(x)); hd.setAttribute('cy', f1(y));
  };
  svg.addEventListener('pointerdown', e => { if (!G.roundOpen || active) return; active = true; pid = e.pointerId; try { svg.setPointerCapture(e.pointerId); } catch (_) {} upd(e); });
  svg.addEventListener('pointermove', e => { if (active && G.roundOpen && e.pointerId === pid) upd(e); });
  const end = e => { if (e.pointerId === pid) { active = false; pid = null; } }; svg.addEventListener('pointerup', end); svg.addEventListener('pointercancel', end);
}

/* ---------- จบเกม ---------- */
function endGame() {
  G.tok++; sfx.end(); fill.style.width = '100%'; fill.style.background = '#ffd77a';
  const sc = G.score;
  if (G.n === 1 && G.exam) {
    const ok = sc[0], bad = G.wrongs.length;
    showOv(0, `<div class="ico">📝</div><h1>จบการสอบ</h1><div class="score">${ok} / ${G.rounds}</div><p class="sm">✔ ถูก ${ok} ข้อ · ✘ ผิด ${bad} ข้อ</p><p class="sm">${bad ? 'ข้อที่ผิด: ' + G.wrongs.join(', ') : 'ถูกทุกข้อ! 🎉'}</p>
      <button data-act="again">สอบอีกครั้ง</button><p class="sm"><a href="index.html">‹ เลือกเกมอื่น</a></p>`);
    return;
  }
  if (G.n === 1) {
    const key = 'duel_best_' + G.cfg.title + '_' + G.rounds; let best = 0, nb = false;
    try { best = +localStorage.getItem(key) || 0; if (sc[0] > best) { best = sc[0]; nb = true; localStorage.setItem(key, best); } } catch (e) {}
    const r = sc[0] / G.rounds, medal = r >= .8 ? '🏆' : r >= .5 ? '👍' : '💪', head = r >= .8 ? 'เก่งมาก!' : r >= .5 ? 'ดีมาก' : 'สู้ต่อไป!';
    showOv(0, `<div class="ico">${medal}</div><h1>${head}</h1><div class="score">${sc[0]} / ${G.rounds}</div><p class="sm">${nb && best > 0 ? '🎉 สถิติใหม่!' : 'สถิติสูงสุด ' + best + ' / ' + G.rounds}</p>
      <button data-act="again">เล่นอีกครั้ง</button><p class="sm"><a href="index.html">‹ เลือกเกมอื่น</a></p>`);
    return;
  }
  S.forEach((s, i) => {
    const rank = 1 + sc.filter(x => x > sc[i]).length, tie = sc.filter(x => x === sc[i]).length > 1;
    const medal = rank === 1 ? (tie ? '🤝' : '🥇') : rank === 2 ? '🥈' : rank === 3 ? '🥉' : '💪';
    const head = rank === 1 ? (tie ? 'เสมออันดับ 1' : '🏆 คุณชนะ!') : `อันดับ ${rank}`;
    const others = S.filter((_, j) => j !== i).map(o => `${o.meta.d}${sc[o.i]}`).join('  ');
    showOv(i, `<div class="ico">${medal}</div><h1>${head}</h1><div class="score">${sc[i]} / ${G.rounds}</div><p class="sm">${others}</p>
      <button data-act="again">เล่นอีกครั้ง</button><p class="sm"><a href="index.html">‹ เลือกเกมอื่น</a></p>`);
  });
}

window.Duel = { init, _dbg: () => ({ svgLoc, G, S, buildQ, transFig, relOf, pairsOf }) }; /* _dbg ใช้ตอนทดสอบ */
})();
