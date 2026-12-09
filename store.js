/* Candy Land: shared settings, default menu and data layer.
   With FIREBASE filled in, data lives in Firestore (shared between all phones).
   With FIREBASE empty, everything runs in "demo mode" inside this browser only. */
window.CL = (() => {
const CONFIG = {
  shop: 'Candy Land',
  shopAr: 'كاندي لاند',
  currency: '₪',
  ntfyTopic: 'kshk-cd2d5d69583f',   // قناة إشعارات تطبيق ntfy على تلفون صاحب الكشك
  dataTopic: 'kshkd-f09660347014b11d',  // قناة بيانات الطلبات لصفحة الأدمن (قبل ربط Firebase)
  whatsapp: '',                      // رقم واتساب مع رمز الدولة بدون + (اختياري)
  delivery: true,
  mapCenter: [31.9, 35.2],          // مركز الخريطة الافتراضي (حطه على مكان الكشك)
  mapZoom: 9,
  demoPin: '1234',                   // رمز دخول لوحة الأدمن في وضع التجربة فقط
  imgBase: 'https://meedmenu.com/uploads/products/'
};
// انسخ إعدادات Firebase هون (Project settings > Your apps > Web app)
const FIREBASE = { apiKey: '', authDomain: '', projectId: '', appId: '' };

const o = (...a) => a.map(([l, p]) => ({ l, p, c: 0 }));
const one = p => [{ l: '', p, c: 0 }];
const MENU = [
 { id: 'fishesh', name: 'فشافيش', desc: 'كريب مقطع حبات صغيرة مغرّق بالصوص، اختار العدد.', items: [
  { id: 'fs', n: 'فشافيش', img: '69a17dfc8cb8b.jpg', star: 1, opts: o(['10 حبات', 10], ['15 حبة', 15], ['20 حبة', 20], ['25 حبة', 25], ['30 حبة', 30], ['35 حبة', 35]) }] },
 { id: 'crepe', name: 'كريب', desc: 'كريب طازة من الصاج.', items: [
  { id: 'cr1', n: 'كريب عادي', img: '69a2321521c15.jpeg', opts: one(12) },
  { id: 'cr2', n: 'كريب فواكه', img: '69a232b816052.jpeg', opts: one(16) },
  { id: 'cr3', n: 'كريب دبي', img: '69a2c8c459a17.jpeg', star: 1, opts: one(18) },
  { id: 'cr4', n: 'كريب كتكات وكندر', img: '69a2c95686a66.jpeg', opts: one(14) }] },
 { id: 'waffle', name: 'وافل', desc: 'مقرمش من برا وطري من جوا.', items: [
  { id: 'wf1', n: 'اصبع وافل', img: '69a0aa5745258.jpg', opts: one(5) },
  { id: 'wf2', n: 'فطيرة الوافل بالفواكه', img: '69a0ad4b7174e.jpg', opts: one(15) },
  { id: 'wf3', n: 'فطيرة الوافل بالشوكلاته والمكسرات', img: '69a0acdf7609b.jpg', opts: one(10) }] },
 { id: 'sweets', name: 'حلويات مميزة', desc: '', items: [
  { id: 'hp', n: 'كاسة السعادة', d: 'فواكه ومكسرات وفشافيش وشوكلاته', img: '69a47dde7907f.jpeg', star: 1, opts: one(12) },
  { id: 'pk1', n: 'بيتزا بانكيك بالشوكلاته والمكسرات', img: '69a482e5c8ec5.png', opts: one(25) },
  { id: 'pk2', n: 'بيتزا بانكيك بالفواكه', img: '69a1fdb7cfc92.webp', opts: one(35) },
  { id: 'kn', n: 'كنافه ناعمه', d: 'صحن كنافه', img: '69a2cf313d411.jpeg', opts: one(10) },
  { id: 'ck', n: 'كوكتيل بالفواكه والمكسرات', img: '69a2d03a69f8e.jpeg', opts: o(['صغير', 8], ['وسط', 12], ['كبير', 15]) }] },
 { id: 'shake', name: 'ميلك شيك', desc: 'كاسة كبيرة، كل الأنواع بنفس السعر.', items: [
  ['كراميل', '6b006729dbac4.webp'], ['نوتيلا', '69a22fe5be335.jpeg'], ['لوتس', '69a22ff8c435d.webp'], ['فراوله', '69a22d1f5d79b.webp'], ['كيندر', '69a22d8e2cc84.webp'],
  ['شوكلاته', '69a22e0ef248e.webp'], ['كوكيز', '69a22eb8b57f9.png'], ['اوريو', '69a22f6e27773.webp'], ['بلو انجل', '69a230c663eab.jpeg'], ['فانيلا', '69a2315673c37.webp']
 ].map(([n, img], i) => ({ id: 'ms' + i, n: 'ميلك شيك ' + n, img, opts: one(9) })) },
 { id: 'mojito', name: 'موهيتو', desc: 'موهيتو بـ 4، واختار الإضافة إذا بدك.', items: [
  ['فراولة', '69a0a72421eff.webp'], ['علكة', '69a0a76b44976.webp'], ['بسفلورا', '69a0a7d8a4c62.jpg'], ['كيوي', '69a0a7f9e5623.jpg'], ['ملبس', '69a1d38530b20.jpeg'],
  ['منجا', '69a0a8925dfef.jpg'], ['نعنع', '69a0a8b6b748c.jpg'], ['خوخ', '69a0a8f330419.jpg'], ['بلو هواي', '69a0aa0052cc3.jpg'], ['بطيخ', '69a0a935d8096.webp'],
  ['توت بري', '69a0a9723bba1.jpg'], ['شمام', '69a0a990362e0.jpg'], ['فاكهة التنين', '69a1e33325eb3.jpeg'], ['بلوبيري', '69a0a9a69db10.jpg']
 ].map(([n, img], i) => ({ id: 'mj' + i, n: 'موهيتو ' + n, img, opts: o(['عادي', 4], ['مع بلو', 8], ['مع XL', 9], ['مع هايبي', 6], ['مع كوول', 6], ['مع سبرايت', 6]) })) },
 { id: 'cold', name: 'ايسات وعصائر', desc: '', items: [
  { id: 'ic1', n: 'ايس تي', img: '69d10155ac2c8.png', opts: one(5) },
  { id: 'ic2', n: 'آيس كوفي', img: '69a2ca39d1cc8.jpeg', opts: o(['عادي', 5], ['فانيلا', 7]) },
  { id: 'ic3', n: 'ايس بسفلورا', img: '69a2cc3a752fd.jpeg', opts: one(5) },
  { id: 'ic4', n: 'ايس فراوله', img: '69a2cca63734f.webp', opts: one(5) },
  { id: 'ju1', n: 'عصير منجا', img: '69e52239aeac7.jpeg', opts: one(9) },
  { id: 'ju2', n: 'ليمون ونعنع', img: '69a2cd6862984.jpeg', opts: o(['صغير', 5], ['وسط', 7], ['كبير', 9]) }] },
 { id: 'food', name: 'وجبات', desc: '', items: [
  { id: 'fd1', n: 'بيتزا بالخضار', img: '6b00669b336fe.jpeg', opts: one(12) },
  { id: 'fd2', n: 'بيتزا سلامي', img: '6b0066dc9f04a.jpeg', opts: one(14) },
  { id: 'fd3', n: 'مسحب', img: '69c04bceef50a.jpeg', opts: o(['وجبة مع بطاطا', 15], ['ساندويش مسحب', 10]) },
  { id: 'fd4', n: 'مكس كراش', d: 'وجبة قطع سنتشل مع البطاطا والصوص', img: '69a2d381424ed.jpeg', opts: one(15) }] }
];

const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const money = n => { n = Math.round((+n || 0) * 100) / 100; return (n % 1 ? n.toFixed(2) : String(n)) + ' ' + CONFIG.currency; };
const img = it => !it.img ? '' : /^(https:|data:|blob:)/.test(it.img) ? it.img : CONFIG.imgBase + it.img;
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const dayKey = (d = new Date()) => { d = new Date(d); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };

/* ---------- data layer ---------- */
const COLS = ['orders', 'expenses', 'staff', 'shifts'];
const live = !!(FIREBASE.apiKey && FIREBASE.projectId && window.firebase && firebase.firestore);
let fs = null, auth = null;
if (live) { firebase.initializeApp(FIREBASE); fs = firebase.firestore(); auth = firebase.auth(); }
// relay mode: no database yet, website orders travel through ntfy.sh to the admin page, everything else stays on the admin device
const relay = !live && /^https?:$/.test(location.protocol) && !/claude/.test(location.hostname);

// demo mode: localStorage, synced across tabs of the same browser
const LS = 'candyland-demo-v1';
const memo = (() => { try { return JSON.parse(localStorage.getItem(LS)) || {}; } catch (_) { return {}; } })();
COLS.forEach(c => memo[c] = memo[c] || {});
const subs = {};
const persist = () => { try { localStorage.setItem(LS, JSON.stringify(memo)); } catch (_) {} };
const fire = c => (subs[c] || []).forEach(cb => cb(list(c)));
const list = c => Object.entries(memo[c] || {}).map(([id, v]) => ({ id, ...v }));
addEventListener('storage', e => { if (e.key !== LS) return; try { Object.assign(memo, JSON.parse(e.newValue)); } catch (_) {} COLS.concat('menu').forEach(fire); });

function ingest(o) { if (!o || !o.id || memo.orders[o.id]) return false; const { id, ...rest } = o; memo.orders[id] = rest; return true; }
const api = {
  live, relay,
  async submitOrder(order) { // used by the customer page
    if (live || !relay) return api.add('orders', order);
    const r = await fetch('https://ntfy.sh/', { method: 'POST', body: JSON.stringify({ topic: CONFIG.dataTopic, message: JSON.stringify({ id: uid(), ...order }) }) });
    if (!r.ok) throw new Error('send failed');
  },
  startRelay(onErr) { // used by the admin page: pull the last 12h of website orders, then listen live
    if (live || !relay) return;
    const take = line => { try { const m = JSON.parse(line); if (m.event === 'message' && ingest(JSON.parse(m.message))) return 1; } catch (_) {} return 0; };
    fetch(`https://ntfy.sh/${CONFIG.dataTopic}/json?poll=1&since=12h`).then(r => r.text()).then(t => { let n = 0; t.split('\n').forEach(l => n += take(l)); if (n) { persist(); fire('orders'); } }).catch(() => onErr && onErr());
    const es = new EventSource(`https://ntfy.sh/${CONFIG.dataTopic}/sse`);
    es.onmessage = e => { if (take(e.data)) { persist(); fire('orders'); } };
    es.onerror = () => onErr && onErr(); es.onopen = () => onErr && onErr(true);
  },
  watch(c, cb) { // cb(array of {id,...})
    if (live) return fs.collection(c).onSnapshot(s => cb(s.docs.map(d => ({ id: d.id, ...d.data() }))), e => console.warn(c, e));
    (subs[c] = subs[c] || []).push(cb); cb(list(c)); return () => {};
  },
  async add(c, data) {
    const id = uid();
    if (live) { await fs.collection(c).doc(id).set(data); return id; }
    memo[c][id] = data; persist(); fire(c); return id;
  },
  async update(c, id, patch) {
    if (live) return fs.collection(c).doc(id).update(patch);
    memo[c][id] = { ...memo[c][id], ...patch }; persist(); fire(c);
  },
  async remove(c, id) {
    if (live) return fs.collection(c).doc(id).delete();
    delete memo[c][id]; persist(); fire(c);
  },
  watchMenu(cb) {
    if (live) return fs.doc('settings/menu').onSnapshot(s => cb(s.exists && s.data().cats ? s.data().cats : MENU), () => cb(MENU));
    (subs.menu = subs.menu || []).push(() => cb(memo.menu || MENU)); cb(memo.menu || MENU);
  },
  async saveMenu(cats) {
    if (live) return fs.doc('settings/menu').set({ cats: JSON.parse(JSON.stringify(cats)) });
    memo.menu = cats; persist(); fire('menu');
  },
  onAuth(cb) {
    if (live) return auth.onAuthStateChanged(u => cb(u ? { email: u.email } : null));
    cb(sessionStorage.getItem('cl-admin') ? { email: 'demo' } : null);
  },
  async signIn(email, pw) {
    if (live) return auth.signInWithEmailAndPassword(email, pw);
    if (pw !== CONFIG.demoPin) throw new Error('رمز غلط');
    sessionStorage.setItem('cl-admin', '1'); location.reload();
  },
  signOut() { if (live) return auth.signOut(); sessionStorage.removeItem('cl-admin'); location.reload(); },
  async notify(title, message, phone, loc) {
    if (!CONFIG.ntfyTopic) return;
    const ctl = new AbortController(); const t = setTimeout(() => ctl.abort(), 10000);
    try {
      await fetch('https://ntfy.sh/', { method: 'POST', signal: ctl.signal, body: JSON.stringify({
        topic: CONFIG.ntfyTopic, title, message, priority: 5, tags: ['bell'],
        actions: [phone && { action: 'view', label: 'اتصل بالزبون', url: 'tel:' + phone.replace(/[^\d+]/g, '') }, loc && { action: 'view', label: 'افتح الموقع', url: `https://www.google.com/maps/dir/?api=1&destination=${loc.lat},${loc.lng}` }].filter(Boolean) }) });
    } catch (_) {} finally { clearTimeout(t); }
  }
};
/* claude.ai link mode: the page's own shared database (orders, menu, accounts, staff), live on every device */
const inClaude = !live && !!(window.claude && window.claude.use);
let adb = null;
const ready = !inClaude ? Promise.resolve() : Promise.race([window.claude.use('db'), new Promise(r => setTimeout(() => r(null), 15000))]).then(d => { adb = d; }).catch(() => {});
if (inClaude) {
  const after = f => (...a) => ready.then(() => adb ? f(...a) : null);
  const docs = s => s.docs.map(d => ({ id: d.id, ...d.data() }));
  const local = { watch: api.watch, add: api.add, update: api.update, remove: api.remove, watchMenu: api.watchMenu, saveMenu: api.saveMenu };
  api.watch = (c, cb) => { ready.then(() => adb ? adb.collection(c).onSnapshot(s => cb(docs(s)), e => console.warn(c, e)) : local.watch(c, cb)); };
  api.add = async (c, data) => { await ready; if (!adb) return local.add(c, data); const id = uid(); await adb.collection(c).doc(id).set(JSON.parse(JSON.stringify(data))); return id; };
  api.update = async (c, id, patch) => { await ready; if (!adb) return local.update(c, id, patch); return adb.collection(c).doc(id).update(patch); };
  api.remove = async (c, id) => { await ready; if (!adb) return local.remove(c, id); return adb.collection(c).doc(id).delete(); };
  api.submitOrder = async order => { await ready; if (!adb) throw new Error('no db'); return api.add('orders', order); };
  api.watchMenu = cb => { cb(MENU); ready.then(() => adb ? adb.doc('settings/menu').onSnapshot(s => cb(s.exists && s.data().cats ? s.data().cats : MENU), () => {}) : local.watchMenu(cb)); };
  api.saveMenu = async cats => { await ready; if (!adb) return local.saveMenu(cats); return adb.doc('settings/menu').set({ cats: JSON.parse(JSON.stringify(cats)) }); };
}
api.ready = ready; api.mode = () => live ? 'firebase' : adb ? 'claude' : relay ? 'relay' : 'demo';
return { CONFIG, MENU, esc, money, img, uid, dayKey, ...api };
})();
