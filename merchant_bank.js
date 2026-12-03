/* โจทย์ปัญหาซื้อขาย/ทศนิยม/หน่วย (แนว O-NET ป.6) — เงินเก็บเป็นสตางค์ (จำนวนเต็ม) เพื่อไม่ให้ทศนิยมคลาดเคลื่อน */
const Merchant = (() => {
const pick = a => a[Math.floor(Math.random() * a.length)], rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const shuf = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = rnd(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const comma = s => s.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
const M = c => comma((c / 100).toFixed(2));            /* สตางค์ → "1,234.50" */
const N = c => { const s = (c / 100).toFixed(2); return comma(s.replace(/\.?0+$/, '')) ; };   /* 2.50 → 2.5 */
const NAMES = ['แอนนา', 'ฟ้าใส', 'หยก', 'ทับทิม', 'มรกต', 'อึ๊ด', 'ต้นกล้า', 'ข้าวฟ่าง', 'พลอย', 'ภูมิ', 'ปลื้ม', 'ใบเตย', 'ก้องภพ', 'มะลิ', 'เก่ง', 'นนท์', 'บัว', 'ธันวา', 'ชมพู่', 'เจมส์'];
/* ชื่อในข้อเดียวกันต้องไม่คล้ายกัน: ตัวแรกและตัวท้ายไม่ซ้ำกัน */
const pickNames = k => { for (let t = 0; t < 200; t++) { const a = shuf(NAMES).slice(0, k), f = a.map(n => n[0]), l = a.map(n => n[n.length - 1]); if (new Set(f).size === k && new Set(l).size === k) return a; } return shuf(NAMES).slice(0, k); };
const B = t => `<b>${t}</b>`;
const story = (ico, t) => `<div class="big">${ico}</div><div style="font-size:.6em;font-weight:700;line-height:1.5;padding:0 .4em">${t}</div>`;
const card = (ico, t) => `<div class="card">${story(ico, t)}</div>`;
const eq = t => `<span style="white-space:nowrap">${t}</span>`;
/* ตัวเลือก 4 ข้อ: ถูก + ตัวหลอก (ที่เตรียมไว้) แล้วเติมให้ครบ */
function opts(correct, bads, deltas, fmt, min = 1) {
  const set = [correct]; const add = v => { if (v >= min && !set.includes(v) && set.length < 4) set.push(v); };
  shuf(bads).forEach(add); shuf(deltas.flatMap(d => [d, -d])).forEach(d => add(correct + d));
  const arr = shuf(set); return { choices: arr.map(fmt), correct: arr.indexOf(correct) };
}
const mk = (ico, text, o, exp, time = 45) => ({ kind: 'choice', time, vis: card(ico, text), text: '', choices: o.choices, correct: o.correct, aclass: 'two sm', exp: { vis: `<div class="big" style="font-size:calc(var(--u)*13)">${ico}</div>`, steps: exp } });
const BAHT = c => M(c) + ' บาท';

function sell() {   /* ซื้อมาเป็นกล่อง ขายต่อเป็นชิ้น ได้เงินกี่บาท */
  const who = pickNames(1)[0], item = pick([['ดินสอ', 'แท่ง', '✏️'], ['ยางลบ', 'ก้อน', '🧽'], ['ลูกอม', 'เม็ด', '🍬'], ['สมุด', 'เล่ม', '📒'], ['ขนมปัง', 'ชิ้น', '🍞']]);
  const box = pick([3950, 4950, 5950, 6450, 7500]), n = rnd(10, 24), s = pick([225, 250, 275, 325, 350, 425, 575, 650, 1250]), total = n * s;
  const text = `${who}ซื้อ${item[0]}มา 1 กล่อง ในราคา ${M(box)} บาท ในกล่องมี${item[0]} ${n} ${item[1]} ถ้า${who}นำ${item[0]}ทั้งหมดไปขายต่อในราคา${item[1]}ละ ${M(s)} บาท ${who}จะได้เงินจากการขาย${item[0]}ทั้งหมดกี่บาท`;
  const o = opts(total, [total - box, (n - 1) * s, n * s + box, total * 10 > 99999 ? total + 1000 : total * 10], [25, 50, 100, 250], BAHT);
  return mk(item[2], text, o, [`ขาย${item[0]}ได้ ${n} ${item[1]} ${item[1]}ละ ${M(s)} บาท`, `ได้เงิน = ${n} × ${M(s)}`, `= ${B(BAHT(total))}`, `(ราคาที่ซื้อมา ${M(box)} บาท ไม่ต้องใช้ เพราะถามเงินที่ขายได้)`]);
}
function split() {  /* แบ่งใส่ถุง ขายถุงละ */
  const who = pickNames(1)[0], item = pick([['น้ำตาลทราย', 'กิโลกรัม', '🍚'], ['ข้าวสาร', 'กิโลกรัม', '🌾'], ['เกลือ', 'กิโลกรัม', '🧂'], ['ถั่วลิสง', 'กิโลกรัม', '🥜']]);
  const w = pick([75, 125, 150, 225, 250]), bags = rnd(8, 20), W = w * bags, p = pick([3550, 4250, 4850, 5250, 3975 - 25]), total = bags * p;
  const text = `${who}ซื้อ${item[0]}มา ${M(W)} ${item[1]} นำมาแบ่งใส่ถุง ถุงละ ${M(w)} ${item[1]} จากนั้นนำไปขายในราคาถุงละ ${M(p)} บาท ถ้า${who}ขาย${item[0]}ได้หมด จะได้เงินทั้งหมดกี่บาท`;
  const o = opts(total, [(bags + 1) * p, (bags - 1) * p, W * p / 100 | 0 ? Math.round(W * p / 100) : total + 5000, total + p * 2], [50, 100, 250, 500], BAHT);
  return mk(item[2], text, o, [`จำนวนถุง = ${M(W)} ÷ ${M(w)} = ${B(bags + ' ถุง')}`, `ขายถุงละ ${M(p)} บาท`, `ได้เงิน = ${bags} × ${M(p)}`, `= ${B(BAHT(total))}`]);
}
function sum3() {   /* เงิน 3 คน: น้อยกว่า / มากกว่า หลายแบบ */
  let x, y, z, a, b, c, s1, s2, xi, yi, zi, g = 0;
  do { [x, y, z] = pickNames(3); a = rnd(8, 25); b = rnd(12, 60); c = rnd(12, 50); s1 = pick([1, -1]); s2 = pick([1, -1]); zi = c; yi = c + s2 * b; xi = yi + s1 * a; } while ((yi < 5 || xi < 5) && ++g < 100);
  const total = xi + yi + zi, w1 = s1 > 0 ? 'มากกว่า' : 'น้อยกว่า', w2 = s2 > 0 ? 'มากกว่า' : 'น้อยกว่า';
  const text = `${x}มีเงิน${w1}${y}อยู่ ${a} บาท และ${y}มีเงิน${w2}${z}อยู่ ${b} บาท ถ้า${z}มีเงินอยู่ ${c} บาท แล้วทั้งสามคนมีเงินรวมกันกี่บาท`;
  const o = opts(total, [total + a, total - a, total + b, total - b + a], [1, 2, 5, 10], v => comma(String(v)) + ' บาท');
  return mk('👛', text, o, [`${z}มี ${c} บาท`, `${y}${w2}${z} ${b} บาท → ${c} ${s2 > 0 ? '+' : '−'} ${b} = ${yi} บาท`, `${x}${w1}${y} ${a} บาท → ${yi} ${s1 > 0 ? '+' : '−'} ${a} = ${xi} บาท`, `รวม = ${zi} + ${yi} + ${xi} = ${B(comma(String(total)) + ' บาท')}`]);
}
function multi() {  /* ซื้อของ 2 อย่าง จ่ายแบงก์ ทอนเท่าไร */
  const who = pickNames(1)[0], A = pick([['ไข่ไก่', 'ฟอง', '🥚', [350, 400, 450, 550]], ['ข้าวสาร', 'กิโลกรัม', '🍚', [1850, 2250, 3250]], ['ส้ม', 'กิโลกรัม', '🍊', [3250, 4500, 5500]]]), Bq = pick([['น้ำตาลทราย', 'กิโลกรัม', '🍬', [2250, 2450, 2850]], ['เกลือ', 'ถุง', '🧂', [650, 850, 1250]], ['น้ำมันพืช', 'ขวด', '🫒', [4550, 5250, 6450]]]);
  let n1, n2, p1, p2, tot, pay, g = 0; do { n1 = rnd(2, 12); n2 = rnd(2, 4); p1 = pick(A[3]); p2 = pick(Bq[3]); tot = n1 * p1 + n2 * p2; pay = [50, 100, 500, 1000].map(v => v * 100).find(v => v >= tot); } while ((!pay || pay - tot > 30000 || A[0] === Bq[0]) && ++g < 500);
  const ch = pay - tot, text = `${who}ซื้อ${A[0]} ${n1} ${A[1]} ราคา${A[1]}ละ ${M(p1)} บาท และซื้อ${Bq[0]} ${n2} ${Bq[1]} ราคา${Bq[1]}ละ ${M(p2)} บาท ถ้า${who}จ่ายเงิน ${comma(String(pay / 100))} บาท ${who}จะได้รับเงินทอนกี่บาท`;
  const o = opts(ch, [tot, n1 * p1, pay - n1 * p1, ch + p2], [25, 50, 100, 500], BAHT);
  return mk(A[2], text, o, [`${A[0]} = ${n1} × ${M(p1)} = ${M(n1 * p1)} บาท`, `${Bq[0]} = ${n2} × ${M(p2)} = ${M(n2 * p2)} บาท`, `รวมราคา = ${M(n1 * p1)} + ${M(n2 * p2)} = ${M(tot)} บาท`, `เงินทอน = ${comma(String(pay / 100))} − ${M(tot)} = ${B(BAHT(ch))}`], 55);
}
function change() { /* ทอนเงิน */
  const item = pick([['ข้าวเปลือก', 'กิโลกรัม', '🌾'], ['ข้าวสาร', 'กิโลกรัม', '🍚'], ['มะม่วง', 'กิโลกรัม', '🥭'], ['ส้ม', 'กิโลกรัม', '🍊']]);
  let p, k, note, cnt, cost, pay; let g = 0;
  do { p = pick([1225, 1525, 1850, 2275, 1675, 2450]); k = pick([2, 3, 4]); note = pick([[50, 'ห้าสิบบาท'], [100, 'หนึ่งร้อยบาท'], [20, 'ยี่สิบบาท']]); cnt = rnd(1, 3); cost = p * k; pay = note[0] * 100 * cnt; } while ((pay <= cost || pay - cost > 6000) && ++g < 500);
  const ch = pay - cost, text = `${item[0]}ราคากิโลกรัมละ ${M(p)} บาท ถ้าซื้อ${item[0]} ${k}.0 ${item[1]} ให้ธนบัตร${note[1]} ${cnt} ฉบับ จะได้รับเงินทอนเท่าไร`;
  const o = opts(ch, [cost, pay + cost > 0 ? Math.abs(pay - p) : ch + 100, ch + p], [25, 50, 100, 500], BAHT);
  return mk(item[2], text, o, [`ราคา ${k} ${item[1]} = ${k} × ${M(p)} = ${M(cost)} บาท`, `เงินที่ให้ = ${note[0]} × ${cnt} = ${note[0] * cnt} บาท`, `เงินทอน = ${note[0] * cnt}.00 − ${M(cost)}`, `= ${B(BAHT(ch))}`]);
}
function profit() { /* กำไร */
  const item = pick([['น้ำดื่มขนาด 600 มิลลิลิตร', 'ขวด', '🧴'], ['นมกล่อง', 'กล่อง', '🥛'], ['ไอศกรีม', 'แท่ง', '🍦'], ['น้ำผลไม้', 'แก้ว', '🧃']]);
  const b = pick([575, 625, 750, 825, 1125]), d = pick([50, 75, 100, 125, 150, 175, 200]), s = b + d, n = rnd(20, 48), total = d * n;
  const text = `ร้านค้าซื้อ${item[0]}ราคา${item[1]}ละ ${M(b)} บาท ขายไป${item[1]}ละ ${M(s)} บาท ถ้ามีลูกค้าซื้อ${item[0]}จำนวน ${n} ${item[1]} ร้านค้าได้กำไรทั้งหมดกี่บาท`;
  const o = opts(total, [s * n, b * n, d * (n - 1), d * (n + 1)], [50, 100, 250, 500], BAHT);
  return mk(item[2], text, o, [`กำไรต่อ${item[1]} = ${M(s)} − ${M(b)} = ${M(d)} บาท`, `ขาย ${n} ${item[1]}`, `กำไรทั้งหมด = ${n} × ${M(d)}`, `= ${B(BAHT(total))}`]);
}
function trips() {  /* เมตริกตัน → กิโลกรัม → เที่ยว (ปัดขึ้น) */
  const who = pickNames(1)[0], item = pick([['เกลือ', 'โรงเก็บเกลือ', '🧂'], ['ข้าวสาร', 'โกดังข้าว', '🌾'], ['ปุ๋ย', 'โกดังปุ๋ย', '🌱'], ['ทราย', 'ลานทราย', '🏖️']]);
  let m, kg, w, t, g = 0; do { m = rnd(60, 380) / 100; kg = Math.round(m * 1000); w = pick([60, 75, 80, 90, 120, 150]); t = Math.ceil(kg / w); } while ((kg % w === 0 && Math.random() < .6 || t < 4 || t > 40) && ++g < 400);
  const exact = kg / w, text = `${who}ต้องการขน${item[0]} ${m.toFixed(2).replace(/0$/, '')} เมตริกตัน ไปเก็บที่${item[1]} โดยใช้รถเข็นที่สามารถขน${item[0]}ได้มากที่สุดเที่ยวละ ${w} กิโลกรัม ${who}จะต้องขน${item[0]}ไปเก็บที่${item[1]}อย่างน้อยที่สุดกี่เที่ยว`;
  const o = opts(t, [Math.floor(exact), t + 1, t - 1, Math.round(m * 100 / w)], [1, 2, 3], v => v + ' เที่ยว');
  return mk(item[2], text, o, [`1 เมตริกตัน = 1,000 กิโลกรัม → ${m.toFixed(2).replace(/0$/, '')} ตัน = ${comma(String(kg))} กิโลกรัม`, `${comma(String(kg))} ÷ ${w} = ${parseFloat(exact.toFixed(2))}`, kg % w ? `เหลือเศษ ต้องขนอีก 1 เที่ยว (ปัดขึ้น)` : `หารลงตัวพอดี`, `ต้องขนอย่างน้อย ${B(t + ' เที่ยว')}`], 55);
}
function pack() {   /* ลิตร → มิลลิลิตร แบ่งใส่ขวด */
  const who = pickNames(1)[0], L = pick([3, 4, 4.5, 5, 6, 7.5, 9, 12]), v = pick([250, 300, 350, 450, 600, 750]), ml = Math.round(L * 1000), bt = Math.floor(ml / v), rem = ml - bt * v, ask = rem && Math.random() < .5 ? 'rem' : 'bt';
  const liq = pick(['น้ำผลไม้', 'น้ำดื่ม', 'น้ำมันพืช', 'นมสด']), text = `${who}มี${liq} ${L} ลิตร ต้องการแบ่งใส่ขวดขนาด ${v} มิลลิลิตร ${ask === 'bt' ? `จะเติมเต็มได้กี่ขวด` : `เมื่อเติมเต็มขวดได้มากที่สุดแล้ว จะเหลือ${liq}กี่มิลลิลิตร`}`;
  const o = ask === 'bt' ? opts(bt, [bt + 1, bt - 1, Math.round(ml / v / 10)], [1, 2, 3], x => x + ' ขวด') : opts(rem, [v - rem > 0 ? v - rem : rem + 50, rem * 10, Math.abs(ml - v)], [50, 100, 150], x => x + ' มิลลิลิตร', 0);
  return mk('🧴', text, o, [`${L} ลิตร = ${L} × 1,000 = ${comma(String(ml))} มิลลิลิตร`, `${comma(String(ml))} ÷ ${v} = ${bt} เศษ ${rem}`, ask === 'bt' ? `เติมเต็มได้ ${B(bt + ' ขวด')}` : `เหลือ ${B(rem + ' มิลลิลิตร')}`]);
}
function cut() {    /* เมตร → เซนติเมตร ตัดเป็นท่อน */
  const who = pickNames(1)[0], m = pick([3, 4.5, 6, 7.5, 9, 12, 15]), c = pick([40, 45, 60, 75, 80, 90, 120]), cm = Math.round(m * 100), n = Math.floor(cm / c), rem = cm - n * c, ask = rem && Math.random() < .5 ? 'rem' : 'n';
  const mat = pick([['เชือก', '🪢'], ['ริบบิ้น', '🎀'], ['ผ้า', '🧵'], ['ท่อพีวีซี', '🔧']]), text = `${who}มี${mat[0]}ยาว ${m} เมตร ตัดเป็นท่อนๆ ท่อนละ ${c} เซนติเมตร ${ask === 'n' ? 'จะตัดได้กี่ท่อน' : 'เมื่อตัดได้มากที่สุดแล้ว จะเหลือเศษกี่เซนติเมตร'}`;
  const o = ask === 'n' ? opts(n, [n + 1, n - 1, Math.round(m / c * 10)], [1, 2, 3], x => x + ' ท่อน') : opts(rem, [c - rem > 0 ? c - rem : rem + 5, rem * 10, Math.abs(cm - c)], [5, 10, 15], x => x + ' เซนติเมตร', 0);
  return mk(mat[1], text, o, [`${m} เมตร = ${m} × 100 = ${cm} เซนติเมตร`, `${cm} ÷ ${c} = ${n} เศษ ${rem}`, ask === 'n' ? `ตัดได้ ${B(n + ' ท่อน')}` : `เหลือเศษ ${B(rem + ' เซนติเมตร')}`]);
}
/* คลังโจทย์ 3 เรื่อง เรื่องละ 50 ข้อ (ไม่ซ้ำกัน) — เสิร์ฟทีละข้อแบบสลับ ไม่ซ้ำจนครบ 50 */
const TOPIC = { trade: [sell, split, profit], money: [change, sum3, multi], unit: [trips, pack, cut] };
const BANK = {};
function fill(t) { const seen = new Set(), arr = []; let g = 0, i = 0;
  while (arr.length < 50 && g++ < 3000) { const q = TOPIC[t][i++ % TOPIC[t].length](); const key = q.vis; if (seen.has(key)) continue; seen.add(key); arr.push(q); }
  BANK[t] = shuf(arr); }
function next(t) { if (!BANK[t] || !BANK[t].length) fill(t); return BANK[t].pop(); }
const one = { sell, split, sum3, change, profit, trips, multi, pack, cut };
return { build: t => TOPIC[t] ? next(t) : t === 'mix' ? next(pick(Object.keys(TOPIC))) : one[t] ? one[t]() : null };
})();
