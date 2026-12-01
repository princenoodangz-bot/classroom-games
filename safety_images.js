/* ที่เก็บภาพของเกมศึกอุบัติเหตุ — ภาพที่สร้างจากหน้า safety_admin.html เก็บใน IndexedDB ของเครื่องนั้น
   และถ้ามีไฟล์ img/safety/<id>.jpg ในเว็บ (ที่ผู้ดูแลใส่ไว้) ก็ใช้ภาพนั้น (ใช้ข้ามเครื่องได้)
   ฉากเพิ่มเอง: เก็บใน localStorage 'safety_custom' (+ ไฟล์ img/safety/scenes.json ถ้ามี) */
const SafetyImg = (() => {
  const mem = {}; let custom = [];
  const DB = 'cg_safety_img', ST = 'imgs';
  const open = () => new Promise((res, rej) => { try { const r = indexedDB.open(DB, 1); r.onupgradeneeded = () => r.result.createObjectStore(ST); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); } catch (e) { rej(e); } });
  const tx = (mode, fn) => open().then(db => new Promise((res, rej) => { const t = db.transaction(ST, mode), s = t.objectStore(ST), q = fn(s); t.oncomplete = () => res(q && q.result); t.onerror = () => rej(t.error); }));
  const probe = url => new Promise(res => { const i = new Image(); i.onload = () => res(true); i.onerror = () => res(false); i.src = url; });
  async function load(ids) {
    try { const all = await tx('readonly', s => s.getAllKeys()), vals = await Promise.all(all.map(k => tx('readonly', s => s.get(k)))); all.forEach((k, i) => { mem[k] = vals[i]; }); } catch (e) {}
    try { const r = await fetch('img/safety/scenes.json', { cache: 'no-store' }); if (r.ok) { const j = await r.json(); if (Array.isArray(j)) custom = j; } } catch (e) {}
    try { const c = JSON.parse(localStorage.getItem('safety_custom')); if (Array.isArray(c)) c.forEach(x => { if (!custom.some(y => y.id === x.id)) custom.push(x); }); } catch (e) {}
    const extra = [...new Set([...ids, ...custom.map(c => c.id)])];
    await Promise.all(extra.map(async id => { if (!mem[id] && await probe('img/safety/' + id + '.jpg')) mem[id] = 'img/safety/' + id + '.jpg'; }));
  }
  return {
    load, has: id => !!mem[id], url: id => mem[id], custom: () => custom,
    async put(id, dataUrl) { mem[id] = dataUrl; await tx('readwrite', s => s.put(dataUrl, id)); },
    async del(id) { delete mem[id]; await tx('readwrite', s => s.delete(id)); },
    all: () => ({ ...mem }),
    saveCustom(list) { custom = list; try { localStorage.setItem('safety_custom', JSON.stringify(list)); } catch (e) {} }
  };
})();
