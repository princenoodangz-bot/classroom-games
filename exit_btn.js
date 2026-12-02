/* ปุ่มออกจากเกม (ใช้ร่วมทุกเกม): แตะ ✕ แล้วยืนยัน → กลับหน้าแรก */
(() => {
  const css = document.createElement('style');
  css.textContent = `#exitBtn{position:fixed;z-index:9990;top:6px;left:6px;width:34px;height:34px;border-radius:50%;border:2px solid rgba(90,72,176,.35);background:rgba(255,255,255,.82);color:#5a48b0;font:800 18px/1 system-ui,sans-serif;display:flex;align-items:center;justify-content:center;padding:0;box-shadow:0 2px 6px rgba(0,0,0,.15);touch-action:manipulation;-webkit-tap-highlight-color:transparent}
body.multi #exitBtn{top:calc(50% - 17px);left:4px}
#exitAsk{position:fixed;inset:0;z-index:9999;display:none;align-items:center;justify-content:center;background:rgba(40,30,80,.45);font-family:Kanit,Thonburi,system-ui,sans-serif}
#exitAsk.show{display:flex}
#exitAsk div{background:#fff;border-radius:24px;padding:22px 26px;text-align:center;box-shadow:0 14px 40px rgba(0,0,0,.3);max-width:86vw}
#exitAsk h2{margin:0 0 14px;font-size:24px;color:#3b4260}
#exitAsk button{font:inherit;font-weight:800;font-size:20px;border:0;border-radius:16px;padding:10px 22px;margin:0 5px;color:#fff;background:#6a56d6;box-shadow:0 4px 0 #4a3aa8}
#exitAsk button.n{background:#e6e3f3;color:#5a48b0;box-shadow:0 4px 0 #c9c3e3}`;
  document.head.appendChild(css);
  const b = document.createElement('button'); b.id = 'exitBtn'; b.type = 'button'; b.setAttribute('aria-label', 'ออกจากเกม'); b.textContent = '✕';
  const ask = document.createElement('div'); ask.id = 'exitAsk';
  ask.innerHTML = '<div><h2>ออกจากเกมไปหน้าแรก?</h2><button class="n" data-k="no">เล่นต่อ</button><button data-k="yes">ออกเลย</button></div>';
  const stop = e => e.stopPropagation();
  ['pointerdown', 'pointerup', 'mousedown', 'mouseup', 'touchstart', 'touchend'].forEach(n => { b.addEventListener(n, stop); ask.addEventListener(n, stop); });
  b.addEventListener('click', e => { e.stopPropagation(); ask.classList.add('show'); });
  ask.addEventListener('click', e => { e.stopPropagation(); const k = e.target.dataset && e.target.dataset.k; if (k === 'yes') location.href = 'index.html'; else if (k === 'no' || e.target === ask) ask.classList.remove('show'); });
  document.body.appendChild(b); document.body.appendChild(ask);
})();
