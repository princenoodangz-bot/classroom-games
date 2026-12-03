/* โจทย์ปัญหาซื้อขาย/ทศนิยม/หน่วย (แนว O-NET ป.6) — เงินเก็บเป็นสตางค์ (จำนวนเต็ม) เพื่อไม่ให้ทศนิยมคลาดเคลื่อน */
const Merchant = (() => {
const pick = a => a[Math.floor(Math.random() * a.length)], rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const shuf = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = rnd(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const comma = s => s.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
const M = c => comma((c / 100).toFixed(2));            /* สตางค์ → "1,234.50" */
const N = c => { const s = (c / 100).toFixed(2); return comma(s.replace(/\.?0+$/, '')) ; };   /* 2.50 → 2.5 */
const NAMES = ['แอนนา', 'ฟ้าใส', 'หยก', 'ทับทิม', 'มรกต', 'อึ๊ด', 'น้ำใส', 'ต้นกล้า', 'ข้าวฟ่าง', 'พลอย', 'ภูมิ', 'ปลื้ม'];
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
  const who = pick(NAMES), item = pick([['ดินสอ', 'แท่ง', '✏️'], ['ยางลบ', 'ก้อน', '🧽'], ['ลูกอม', 'เม็ด', '🍬'], ['สมุด', 'เล่ม', '📒'], ['ขนมปัง', 'ชิ้น', '🍞']]);
  const box = pick([3950, 4950, 5950, 6450, 7500]), n = rnd(10, 24), s = pick([225, 250, 275, 325, 350, 425, 575, 650, 1250]), total = n * s;
  const text = `${who}ซื้อ${item[0]}มา 1 กล่อง ในราคา ${M(box)} บาท ในกล่องมี${item[0]} ${n} ${item[1]} ถ้า${who}นำ${item[0]}ทั้งหมดไปขายต่อในราคา${item[1]}ละ ${M(s)} บาท ${who}จะได้เงินจากการขาย${item[0]}ทั้งหมดกี่บาท`;
  const o = opts(total, [total - box, (n - 1) * s, n * s + box, total * 10 > 99999 ? total + 1000 : total * 10], [25, 50, 100, 250], BAHT);
  return mk(item[2], text, o, [`ขาย${item[0]}ได้ ${n} ${item[1]} ${item[1]}ละ ${M(s)} บาท`, `ได้เงิน = ${n} × ${M(s)}`, `= ${B(BAHT(total))}`, `(ราคาที่ซื้อมา ${M(box)} บาท ไม่ต้องใช้ เพราะถามเงินที่ขายได้)`]);
}
function split() {  /* แบ่งใส่ถุง ขายถุงละ */
  const who = pick(NAMES), item = pick([['น้ำตาลทราย', 'กิโลกรัม', '🍚'], ['ข้าวสาร', 'กิโลกรัม', '🌾'], ['เกลือ', 'กิโลกรัม', '🧂'], ['ถั่วลิสง', 'กิโลกรัม', '🥜']]);
  const w = pick([75, 125, 150, 225, 250]), bags = rnd(8, 20), W = w * bags, p = pick([3550, 4250, 4850, 5250, 3975 - 25]), total = bags * p;
  const text = `${who}ซื้อ${item[0]}มา ${M(W)} ${item[1]} นำมาแบ่งใส่ถุง ถุงละ ${M(w)} ${item[1]} จากนั้นนำไปขายในราคาถุงละ ${M(p)} บาท ถ้า${who}ขาย${item[0]}ได้หมด จะได้เงินทั้งหมดกี่บาท`;
  const o = opts(total, [(bags + 1) * p, (bags - 1) * p, W * p / 100 | 0 ? Math.round(W * p / 100) : total + 5000, total + p * 2], [50, 100, 250, 500], BAHT);
  return mk(item[2], text, o, [`จำนวนถุง = ${M(W)} ÷ ${M(w)} = ${B(bags + ' ถุง')}`, `ขายถุงละ ${M(p)} บาท`, `ได้เงิน = ${bags} × ${M(p)}`, `= ${B(BAHT(total))}`]);
}
function sum3() {   /* น้อยกว่า / มากกว่า */
  const [x, y, z] = shuf(NAMES).slice(0, 3), a = rnd(8, 25), b = rnd(20, 60), c = rnd(12, 50), zi = c, yi = c + b, xi = c + b - a, total = xi + yi + zi;
  const text = `${x}มีเงินน้อยกว่า${y}อยู่ ${a} บาท และ${y}มีเงินมากกว่า${z}อยู่ ${b} บาท ถ้า${z}มีเงินอยู่ ${c} บาท แล้วทั้งสามคนมีเงินรวมกันกี่บาท`;
  const o = opts(total, [total + a, total - a, total + b, total - b + a], [1, 2, 5, 10], v => comma(String(v)) + ' บาท');
  return mk('👛', text, o, [`${z}มี ${c} บาท`, `${y}มากกว่า${z} ${b} บาท → ${c} + ${b} = ${yi} บาท`, `${x}น้อยกว่า${y} ${a} บาท → ${yi} − ${a} = ${xi} บาท`, `รวม = ${zi} + ${yi} + ${xi} = ${B(comma(String(total)) + ' บาท')}`]);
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
  const who = pick(NAMES), item = pick([['เกลือ', 'โรงเก็บเกลือ', '🧂'], ['ข้าวสาร', 'โกดังข้าว', '🌾'], ['ปุ๋ย', 'โกดังปุ๋ย', '🌱'], ['ทราย', 'ลานทราย', '🏖️']]);
  let m, kg, w, t, g = 0; do { m = rnd(60, 380) / 100; kg = Math.round(m * 1000); w = pick([60, 75, 80, 90, 120, 150]); t = Math.ceil(kg / w); } while ((kg % w === 0 && Math.random() < .6 || t < 4 || t > 40) && ++g < 400);
  const exact = kg / w, text = `${who}ต้องการขน${item[0]} ${m.toFixed(2).replace(/0$/, '')} เมตริกตัน ไปเก็บที่${item[1]} โดยใช้รถเข็นที่สามารถขน${item[0]}ได้มากที่สุดเที่ยวละ ${w} กิโลกรัม ${who}จะต้องขน${item[0]}ไปเก็บที่${item[1]}อย่างน้อยที่สุดกี่เที่ยว`;
  const o = opts(t, [Math.floor(exact), t + 1, t - 1, Math.round(m * 100 / w)], [1, 2, 3], v => v + ' เที่ยว');
  return mk(item[2], text, o, [`1 เมตริกตัน = 1,000 กิโลกรัม → ${m.toFixed(2).replace(/0$/, '')} ตัน = ${comma(String(kg))} กิโลกรัม`, `${comma(String(kg))} ÷ ${w} = ${parseFloat(exact.toFixed(2))}`, kg % w ? `เหลือเศษ ต้องขนอีก 1 เที่ยว (ปัดขึ้น)` : `หารลงตัวพอดี`, `ต้องขนอย่างน้อย ${B(t + ' เที่ยว')}`], 55);
}
return { build: t => ({ sell, split, sum3, change, profit, trips })[t] ? ({ sell, split, sum3, change, profit, trips })[t]() : null };
})();
