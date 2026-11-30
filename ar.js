/* ============================================================
   ar.js — ไลบรารีกลางของเกมวิทยาศาสตร์แบบ AR (กล้อง + ตรวจจับมือ)
   ใช้ร่วมกันโดย sci_mixture / sci_digest / sci_rock / sci_project
   หลักคิด: ทุกอย่าง "แปลงท่ามือเป็นเมาส์เสมือน" (virtual pointer)
     - ชี้นิ้วค้าง (dwell)      = คลิก
     - จับจีบ หรือ กำมือ        = กดค้าง (ลากวางได้)
     - กำมือแล้วเคลื่อนไปชน    = "ชก" องค์ประกอบที่มี data-punch
   เกมจึงเขียนด้วย pointer events ชุดเดียว เล่นได้ทั้งมือ เมาส์ และทัช
   ============================================================ */
const AR = (() => {
  const W = 1280, H = 720;                       // พิกัดฉากภายใน 16:9
  const $ = (s, r = document) => r.querySelector(s);
  const cfg = { dwellMs: 500, punchCooldown: 650, dwellPunch: true };
  const hand = { on: false, x: 0, y: 0, press: false, pinch: false, fist: false };
  let stage, video, cv, cx, cursor, ring, scale = 1, camOn = false, hands = null, loopOn = false, busy = false;
  let lost = 0, pressCnt = 0, relCnt = 0, down = null, lastEl = null, dwellT0 = 0, dwellDone = false, lastPunch = 0, lastPunchEl = null;

  /* ---------- ฉาก 16:9 ปรับขนาดอัตโนมัติ ไม่ล้นจอ ---------- */
  function fit() {
    scale = Math.min(innerWidth / W, innerHeight / H);
    stage.style.transform = `translate(${(innerWidth - W * scale) / 2}px,${(innerHeight - H * scale) / 2}px) scale(${scale})`;
  }
  function init(opts = {}) {
    stage = $('#stage'); Object.assign(cfg, opts);
    stage.insertAdjacentHTML('afterbegin', '<video id="cam" playsinline muted></video>');
    stage.insertAdjacentHTML('beforeend', '<canvas id="skel" width="1280" height="720"></canvas>' +
      '<div id="hcur"><svg viewBox="0 0 80 80"><circle cx="40" cy="40" r="30" class="g"/><circle id="hring" cx="40" cy="40" r="30" class="p"/><circle cx="40" cy="40" r="7" class="d"/></svg></div>');
    video = $('#cam'); cv = $('#skel'); cx = cv.getContext('2d'); cursor = $('#hcur'); ring = $('#hring');
    fit(); addEventListener('resize', fit); addEventListener('orientationchange', () => setTimeout(fit, 200));
    document.addEventListener('pointerdown', () => ctx(), { passive: true });
    document.addEventListener('contextmenu', e => e.preventDefault());
    requestAnimationFrame(frame);
  }
  const toClient = (x, y) => { const r = stage.getBoundingClientRect(); return { x: r.left + x * scale, y: r.top + y * scale }; };
  const toStage = e => { const r = stage.getBoundingClientRect(); return { x: (e.clientX - r.left) / scale, y: (e.clientY - r.top) / scale }; };

  /* ---------- กล้อง + MediaPipe Hands ---------- */
  function loadScript(src) {
    return new Promise((ok, no) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = () => no(new Error('load ' + src)); document.head.appendChild(s); });
  }
  async function loadHands() {
    if (hands) return hands;
    let base = 'vendor/mediapipe-hands/';                     // ไฟล์อยู่ในเว็บเอง ไม่ต้องพึ่งอินเทอร์เน็ตภายนอก
    try { await loadScript(base + 'hands.js'); }
    catch (e) { base = 'https://cdn.jsdelivr.net/npm/@mediapipe/hands/'; await loadScript(base + 'hands.js'); }  // สำรอง: CDN
    const h = new Hands({ locateFile: f => base + f });
    h.setOptions({ maxNumHands: 1, modelComplexity: 0, minDetectionConfidence: .6, minTrackingConfidence: .5, selfieMode: false });
    h.onResults(onResults); await h.initialize(); hands = h; return h;
  }
  /* คืนค่า { ok:true } หรือ { ok:false, why:'denied'|'nocam'|'insecure'|'model' } — กล้องเปิดแล้วแต่โมเดลมือพัง = ยังเห็นภาพกล้อง */
  async function startCamera() {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) return { ok: false, why: 'insecure' };
    try {
      const st = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user', width: { ideal: 1280 }, height: { ideal: 720 } }, audio: false });
      video.srcObject = st; await video.play().catch(() => {}); camOn = true; stage.classList.add('camon');
    } catch (e) { return { ok: false, why: e && e.name === 'NotFoundError' ? 'nocam' : 'denied' }; }
    try { await loadHands(); loopOn = true; return { ok: true }; }
    catch (e) { console.warn('hands', e); return { ok: true, handsFail: true }; }
  }
  function stopCamera() {
    loopOn = false; camOn = false; stage.classList.remove('camon');
    if (video.srcObject) { video.srcObject.getTracks().forEach(t => t.stop()); video.srcObject = null; }
    setHand({ on: false }); cx.clearRect(0, 0, W, H);
  }
  async function frame() {
    if (loopOn && hands && !busy && video.readyState >= 2) { busy = true; try { await hands.send({ image: video }); } catch (e) {} busy = false; }
    tickDwell(); requestAnimationFrame(frame);
  }
  const CONN = [[0, 1], [1, 2], [2, 3], [3, 4], [0, 5], [5, 6], [6, 7], [7, 8], [5, 9], [9, 10], [10, 11], [11, 12], [9, 13], [13, 14], [14, 15], [15, 16], [13, 17], [17, 18], [18, 19], [19, 20], [0, 17]];
  const d2 = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
  function onResults(res) {
    cx.clearRect(0, 0, W, H);
    const lm = res.multiHandLandmarks && res.multiHandLandmarks[0];
    if (!lm) { if (++lost > 6) setHand({ on: false }); return; }
    lost = 0;
    const vw = video.videoWidth || 640, vh = video.videoHeight || 480, s = Math.max(W / vw, H / vh), ox = (W - vw * s) / 2, oy = (H - vh * s) / 2;
    const P = lm.map(p => ({ x: W - (p.x * vw * s + ox), y: p.y * vh * s + oy }));        // กลับซ้าย–ขวาเหมือนกระจก
    drawSkeleton(P);
    const size = d2(lm[0], lm[9]) || .1;                                                   // ขนาดฝ่ามือ ใช้เทียบสัดส่วน
    const pr = d2(lm[4], lm[8]) / size;                                                    // ระยะนิ้วโป้ง–ชี้
    const curled = [[8, 6], [12, 10], [16, 14], [20, 18]].filter(([t, p]) => d2(lm[t], lm[0]) < d2(lm[p], lm[0])).length;
    const pinch = hand.pinch ? pr < .55 : pr < .36, fist = curled >= 3 && pr > .4;
    const palm = { x: (P[0].x + P[5].x + P[9].x + P[13].x + P[17].x) / 5, y: (P[0].y + P[5].y + P[9].y + P[13].y + P[17].y) / 5 };
    const pt = fist ? palm : pinch ? { x: (P[4].x + P[8].x) / 2, y: (P[4].y + P[8].y) / 2 } : P[8];   // ชี้=ปลายนิ้ว กำมือ=กลางกำปั้น
    setHand({ on: true, x: pt.x, y: pt.y, pinch, fist, raw: true });
  }
  function drawSkeleton(P) {
    cx.lineWidth = 4; cx.strokeStyle = 'rgba(255,255,255,.55)'; cx.lineCap = 'round';
    cx.beginPath(); CONN.forEach(([a, b]) => { cx.moveTo(P[a].x, P[a].y); cx.lineTo(P[b].x, P[b].y); }); cx.stroke();
    cx.fillStyle = 'rgba(255,170,205,.9)'; P.forEach(p => { cx.beginPath(); cx.arc(p.x, p.y, 5, 0, 7); cx.fill(); });
  }

  /* ---------- มือ → เมาส์เสมือน ---------- */
  function setHand(s) {
    if (s.on === false) { if (hand.on) { hand.on = false; cursor.classList.remove('on'); release(); } hand.pinch = hand.fist = false; return; }
    const a = hand.on ? .45 : 1;                                                           // smoothing กันสั่น
    hand.x += (s.x - hand.x) * a; hand.y += (s.y - hand.y) * a; hand.on = true;
    hand.pinch = !!s.pinch; hand.fist = !!s.fist;
    const want = hand.pinch || hand.fist;                                                  // จับจีบหรือกำมือ = กด
    if (want) { relCnt = 0; if (++pressCnt >= 2 && !hand.press) { hand.press = true; press(); } }
    else { pressCnt = 0; if (++relCnt >= 3 && hand.press) { hand.press = false; release(); } }
    cursor.classList.add('on'); cursor.classList.toggle('prs', hand.press);
    cursor.style.transform = `translate(${hand.x - 40}px,${hand.y - 40}px)`;
    move();
  }
  const mk = (type, c, extra = {}) => new PointerEvent(type, Object.assign({ bubbles: true, cancelable: true, clientX: c.x, clientY: c.y, pointerId: 99, pointerType: 'mouse', isPrimary: true, button: 0, buttons: type === 'pointerup' ? 0 : 1, view: window }, extra));
  const under = c => { const e = document.elementFromPoint(c.x, c.y); return e; };
  function punchAt(c) {
    const r = 38 * scale;
    for (const [dx, dy] of [[0, 0], [r, 0], [-r, 0], [0, r], [0, -r]]) { const e = document.elementFromPoint(c.x + dx, c.y + dy), p = e && e.closest('[data-punch]'); if (p) return p; }
    return null;
  }
  function press() {
    const c = toClient(hand.x, hand.y), el = under(c); if (!el) return;
    down = { el, c }; el.dispatchEvent(mk('pointerdown', c)); if (el.closest('[data-punch]')) { lastPunch = performance.now(); lastPunchEl = el.closest('[data-punch]'); }
  }
  function move() {
    const c = toClient(hand.x, hand.y);
    if (hand.press) {
      document.dispatchEvent(mk('pointermove', c));
      const pe = punchAt(c);                                                                  // กำมือแล้วเคลื่อนไปชน = ชก (ตรวจรอบมือกว้างขึ้นเล็กน้อย)
      if (pe && (pe !== lastPunchEl || performance.now() - lastPunch > cfg.punchCooldown) && performance.now() - lastPunch > cfg.punchCooldown) { lastPunch = performance.now(); lastPunchEl = pe; pe.dispatchEvent(mk('pointerdown', c)); }
    }
  }
  function release() {
    if (!down) return; const c = toClient(hand.x, hand.y), el = under(c) || down.el;
    el.dispatchEvent(mk('pointerup', c)); document.dispatchEvent(mk('pointerup', c));
    const b = down.el.closest && down.el.closest('button,.arbtn'); if (b && el.closest && el.closest('button,.arbtn') === b) b.click();
    down = null;
  }
  /* ชี้นิ้วค้างบนปุ่ม/คำตอบ (.arbtn หรือ [data-punch]) ครบเวลา = เลือก */
  function tickDwell() {
    if (!hand.on || hand.press || !cfg.dwellMs) { setRing(0); lastEl = null; return; }
    const c = toClient(hand.x, hand.y), el = under(c), t = el && el.closest(cfg.dwellPunch === false ? '.arbtn,button:not([disabled])' : '.arbtn,[data-punch],button:not([disabled])');
    if (!t || t.classList.contains('nodwell') || t.disabled) { setRing(0); lastEl = null; return; }
    const now = performance.now();
    if (t !== lastEl) { lastEl = t; dwellT0 = now; dwellDone = false; }
    if (dwellDone) { setRing(0); return; }
    const p = (now - dwellT0) / cfg.dwellMs; setRing(p);
    if (p >= 1) { dwellDone = true; setRing(0); t.dispatchEvent(mk('pointerdown', c)); t.dispatchEvent(mk('pointerup', c)); if (t.matches('button,.arbtn')) t.click(); }
  }
  function setRing(p) { ring.style.strokeDashoffset = String(189 * (1 - Math.min(1, p))); }
  /* จำลองมือ (ใช้ตอนทดสอบ) — ผ่านเส้นทางเดียวกับมือจริง */
  function feed(x, y, o = {}) { if (x == null) { setHand({ on: false }); return; } setHand({ on: true, x, y, pinch: !!o.pinch, fist: !!o.fist }); }

  /* ---------- เสียง Web Audio (ไม่ใช้ไฟล์ภายนอก) ---------- */
  let AC = null, master = null, muted = false, musicOn = false, musicT = null, step = 0;
  function ctx() { if (!AC) { try { AC = new (window.AudioContext || window.webkitAudioContext)(); master = AC.createGain(); master.gain.value = .5; master.connect(AC.destination); } catch (e) {} } if (AC && AC.state === 'suspended') AC.resume(); return AC; }
  function tone(f, t0, dur, type = 'sine', vol = .25, f2 = null) {
    if (muted || !ctx()) return; const o = AC.createOscillator(), g = AC.createGain(), t = AC.currentTime + t0;
    o.type = type; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + dur);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + .02); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(master); o.start(t); o.stop(t + dur + .05);
  }
  const sfx = {
    ok: () => { [660, 880, 1175].forEach((f, i) => tone(f, i * .09, .25, 'triangle', .28)); },
    bad: () => { tone(300, 0, .22, 'sine', .22, 220); tone(240, .12, .25, 'sine', .18, 180); },
    pop: () => { tone(500, 0, .12, 'square', .18, 120); tone(1200, 0, .08, 'triangle', .15, 300); },
    tap: () => tone(700, 0, .06, 'triangle', .15),
    tick: () => tone(1000, 0, .05, 'square', .08),
    whoosh: () => tone(200, 0, .35, 'sawtooth', .08, 900),
    morph: () => { [392, 523, 659, 784, 1047].forEach((f, i) => tone(f, i * .07, .22, 'sine', .22)); tone(180, 0, .5, 'triangle', .12, 700); },
    start: () => { [523, 659, 784, 1047].forEach((f, i) => tone(f, i * .1, .22, 'triangle', .25)); },
    level: () => { [523, 659, 784, 659, 784, 1047].forEach((f, i) => tone(f, i * .1, .25, 'triangle', .25)); },
    end: () => { [784, 659, 784, 1047, 1319].forEach((f, i) => tone(f, i * .13, .3, 'triangle', .25)); },
  };
  /* ดนตรีพื้นหลังเบาๆ: อาร์เพจจิโอสเกลเมเจอร์ */
  function music(on) {
    musicOn = on; clearInterval(musicT); if (!on) return;
    const sc = [523, 587, 659, 784, 880, 784, 659, 587], bass = [262, 262, 349, 392];
    musicT = setInterval(() => { if (muted || !musicOn) return; const n = step++; tone(sc[n % 8], 0, .3, 'sine', .05); if (n % 4 === 0) tone(bass[(n / 4) % 4 | 0], 0, .6, 'triangle', .06); }, 330);
  }
  function setMuted(m) { muted = m; if (m) clearInterval(musicT); else if (musicOn) music(true); document.querySelectorAll('[data-mute]').forEach(b => b.textContent = m ? '🔇' : '🔊'); }

  /* ---------- ตัวช่วยทั่วไป ---------- */
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0;[a[i], a[j]] = [a[j], a[i]]; } return a; };
  const pick = a => a[Math.random() * a.length | 0];
  /* ประกายดาว/กระดาษสี ณ พิกัดฉาก */
  function burst(x, y, n = 18, kind = 'star') {
    const cols = ['#ffd166', '#ff8fab', '#8ecae6', '#95d5b2', '#cdb4db', '#ffb703'], marks = kind === 'star' ? ['⭐', '✨', '💫'] : null;
    for (let i = 0; i < n; i++) {
      const e = document.createElement('span'); e.className = 'bit'; const a = Math.random() * 6.283, d = 70 + Math.random() * 150;
      if (marks) { e.textContent = marks[i % 3]; e.style.fontSize = (20 + Math.random() * 22) + 'px'; } else { e.style.background = cols[i % cols.length]; e.style.width = '12px'; e.style.height = '18px'; e.style.borderRadius = '3px'; }
      e.style.left = x + 'px'; e.style.top = y + 'px'; stage.appendChild(e);
      e.animate([{ transform: 'translate(-50%,-50%) scale(.3) rotate(0)', opacity: 1 }, { transform: `translate(${Math.cos(a) * d - 8}px,${Math.sin(a) * d + 60 * Math.random()}px) scale(1) rotate(${Math.random() * 540}deg)`, opacity: 0 }], { duration: 800 + Math.random() * 500, easing: 'cubic-bezier(.2,.7,.3,1)' }).onfinish = () => e.remove();
    }
  }
  /* ข้อความลอยกลางจอ (ตอบถูก/ผิด) */
  function toast(text, kind = 'ok', ms = 1300, y = 360) {
    const t = document.createElement('div'); t.className = 'toast ' + kind; t.textContent = text; t.style.top = y + 'px'; stage.appendChild(t);
    t.animate([{ transform: 'translate(-50%,-30%) scale(.6)', opacity: 0 }, { transform: 'translate(-50%,-50%) scale(1.05)', opacity: 1, offset: .2 }, { transform: 'translate(-50%,-50%) scale(1)', opacity: 1, offset: .8 }, { transform: 'translate(-50%,-70%) scale(1)', opacity: 0 }], { duration: ms, easing: 'ease-out' }).onfinish = () => t.remove();
  }
  /* หน้าต่างขออนุญาตกล้อง — resolve 'cam' หรือ 'mouse' */
  function camPrompt(msg) {
    return new Promise(res => {
      const m = document.createElement('div'); m.className = 'screen modal';
      m.innerHTML = `<div class="panel"><h2>📷 เปิดกล้อง AR</h2><p>${msg || 'เกมจะใช้กล้องเป็นพื้นหลังและตรวจจับมือของคุณ<br>กด “อนุญาต” เมื่อเบราว์เซอร์ถาม (ภาพไม่ถูกบันทึกหรือส่งออกไปไหน)'}</p>
        <div class="row"><button class="btn go arbtn" data-v="cam">เปิดกล้อง</button><button class="btn ghost arbtn" data-v="mouse">เล่นโดยไม่ใช้กล้อง</button></div></div>`;
      m.addEventListener('click', e => { const b = e.target.closest('[data-v]'); if (b) { m.remove(); res(b.dataset.v); } });
      stage.appendChild(m);
    });
  }
  /* ข้อความแจ้งเตือนกลางจอ (ปิดเองเมื่อกด) */
  function notice(msg) {
    const m = document.createElement('div'); m.className = 'screen modal';
    m.innerHTML = `<div class="panel"><p style="margin:0 0 14px">${msg}</p><div class="row"><button class="btn go sm arbtn">ตกลง</button></div></div>`;
    m.addEventListener('click', e => { if (e.target.closest('button')) m.remove(); }); stage.appendChild(m);
  }
  /* ปุ่มเปิด/ปิดกล้อง: ขออนุญาต → เปิด → อัปเดตป้ายปุ่ม (ใช้ได้ทุกเกม) */
  async function camToggle(btn, onChange) {
    const lab = () => { document.querySelectorAll('[data-cam]').forEach(b => { b.classList.toggle('pink', camOn); b.textContent = b.dataset.cam === 'icon' ? '📷' : (camOn ? '📷 ปิดกล้อง' : '📷 เปิดกล้อง AR'); }); if (onChange) onChange(camOn); };
    if (camOn) { stopCamera(); lab(); return; }
    const c = await camPrompt(); if (c !== 'cam') return;
    const err = await openCamera(); lab(); if (err) notice(err);
  }
  /* ขออนุญาต → เปิดกล้อง (ใช้กับปุ่ม "เริ่มเกมด้วยกล้อง AR") — ถ้าเปิดไม่ได้ แจ้งข้อความแล้วเล่นด้วยเมาส์/ทัชต่อได้ */
  async function camStart() {
    if (camOn) return true;
    const c = await camPrompt(); if (c !== 'cam') return false;
    const err = await openCamera(); document.querySelectorAll('[data-cam]').forEach(b => { b.classList.toggle('pink', camOn); b.textContent = b.dataset.cam === 'icon' ? '📷' : (camOn ? '📷 ปิดกล้อง' : '📷 เปิดกล้อง AR'); });
    if (err) notice(err); return camOn;
  }
  const CAMERR = {
    denied: 'ไม่สามารถเปิดกล้องได้ คุณยังสามารถเล่นด้วยเมาส์หรือการแตะหน้าจอได้ (ถ้าต้องการใช้กล้อง ให้กดไอคอนกุญแจ/กล้องที่แถบที่อยู่เว็บ แล้วเลือก “อนุญาต”)',
    nocam: 'ไม่พบกล้องในเครื่องนี้ แต่ยังเล่นด้วยเมาส์หรือการแตะหน้าจอได้',
    insecure: 'เบราว์เซอร์นี้ไม่รองรับการเปิดกล้อง (ต้องเปิดผ่านลิงก์ https) แต่ยังเล่นด้วยเมาส์หรือการแตะหน้าจอได้',
  };
  /* เปิดกล้องพร้อมหน้าโหลด คืนข้อความ error (หรือ null ถ้าสำเร็จ) */
  async function openCamera() {
    const ld = document.createElement('div'); ld.className = 'screen modal'; ld.innerHTML = '<div class="panel"><div class="spin"></div><h2>กำลังเปิดกล้องและโหลดระบบตรวจจับมือ…</h2><p>รอสักครู่นะ</p></div>'; stage.appendChild(ld);
    const r = await startCamera(); ld.remove();
    if (!r.ok) return CAMERR[r.why] || CAMERR.denied;
    if (r.handsFail) return 'เปิดกล้องได้ แต่โหลดระบบตรวจจับมือไม่สำเร็จ จึงเล่นด้วยเมาส์หรือการแตะหน้าจอแทน';
    return null;
  }
  return { W, H, hand, cfg, init, fit, toClient, toStage, startCamera, stopCamera, openCamera, camPrompt, camToggle, camStart, notice, feed, sfx, music, setMuted, isMuted: () => muted, shuffle, pick, burst, toast, ctx, isCam: () => camOn,
    get stage() { return stage; } };
})();
