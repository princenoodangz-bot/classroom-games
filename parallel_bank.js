/* โจทย์เส้นขนาน (ป.5 บทที่ 6) สร้างภาพเหมือนแบบฝึกหัดในหนังสือ: จุดมีตัวอักษร ระบุมุมด้วยตัวอักษร 3 ตัว เช่น ∠KPO
   find = รู้มุมหนึ่ง (เส้นขนานกัน) หามุมที่ถามอีกมุม   par = ดูมุมภายในข้างเดียวกันสองมุม แล้วตอบว่าขนานกันไหม เพราะอะไร */
const Parallel = (() => {
const pick = a => a[Math.floor(Math.random() * a.length)], rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const shuf = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = rnd(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const rad = d => d * Math.PI / 180, f1 = v => Math.round(v * 10) / 10, LET = 'ABCDEFGHJKLMNPQRSTUVWXYZ'.split('');
const fold = d => { d = ((d % 360) + 360) % 360; return d > 180 ? 360 - d : d; };         // มุมระหว่างสองทิศ (0–180)
const dirv = d => [Math.cos(rad(d)), Math.sin(rad(d))];

/* สร้างภาพ: เส้นตรง 2 เส้น (ทิศ a1, a2) ตัดด้วยเส้นตัดขวางทิศ th — คืนจุด/ชื่อ/มุม ให้ถามต่อ */
function fig(a1, a2, th) {
  const L = shuf(LET), nm = { r1: L[0], l1: L[1], r2: L[2], l2: L[3], P: L[4], Q: L[5], up: L[6], dn: L[7] };
  const cx = 200, cy = 125, Ls = 86, P = [cx - 43 * Math.cos(rad(th)), cy - 43 * Math.sin(rad(th))], Q = [P[0] + Ls * Math.cos(rad(th)), P[1] + Ls * Math.sin(rad(th))];
  const V = [P, Q], A = [a1, a2];
  /* รังสีของแต่ละจุดตัด: key, ทิศ, ชื่อจุดปลาย, ตำแหน่งจุดปลาย */
  const rays = v => { const p = V[v], a = A[v], s = v + 1;
    return [{ k: 'r', d: a, n: nm['r' + s], len: 85 }, { k: 'l', d: a + 180, n: nm['l' + s], len: 85 },
      v === 0 ? { k: 'u', d: th + 180, n: nm.up, len: 40 } : { k: 'u', d: th + 180, n: nm.P, len: Ls, vertex: true },
      v === 0 ? { k: 'd', d: th, n: nm.Q, len: Ls, vertex: true } : { k: 'd', d: th, n: nm.dn, len: 40 }].map(r => ({ ...r, p: [p[0] + r.len * dirv(r.d)[0], p[1] + r.len * dirv(r.d)[1]] })); };
  const R = [rays(0), rays(1)];
  const arrow = (x, y, d) => { const [dx, dy] = dirv(d); return `<polygon points="${f1(x)},${f1(y)} ${f1(x - 11 * dx + 5 * dy)},${f1(y - 11 * dy - 5 * dx)} ${f1(x - 11 * dx - 5 * dy)},${f1(y - 11 * dy + 5 * dx)}" fill="#4b5272"/>`; };
  let g = '';
  [0, 1].forEach(v => { const p = V[v], a = A[v], e1 = [p[0] + 118 * dirv(a)[0], p[1] + 118 * dirv(a)[1]], e2 = [p[0] - 118 * dirv(a)[0], p[1] - 118 * dirv(a)[1]];
    g += `<line x1="${f1(e1[0])}" y1="${f1(e1[1])}" x2="${f1(e2[0])}" y2="${f1(e2[1])}" stroke="#4b5272" stroke-width="2.6"/>` + arrow(e1[0], e1[1], a) + arrow(e2[0], e2[1], a + 180); });
  const t1 = [P[0] - 56 * dirv(th)[0], P[1] - 56 * dirv(th)[1]], t2 = [Q[0] + 56 * dirv(th)[0], Q[1] + 56 * dirv(th)[1]];
  g += `<line x1="${f1(t1[0])}" y1="${f1(t1[1])}" x2="${f1(t2[0])}" y2="${f1(t2[1])}" stroke="#4b5272" stroke-width="2.6"/>` + arrow(t1[0], t1[1], th + 180) + arrow(t2[0], t2[1], th);
  /* จุด + ตัวอักษร */
  const dot = (p, n, d) => { const [dx, dy] = dirv(d); return `<circle cx="${f1(p[0])}" cy="${f1(p[1])}" r="3.4" fill="#2f3a66"/><text x="${f1(p[0] + 15 * dx + (Math.abs(dx) < .4 ? 11 : 0))}" y="${f1(p[1] + 15 * dy)}" text-anchor="middle" dominant-baseline="central" font-size="17" font-weight="700" fill="#2f3a66" style="paint-order:stroke;stroke:#fbfaff;stroke-width:3px">${n}</text>`; };
  [0, 1].forEach(v => R[v].forEach(r => { if (!r.vertex) g += dot(r.p, r.n, r.d); }));
  /* ชื่อจุดตัด: วางเยื้องไปด้านที่ว่าง */
  [[0, nm.P], [1, nm.Q]].forEach(([v, n]) => { const p = V[v]; g += `<circle cx="${f1(p[0])}" cy="${f1(p[1])}" r="3.4" fill="#2f3a66"/><text x="${f1(p[0] + (v ? 13 : -13))}" y="${f1(p[1] + (v ? 15 : -15))}" text-anchor="middle" dominant-baseline="central" font-size="17" font-weight="700" fill="#2f3a66" style="paint-order:stroke;stroke:#fbfaff;stroke-width:3px">${n}</text>`; });
  /* ขนาดมุมระหว่างรังสีสองเส้น */
  const rayOf = (v, k) => R[v].find(r => r.k === k);
  const reg = (v, lk, tk) => { const a = rayOf(v, lk), b = rayOf(v, tk); return { v, a, b, size: fold(a.d - b.d), name: a.n + nm[v ? 'Q' : 'P'] + b.n }; };
  const regs = []; [0, 1].forEach(v => ['r', 'l'].forEach(lk => ['u', 'd'].forEach(tk => regs.push(reg(v, lk, tk)))));
  const arc = (r, label, col) => { const p = V[r.v], d1 = r.a.d, d2 = r.b.d, Rr = 28, a1 = [p[0] + Rr * dirv(d1)[0], p[1] + Rr * dirv(d1)[1]], a2 = [p[0] + Rr * dirv(d2)[0], p[1] + Rr * dirv(d2)[1]];
    const diff = ((d2 - d1) % 360 + 360) % 360, sw = diff < 180 ? 1 : 0, bx = dirv(d1)[0] + dirv(d2)[0], by = dirv(d1)[1] + dirv(d2)[1], bl = Math.hypot(bx, by) || 1;
    return `<path d="M${f1(p[0])} ${f1(p[1])}L${f1(a1[0])} ${f1(a1[1])}A${Rr} ${Rr} 0 0 ${sw} ${f1(a2[0])} ${f1(a2[1])}Z" fill="${col}" fill-opacity=".22" stroke="${col}" stroke-width="3"/>` +
      `<text x="${f1(p[0] + 47 * bx / bl)}" y="${f1(p[1] + 47 * by / bl)}" text-anchor="middle" dominant-baseline="central" font-size="17" font-weight="800" fill="${col}" style="paint-order:stroke;stroke:#fbfaff;stroke-width:3px">${label}${label === '?' ? '' : '°'}</text>`; };
  return { nm, V, regs, g, arc, line1: nm.l1 + nm.r1, line2: nm.l2 + nm.r2, wrap: extra => `<svg viewBox="0 0 400 250"><rect x="1" y="1" width="398" height="248" rx="14" fill="#fbfaff" stroke="#e3dcf3" stroke-width="2"/>${g}${extra}</svg>` };
}
function pickTheta(a1) { let th, a; do { th = rnd(52, 128); a = th - a1; } while (a < 32 || a > 148 || Math.abs(a - 90) < 8 || Math.abs(th - 90) < 6); return th; }
const choices4 = (y, x) => { const set = new Set([y]); [180 - y, x, 180 - x].forEach(v => { if (v > 0 && v < 180 && !set.has(v) && set.size < 4) set.add(v); });
  for (const k of shuf([10, -10, 20, -20, 15, -15, 5, -5])) { const v = y + k; if (v > 0 && v < 180 && !set.has(v) && set.size < 4) set.add(v); } return shuf([...set]); };

function findQ() {
  const a1 = rnd(-22, 22), th = pickTheta(a1), F = fig(a1, a1, th);
  const gv = pick([0, 1]), given = pick(F.regs.filter(r => r.v === gv)), same = Math.random() < .22;
  const ask = pick(F.regs.filter(r => (same ? r.v === gv : r.v !== gv) && r !== given));
  const arr = choices4(ask.size, given.size);
  return { kind: 'choice', time: 40, vis: F.wrap(F.arc(given, given.size, '#e0743a') + F.arc(ask, '?', '#7a3fd0')), text: `${F.line1} // ${F.line2}<br><span style="color:#7a3fd0">∠${ask.name}</span> มีขนาดเท่าใด?<small>รู้ว่า <b style="color:#e0743a">∠${given.name} = ${given.size}°</b></small>`, choices: arr.map(v => v + '°'), correct: arr.indexOf(ask.size) };
}
function parQ() {
  const parallel = Math.random() < .45, a1 = rnd(-20, 20), dlt = parallel ? 0 : pick([-1, 1]) * rnd(5, 22), a2 = a1 + dlt, th = pickTheta(Math.min(a1, a2)), F = fig(a1, a2, th);
  /* มุมภายในข้างเดียวกัน: ข้างขวา = (รังสีขวา,ลง) ที่ P กับ (รังสีขวา,ขึ้น) ที่ Q — ข้างซ้ายทำนองเดียวกัน */
  const side = pick(['r', 'l']), p = F.regs.find(r => r.v === 0 && r.a.k === side && r.b.k === 'd'), q = F.regs.find(r => r.v === 1 && r.a.k === side && r.b.k === 'u');
  const S = p.size + q.size, par = S === 180, alt = par ? 180 + pick([-1, 1]) * pick([10, 20]) : 180;
  const mk = (isPar, sum) => `${isPar ? 'ขนาน' : 'ไม่ขนาน'} เพราะรวมกัน ${sum}°`;
  const good = mk(par, S), list = shuf([good, mk(!par, S), mk(par, alt), mk(!par, alt)]);
  return { kind: 'choice', time: 45, vis: F.wrap(F.arc(p, p.size, '#e0743a') + F.arc(q, q.size, '#2a8f6a')), text: `${F.line1} กับ ${F.line2} ขนานกันหรือไม่?<small>ดูผลรวมของมุมภายในที่อยู่ข้างเดียวกันของเส้นตัดขวาง</small>`, choices: list, correct: list.indexOf(good), aclass: 'two sm' };
}
return { build: t => t === 'find' ? findQ() : t === 'par' ? parQ() : null, fig };
})();
