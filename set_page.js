/* หน้าชุดข้อสอบฉายทีวี ใช้ร่วมกันหลายเรื่อง — แต่ละหน้าเรียก SetPage(cfg)
   cfg: { bank, key, title, teach, duel, note, hint, mins:[..], col, ans(q), unit(q) }   bank ต้องมี makeSet(n), make(type,P), NAME และ (ถ้ามี) books:[{title,items}] */
function SetPage(CFG) {
const $ = id => document.getElementById(id), BK = CFG.bank, BOOKS = BK.books || [];
const LS = { get(k, d) { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} } };
const S = { scr: 'home', n: 1, items: [], qi: 0, timed: true, mins: CFG.mins[1], left: 0, el: 0, paused: false, r: 0, tm: 0, used: 0 };
const mmss = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
const setCount = () => Math.max(10, LS.get(CFG.key + '_n', 10));
const log = () => LS.get(CFG.key + '_log', {});

const spec = n => String(n)[0] === 'b' ? BOOKS[+String(n).slice(1)].items : BK.makeSet(+n);
const nameOf = n => String(n)[0] === 'b' ? BOOKS[+String(n).slice(1)].title : 'ชุดที่ ' + n;
function load(n) { S.n = n; S.items = spec(n).map(it => BK.make(it.type, it.P)); }
function stop() { clearInterval(S.tm); S.tm = 0; }
function go(scr) { S.scr = scr; render(); }

function render() {
  const top = $('top'), mn = $('mn'), sc = S.scr;
  if (sc === 'home') {
    top.innerHTML = `<h1>📝 ${CFG.title}</h1><a href="${CFG.teach}">📘 โหมดสอน</a><a href="${CFG.duel}">⚔️ เกมฝึก</a>`;
    const lg = log(), n = setCount();
    mn.innerHTML = `<div class="home">${BOOKS.map((b, i) => `<button class="sc bk" data-open="b${i}">${lg['b' + i] ? `<i>เล่นแล้ว ✓</i>` : ''}<b>📖 ${b.title}</b><small>${b.items.length} ข้อ</small></button>`).join('')}${Array.from({ length: n }, (_, i) => { const k = i + 1, its = BK.makeSet(k);
      return `<button class="sc" data-open="${k}">${lg[k] ? `<i>เล่นแล้ว ✓</i>` : ''}<b>ชุดที่ ${k}</b><small>${its.map(x => BK.NAME[x.type]).join(' · ')}</small></button>`; }).join('')}<button class="sc new" data-newset="1">➕ สร้างชุดใหม่<br>(ชุดที่ ${n + 1})</button></div>`;
    return;
  }
  if (sc === 'prep') {
    top.innerHTML = `<h1>${nameOf(S.n)}</h1><button data-a="home">‹ เลือกชุด</button>`;
    mn.innerHTML = `<div class="cen"><h2>${nameOf(S.n)} · ${S.items.length} ข้อ</h2><div style="font-size:clamp(16px,2.2vw,24px);font-weight:600;color:#6a6f94">${CFG.note}</div>
      <div class="chips"><button data-t="1" class="${S.timed ? 'on' : ''}">⏱ จับเวลา</button><button data-t="0" class="${S.timed ? '' : 'on'}">♾ ไม่จับเวลา</button></div>
      ${S.timed ? `<div class="chips">${CFG.mins.map(m => `<button data-m="${m}" class="${S.mins === m ? 'on' : ''}">${m} นาที</button>`).join('')}</div>` : ''}
      <button class="big" data-a="start">▶ เริ่มทำข้อสอบ</button><br><button class="big alt" data-a="peek">👀 ดูเฉลยทั้งชุดเลย (ครู)</button></div>`;
    return;
  }
  if (sc === 'test') {
    const q = S.items[S.qi];
    top.innerHTML = `<h1>${nameOf(S.n)}</h1><div class="qn">${S.items.map((_, i) => `<button data-q="${i}" class="${i === S.qi ? 'on' : ''}">${i + 1}</button>`).join('')}</div><div class="timer" id="tmr"></div><button data-a="pause">⏸</button>`;
    mn.innerHTML = `<div class="work"><div class="fig">${q.svg(false)}</div><div class="side"><div class="ask"><span class="no">ข้อ ${S.qi + 1}</span><br>${q.ask}<small>${CFG.unit(q)}</small></div><div class="hint">${CFG.hint}</div></div></div>
      <div class="bar"><button data-a="prev" ${S.qi === 0 ? 'disabled' : ''}>‹ ข้อก่อน</button>${S.qi < S.items.length - 1 ? `<button class="go" data-a="next">ข้อถัดไป ›</button>` : `<button class="sub" data-a="submit">📤 ส่งคำตอบ</button>`}</div>`;
    tick(true); return;
  }
  if (sc === 'review') {
    const q = S.items[S.qi], n = q.steps.length, last = S.r >= n;
    top.innerHTML = `<h1>เฉลย · ${nameOf(S.n)}</h1><div class="qn">${S.items.map((_, i) => `<button data-q="${i}" class="${i === S.qi ? 'on' : ''}">${i + 1}</button>`).join('')}</div><button data-a="done">สรุปชุด</button>`;
    mn.innerHTML = `<div class="work"><div class="fig">${q.svg(S.r > 0)}</div><div class="side rv"><div class="ask"><span class="no">ข้อ ${S.qi + 1}</span><br>${q.ask}</div>
      <ol>${q.steps.slice(0, S.r).map((l, i) => `<li ${i < S.r - 1 ? 'style="animation:none"' : ''}>${l}</li>`).join('')}</ol>${last ? `<div class="ans"><small>คำตอบ</small>${CFG.ans(q)}</div>` : ''}</div></div>
      <div class="bar">${!last ? `<button class="go" data-a="step">💡 ${S.r ? 'ขั้นต่อไป' : 'ดูวิธีทำทีละขั้น'}</button><button data-a="all">แสดงทั้งหมด</button>` : (S.qi < S.items.length - 1 ? `<button class="go" data-a="rnext">ข้อถัดไป ›</button>` : `<button class="go" data-a="done">สรุปชุด ›</button>`)}</div>`;
    const sd = mn.querySelector('.side'); sd.scrollTop = sd.scrollHeight;
    return;
  }
  if (sc === 'done') {
    top.innerHTML = `<h1>จบ${nameOf(S.n)} 🎉</h1>`;
    mn.innerHTML = `<div class="cen"><h2>เฉลยทั้งชุด</h2>${S.used ? `<div style="font-weight:700;font-size:clamp(16px,2.2vw,24px)">ใช้เวลา ${mmss(S.used)}</div>` : ''}
      <table><tr><th>ข้อ</th><th>${CFG.col}</th><th>คำตอบ</th></tr>${S.items.map((q, i) => `<tr><td>${i + 1}</td><td>${BK.NAME[q.type]}</td><td><b>${CFG.ans(q)}</b></td></tr>`).join('')}</table>
      <button class="big" data-a="again">🔁 ทำชุดนี้อีกครั้ง</button><button class="big alt" data-a="rev0">ดูเฉลยทีละข้อ</button><button class="big alt" data-a="nextset">ชุดถัดไป ›</button><button class="big alt" data-a="home">หน้าเลือกชุด</button></div>`;
  }
}
function tick(init) {
  const t = $('tmr'); if (!t) return;
  if (S.timed) { t.textContent = '⏱ ' + mmss(S.left); t.classList.toggle('low', S.left <= 60); } else t.textContent = '♾ ' + mmss(S.el);
}
function startTimer() {
  stop(); S.tm = setInterval(() => {
    if (S.scr !== 'test' || S.paused) return;
    S.el++; if (S.timed) { S.left--; if (S.left <= 0) { tick(); return finish(true); } } tick();
  }, 1000);
}
function finish(timeout) {
  stop(); S.used = S.el; const lg = log(); lg[S.n] = { d: new Date().toISOString().slice(0, 10), t: S.el, timed: S.timed }; LS.set(CFG.key + '_log', lg);
  S.qi = 0; S.r = 0;
  if (timeout) { S.scr = 'review'; render(); const o = document.createElement('div'); o.className = 'ov'; o.innerHTML = `<div><h2>⏰ หมดเวลา!</h2><p style="font-size:24px;font-weight:700">ส่งคำตอบแล้ว มาดูเฉลยกัน</p><button class="big" id="okb">ดูเฉลย</button></div>`; document.body.appendChild(o); o.querySelector('#okb').onclick = () => o.remove(); return; }
  go('review');
}
function confirmSubmit() {
  const o = document.createElement('div'); o.className = 'ov';
  o.innerHTML = `<div><h2>ส่งคำตอบแล้วดูเฉลยไหม?</h2><p style="font-size:22px;font-weight:600">เมื่อส่งแล้วจะกลับไปแก้ไม่ได้</p><button class="big alt" id="cn">กลับไปทำต่อ</button><button class="big" id="ok">ส่งคำตอบ ✔</button></div>`;
  document.body.appendChild(o); o.querySelector('#cn').onclick = () => o.remove(); o.querySelector('#ok').onclick = () => { o.remove(); finish(false); };
}
document.addEventListener('click', e => {
  const t = e.target.closest('[data-open],[data-newset],[data-a],[data-t],[data-m],[data-q]'); if (!t) return; const d = t.dataset;
  if (d.open) { load(d.open[0] === 'b' ? d.open : +d.open); go('prep'); }
  else if (d.newset) { const n = setCount() + 1; LS.set(CFG.key + '_n', n); load(n); go('prep'); }
  else if (d.t != null) { S.timed = d.t === '1'; render(); }
  else if (d.m) { S.mins = +d.m; render(); }
  else if (d.q != null) { S.qi = +d.q; S.r = 0; if (S.scr === 'review') S.r = 0; render(); }
  else switch (d.a) {
    case 'home': stop(); go('home'); break;
    case 'start': S.qi = 0; S.el = 0; S.left = S.mins * 60; S.paused = false; go('test'); startTimer(); break;
    case 'peek': stop(); S.qi = 0; S.r = 0; S.used = 0; go('review'); break;
    case 'prev': S.qi--; render(); break;
    case 'next': S.qi++; render(); break;
    case 'submit': confirmSubmit(); break;
    case 'pause': { S.paused = true; const o = document.createElement('div'); o.className = 'ov'; o.innerHTML = `<div><h2>⏸ หยุดเวลาไว้</h2><button class="big" id="rs">▶ ทำต่อ</button></div>`; document.body.appendChild(o); o.querySelector('#rs').onclick = () => { S.paused = false; o.remove(); }; break; }
    case 'step': S.r++; render(); break;
    case 'all': S.r = S.items[S.qi].steps.length; render(); break;
    case 'rnext': S.qi++; S.r = 0; render(); break;
    case 'done': go('done'); break;
    case 'rev0': S.qi = 0; S.r = 0; go('review'); break;
    case 'again': load(S.n); go('prep'); break;
    case 'nextset': load(typeof S.n !== 'number' || S.n + 1 > setCount() ? 1 : S.n + 1); go('prep'); break;
  }
});
render();
}
