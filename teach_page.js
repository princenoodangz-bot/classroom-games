/* หน้าสอนฉายทีวีทีละขั้น ใช้ร่วมกันหลายเรื่อง — slides: [{t, sub, lines:[...], fig(k)}] */
function TeachPage(slides) {
let si = 0, k = 0;
const $ = id => document.getElementById(id);
function draw() {
  const s = slides[si], n = s.lines.length;
  $('dots').innerHTML = slides.map((_, i) => `<button class="${i === si ? 'on' : ''}" data-i="${i}">${i + 1}</button>`).join('');
  $('ttl').innerHTML = `${s.t}<small>${s.sub}</small>`;
  $('fig').innerHTML = s.fig(k);
  $('ls').innerHTML = s.lines.slice(0, k + 1).map((l, i) => `<li class="${i === k ? 'cur' : ''}" ${i < k ? 'style="animation:none"' : ''}>${l}</li>`).join('');
  $('ls').scrollTop = 1e6;
  $('pg').textContent = `${si + 1}/${slides.length}`;
  $('pv').disabled = si === 0 && k === 0; $('nx').disabled = si === slides.length - 1 && k === n - 1;
  $('nx').textContent = k === n - 1 && si < slides.length - 1 ? 'หัวข้อถัดไป ›' : 'ถัดไป ›';
}
function next() { const n = slides[si].lines.length; if (k < n - 1) k++; else if (si < slides.length - 1) { si++; k = 0; } draw(); }
function prev() { if (k > 0) k--; else if (si > 0) { si--; k = slides[si].lines.length - 1; } draw(); }
$('nx').onclick = next; $('pv').onclick = prev;
$('dots').onclick = e => { const b = e.target.closest('button'); if (b) { si = +b.dataset.i; k = 0; draw(); } };
document.addEventListener('keydown', e => { if (e.key === 'ArrowRight' || e.key === ' ') next(); else if (e.key === 'ArrowLeft') prev(); });
draw();
}
