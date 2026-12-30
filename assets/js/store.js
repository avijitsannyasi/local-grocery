/* The shop's data and rules, kept in this browser (localStorage).
   Customer pages and admin pages read and write the same store, so an order placed on one side
   shows up on the other at once, also across tabs and frames.
   In production each DB.* action becomes one API call; the screens stay the same. */
(function () {
  'use strict';
  const KEY = 'rg_db', VER = 5;
  const MIN = 60e3, DAY = 864e5;
  const SEED = window.SEED;

  const FLOW = ['PLACED', 'ACCEPTED', 'PACKED', 'OUT_FOR_DELIVERY', 'DELIVERED'];
  const NEXT = {
    PLACED: ['ACCEPTED', 'REJECTED', 'CANCELLED'],
    ACCEPTED: ['PACKED', 'CANCELLED'],
    PACKED: ['OUT_FOR_DELIVERY', 'CANCELLED'],
    OUT_FOR_DELIVERY: ['DELIVERED', 'DELIVERY_FAILED'],
    DELIVERY_FAILED: ['OUT_FOR_DELIVERY', 'CANCELLED'],
    DELIVERED: [], REJECTED: [], CANCELLED: [],
  };
  const OPEN = ['PLACED', 'ACCEPTED', 'PACKED', 'OUT_FOR_DELIVERY', 'DELIVERY_FAILED'];
  const SLOTS = [
    { id: 'am', label: '8 – 11 am', from: 8 },
    { id: 'noon', label: '12 – 3 pm', from: 12 },
    { id: 'pm', label: '4 – 7 pm', from: 16 },
  ];

  const dayKey = (t) => { const d = new Date(t); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
  const err = (code, msg) => Object.assign(new Error(msg), { code });

  /* ---------- first run: two weeks of believable trading ---------- */
  function seed() {
    const now = Date.now();
    let r = 20261204;
    const rnd = () => ((r = (r * 1103515245 + 12345) % 2147483648) / 2147483648);
    const pick = (a) => a[Math.floor(rnd() * a.length)];
    const d = {
      ver: VER, seq: 101, nid: 1000,
      settings: { ...SEED.settings },
      categories: SEED.categories.map((c) => ({ ...c, active: true })),
      products: SEED.products.map((p) => ({ ...p })),
      areas: SEED.areas.map((a) => ({ ...a })),
      trucks: SEED.trucks.map((t) => ({ ...t })),
      users: [], addresses: [], orders: [], messages: [], moves: [], notes: [],
    };
    SEED.customers.forEach((c, i) => {
      d.users.push({ id: i + 1, name: c[0], phone: c[1], email: '', since: now - (40 - i * 2) * DAY });
      d.addresses.push({ id: i + 1, userId: i + 1, name: c[0], phone: c[1], line: c[3], areaId: c[2], tag: 'Home', pin: i % 3 !== 2, def: true });
    });
    d.addresses.push({ id: 50, userId: 1, name: 'Rina Das', phone: '9876543210', line: 'Near primary school', areaId: 5, tag: 'Parents', pin: false, def: false });
    d.products.forEach((p) => d.moves.push({ id: d.nid++, t: now - 21 * DAY, pid: p.id, type: 'RESTOCK', qty: p.on + 40, note: 'Opening stock', by: 'Arnab' }));

    const make = (uid, created, status, items, o = {}) => {
      const u = d.users[uid - 1], a = d.addresses[uid - 1], ar = d.areas.find((x) => x.id === a.areaId);
      const lines = items.map(([id, qty]) => { const p = d.products.find((x) => x.id === id); return { id, qty, name: p.name, bn: p.bn, unit: p.unit, price: p.price, img: p.img }; });
      const subtotal = lines.reduce((s, l) => s + l.price * l.qty, 0);
      const fee = subtotal >= d.settings.threshold ? 0 : ar.fee ?? d.settings.fee;
      const dt = new Date(created), seq = d.seq++;
      const ord = {
        id: seq, no: `RG-${String(dt.getFullYear()).slice(2)}${String(dt.getMonth() + 1).padStart(2, '0')}-${String(seq).padStart(4, '0')}`,
        userId: uid, name: u.name, phone: u.phone,
        addr: { line: a.line, village: ar.name, villageBn: ar.bn, pin: ar.pin, gps: a.pin }, items: lines, subtotal, fee, total: subtotal + fee,
        slot: { id: 'now', day: dayKey(created), due: created + ar.eta * MIN }, note: o.note || '', status, createdAt: created, truckId: o.truck || null, paid: status === 'DELIVERED', cash: 0, events: [],
      };
      const end = status === 'DELIVERY_FAILED' ? 3 : Math.max(0, FLOW.indexOf(status));
      const gap = o.gap || [0, 1, 6, 10, 21];
      for (let i = 0; i <= end; i++) ord.events.push({ s: FLOW[i], t: created + gap[i] * MIN, by: i ? 'shop' : 'customer', note: '' });
      if (['DELIVERY_FAILED', 'REJECTED', 'CANCELLED'].includes(status)) ord.events.push({ s: status, t: created + (status === 'DELIVERY_FAILED' ? gap[4] : 2) * MIN, by: status === 'CANCELLED' ? 'customer' : 'shop', note: o.reason });
      if (status === 'DELIVERED') {
        ord.cash = ord.total;
        lines.forEach((l) => d.moves.push({ id: d.nid++, t: created + gap[4] * MIN, pid: l.id, type: 'SALE', qty: -l.qty, note: ord.no, by: 'shop' }));
      }
      d.orders.push(ord);
      return ord;
    };
    const popular = [101, 102, 103, 311, 310, 412, 412, 501, 501, 502, 503, 505, 508, 701, 215, 312, 112, 801, 415, 601, 602, 107, 516, 803, 706];
    const basket = () => { const m = new Map(); const n = 2 + Math.floor(rnd() * 5); while (m.size < n) m.set(pick(popular), 1 + Math.floor(rnd() * 2.4)); return [...m]; };
    const midnight = new Date(now).setHours(0, 0, 0, 0);
    for (let day = 13; day >= 1; day--) {
      const n = 5 + Math.floor(rnd() * 4), times = [];
      for (let i = 0; i < n; i++) times.push(midnight - day * DAY + (7.2 + rnd() * 9) * 60 * MIN);
      times.sort((a, b) => a - b).forEach((t) => {
        const bad = rnd() < 0.06;
        make(1 + Math.floor(rnd() * 10), t, bad ? 'CANCELLED' : 'DELIVERED', basket(), { truck: 1 + Math.floor(rnd() * 3), reason: 'Ordered by mistake' });
      });
    }
    const ago = (m) => now - m * MIN;
    make(10, ago(330), 'DELIVERED', [[102, 1], [503, 1], [702, 1]], { truck: 1 });
    make(9, ago(310), 'DELIVERED', [[101, 1], [311, 1], [413, 1]], { truck: 1 });
    make(4, ago(70), 'DELIVERY_FAILED', [[102, 1], [502, 1], [505, 1]], { truck: 2, reason: 'Door locked, customer not reachable' });
    make(5, ago(240), 'DELIVERED', [[215, 1], [501, 2], [412, 3]], { truck: 3 });
    make(6, ago(200), 'REJECTED', [[214, 3]], { reason: 'Item out of stock' });
    make(1, ago(14), 'OUT_FOR_DELIVERY', [[101, 1], [412, 3]], { truck: 1, note: 'Please call before coming', gap: [0, 1, 5, 9] });
    make(7, ago(16), 'OUT_FOR_DELIVERY', [[505, 1], [503, 2], [508, 1], [516, 1]], { truck: 1, gap: [0, 2, 7, 10] });
    make(8, ago(11), 'PACKED', [[102, 1], [103, 1], [312, 1], [801, 1]], { gap: [0, 2, 8] });
    make(6, ago(6), 'ACCEPTED', [[101, 2], [215, 1], [602, 1], [601, 2]], { gap: [0, 2] });
    const k = make(2, ago(4), 'PLACED', [[102, 1], [103, 1], [215, 1], [310, 1]]);
    make(3, ago(2), 'PLACED', [[501, 1], [502, 1], [702, 1], [803, 1]]);
    const rina = d.orders.find((o) => o.userId === 1 && o.status === 'OUT_FOR_DELIVERY');
    const say = (o, from, t, text, seen) => d.messages.push({ id: d.nid++, orderId: o.id, from, t, text, seenC: from === 'c' || seen, seenS: from === 's' || seen });
    say(rina, 's', rina.createdAt + 2 * MIN, 'We are packing your order now. Is someone at home?', true);
    say(rina, 'c', rina.createdAt + 3 * MIN, 'Yes, I am home', true);
    say(rina, 's', rina.createdAt + 10 * MIN, `Truck has left. Sukumar will call you. Please keep ₹${rina.total / 100} ready.`, false);
    say(k, 'c', ago(3), 'Can you send 2 kg dal instead of 1?', false);
    d.moves.push({ id: d.nid++, t: now - 5 * DAY, pid: 101, type: 'RESTOCK', qty: 50, note: 'Supplier bill 883', by: 'Arnab' });
    d.moves.push({ id: d.nid++, t: now - 3 * DAY, pid: 101, type: 'DAMAGE', qty: -2, note: 'Torn packets', by: 'Arnab' });
    rina.events.forEach((e) => d.notes.push({ id: d.nid++, userId: 1, t: e.t, orderId: rina.id, type: e.s, read: e.s !== 'OUT_FOR_DELIVERY' }));
    return d;
  }

  /* ---------- load, save, sync between tabs ---------- */
  let db, raw;
  function load() {
    const s = localStorage.getItem(KEY);
    if (s && s === raw) return false;
    try { db = JSON.parse(s); } catch (e) { db = null; }
    if (!db || db.ver !== VER) { db = seed(); raw = JSON.stringify(db); localStorage.setItem(KEY, raw); return true; }
    raw = s;
    return true;
  }
  const fire = () => document.dispatchEvent(new CustomEvent('store:change'));
  function save() {
    const next = JSON.stringify(db);
    try { localStorage.setItem(KEY, next); } catch (e) { db = JSON.parse(raw); throw err('STORAGE_FULL', 'This browser is out of space. Try a smaller photo.'); }
    raw = next;
    fire();
  }
  load();
  window.addEventListener('storage', (e) => { if (e.key === null || (e.key || '').startsWith('rg_')) { load(); fire(); } });
  setInterval(() => { if (localStorage.getItem(KEY) !== raw) { load(); fire(); } }, 2000); // for file:// pages, where storage events are not guaranteed

  /* ---------- reading ---------- */
  const by = (list, id) => db[list].find((x) => x.id === +id);
  const reserved = (pid) => db.orders.reduce((s, o) => (OPEN.includes(o.status) ? s + o.items.reduce((a, l) => a + (l.id === pid ? l.qty : 0), 0) : s), 0);
  const available = (p) => Math.max(0, p.on - reserved(p.id));
  const maxOf = (p) => Math.min(available(p), p.max || db.settings.maxQty);
  const catOn = (id) => { const c = db.categories.find((x) => x.id === id); return !c || c.active; };
  const shown = (p) => p.active && !p.archived && catOn(p.cat);

  const DB = (window.DB = {
    FLOW, NEXT, OPEN, SLOTS, DAY, dayKey,
    get d() { return db; },
    product: (id) => by('products', id), order: (id) => by('orders', id), user: (id) => by('users', id),
    truck: (id) => by('trucks', id), area: (id) => by('areas', id), cat: (id) => db.categories.find((c) => c.id === id),
    reserved, available, maxOf, shown,
    shop: () => db.products.filter(shown),
    isLow: (p) => !p.archived && available(p) <= p.low,
    addresses: (uid) => db.addresses.filter((a) => a.userId === uid).sort((a, b) => b.def - a.def),
    ordersOf: (uid) => db.orders.filter((o) => o.userId === uid).sort((a, b) => b.createdAt - a.createdAt),
    messages: (oid) => db.messages.filter((m) => m.orderId === +oid),
    notes: (uid) => db.notes.filter((n) => n.userId === uid).sort((a, b) => b.t - a.t),
    unreadShop: () => db.messages.filter((m) => !m.seenS).length,
    feeFor: (areaId) => { const a = areaId && by('areas', areaId); return a && a.fee != null ? a.fee : db.settings.fee; },
  });

  /* ---------- who is logged in ---------- */
  DB.me = () => { const id = +localStorage.getItem('rg_user'); return id ? DB.user(id) || null : null; };
  DB.login = (phone) => { const u = db.users.find((x) => x.phone === phone && !x.deleted); if (u) localStorage.setItem('rg_user', u.id); return u; };
  DB.register = (phone, name) => {
    const u = { id: db.nid++, name, phone, email: '', since: Date.now() };
    db.users.push(u); localStorage.setItem('rg_user', u.id); save(); return u;
  };
  DB.logout = () => { localStorage.removeItem('rg_user'); fire(); };
  DB.isAdmin = () => localStorage.getItem('rg_admin') === '1';
  DB.deleteMe = () => {
    const u = DB.me();
    if (db.orders.some((o) => o.userId === u.id && OPEN.includes(o.status))) throw err('OPEN_ORDERS', 'You have an open order. It must be delivered or cancelled first.');
    db.orders.forEach((o) => { if (o.userId === u.id) { o.name = 'Deleted customer'; o.phone = ''; o.addr.line = ''; o.note = ''; o.userId = 0; } });
    const mine = db.addresses.filter((a) => a.userId === u.id);
    db.addresses = db.addresses.filter((a) => !mine.includes(a));
    db.notes = db.notes.filter((n) => n.userId !== u.id);
    db.users = db.users.filter((x) => x !== u);
    localStorage.removeItem('rg_user'); save();
  };

  /* ---------- cart ---------- */
  const readCart = () => { try { return JSON.parse(localStorage.getItem('rg_cart')) || {}; } catch (e) { return {}; } };
  const Cart = (DB.cart = {
    all: readCart,
    qty: (id) => readCart()[id] || 0,
    count: () => Object.values(readCart()).reduce((a, b) => a + b, 0),
    save(c) { localStorage.setItem('rg_cart', JSON.stringify(c)); fire(); },
    set(id, q) {
      const c = readCart(), p = DB.product(id), max = p && shown(p) ? maxOf(p) : 0;
      if (q > max && q > (c[id] || 0)) throw err('MAX_QTY', max ? `Only ${max} of this item per order` : 'This item is out of stock');
      if (q > 0) c[id] = q; else delete c[id];
      Cart.save(c);
    },
    // adds past items that can still be bought; returns how many could not
    addMany(items) {
      const c = readCart(); let missed = 0;
      items.forEach((l) => {
        const p = DB.product(l.id), max = p && shown(p) ? maxOf(p) : 0, q = Math.min(max, (c[l.id] || 0) + l.qty);
        if (q > 0) c[l.id] = q; else missed++;
      });
      Cart.save(c); return missed;
    },
  });
  DB.quote = (areaId) => {
    const c = readCart(), s = db.settings;
    const lines = Object.keys(c).map((id) => ({ p: DB.product(id), qty: c[id] })).filter((l) => l.p)
      .map((l) => { const max = shown(l.p) ? maxOf(l.p) : 0; const ok = l.qty <= max; return { ...l, ok, max, total: ok ? l.qty * l.p.price : 0 }; });
    const subtotal = lines.reduce((a, l) => a + l.total, 0);
    const saved = lines.reduce((a, l) => a + (l.ok ? (l.p.mrp - l.p.price) * l.qty : 0), 0);
    const fee = !subtotal || subtotal >= s.threshold ? 0 : DB.feeFor(areaId);
    return { lines, subtotal, saved, fee, total: subtotal + fee, toFree: Math.max(0, s.threshold - subtotal), ok: lines.length > 0 && lines.every((l) => l.ok) };
  };

  /* ---------- opening hours and delivery slots ---------- */
  DB.openNow = () => {
    const s = db.settings, n = new Date(), m = n.getHours() * 60 + n.getMinutes(), v = (x) => +x.slice(0, 2) * 60 + +x.slice(3);
    return !s.closedDays.includes(n.getDay()) && m >= v(s.open) && m < v(s.close);
  };
  DB.eta = (areaId) => { const a = by('areas', areaId); return (a && a.eta) || 30; };
  // the village shown at the top of the shop: the default address, or the one a guest picked
  DB.here = () => { const u = DB.me(), a = u && DB.addresses(u.id)[0], id = a ? a.areaId : +localStorage.getItem('rg_area'); return by('areas', id) || db.areas.find((x) => x.active); };
  DB.express = (areaId) => (db.settings.accepting && DB.openNow() ? DB.eta(areaId) : null);
  DB.slots = (areaId) => {
    const out = DB.express(areaId) ? [{ day: dayKey(Date.now()), id: 'now', eta: DB.eta(areaId) }] : [], h = new Date().getHours();
    for (let i = 0; i < 4 && out.length < 6; i++) {
      const d = new Date(); d.setDate(d.getDate() + i);
      if (db.settings.closedDays.includes(d.getDay())) continue;
      SLOTS.forEach((s) => { if (i > 0 || s.from > h) out.push({ day: dayKey(d), id: s.id }); });
    }
    return out;
  };

  /* ---------- orders ---------- */
  const notify = (o, type) => db.notes.push({ id: db.nid++, userId: o.userId, t: Date.now(), orderId: o.id, type, read: false });
  DB.placeOrder = ({ addressId, slot, note, expected }) => {
    load();
    const u = DB.me(), a = by('addresses', addressId), s = db.settings;
    if (!u) throw err('LOGIN', 'Please log in first');
    if (!s.accepting) throw err('SHOP_CLOSED', 'The shop is not taking orders right now');
    const ar = a && by('areas', a.areaId);
    if (!a) throw err('NO_ADDRESS', 'Choose a delivery address');
    if (!ar || !ar.active) throw err('OUTSIDE_SERVICE_AREA', 'We do not deliver to this village right now');
    if (!slot) throw err('NO_SLOT', 'Choose a delivery time');
    const q = DB.quote(a.areaId);
    if (!q.ok) throw err('STOCK_SHORT', 'Some items just sold out. Please check your cart.');
    if (expected != null && expected !== q.total) throw err('PRICE_CHANGED', 'The total has changed. Please check it again.');
    if (slot.id === 'now') {
      if (!DB.express(a.areaId)) throw err('NO_SLOT', 'The shop has just closed. Please choose another delivery time.');
      slot = { id: 'now', day: slot.day, due: Date.now() + DB.eta(a.areaId) * MIN };
    }
    const d = new Date(), seq = db.seq++;
    const o = {
      id: seq, no: `RG-${String(d.getFullYear()).slice(2)}${String(d.getMonth() + 1).padStart(2, '0')}-${String(seq).padStart(4, '0')}`,
      userId: u.id, name: a.name, phone: a.phone, addr: { line: a.line, village: ar.name, villageBn: ar.bn, pin: ar.pin, gps: a.pin },
      items: q.lines.map((l) => ({ id: l.p.id, qty: l.qty, name: l.p.name, bn: l.p.bn, unit: l.p.unit, price: l.p.price, img: l.p.img })),
      subtotal: q.subtotal, fee: q.fee, total: q.total, slot, note: note || '', status: 'PLACED', createdAt: +d, truckId: null, paid: false, cash: 0,
      events: [{ s: 'PLACED', t: +d, by: 'customer', note: '' }],
    };
    db.orders.push(o); notify(o, 'PLACED'); save(); Cart.save({});
    return o;
  };
  DB.setStatus = (id, to, x = {}) => {
    load();
    const o = DB.order(id);
    if (!NEXT[o.status].includes(to)) throw err('INVALID_TRANSITION', 'This order has already moved on. The page is now up to date.');
    if (x.by === 'customer' && o.status !== 'PLACED') throw err('INVALID_TRANSITION', 'The shop has already accepted this order. Please ask them on chat.');
    if (to === 'OUT_FOR_DELIVERY') { if (!x.truckId) throw err('NO_TRUCK', 'Choose a truck'); o.truckId = +x.truckId; }
    if (to === 'DELIVERED') {
      o.paid = true; o.cash = x.cash;
      o.items.forEach((l) => { const p = DB.product(l.id); if (p) p.on = Math.max(0, p.on - l.qty); db.moves.push({ id: db.nid++, t: Date.now(), pid: l.id, type: 'SALE', qty: -l.qty, note: o.no, by: 'shop' }); });
    }
    o.status = to;
    o.events.push({ s: to, t: Date.now(), by: x.by || 'shop', note: x.note || '' });
    notify(o, to); save();
    return o;
  };

  /* ---------- chat and notifications ---------- */
  DB.say = (orderId, from, text) => { load(); db.messages.push({ id: db.nid++, orderId: +orderId, from, t: Date.now(), text, seenC: from === 'c', seenS: from === 's' }); save(); };
  DB.seen = (orderId, side) => {
    const k = side === 'c' ? 'seenC' : 'seenS'; let n = 0;
    db.messages.forEach((m) => { if (m.orderId === +orderId && !m[k]) { m[k] = true; n++; } });
    if (n) save();
  };
  DB.unreadFor = (uid) => { const ids = new Set(DB.ordersOf(uid).map((o) => o.id)); return db.messages.filter((m) => ids.has(m.orderId) && !m.seenC).length; };
  DB.readNotes = (uid) => { let n = 0; db.notes.forEach((x) => { if (x.userId === uid && !x.read) { x.read = true; n++; } }); if (n) save(); };

  /* ---------- stock ---------- */
  DB.adjust = (pid, type, qty, note) => {
    load();
    const p = DB.product(pid), r = reserved(p.id);
    if (p.on + qty < r) throw err('WOULD_GO_NEGATIVE', `On hand cannot go below the ${r} promised to open orders`);
    p.on += qty; db.moves.push({ id: db.nid++, t: Date.now(), pid: p.id, type, qty, note, by: db.settings.owner.split(' ')[0] }); save();
  };

  /* ---------- simple edits (products, categories, areas, trucks, addresses, settings) ---------- */
  DB.put = (list, obj) => {
    load();
    const cur = obj.id != null && db[list].find((x) => x.id === obj.id);
    if (cur) Object.assign(cur, obj); else { if (obj.id == null) obj.id = db.nid++; db[list].push(obj); }
    if (list === 'addresses' && obj.def) db.addresses.forEach((a) => { if (a.userId === obj.userId && a.id !== obj.id) a.def = false; });
    save(); return cur || obj;
  };
  DB.addProduct = (p, opening) => {
    const x = DB.put('products', { ...p, on: opening, active: p.active, archived: false, kw: p.kw || '', max: null });
    if (opening) { db.moves.push({ id: db.nid++, t: Date.now(), pid: x.id, type: 'RESTOCK', qty: opening, note: 'Opening stock', by: db.settings.owner.split(' ')[0] }); save(); }
    return x;
  };
  DB.del = (list, id) => {
    load(); const gone = db[list].find((x) => x.id === id);
    db[list] = db[list].filter((x) => x.id !== id);
    if (list === 'addresses' && gone && gone.def) { const n = db.addresses.find((a) => a.userId === gone.userId); if (n) n.def = true; }
    save();
  };
  DB.moveCat = (id, dir) => { const i = db.categories.findIndex((c) => c.id === id), j = i + dir; if (j < 0 || j >= db.categories.length) return; [db.categories[i], db.categories[j]] = [db.categories[j], db.categories[i]]; save(); };
  DB.saveSettings = (s) => { load(); Object.assign(db.settings, s); save(); };

  /* ---------- reports ---------- */
  DB.report = (days) => {
    const start = new Date(new Date().setHours(0, 0, 0, 0) - (days - 1) * DAY).setHours(0, 0, 0, 0);
    const placed = db.orders.filter((o) => o.createdAt >= start);
    const doneAt = (o) => o.events[o.events.length - 1].t;
    const done = db.orders.filter((o) => o.status === 'DELIVERED' && doneAt(o) >= start);
    const items = {}, villages = {}, daily = [];
    done.forEach((o) => {
      villages[o.addr.village] = (villages[o.addr.village] || 0) + o.total;
      o.items.forEach((l) => { const x = (items[l.id] = items[l.id] || { l, qty: 0, sum: 0 }); x.qty += l.qty; x.sum += l.qty * l.price; });
    });
    for (let i = days - 1; i >= 0; i--) { const d = new Date(); d.setDate(d.getDate() - i); const k = dayKey(d); daily.push({ t: +d, sum: done.filter((o) => dayKey(doneAt(o)) === k).reduce((a, o) => a + o.total, 0) }); }
    return {
      placed: placed.length, done, sales: done.reduce((a, o) => a + o.total, 0), daily,
      toCollect: db.orders.filter((o) => o.status === 'OUT_FOR_DELIVERY').reduce((a, o) => a + o.total, 0),
      items: Object.values(items).sort((a, b) => b.sum - a.sum), villages: Object.entries(villages).sort((a, b) => b[1] - a[1]),
    };
  };

  DB.reset = () => { ['rg_db', 'rg_cart', 'rg_user', 'rg_admin', 'rg_lang', 'rg_area'].forEach((k) => localStorage.removeItem(k)); load(); fire(); };
})();
